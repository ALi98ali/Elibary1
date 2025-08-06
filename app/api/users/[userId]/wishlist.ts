import { NextRequest, NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"

// GET: Fetch wishlist for a user
export async function GET(req: NextRequest, { params }: { params: { userId: string } }) {
  try {
    const wishlist = await prisma.wishlist.findMany({
      where: { userId: params.userId },
      include: { book: true },
    })
    return NextResponse.json({ wishlist })
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch wishlist" }, { status: 500 })
  }
}

// POST: Add a book to wishlist
export async function POST(req: NextRequest, { params }: { params: { userId: string } }) {
  const body = await req.json()
  const { bookId } = body
  if (!bookId) return NextResponse.json({ error: "Missing bookId" }, { status: 400 })
  try {
    const entry = await prisma.wishlist.upsert({
      where: { userId_bookId: { userId: params.userId, bookId } },
      update: {},
      create: { userId: params.userId, bookId },
    })
    return NextResponse.json({ entry })
  } catch (error) {
    return NextResponse.json({ error: "Failed to add to wishlist" }, { status: 500 })
  }
}

// DELETE: Remove a book from wishlist
export async function DELETE(req: NextRequest, { params }: { params: { userId: string } }) {
  const body = await req.json()
  const { bookId } = body
  if (!bookId) return NextResponse.json({ error: "Missing bookId" }, { status: 400 })
  try {
    await prisma.wishlist.delete({
      where: { userId_bookId: { userId: params.userId, bookId } },
    })
    return NextResponse.json({ success: true })
  } catch (error) {
    return NextResponse.json({ error: "Failed to remove from wishlist" }, { status: 500 })
  }
}
