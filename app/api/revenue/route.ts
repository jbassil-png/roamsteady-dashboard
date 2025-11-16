import { NextResponse } from "next/server"
import { fetchRevenueDaily } from "@/lib/fetchSupabaseData"
import { logError } from "@/lib/logger"

export async function GET() {
  try {
    const data = await fetchRevenueDaily()

    return NextResponse.json({
      success: true,
      count: data?.length || 0,
      data,
      timestamp: new Date().toISOString(),
    })
  } catch (err) {
    logError("API:revenue", err)
    return NextResponse.json(
      {
        error: "Failed to fetch revenue",
        details: String(err),
      },
      { status: 500 },
    )
  }
}
