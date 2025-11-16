import type { KpiData } from "@/types/dashboard"

export default function KpiTile({ label, value, loading }: KpiData) {
  return (
    <div className="bg-[var(--rs-card)] rounded-2xl p-8 shadow-sm">
      <p className="text-sm font-light text-[var(--rs-accent)] mb-3">{label}</p>
      {loading ? (
        <div className="h-8 bg-[var(--rs-accent)]/20 rounded w-24 animate-pulse" />
      ) : (
        <h2 className="text-3xl font-light text-[var(--rs-text)]">{value ?? "—"}</h2>
      )}
    </div>
  )
}
