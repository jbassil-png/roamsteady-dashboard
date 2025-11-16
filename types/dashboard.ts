// Type definitions for all dashboard data structures

export interface KpiData {
  label: string
  value?: number | string
  loading?: boolean
}

export interface ReservationRow {
  id: string
  user_id?: string
  plan_type: "standard" | "premium" | "unlimited" | null
  destination: string
  start_date: string
  end_date: string
  status: "pending" | "confirmed" | "active" | "completed" | "cancelled"
  contact_name: string
  contact_email: string
  contact_phone?: string | null
  notes?: string | null
  created_at: string
  updated_at: string
}

export interface ShipmentRow {
  id: string
  reservation_id: string
  direction: string
  carrier: string
  tracking_number: string
  status: string
  shippo_object_id?: string | null
  label_url?: string | null
  last_event?: string | null
  last_event_at?: string | null
  created_at: string
  updated_at: string
}

export interface PaymentRow {
  id: string
  reservation_id: string
  amount_cents: number
  currency: string
  status: string
  captured_at?: string | null
  created_at: string
  updated_at: string
}

export interface KPIOverview {
  revenue_7d: number
  revenue_30d: number
  active_reservations: number
  devices_total: number
  occupancy_rate_7d: number
}

export interface RevenueDataPoint {
  date: string
  amount: number
}

export interface OccupancyDataPoint {
  date: string
  occupancy_rate: number // percentage 0-100
}

export type DateFilter = "today" | "7days" | "30days"
