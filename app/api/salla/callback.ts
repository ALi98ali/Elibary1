import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import crypto from 'crypto';
import { sendPaymentNotification } from '@/lib/notify';

export async function GET(req: NextRequest) {
  // Get signature from Salla (header name may vary, check Salla docs)
  const signature = req.headers.get('x-salla-signature');
  // Parse query params from Salla callback
  const { searchParams } = new URL(req.url);
  const paymentStatus = searchParams.get('payment_status');
  const orderId = searchParams.get('order_id');
  const transactionId = searchParams.get('transaction_id');

  // Recreate signature using your Salla client secret and query string
  const payload = req.url.split('?')[1] || '';
  const expectedSignature = crypto
    .createHmac('sha256', process.env.SALLA_CLIENT_SECRET!)
    .update(payload)
    .digest('hex');

  if (!signature || signature !== expectedSignature) {
    return NextResponse.json({ error: 'Invalid signature' }, { status: 401 });
  }

  // TODO: Verify the callback signature for security (see Salla docs)

  // Update your database order status here
  try {
    if (orderId) {
      const order = await prisma.order.update({
        where: { id: orderId },
        data: { status: paymentStatus || undefined, transactionId: transactionId || undefined },
      });
      // Send notification to user
      if (order && order.userId) {
        const user = await prisma.user.findUnique({ where: { id: order.userId } });
        if (user?.email) {
          await sendPaymentNotification({
            to: user.email,
            subject: `Payment ${paymentStatus === 'paid' ? 'Success' : 'Update'}`,
            text: `Your payment for order ${orderId} is now: ${paymentStatus}`,
          });
        }
      }
    }
  } catch (error) {
    return NextResponse.json({ error: 'Failed to update order', details: String(error) }, { status: 500 });
  }

  // Respond to Salla
  return NextResponse.json({ message: 'Callback received', paymentStatus, orderId, transactionId }, { status: 200 });
}
