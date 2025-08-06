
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

export async function GET(req: NextRequest) {
  const user = await requireAuth();
  if (!user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  try {
    const books = await prisma.book.findMany();
    return NextResponse.json({ books }, { status: 200 });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch books' }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  const user = await requireAuth();
  if (!user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  try {
    const { title, author, price, category, image, releaseStatus } = await req.json();
    if (!title || !author || !price || !category) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }
    const book = await prisma.book.create({
      data: { title, author, price, category, image, releaseStatus },
    });
    return NextResponse.json({ book }, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to add book' }, { status: 500 });
  }
}
