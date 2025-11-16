"use client"

interface ErrorStateProps {
  message?: string
  onRetry?: () => void
}

export function ErrorState({ message = "Failed to load data", onRetry }: ErrorStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-8 text-center" role="alert" aria-live="assertive">
      <svg
        className="w-12 h-12 text-[var(--rs-accent)]/40 mb-3"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
        aria-hidden="true"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
        />
      </svg>
      <p className="text-sm font-light text-[var(--rs-accent)] mb-3">{message}</p>
      {onRetry && (
        <button
          onClick={onRetry}
          className="px-4 py-2 text-xs font-light text-[var(--rs-accent)] border border-[var(--rs-accent)]/30 rounded-lg hover:bg-[var(--rs-accent)]/5 transition-colors"
          aria-label="Retry loading data"
        >
          Try Again
        </button>
      )}
    </div>
  )
}
