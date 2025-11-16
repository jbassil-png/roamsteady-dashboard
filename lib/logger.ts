/**
 * Production-safe logging utility
 * Logs to console in development, ready for external monitoring in production
 */

type LogLevel = "error" | "warn" | "info" | "debug"

interface LogContext {
  context: string
  error?: unknown
  metadata?: Record<string, unknown>
}

/**
 * Log an error with context
 * In development: logs to console
 * In production: placeholder for Sentry/LogRocket/etc.
 */
export const logError = (context: string, error: unknown, metadata?: Record<string, unknown>) => {
  if (process.env.NODE_ENV === "development") {
    console.error(`[${context}]`, error, metadata || "")
  } else {
    // TODO: Send to Sentry, LogRocket, or other monitoring service
    // Example: Sentry.captureException(error, { tags: { context }, extra: metadata });
  }
}

/**
 * Log a warning with context
 */
export const logWarning = (context: string, message: string, metadata?: Record<string, unknown>) => {
  if (process.env.NODE_ENV === "development") {
    console.warn(`[${context}]`, message, metadata || "")
  } else {
    // TODO: Send to monitoring service
  }
}

/**
 * Log informational message (development only)
 */
export const logInfo = (context: string, message: string, metadata?: Record<string, unknown>) => {
  if (process.env.NODE_ENV === "development") {
    console.log(`[${context}]`, message, metadata || "")
  }
  // Intentionally not sent to production monitoring
}

/**
 * Generic log function with level support
 */
export const log = (
  level: LogLevel,
  context: string,
  message: string | unknown,
  metadata?: Record<string, unknown>,
) => {
  switch (level) {
    case "error":
      logError(context, message, metadata)
      break
    case "warn":
      logWarning(context, String(message), metadata)
      break
    case "info":
      logInfo(context, String(message), metadata)
      break
    case "debug":
      if (process.env.NODE_ENV === "development") {
        console.debug(`[${context}]`, message, metadata || "")
      }
      break
  }
}

/**
 * Helper to format API errors for consistent logging
 */
export const formatApiError = (endpoint: string, error: unknown): LogContext => {
  const errorMessage = error instanceof Error ? error.message : String(error)
  const errorStack = error instanceof Error ? error.stack : undefined

  return {
    context: `API:${endpoint}`,
    error: errorMessage,
    metadata: {
      stack: errorStack,
      timestamp: new Date().toISOString(),
      endpoint,
    },
  }
}
