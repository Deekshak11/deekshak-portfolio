/** Kept for compatibility - process section now uses card grid (friend layout). */
export type FlowNode = { label: string; hint?: string };

export function WorkflowFlow({
  nodes,
}: {
  nodes: FlowNode[];
  interactive?: boolean;
  compact?: boolean;
}) {
  return (
    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {nodes.map((n, i) => (
        <div
          key={n.label}
          className="glass-strong rounded-2xl p-5 shadow-card"
        >
          <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-neon">
            {String(i + 1).padStart(2, "0")}
          </p>
          <p className="mt-1 text-lg font-semibold tracking-tight">{n.label}</p>
          {n.hint ? (
            <p className="mt-2 text-sm text-muted-foreground">{n.hint}</p>
          ) : null}
        </div>
      ))}
    </div>
  );
}
