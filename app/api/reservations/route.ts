import { NextResponse } from "next/server"
import { fetchRecentReservations } from "@/lib/fetchSupabaseData"
import { logError } from "@/lib/logger"

export async function GET() {
  try {
    const data = await fetchRecentReservations()

    return NextResponse.json({
      success: true,
      count: data?.length || 0,
      data,
      timestamp: new Date().toISOString(),
    })
  } catch (err) {
    logError("API:reservations", err)
    return NextResponse.json(
      {
        error: "Failed to fetch reservations",
        details: String(err),
      },
      { status: 500 },
    )
  }
}
