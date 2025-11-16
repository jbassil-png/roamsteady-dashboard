"use client"

import { Line, LineChart, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts"
import type { OccupancyDataPoint } from "@/types/dashboard"
import { SkeletonChart } from "./Skeleton"
import { ErrorState } from "./ErrorState"

interface OccupancyChartProps {
  data?: OccupancyDataPoint[]
  loading?: boolean
  error?: boolean
  onRetry?: () => void
}

export default function OccupancyChart({ data, loading, error, onRetry }: OccupancyChartProps) {
  if (loading) {
    return <SkeletonChart />
  }

  if (error) {
    return (
      <div className="min-h-[220px] w-full overflow-hidden rounded-2xl bg-[var(--rs-card)] p-4 shadow-sm">
        <h3 className="text-xl font-light text-[var(--rs-text)] mb-6">Occupancy Rate</h3>
        <ErrorState message="Failed to load occupancy data" onRetry={onRetry} />
      </div>
    )
  }

  return (
    <figure className="min-h-[220px] w-full overflow-hidden rounded-2xl bg-[var(--rs-card)] p-4 shadow-sm">
      <figcaption className="text-xl font-light text-[var(--rs-text)] mb-6">Occupancy Rate</figcaption>
      <div
        className="h-64"
        role="img"
        aria-label={`Occupancy rate chart showing ${data?.length || 0} data points over time`}
      >
        {Array.isArray(data) && data.length > 0 ? (
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={data} margin={{ top: 5, right: 20, left: 10, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(66, 98, 140, 0.2)" />
              <XAxis
                dataKey="date"
                stroke="var(--rs-accent)"
                style={{ fontSize: "12px", fontWeight: 300 }}
                tickFormatter={(value) =>
                  new Date(value).toLocaleDateString("en-US", { month: "short", day: "numeric" })
                }
              />
              <YAxis
                stroke="var(--rs-accent)"
                style={{ fontSize: "12px", fontWeight: 300 }}
                tickFormatter={(value) => `${value}%`}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: "var(--rs-card)",
                  border: "1px solid var(--rs-accent)",
                  borderRadius: "8px",
                  fontWeight: 300,
                }}
                labelFormatter={(value) =>
                  new Date(value).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })
                }
                formatter={(value: number) => [`${value.toFixed(1)}%`, "Occupancy"]}
              />
              <Line
                type="monotone"
                dataKey="occupancy_rate"
                stroke="var(--rs-accent)"
                strokeWidth={2}
                dot={{ fill: "var(--rs-accent)", r: 4 }}
                activeDot={{ r: 6 }}
              />
            </LineChart>
          </ResponsiveContainer>
        ) : (
          <div className="h-full flex items-center justify-center text-[var(--rs-accent)] font-light">
            No occupancy data available
          </div>
        )}
      </div>
      <p className="text-xs text-[var(--rs-accent)] mt-2">Device occupancy rate percentage over time</p>
    </figure>
  )
}
