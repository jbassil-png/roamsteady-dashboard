import { NextResponse } from "next/server"
import { supabase } from "@/lib/supabaseClient"
import { logError } from "@/lib/logger"

export async function GET() {
  try {
    const { data, error } = await supabase.from("v_kpis_overview").select("*").single()

    if (error) {
      logError("API:kpis", error, { details: error })
      return NextResponse.json({ error: error.message, details: error }, { status: 500 })
    }

    return NextResponse.json({
      success: true,
      data,
      timestamp: new Date().toISOString(),
    })
  } catch (err) {
    logError("API:kpis", err)
    return NextResponse.json({ error: "Failed to fetch KPIs", details: String(err) }, { status: 500 })
  }
}
