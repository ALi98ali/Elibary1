
import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { currentUser } from '@clerk/nextjs/server';

async function requireAuth() {
  const user = await currentUser();
  if (!user) {
    return null;
  }
  return user;
}

export async function DELETE(req: NextRequest, { params }: { params: { id: string } }) {
  const user = await requireAuth();
  if (!user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  try {
    const { id } = params;
    await prisma.book.delete({ where: { id } });
    return NextResponse.json({ message: 'Book deleted' }, { status: 200 });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to delete book' }, { status: 500 });
  }
}

export async function PATCH(req: NextRequest, { params }: { params: { id: string } }) {
  const user = await requireAuth();
  if (!user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  try {
    const { id } = params;
    const { title, author, price, category, image, releaseStatus } = await req.json();
    const book = await prisma.book.update({
      where: { id },
      data: { title, author, price, category, image, releaseStatus },
    });
    return NextResponse.json({ book }, { status: 200 });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to update book' }, { status: 500 });
  }
}
