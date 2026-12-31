import { formatUpdated, type LiveFact } from "@/lib/live"

export function LiveFactLine({ live, className }: { live?: LiveFact; className?: string }) {
  if (!live) return null
  return (
    <p className={`font-mono text-xs text-[var(--color-accent)] ${className ?? ""}`}>
      {live.fact} · {live.updated ? `updated ${formatUpdated(live.updated)}` : "checked daily"}
    </p>
  )
}
