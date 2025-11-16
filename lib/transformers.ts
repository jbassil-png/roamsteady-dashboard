import type { RevenueDataPoint, OccupancyDataPoint, KpiData } from "@/types/dashboard"

/**
 * Safely convert a value to a number, returning 0 if null/undefined/invalid
 */
function safeNum(n?: number | null): number {
  return typeof n === "number" && !isNaN(n) ? n : 0
}

/**
 * Safely validate a date string
 */
function isValidDate(dateString?: string | null): boolean {
  if (!dateString) return false
  const timestamp = new Date(dateString).getTime()
  return !isNaN(timestamp)
}

/**
 * Transform raw Supabase revenue data into chart-ready format
 * Calculates net revenue (gross - refunds) and formats dates
 */
export function transformRevenueData(revenueRows: any[]): RevenueDataPoint[] {
  if (!revenueRows || revenueRows.length === 0) return []

  return revenueRows
    .filter((item) => isValidDate(item?.day))
    .map((item) => ({
      date: item.day,
      amount: safeNum(item.gross_usd) - safeNum(item.refunds_usd),
    }))
}

/**
 * Transform raw Supabase occupancy data into chart-ready format
 * Converts occupancy ratio (0-1) to percentage (0-100)
 */
export function transformOccupancyData(occupancyRows: any[]): OccupancyDataPoint[] {
  if (!occupancyRows || occupancyRows.length === 0) return []

  return occupancyRows
    .filter((item) => isValidDate(item?.day))
    .map((item) => ({
      date: item.day,
      occupancy_rate: safeNum(item.occupancy_ratio) * 100,
    }))
}

/**
 * Transform raw KPI overview data into display-ready KPI tiles
 * Formats numbers, percentages, and currency values
 */
export function transformKpiData(kpiOverview: any): KpiData[] {
  if (!kpiOverview) return []

  const revenue7d = safeNum(kpiOverview.revenue_7d)
  const revenue30d = safeNum(kpiOverview.revenue_30d)
  const avgRentalDays = safeNum(kpiOverview.avg_rental_days)
  const occupancyToday = safeNum(kpiOverview.occupancy_today)

  const devicesTotal = safeNum(kpiOverview.devices_total)
  const devicesOut = safeNum(kpiOverview.devices_out_today)
  const calculatedOccupancy = devicesTotal > 0 ? (devicesOut / devicesTotal) * 100 : 0

  return [
    {
      label: "Active Reservations",
      value: safeNum(kpiOverview.active_reservations),
    },
    {
      label: "Units Out",
      value: devicesOut,
    },
    {
      label: "Occupancy",
      value:
        calculatedOccupancy > 0
          ? `${calculatedOccupancy.toFixed(1)}%`
          : occupancyToday > 0
            ? `${occupancyToday}%`
            : undefined,
    },
    {
      label: "Revenue (7d)",
      value: revenue7d !== 0 ? `$${revenue7d.toFixed(2)}` : undefined,
    },
    {
      label: "Revenue (30d)",
      value: revenue30d !== 0 ? `$${revenue30d.toFixed(2)}` : undefined,
    },
    {
      label: "Avg Rental Days",
      value: avgRentalDays > 0 ? avgRentalDays.toFixed(1) : undefined,
    },
  ]
}

/**
 * Format a date string for display
 */
export function formatDate(dateString: string): string {
  if (!isValidDate(dateString)) return "Invalid Date"

  return new Date(dateString).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  })
}

/**
 * Format a number as currency (USD)
 */
export function formatCurrency(amount: number): string {
  return `$${safeNum(amount).toFixed(2)}`
}

/**
 * Format a decimal ratio as percentage
 */
export function formatPercentage(ratio: number, decimals = 1): string {
  return `${(safeNum(ratio) * 100).toFixed(decimals)}%`
}
