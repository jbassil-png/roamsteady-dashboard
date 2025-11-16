import type { ReservationRow } from "@/types/dashboard"
import { SkeletonTable } from "./Skeleton"
import { ErrorState } from "./ErrorState"

interface ReservationsTableProps {
  data?: ReservationRow[]
  loading?: boolean
  error?: boolean
  onRetry?: () => void
}

export default function ReservationsTable({ data, loading, error, onRetry }: ReservationsTableProps) {
  if (loading) {
    return <SkeletonTable />
  }

  if (error) {
    return (
      <div className="bg-[var(--rs-card)] rounded-2xl p-8 shadow-sm">
        <h3 className="text-xl font-light text-[var(--rs-text)] mb-6">Recent Reservations</h3>
        <ErrorState message="Failed to load reservations" onRetry={onRetry} />
      </div>
    )
  }

  const hasData = Array.isArray(data) && data.length > 0

  return (
    <div className="bg-[var(--rs-card)] rounded-2xl p-8 shadow-sm">
      <h3 className="text-xl font-light text-[var(--rs-text)] mb-6">Recent Reservations</h3>
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-[var(--rs-accent)]/20">
              <th className="text-left py-3 px-4 font-light text-[var(--rs-accent)] text-sm">Customer</th>
              <th className="text-left py-3 px-4 font-light text-[var(--rs-accent)] text-sm">Unit</th>
              <th className="text-left py-3 px-4 font-light text-[var(--rs-accent)] text-sm">Start Date</th>
              <th className="text-left py-3 px-4 font-light text-[var(--rs-accent)] text-sm">Status</th>
              <th className="text-right py-3 px-4 font-light text-[var(--rs-accent)] text-sm">Amount</th>
            </tr>
          </thead>
          <tbody>
            {hasData ? (
              data.map((row) => (
                <tr key={row.id} className="border-b border-[var(--rs-accent)]/10">
                  <td className="py-3 px-4 font-light text-[var(--rs-text)]">{row.contact_name ?? "—"}</td>
                  <td className="py-3 px-4 font-light text-[var(--rs-text)]">
                    {row.destination ?? row.plan_type ?? "—"}
                  </td>
                  <td className="py-3 px-4 font-light text-[var(--rs-text)]">{row.start_date ?? "—"}</td>
                  <td className="py-3 px-4 font-light text-[var(--rs-text)]">{row.status ?? "—"}</td>
                  <td className="py-3 px-4 font-light text-[var(--rs-text)] text-right capitalize">
                    {row.plan_type ?? "—"}
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={5} className="text-center py-8 text-[var(--rs-accent)] font-light">
                  No reservations found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}
