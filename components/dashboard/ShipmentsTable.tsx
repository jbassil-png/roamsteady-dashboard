import type { ShipmentRow } from "@/types/dashboard"
import { SkeletonTable } from "./Skeleton"
import { ErrorState } from "./ErrorState"

interface ShipmentsTableProps {
  data?: ShipmentRow[]
  loading?: boolean
  error?: boolean
  onRetry?: () => void
}

export default function ShipmentsTable({ data, loading, error, onRetry }: ShipmentsTableProps) {
  if (loading) {
    return <SkeletonTable />
  }

  if (error) {
    return (
      <div className="bg-[var(--rs-card)] rounded-2xl p-8 shadow-sm">
        <h3 className="text-xl font-light text-[var(--rs-text)] mb-6">Recent Shipments</h3>
        <ErrorState message="Failed to load shipments" onRetry={onRetry} />
      </div>
    )
  }

  const hasData = Array.isArray(data) && data.length > 0

  return (
    <div className="bg-[var(--rs-card)] rounded-2xl p-8 shadow-sm">
      <h3 className="text-xl font-light text-[var(--rs-text)] mb-6">Recent Shipments</h3>
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-[var(--rs-accent)]/20">
              <th className="text-left py-3 px-4 font-light text-[var(--rs-accent)] text-sm">ID</th>
              <th className="text-left py-3 px-4 font-light text-[var(--rs-accent)] text-sm">Reservation</th>
              <th className="text-left py-3 px-4 font-light text-[var(--rs-accent)] text-sm">Direction</th>
              <th className="text-left py-3 px-4 font-light text-[var(--rs-accent)] text-sm">Carrier</th>
              <th className="text-left py-3 px-4 font-light text-[var(--rs-accent)] text-sm">Tracking</th>
              <th className="text-left py-3 px-4 font-light text-[var(--rs-accent)] text-sm">Status</th>
              <th className="text-left py-3 px-4 font-light text-[var(--rs-accent)] text-sm">Last Event</th>
            </tr>
          </thead>
          <tbody>
            {hasData ? (
              data.map((row) => (
                <tr key={row.id} className="border-b border-[var(--rs-accent)]/10">
                  <td className="py-3 px-4 font-light text-[var(--rs-text)]">{row.id}</td>
                  <td className="py-3 px-4 font-light text-[var(--rs-text)]">{row.reservation_id ?? "—"}</td>
                  <td className="py-3 px-4 font-light text-[var(--rs-text)]">{row.direction ?? "—"}</td>
                  <td className="py-3 px-4 font-light text-[var(--rs-text)]">{row.carrier ?? "—"}</td>
                  <td className="py-3 px-4 font-light text-[var(--rs-text)]">{row.tracking_number ?? "—"}</td>
                  <td className="py-3 px-4 font-light text-[var(--rs-text)]">{row.status ?? "—"}</td>
                  <td className="py-3 px-4 font-light text-[var(--rs-text)] text-xs">{row.last_event ?? "—"}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={7} className="text-center py-8 text-[var(--rs-accent)] font-light">
                  No shipments found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}
