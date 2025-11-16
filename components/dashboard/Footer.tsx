interface FooterProps {
  lastRefresh?: string
}

export default function Footer({ lastRefresh }: FooterProps) {
  const timestamp = lastRefresh
    ? new Date(lastRefresh).toLocaleString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      })
    : "—"

  return (
    <footer className="text-center py-6">
      <p className="text-sm font-light text-[var(--rs-accent)]">Last refreshed: {timestamp}</p>
    </footer>
  )
}
