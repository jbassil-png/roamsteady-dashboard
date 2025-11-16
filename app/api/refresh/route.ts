import { NextResponse } from "next/server"
import { refreshMaterializedViews } from "@/lib/fetchSupabaseData"
import { logError } from "@/lib/logger"

export async function POST() {
  try {
    const result = await refreshMaterializedViews()

    if (result.success) {
      return NextResponse.json({ status: "✅ Data refreshed successfully" })
    } else {
      logError("API:refresh", result.message)
      return NextResponse.json({ status: `❌ ${result.message}` }, { status: 500 })
    }
  } catch (error) {
    logError("API:refresh", error)
    return NextResponse.json({ status: "❌ Refresh failed" }, { status: 500 })
  }
}
