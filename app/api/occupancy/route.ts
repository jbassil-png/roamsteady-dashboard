import { NextResponse } from "next/server"
import { fetchOccupancyDaily } from "@/lib/fetchSupabaseData"
import { logError } from "@/lib/logger"

export async function GET() {
  try {
    const data = await fetchOccupancyDaily()

    return NextResponse.json({
      success: true,
      count: data?.length || 0,
      data,
      timestamp: new Date().toISOString(),
    })
  } catch (err) {
    logError("API:occupancy", err)
    return NextResponse.json(
      {
        error: "Failed to fetch occupancy",
        details: String(err),
      },
      { status: 500 },
    )
  }
}
