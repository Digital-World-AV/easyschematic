import { useEffect, useRef, useState } from "react";
import { useReactFlow } from "@xyflow/react";
import { useSchematicStore } from "../store";
import { computeSwitchChecks, type PoeLoadStatus, type SwitchCheckResult } from "../switchChecks";

const COLOR: Record<PoeLoadStatus, string> = { ok: "#16a34a", warning: "#f59e0b", over: "#dc2626", unknown: "#6b7280" };
const EMPTY: SwitchCheckResult = { issues: [], loads: [], unchecked: [] };

/** Live PoE load per switch and the list of link problems; pops a warning when a new one appears. */
export default function SwitchCheckPanel() {
  const nodes = useSchematicStore((s) => s.nodes);
  const edges = useSchematicStore((s) => s.edges);
  const loadSeq = useSchematicStore((s) => s.loadSeq);
  const addToast = useSchematicStore((s) => s.addToast);
  const { setCenter, getZoom, getInternalNode } = useReactFlow();
  const [result, setResult] = useState<SwitchCheckResult>(EMPTY);
  const [open, setOpen] = useState(false);
  const known = useRef<{ seq: number | null; keys: Set<string> }>({ seq: null, keys: new Set() });

  useEffect(() => {
    // Debounced: nodes change on every frame of a drag.
    const t = setTimeout(() => {
      const next = computeSwitchChecks(nodes, edges);
      const keys = new Set(next.issues.map((i) => i.key));
      // Opening a drawing lists its problems in the panel without a pop-up for each.
      if (known.current.seq === loadSeq) {
        const fresh = next.issues.filter((i) => !known.current.keys.has(i.key));
        if (fresh.length > 3) addToast(`${fresh.length} new network switch issues. See the Switches panel.`, "warning", 8000);
        else for (const i of fresh) addToast(i.message, i.severity, 8000);
      }
      known.current = { seq: loadSeq, keys };
      setResult(next);
    }, 250);
    return () => clearTimeout(t);
  }, [nodes, edges, loadSeq, addToast]);

  if (result.loads.length === 0) return null;

  const errors = result.issues.filter((i) => i.severity === "error").length;
  const count = result.issues.length;
  const goTo = (id: string) => {
    const n = getInternalNode(id);
    if (!n) return;
    const p = n.internals.positionAbsolute;
    setCenter(p.x + (n.measured.width ?? 0) / 2, p.y + (n.measured.height ?? 0) / 2, { zoom: getZoom(), duration: 300 });
  };

  return (
    <div data-print-hide className="bg-[var(--color-bg)] border border-[var(--color-border)] rounded shadow text-xs text-[var(--color-text)]" style={{ width: open ? 320 : undefined }}>
      <button className="w-full flex items-center gap-2 px-2 py-1 cursor-pointer" onClick={() => setOpen(!open)} aria-expanded={open}>
        <span className="font-semibold">Switches</span>
        <span style={{ color: errors ? COLOR.over : count ? COLOR.warning : COLOR.ok }}>
          {count ? `⚠ ${count} issue${count > 1 ? "s" : ""}` : "✓ no issues"}
        </span>
      </button>
      {open && (
        <div className="px-2 pb-2 overflow-y-auto" style={{ maxHeight: 360 }}>
          {result.loads.map((l) => (
            <div key={l.nodeId} className="mb-2">
              <button className="w-full text-left cursor-pointer hover:underline" onClick={() => goTo(l.nodeId)}>{l.label}</button>
              {l.budgetW ? (
                <>
                  <div className="h-1.5 rounded bg-[var(--color-surface)] border border-[var(--color-border)] overflow-hidden">
                    <div style={{ width: `${Math.min(100, l.percent ?? 0)}%`, height: "100%", background: COLOR[l.status] }} />
                  </div>
                  <div className="text-[var(--color-text-muted)]">PoE {l.loadW} W of {l.budgetW} W ({l.percent}%), {r1(Math.abs(l.budgetW - l.loadW))} W {l.loadW > l.budgetW ? "over" : "left"}</div>
                </>
              ) : (
                <div className="text-[var(--color-text-muted)]">
                  {l.status === "unknown" ? `PoE load ${l.loadW} W; budget not on file` : "No PoE"}
                </div>
              )}
              {l.devices.map((d, i) => (
                <div key={i} className="flex justify-between gap-2 pl-2 text-[var(--color-text-muted)]">
                  <span className="truncate">{d.portLabel}: {d.label}</span><span className="shrink-0">{d.drawW} W</span>
                </div>
              ))}
            </div>
          ))}
          {result.issues.map((i) => (
            <button key={i.key} className="block w-full text-left py-0.5 cursor-pointer hover:underline" style={{ color: i.severity === "error" ? COLOR.over : "#d97706" }} onClick={() => goTo(i.deviceId ?? i.switchId)}>
              ⚠ {i.message}
            </button>
          ))}
          {result.unchecked.length > 0 && (
            <details className="mt-1 text-[var(--color-text-muted)]">
              <summary className="cursor-pointer">{result.unchecked.length} link{result.unchecked.length > 1 ? "s" : ""} not fully checked</summary>
              {result.unchecked.map((u) => <div key={u.key} className="pl-2">{u.message}</div>)}
            </details>
          )}
        </div>
      )}
    </div>
  );
}

const r1 = (n: number) => Math.round(n * 10) / 10;
