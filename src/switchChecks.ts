/**
 * Checks on links to a network switch (DWAV): does the port speed suit the device,
 * can the port power it, and how much of the switch's PoE budget is in use.
 * Pure functions — no store access.
 */
import type { SchematicNode, ConnectionEdge, DeviceData, Port } from "./types";
import { SIGNAL_GROUPS } from "./types";
import { NETWORK_SIGNAL_TYPES } from "./connectorTypes";
import { findPortByHandle } from "./portHandles";
import { collapseStubEdges } from "./networkValidation";
import { templates as dwavTemplates } from "./devices/dwav";

/** Warn once the PoE load reaches this share of the budget. */
export const POE_WARN_PERCENT = 80;

export type SwitchIssueKind = "speed" | "poe-port" | "poe-budget";
export interface SwitchIssue {
  key: string;
  kind: SwitchIssueKind;
  severity: "error" | "warning";
  /** Short text for the badge on the link. */
  short: string;
  message: string;
  switchId: string;
  deviceId?: string;
}

export type PoeLoadStatus = "ok" | "warning" | "over" | "unknown";
export interface SwitchPoeLoad {
  nodeId: string;
  label: string;
  parentId?: string;
  /** undefined = the budget is not on file. */
  budgetW?: number;
  loadW: number;
  percent?: number;
  status: PoeLoadStatus;
  devices: { nodeId: string; label: string; portLabel: string; drawW: number }[];
}

export interface SwitchCheckResult {
  issues: SwitchIssue[];
  loads: SwitchPoeLoad[];
  /** Links to a switch that could not be fully checked, with what is missing. */
  unchecked: { key: string; message: string; deviceId: string }[];
}

interface End { node: SchematicNode; data: DeviceData; port: Port }

const POWER_SIGNALS = new Set<string>(SIGNAL_GROUPS.Power);
const r1 = (n: number) => Math.round(n * 10) / 10;

export function isSwitch(data: DeviceData): boolean {
  return (
    data.deviceType === "network-switch" ||
    data.deviceType === "network-router" ||
    !!data.poeBudgetW ||
    data.ports.some((p) => p.poeSourceW != null)
  );
}

/** "100M" → 100, "2.5G" → 2500. undefined when blank or unreadable. */
export function speedMbps(speed: string | undefined): number | undefined {
  const m = /^\s*([\d.]+)\s*([MGT])/i.exec(speed ?? "");
  if (!m) return undefined;
  const unit = m[2].toUpperCase();
  const n = Number(m[1]) * (unit === "G" ? 1000 : unit === "T" ? 1e6 : 1);
  return Number.isFinite(n) && n > 0 ? n : undefined;
}

/** The IEEE rating a device needs, from the watts it draws. */
export function poeRatingFor(watts: number): string {
  if (watts <= 15.4) return "PoE (802.3af)";
  if (watts <= 30) return "PoE+ (802.3at)";
  if (watts <= 60) return "PoE++ Type 3 (802.3bt)";
  return "PoE++ Type 4 (802.3bt)";
}

/** Power the switch port must be rated for to run a device drawing `watts`. */
function portRatingNeededW(watts: number): number {
  return watts <= 15.4 ? 15.4 : watts <= 30 ? 30 : watts <= 60 ? 60 : 90;
}

/**
 * Watts a switch port can deliver; 0 = no PoE, undefined = not on file.
 * Drawings saved before poeSourceW existed fall back to the "(PoE+)" in the port label.
 */
export function portPoeSourceW(data: DeviceData, port: Port): number | undefined {
  if (port.poeSourceW != null) return port.poeSourceW;
  if (/PoE\+\+/i.test(port.label)) return 60;
  if (/PoE\+/i.test(port.label)) return 30;
  if (/\bPoE\b/i.test(port.label)) return 15.4;
  if (data.poeBudgetW === 0) return 0;
  return undefined;
}

function drawW(end: End): number | undefined {
  if (end.port.poeDrawW) return end.port.poeDrawW;
  // Older templates carry the draw on the device rather than on its port.
  return end.data.ports.some((p) => p.poeDrawW) ? undefined : end.data.poeDrawW || undefined;
}

const dwavById = new Map(dwavTemplates.map((t) => [t.id, t]));
const filledCache = new WeakMap<DeviceData, DeviceData>();

/**
 * Device data with blank network/PoE figures read from its DWAV template, matched by
 * port label. Drawings made before those figures were published keep working without
 * being edited; anything set on the device itself wins.
 */
export function withTemplateFigures(data: DeviceData): DeviceData {
  const template = data.templateId ? dwavById.get(data.templateId) : undefined;
  if (!template) return data;
  const cached = filledCache.get(data);
  if (cached) return cached;
  const byLabel = new Map(template.ports.map((p) => [p.label, p]));
  const filled: DeviceData = {
    ...data,
    poeBudgetW: data.poeBudgetW ?? template.poeBudgetW,
    ports: data.ports.map((p) => {
      const tp = byLabel.get(p.label);
      if (!tp) return p;
      return {
        ...p,
        linkSpeed: p.linkSpeed || tp.linkSpeed,
        poeDrawW: p.poeDrawW ?? tp.poeDrawW,
        poeSourceW: p.poeSourceW ?? tp.poeSourceW,
      };
    }),
  };
  filledCache.set(data, filled);
  return filled;
}

const name = (d: DeviceData) => d.label || "Unnamed";
const isCage = (p: Port) => /sfp/i.test(p.connectorType ?? "");

/** Speed and PoE issues on one link between a switch port and a device port. */
export function checkSwitchLink(sw: End, dev: End, localPowerWired = false): SwitchIssue[] {
  const out: SwitchIssue[] = [];
  const base = `${sw.node.id}:${sw.port.id}:${dev.node.id}:${dev.port.id}`;
  const where = `${name(dev.data)} on ${name(sw.data)} ${sw.port.label}`;
  const add = (kind: SwitchIssueKind, severity: SwitchIssue["severity"], short: string, message: string) =>
    out.push({ key: `${kind}:${base}`, kind, severity, short, message, switchId: sw.node.id, deviceId: dev.node.id });

  const a = speedMbps(sw.port.linkSpeed);
  const b = speedMbps(dev.port.linkSpeed);
  if (a != null && b != null && a !== b) {
    if (isCage(sw.port) || isCage(dev.port)) {
      // Optics do not negotiate down the way copper does.
      const slow = a < b ? sw.port.linkSpeed : dev.port.linkSpeed;
      add("speed", "warning", `${slow} only`,
        `${where}: ${sw.port.linkSpeed} port to a ${dev.port.linkSpeed} port. SFP links do not step down on their own; fit matching ${slow} modules at both ends.`);
    } else if (a < b) {
      add("speed", "warning", `${sw.port.linkSpeed} port`,
        `${where}: the switch port is ${sw.port.linkSpeed} and the device is ${dev.port.linkSpeed}, so it will run at ${sw.port.linkSpeed}.`);
    }
  }

  const draw = drawW(dev);
  const source = portPoeSourceW(sw.data, sw.port);
  if (draw && source != null) {
    if (source === 0) {
      const hasLocal = dev.data.ports.some((p) => POWER_SIGNALS.has(p.signalType) && p.direction !== "output");
      if (!hasLocal) {
        add("poe-port", "error", "No PoE", `${where}: the port has no PoE and the device needs ${poeRatingFor(draw)}, ${r1(draw)} W.`);
      } else if (!localPowerWired) {
        add("poe-port", "warning", "No PoE", `${where}: the port has no PoE. Connect the device's own power supply or move it to a PoE port.`);
      }
    } else if (source < portRatingNeededW(draw)) {
      add("poe-port", "error", "PoE too low",
        `${where}: the device needs ${poeRatingFor(draw)}, ${r1(draw)} W; the port is ${poeRatingFor(source)}, ${r1(source)} W.`);
    }
  }
  return out;
}

/** Check every link to a switch, following wall plates and other passthrough ports. */
export function computeSwitchChecks(nodes: SchematicNode[], edges: ConnectionEdge[]): SwitchCheckResult {
  const nodeMap = new Map(nodes.map((n) => [n.id, n]));
  const end = (nodeId: string, handle: string | null | undefined): End | undefined => {
    const node = nodeMap.get(nodeId);
    if (!node || node.type !== "device" || !handle) return undefined;
    const data = withTemplateFigures(node.data as DeviceData);
    const port = findPortByHandle(data, handle);
    return port ? { node, data, port } : undefined;
  };

  const links: { a: End; b: End }[] = [];
  const atPort = new Map<string, number[]>();
  const wiredPower = new Set<string>();
  const pk = (e: End) => `${e.node.id}|${e.port.id}`;
  for (const e of collapseStubEdges(nodes, edges)) {
    const a = end(e.source, e.sourceHandle);
    const b = end(e.target, e.targetHandle);
    if (POWER_SIGNALS.has(e.signalType)) {
      if (b && b.port.direction !== "output") wiredPower.add(b.node.id);
      if (a && a.port.direction !== "output") wiredPower.add(a.node.id);
      continue;
    }
    if (!a || !b || !NETWORK_SIGNAL_TYPES.has(e.signalType)) continue;
    const i = links.push({ a, b }) - 1;
    for (const x of [a, b]) atPort.set(pk(x), [...(atPort.get(pk(x)) ?? []), i]);
  }

  /** From `i`, entering `to`, continue through passthrough ports to the real device. */
  const farEnd = (i: number, to: End): End | undefined => {
    const seen = new Set([i]);
    let at = to;
    while (at.port.direction === "passthrough") {
      const next = (atPort.get(pk(at)) ?? []).find((j) => !seen.has(j));
      if (next == null) return undefined;
      seen.add(next);
      const l = links[next];
      at = pk(l.a) === pk(at) ? l.b : l.a;
    }
    return at;
  };

  const issues: SwitchIssue[] = [];
  const unchecked: SwitchCheckResult["unchecked"] = [];
  const loads = new Map<string, SwitchPoeLoad>();
  const linkedSwitches = new Set<string>();
  const donePairs = new Set<string>();
  const countedDeviceDraw = new Set<string>();

  for (const n of nodes) {
    if (n.type !== "device") continue;
    const d = withTemplateFigures(n.data as DeviceData);
    if (isSwitch(d)) loads.set(n.id, { nodeId: n.id, label: name(d), parentId: n.parentId, budgetW: d.poeBudgetW, loadW: 0, status: "ok", devices: [] });
  }

  links.forEach((l, i) => {
    for (const [from, to] of [[l.a, l.b], [l.b, l.a]] as const) {
      if (!loads.has(from.node.id) || from.port.direction === "passthrough") continue;
      const dev = farEnd(i, to);
      if (!dev || dev.node.id === from.node.id) continue;
      linkedSwitches.add(from.node.id);
      const other = loads.has(dev.node.id);
      const pair = [pk(from), pk(dev)].sort().join("~");

      const found = checkSwitchLink(from, dev, wiredPower.has(dev.node.id));
      // Between two switches both directions get checked; report the speed once.
      for (const f of found) {
        if (f.kind === "speed" && other && donePairs.has(pair)) continue;
        issues.push(f);
      }
      const draw = drawW(dev);
      const source = portPoeSourceW(from.data, from.port);
      if (draw && source !== 0) {
        const onDevice = !dev.port.poeDrawW;
        if (!onDevice || !countedDeviceDraw.has(dev.node.id)) {
          if (onDevice) countedDeviceDraw.add(dev.node.id);
          const load = loads.get(from.node.id)!;
          load.loadW += draw;
          load.devices.push({ nodeId: dev.node.id, label: name(dev.data), portLabel: from.port.label, drawW: r1(draw) });
        }
      }
      const missing: string[] = [];
      if (!donePairs.has(pair)) {
        if (speedMbps(from.port.linkSpeed) == null) missing.push("switch port speed");
        if (speedMbps(dev.port.linkSpeed) == null) missing.push("device speed");
      }
      if (draw && source == null) missing.push("switch port PoE rating");
      if (missing.length) unchecked.push({ key: pair + from.node.id, deviceId: dev.node.id, message: `${name(dev.data)} on ${name(from.data)} ${from.port.label}: ${missing.join(", ")} not on file` });
      donePairs.add(pair);
    }
  });

  const rows: SwitchPoeLoad[] = [];
  for (const load of loads.values()) {
    load.loadW = r1(load.loadW);
    if (load.budgetW == null) load.status = load.loadW > 0 ? "unknown" : "ok";
    else if (load.budgetW > 0) {
      const pct = (load.loadW / load.budgetW) * 100;
      load.percent = Math.round(pct);
      load.status = pct > 100 ? "over" : pct >= POE_WARN_PERCENT ? "warning" : "ok";
      if (load.status !== "ok") {
        issues.push({
          key: `poe-budget-${load.status}:${load.nodeId}`,
          kind: "poe-budget",
          severity: load.status === "over" ? "error" : "warning",
          short: `PoE ${load.percent}%`,
          message: load.status === "over"
            ? `${load.label} is over its PoE budget: ${load.loadW} W of ${load.budgetW} W (${load.percent}%).`
            : `${load.label} is at ${load.percent}% of its PoE budget: ${load.loadW} W of ${load.budgetW} W.`,
          switchId: load.nodeId,
        });
      }
    }
    if (linkedSwitches.has(load.nodeId) || load.budgetW) rows.push(load);
  }
  issues.sort((x, y) => Number(x.severity === "warning") - Number(y.severity === "warning"));
  return { issues, loads: rows, unchecked };
}

let lastBadges: { nodes: SchematicNode[]; edges: ConnectionEdge[]; map: Map<string, SwitchIssue> } | null = null;

/** Worst issue on one drawn edge, for its badge. Every edge asks on every store update,
 *  so all of them are worked out once per nodes/edges change. */
export function edgeSwitchIssue(nodes: SchematicNode[], edges: ConnectionEdge[], edgeId: string): SwitchIssue | null {
  if (!lastBadges || lastBadges.nodes !== nodes || lastBadges.edges !== edges) {
    lastBadges = { nodes, edges, map: computeEdgeIssues(nodes, edges) };
  }
  return lastBadges.map.get(edgeId) ?? null;
}

function computeEdgeIssues(nodes: SchematicNode[], edges: ConnectionEdge[]): Map<string, SwitchIssue> {
  const nodeMap = new Map(nodes.map((n) => [n.id, n]));
  const get = (id: string, h: string | null | undefined): End | undefined => {
    const node = nodeMap.get(id);
    if (!node || node.type !== "device" || !h) return undefined;
    const data = withTemplateFigures(node.data as DeviceData);
    const port = findPortByHandle(data, h);
    return port ? { node, data, port } : undefined;
  };
  const wired = new Set<string>();
  for (const e of edges) {
    if (!e.data || !POWER_SIGNALS.has(e.data.signalType)) continue;
    for (const x of [get(e.source, e.sourceHandle), get(e.target, e.targetHandle)]) {
      if (x && x.port.direction !== "output") wired.add(x.node.id);
    }
  }
  const map = new Map<string, SwitchIssue>();
  for (const e of edges) {
    if (!e.data || !NETWORK_SIGNAL_TYPES.has(e.data.signalType)) continue;
    const a = get(e.source, e.sourceHandle);
    const b = get(e.target, e.targetHandle);
    if (!a || !b) continue;
    const found = [
      ...(isSwitch(a.data) ? checkSwitchLink(a, b, wired.has(b.node.id)) : []),
      ...(isSwitch(b.data) ? checkSwitchLink(b, a, wired.has(a.node.id)) : []),
    ];
    const worst = found.find((f) => f.severity === "error") ?? found[0];
    if (worst) map.set(e.id, worst);
  }
  return map;
}
