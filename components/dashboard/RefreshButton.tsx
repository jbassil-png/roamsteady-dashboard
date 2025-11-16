"use client"
import { useState } from "react"

interface RefreshButtonProps {
  onRefresh?: () => Promise<void>
}

export function RefreshButton({ onRefresh }: RefreshButtonProps) {
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState("")

  const handleRefresh = async () => {
    setLoading(true)
    setMessage("")
    try {
      const res = await fetch("/api/refresh", { method: "POST" })
      const json = await res.json()

      if (res.ok) {
        if (onRefresh) {
          await onRefresh()
        }
        setMessage("✅ Data refreshed")
      } else {
        setMessage("❌ Refresh failed")
      }
    } catch (err) {
      setMessage("❌ Refresh failed")
    } finally {
      setLoading(false)
      // Clear message after 3 seconds
      setTimeout(() => setMessage(""), 3000)
    }
  }

  return (
    <div className="flex items-center gap-2">
      <button
        onClick={handleRefresh}
        disabled={loading}
        className="px-3 py-2 text-sm font-light bg-[var(--rs-accent)] text-white rounded-lg hover:bg-[var(--rs-accent)]/80 disabled:opacity-50 transition-colors"
        aria-label={loading ? "Refreshing data" : "Refresh dashboard data"}
        aria-busy={loading}
      >
        {loading ? (
          <span className="flex items-center gap-2">
            <svg
              className="animate-spin h-4 w-4"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path
                className="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
              ></path>
            </svg>
            Refreshing...
          </span>
        ) : (
          "Refresh Data"
        )}
      </button>
      {message && (
        <span className="text-sm text-white/70" role="status" aria-live="polite">
          {message}
        </span>
      )}
    </div>
  )
}
