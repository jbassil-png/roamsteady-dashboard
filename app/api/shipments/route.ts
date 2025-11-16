import { NextResponse } from "next/server"
import { fetchRecentShipments } from "@/lib/fetchSupabaseData"
import { logError } from "@/lib/logger"

export async function GET() {
  try {
    const data = await fetchRecentShipments()

    return NextResponse.json({
      success: true,
      count: data?.length || 0,
      data,
      timestamp: new Date().toISOString(),
    })
  } catch (err) {
    logError("API:shipments", err)
    return NextResponse.json(
      {
        error: "Failed to fetch shipments",
        details: String(err),
      },
      { status: 500 },
    )
  }
}
