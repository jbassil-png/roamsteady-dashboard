import { supabase } from "./supabaseClient"

// --- KPIs Overview ---
export async function fetchKpis() {
  const { data, error } = await supabase.from("v_kpis_overview").select("*").single()
  if (error) {
    return null
  }
  return data
}

// --- Revenue (Materialized View) ---
export async function fetchRevenueDaily() {
  const { data, error } = await supabase.from("mv_revenue_daily").select("*").order("day", { ascending: true })
  if (error) {
    return []
  }
  return data || []
}

// --- Occupancy (Materialized View) ---
export async function fetchOccupancyDaily() {
  const { data, error } = await supabase.from("mv_occupancy_daily").select("*").order("day", { ascending: true })
  if (error) {
    return []
  }
  return data || []
}

// --- Reservations ---
export async function fetchRecentReservations() {
  const { data, error } = await supabase
    .from("reservations")
    .select("*")
    .order("start_date", { ascending: false })
    .limit(10)
  if (error) {
    return []
  }
  return data || []
}

export async function fetchRecentShipments() {
  const { data, error } = await supabase
    .from("shipments")
    .select("id, reservation_id, direction, carrier, tracking_number, status, last_event, last_event_at, created_at")
    .order("created_at", { ascending: false })
    .limit(10)
  if (error) {
    return []
  }
  return data || []
}

// --- Refresh Function ---
export async function refreshMaterializedViews() {
  const { error } = await supabase.rpc("refresh_materialized_views")
  if (error) {
    return { success: false, message: error.message }
  }
  return { success: true, message: "Materialized views refreshed successfully." }
}
