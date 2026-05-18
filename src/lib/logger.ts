export function devWarn(message: string, ...args: unknown[]) {
  if (process.env.NODE_ENV !== "production") {
    console.warn(`[dev] ${message}`, ...args);
  }
}

export function devLog(message: string, ...args: unknown[]) {
  if (process.env.NODE_ENV !== "production") {
    console.log(`[dev] ${message}`, ...args);
  }
}