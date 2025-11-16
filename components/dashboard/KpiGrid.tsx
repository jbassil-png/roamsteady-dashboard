import type { KpiData } from "@/types/dashboard"
import KpiTile from "./KpiTile"
import { ErrorState } from "./ErrorState"

interface KpiGridProps {
  kpis?: KpiData[]
  loading?: boolean
  error?: boolean
  onRetry?: () => void
}

export default function KpiGrid({ kpis, loading, error, onRetry }: KpiGridProps) {
  if (error) {
    return (
      <div className="bg-[var(--rs-card)] rounded-2xl p-8 shadow-sm">
        <ErrorState message="Failed to load KPI data" onRetry={onRetry} />
      </div>
    )
  }

  // Default placeholder structure
  const defaultKpis: KpiData[] = [
    { label: "Active Reservations", value: undefined, loading },
    { label: "Units Out", value: undefined, loading },
    { label: "Occupancy", value: undefined, loading },
    { label: "Revenue (7d)", value: undefined, loading },
    { label: "Revenue (30d)", value: undefined, loading },
    { label: "Avg Rental Days", value: undefined, loading },
  ]

  const displayKpis = Array.isArray(kpis) && kpis.length > 0 ? kpis : defaultKpis

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4 sm:gap-6 lg:gap-8">
      {displayKpis.map((kpi, index) => (
        <KpiTile key={index} {...kpi} />
      ))}
    </div>
  )
}
