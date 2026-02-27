import { RateLimiterMemory } from 'rate-limiter-flexible';

const rateLimiter = new RateLimiterMemory({
  points: parseInt(process.env.RATE_LIMIT_MAX || '2'),
  duration: parseInt(process.env.RATE_LIMIT_WINDOW_MS || '600000') / 1000,
});

export async function checkRateLimit(identifier: string): Promise<boolean> {
  try {
    await rateLimiter.consume(identifier);
    return true;
  } catch (error) {
    return false;
  }
}

export function getRateLimitInfo() {
  return {
    maxRequests: parseInt(process.env.RATE_LIMIT_MAX || '2'),
    windowMs: parseInt(process.env.RATE_LIMIT_WINDOW_MS || '600000'),
  };
}
