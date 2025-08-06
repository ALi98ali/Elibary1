import { authRateLimiter, getClientIP } from '@/lib/rateLimit';
import { emailService } from '@/lib/notify';

export async function POST(req) {
  return new Response('Registration is not available', { status: 403 });
}

export async function PUT(req) {
  return new Response('Resend verification is not available', { status: 403 });
}
