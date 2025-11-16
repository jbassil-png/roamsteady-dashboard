export function SkeletonBox({ height = "h-8", width = "w-full" }: { height?: string; width?: string }) {
  return (
    <div
      className={`${height} ${width} bg-[var(--rs-accent)]/10 rounded animate-pulse`}
      aria-busy="true"
      aria-label="Loading content"
    />
  )
}

export function SkeletonText({ width = "w-24" }: { width?: string }) {
  return (
    <div
      className={`h-4 ${width} bg-[var(--rs-accent)]/10 rounded animate-pulse`}
      aria-busy="true"
      aria-label="Loading text"
    />
  )
}

export function SkeletonChart() {
  return (
    <div className="bg-[var(--rs-card)] rounded-2xl p-8 shadow-sm" aria-busy="true" aria-label="Loading chart">
      <SkeletonText width="w-32" />
      <div className="h-64 mt-6 flex flex-col justify-end gap-2">
        {[60, 80, 45, 70, 55, 85, 65].map((height, i) => (
          <div key={i} className="flex items-end gap-2">
            <div
              className="bg-[var(--rs-accent)]/10 rounded-t animate-pulse"
              style={{ height: `${height}%`, width: "100%" }}
            />
          </div>
        ))}
      </div>
    </div>
  )
}

export function SkeletonTable() {
  return (
    <div className="bg-[var(--rs-card)] rounded-2xl p-8 shadow-sm" aria-busy="true" aria-label="Loading table">
      <SkeletonText width="w-40" />
      <div className="mt-6 space-y-3">
        {[1, 2, 3, 4, 5].map((row) => (
          <div key={row} className="flex gap-4">
            <SkeletonText width="w-24" />
            <SkeletonText width="w-32" />
            <SkeletonText width="w-20" />
            <SkeletonText width="w-16" />
          </div>
        ))}
      </div>
    </div>
  )
}
