"use client"

import { Line, LineChart, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts"
import type { RevenueDataPoint } from "@/types/dashboard"
import { SkeletonChart } from "./Skeleton"
import { ErrorState } from "./ErrorState"

interface RevenueChartProps {
  data?: RevenueDataPoint[]
  loading?: boolean
  error?: boolean
  onRetry?: () => void
}

export default function RevenueChart({ data, loading, error, onRetry }: RevenueChartProps) {
  if (loading) {
    return <SkeletonChart />
  }

  if (error) {
    return (
      <div className="min-h-[220px] w-full overflow-hidden rounded-2xl bg-[var(--rs-card)] p-4 shadow-sm">
        <h3 className="text-xl font-light text-[var(--rs-text)] mb-6">Revenue Trend</h3>
        <ErrorState message="Failed to load revenue data" onRetry={onRetry} />
      </div>
    )
  }

  return (
    <figure className="min-h-[220px] w-full overflow-hidden rounded-2xl bg-[var(--rs-card)] p-4 shadow-sm">
      <figcaption className="text-xl font-light text-[var(--rs-text)] mb-6">Revenue Trend</figcaption>
      <div
        className="h-64"
        role="img"
        aria-label={`Revenue trend chart showing ${data?.length || 0} data points over time`}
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
                tickFormatter={(value) => `$${value}`}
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
                formatter={(value: number) => [`$${value.toFixed(2)}`, "Revenue"]}
              />
              <Line
                type="monotone"
                dataKey="amount"
                stroke="var(--rs-accent-dark)"
                strokeWidth={2}
                dot={{ fill: "var(--rs-accent-dark)", r: 4 }}
                activeDot={{ r: 6 }}
              />
            </LineChart>
          </ResponsiveContainer>
        ) : (
          <div className="h-full flex items-center justify-center text-[var(--rs-accent)] font-light">
            No revenue data available
          </div>
        )}
      </div>
      <p className="text-xs text-[var(--rs-accent)] mt-2">Revenue over the past 30 days (USD)</p>
    </figure>
  )
}
