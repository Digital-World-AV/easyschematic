import { describe, it, expect } from "vitest";
import { computeSwitchChecks, edgeSwitchIssue, poeRatingFor, speedMbps } from "../switchChecks";
import { templates } from "../devices/dwav";
import type { SchematicNode, ConnectionEdge, Port, DeviceTemplate } from "../types";

const device = (id: string, ports: Partial<Port>[], extra: Record<string, unknown> = {}): SchematicNode =>
  ({ id, type: "device", position: { x: 0, y: 0 }, data: { label: id, deviceType: "custom",
    ports: ports.map((p, i) => ({ id: `${id}-p${i}`, label: `Port ${i}`, signalType: "ethernet", direction: "bidirectional", connectorType: "rj45", ...p })), ...extra } } as unknown as SchematicNode);
const sw = (ports: Partial<Port>[], budget?: number, id = "sw") => device(id, ports, { deviceType: "network-switch", poeBudgetW: budget });
const link = (a: string, b: string, signalType = "ethernet", extra: Record<string, unknown> = {}): ConnectionEdge => {
  const [s, sh] = a.split("/"); const [t, th] = b.split("/");
  return { id: `${a}>${b}`, source: s, target: t, sourceHandle: `${s}-p${sh ?? 0}`, targetHandle: `${t}-p${th ?? 0}`, data: { signalType, ...extra } } as unknown as ConnectionEdge;
};
const at = { poeSourceW: 30, linkSpeed: "1G" };
const kinds = (r: ReturnType<typeof computeSwitchChecks>) => r.issues.map((i) => `${i.kind}/${i.severity}`);

describe("speed", () => {
  it("reads speeds", () => {
    expect(["10M", "100M", "1G", "2.5G", "25G", "", undefined].map(speedMbps)).toEqual([10, 100, 1000, 2500, 25000, undefined, undefined]);
  });
  it("warns when the switch port is slower, not when the device is", () => {
    expect(kinds(computeSwitchChecks([sw([{ linkSpeed: "100M" }]), device("d", [{ linkSpeed: "1G" }])], [link("sw", "d")]))).toEqual(["speed/warning"]);
    expect(kinds(computeSwitchChecks([sw([{ linkSpeed: "1G" }]), device("d", [{ linkSpeed: "100M" }])], [link("sw", "d")]))).toEqual([]);
  });
  it("warns on any mismatch across an SFP link", () => {
    const r = computeSwitchChecks([sw([{ linkSpeed: "10G", connectorType: "sfp" }]), device("d", [{ linkSpeed: "1G", connectorType: "sfp" }])], [link("sw", "d")]);
    expect(kinds(r)).toEqual(["speed/warning"]);
  });
  it("reports a switch-to-switch mismatch once", () => {
    const r = computeSwitchChecks([sw([{ linkSpeed: "10G", connectorType: "sfp" }], 0, "a"), sw([{ linkSpeed: "1G", connectorType: "sfp" }], 0, "b")], [link("a", "b")]);
    expect(kinds(r)).toEqual(["speed/warning"]);
  });
});

describe("PoE rating", () => {
  it("names the IEEE rating", () => {
    expect([13, 15.4, 19.5, 30, 38.7, 71].map(poeRatingFor).map((s) => s.slice(0, 12).trim())).toEqual(["PoE (802.3af", "PoE (802.3af", "PoE+ (802.3a", "PoE+ (802.3a", "PoE++ Type 3", "PoE++ Type 4"]);
  });
  it("flags a device that needs more than the port supplies", () => {
    expect(kinds(computeSwitchChecks([sw([at], 240), device("d", [{ poeDrawW: 38.7 }])], [link("sw", "d")]))).toEqual(["poe-port/error"]);
    expect(kinds(computeSwitchChecks([sw([{ poeSourceW: 15.4 }], 60), device("d", [{ poeDrawW: 19.5 }])], [link("d", "sw")]))).toEqual(["poe-port/error"]);
  });
  it("on a port with no PoE: error, warning with a local supply, silent once that is wired", () => {
    const s = sw([{ poeSourceW: 0 }], 240);
    const psu = device("psu", [{ signalType: "power", direction: "output" }]);
    const both = device("d", [{ poeDrawW: 13 }, { signalType: "power", direction: "input" }]);
    expect(kinds(computeSwitchChecks([s, device("d", [{ poeDrawW: 13 }])], [link("sw", "d")]))).toEqual(["poe-port/error"]);
    expect(kinds(computeSwitchChecks([s, both], [link("sw", "d")]))).toEqual(["poe-port/warning"]);
    const wired = [link("sw", "d"), link("psu", "d/1", "power")];
    expect(kinds(computeSwitchChecks([s, both, psu], wired))).toEqual([]);
    expect(edgeSwitchIssue([s, both, psu], wired, wired[0].id)).toBeNull();
    expect(computeSwitchChecks([s, both, psu], wired).loads[0].loadW).toBe(0);
  });
  it("falls back to the port label on older drawings", () => {
    expect(kinds(computeSwitchChecks([sw([{ label: "Port 1 (PoE+)" }], 240), device("d", [{ poeDrawW: 38.7 }])], [link("sw", "d")]))).toEqual(["poe-port/error"]);
  });
});

describe("PoE budget", () => {
  const load = (watts: number[], budget?: number) =>
    computeSwitchChecks([sw(watts.map(() => at), budget), ...watts.map((w, i) => device(`d${i}`, [{ poeDrawW: w }]))], watts.map((_, i) => link(`sw/${i}`, `d${i}`)));
  it("is fine below 80%, warns at 80%, errors over 100%", () => {
    expect(load([30, 30, 19.9], 100).loads[0]).toMatchObject({ loadW: 79.9, status: "ok" });
    expect(load([30, 30, 20], 100).loads[0]).toMatchObject({ loadW: 80, percent: 80, status: "warning" });
    expect(kinds(load([30, 30, 20], 100))).toEqual(["poe-budget/warning"]);
    expect(load([30, 30, 30, 10], 100).loads[0].status).toBe("warning");
    expect(kinds(load([30, 30, 30, 10.1], 100))).toEqual(["poe-budget/error"]);
  });
  it("says so when the budget is not on file", () => {
    expect(load([13]).loads[0]).toMatchObject({ loadW: 13, status: "unknown" });
  });
  it("counts through a stub and a wall plate", () => {
    const plate = device("plate", [{ direction: "passthrough" }]);
    const cam = device("cam", [{ poeDrawW: 13, linkSpeed: "1G" }]);
    expect(computeSwitchChecks([sw([at], 100), plate, cam], [link("sw", "plate"), link("cam", "plate")]).loads[0].loadW).toBe(13);
    const stub = (id: string) => ({ id, type: "stub-label", position: { x: 0, y: 0 }, data: {} } as unknown as SchematicNode);
    const legs = [link("sw", "sa", "ethernet", { linkedConnectionId: "L" }), link("sb", "cam", "ethernet", { linkedConnectionId: "L" })];
    expect(computeSwitchChecks([sw([at], 100), stub("sa"), stub("sb"), cam], legs).loads[0].loadW).toBe(13);
  });
  it("lists links it cannot check", () => {
    const r = computeSwitchChecks([sw([{}], 100), device("d", [{ poeDrawW: 13 }])], [link("sw", "d")]);
    expect(r.unchecked[0].message).toContain("switch port speed, device speed, switch port PoE rating");
  });
});

describe("drawings saved before the figures existed", () => {
  it("reads them from the DWAV template, and keeps values set on the device", () => {
    const t = (templates as DeviceTemplate[]).find((x) => x.label === "Netgear GS305PP")!;
    const old = { ...device("sw", []), data: { label: "Old", deviceType: "network-switch", templateId: t.id,
      ports: t.ports.map((p, i) => ({ id: `sw-p${i}`, label: p.label, signalType: p.signalType, direction: p.direction, connectorType: p.connectorType })) } } as unknown as SchematicNode;
    const i = t.ports.findIndex((p) => p.label === "Port 5");
    const cam = device("d", [{ poeDrawW: 13, linkSpeed: "1G" }]);
    const bad = [link(`sw/${i}`, "d")];
    const r = computeSwitchChecks([old, cam], bad);
    expect(r.loads[0].budgetW).toBe(83);
    expect(kinds(r)).toEqual(["poe-port/error"]);
    expect(edgeSwitchIssue([old, cam], bad, bad[0].id)?.kind).toBe("poe-port");
    (old.data as { poeBudgetW?: number }).poeBudgetW = 50;
    expect(computeSwitchChecks([{ ...old, data: { ...old.data } } as SchematicNode, cam], bad).loads[0].budgetW).toBe(50);
  });
});

describe("DWAV switch templates", () => {
  const all = templates as DeviceTemplate[];
  const switches = all.filter((t) => t.deviceType === "network-switch" || t.deviceType === "network-router");
  it("every one has a PoE budget, port supply and speed", () => {
    expect(switches.length).toBeGreaterThanOrEqual(12);
    for (const t of switches) {
      expect(t.poeBudgetW, t.label).toBeDefined();
      for (const p of t.ports.filter((q) => q.signalType === "ethernet")) {
        expect(p.poeSourceW, `${t.label} ${p.label}`).toBeDefined();
        expect(p.linkSpeed, `${t.label} ${p.label}`).toBeTruthy();
      }
      expect(t.ports.some((p) => p.poeSourceW), t.label).toBe(!!t.poeBudgetW);
    }
  });
});
