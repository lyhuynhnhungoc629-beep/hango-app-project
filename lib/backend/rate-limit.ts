interface BucketEntry {
  timestamps: number[]
}

const buckets = new Map<string, BucketEntry>()

/**
 * Simple in-memory sliding-window rate limiter per caller key (UID or IP).
 */
export function checkRateLimit(
  key: string,
  maxRequests = 25,
  windowMs = 60_000,
): { allowed: boolean; remaining: number; retryAfterSeconds: number } {
  const now = Date.now()
  const cutoff = now - windowMs
  const existing = buckets.get(key)
  const recent = existing ? existing.timestamps.filter((t) => t > cutoff) : []

  if (recent.length >= maxRequests) {
    const oldest = recent[0] ?? now
    const retryAfterSeconds = Math.max(1, Math.ceil((oldest + windowMs - now) / 1000))
    buckets.set(key, { timestamps: recent })
    return { allowed: false, remaining: 0, retryAfterSeconds }
  }

  recent.push(now)
  buckets.set(key, { timestamps: recent })

  // Periodically prune stale buckets to keep memory bounded
  if (buckets.size > 2000) {
    for (const [k, v] of buckets.entries()) {
      if (v.timestamps.length === 0 || v.timestamps[v.timestamps.length - 1] <= cutoff) {
        buckets.delete(k)
      }
    }
  }

  return {
    allowed: true,
    remaining: Math.max(0, maxRequests - recent.length),
    retryAfterSeconds: 0,
  }
}

export function getClientRateLimitKey(request: Request, uid?: string | null): string {
  if (uid) return `uid:${uid}`
  const forwarded = request.headers.get('x-forwarded-for') || ''
  const ip = forwarded.split(',')[0]?.trim() || request.headers.get('x-real-ip') || 'anonymous'
  return `ip:${ip}`
}
