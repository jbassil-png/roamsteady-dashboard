import type { DateFilter } from "@/types/dashboard"
import { RefreshButton } from "./RefreshButton"

interface HeaderProps {
  activeFilter?: DateFilter
  onRefresh?: () => Promise<void>
}

export default function Header({ activeFilter = "7days", onRefresh }: HeaderProps) {
  const filters: { label: string; value: DateFilter }[] = [
    { label: "Today", value: "today" },
    { label: "7 Days", value: "7days" },
    { label: "30 Days", value: "30days" },
  ]

  return (
    <header className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 lg:gap-0">
      <h1 className="text-2xl sm:text-3xl lg:text-4xl font-light text-white">Roam Steady Dashboard</h1>
      <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 sm:gap-4 w-full lg:w-auto">
        <RefreshButton onRefresh={onRefresh} />
        <div className="flex flex-wrap gap-2 sm:gap-3 justify-end sm:justify-between">
          {filters.map((filter) => (
            <button
              key={filter.value}
              className={`w-24 sm:w-28 px-4 sm:px-6 py-2 rounded-lg text-xs sm:text-sm font-light transition-colors ${
                activeFilter === filter.value ? "bg-[var(--rs-accent)] text-white" : "bg-white text-[var(--rs-accent)]"
              }`}
            >
              {filter.label}
            </button>
          ))}
        </div>
      </div>
    </header>
  )
}
