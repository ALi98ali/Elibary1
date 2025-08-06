interface RateLimitStore {
  [key: string]: {
    count: number
    resetTime: number
  }
}

class RateLimiter {
  private store: RateLimitStore = {}
  private readonly windowMs: number
  private readonly maxRequests: number

  constructor(windowMs: number = 60000, maxRequests: number = 5) {
    this.windowMs = windowMs
    this.maxRequests = maxRequests
  }

  isRateLimited(identifier: string): boolean {
    const now = Date.now()
    const record = this.store[identifier]

    if (!record || now > record.resetTime) {
      // First request or window expired
      this.store[identifier] = {
        count: 1,
        resetTime: now + this.windowMs
      }
      return false
    }

    if (record.count >= this.maxRequests) {
      return true
    }

    record.count++
    return false
  }

  getRemainingTime(identifier: string): number {
    const record = this.store[identifier]
    if (!record) return 0
    
    const remaining = record.resetTime - Date.now()
    return Math.max(0, remaining)
  }

  // Clean up expired entries
  cleanup(): void {
    const now = Date.now()
    Object.keys(this.store).forEach(key => {
      if (this.store[key].resetTime < now) {
        delete this.store[key]
      }
    })
  }
}

// Create instances for different rate limits
export const authRateLimiter = new RateLimiter(60000, 5) // 5 requests per minute for auth
export const generalRateLimiter = new RateLimiter(60000, 100) // 100 requests per minute for general endpoints

// Utility function to get client IP
export function getClientIP(request: Request): string {
  const forwarded = request.headers.get('x-forwarded-for')
  const realIP = request.headers.get('x-real-ip')
  const cfConnectingIP = request.headers.get('cf-connecting-ip')
  
  return forwarded?.split(',')[0] || realIP || cfConnectingIP || 'unknown'
}

// Rate limiting middleware for API routes
export function withRateLimit(
  rateLimiter: RateLimiter,
  handler: (req: Request) => Promise<Response>
) {
  return async (req: Request): Promise<Response> => {
    const identifier = getClientIP(req)
    
    if (rateLimiter.isRateLimited(identifier)) {
      const remainingTime = rateLimiter.getRemainingTime(identifier)
      return new Response(
        JSON.stringify({
          error: 'Too many requests',
          retryAfter: Math.ceil(remainingTime / 1000)
        }),
        {
          status: 429,
          headers: {
            'Content-Type': 'application/json',
            'Retry-After': Math.ceil(remainingTime / 1000).toString()
          }
        }
      )
    }

    return handler(req)
  }
}

// Cleanup expired entries every 5 minutes
setInterval(() => {
  authRateLimiter.cleanup()
  generalRateLimiter.cleanup()
}, 5 * 60 * 1000) 