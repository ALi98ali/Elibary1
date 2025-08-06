import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import crypto from 'crypto';

const CLERK_WEBHOOK_SECRET = process.env.CLERK_WEBHOOK_SECRET!;

function verifySignature(req: NextRequest, rawBody: string) {
  const signature = req.headers.get('clerk-signature');
  const expected = crypto
    .createHmac('sha256', CLERK_WEBHOOK_SECRET)
    .update(rawBody)
    .digest('hex');
  return signature === expected;
}

export async function POST(req: NextRequest) {
  const rawBody = await req.text();
  if (!verifySignature(req, rawBody)) {
    return NextResponse.json({ error: 'Invalid signature' }, { status: 401 });
  }

  const event = JSON.parse(rawBody);
  if (event.type === 'user.created' || event.type === 'user.updated') {
    const user = event.data;
    await prisma.user.upsert({
      where: { clerkId: user.id },
      update: {
        email: user.email_addresses[0]?.email_address,
        firstName: user.first_name,
        lastName: user.last_name,
        imageUrl: user.image_url,
      },
      create: {
        clerkId: user.id,
        email: user.email_addresses[0]?.email_address,
        firstName: user.first_name,
        lastName: user.last_name,
        imageUrl: user.image_url,
      },
    });
  }

  return NextResponse.json({ success: true });
}
