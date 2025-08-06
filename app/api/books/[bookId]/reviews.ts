import { NextRequest, NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"

// GET: Fetch all reviews for a book
export async function GET(req: NextRequest, { params }: { params: { bookId: string } }) {
  try {
    const reviews = await prisma.review.findMany({
      where: { bookId: params.bookId },
      orderBy: { createdAt: "desc" },
    })
    return NextResponse.json({ reviews })
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch reviews" }, { status: 500 })
  }
}

// POST: Submit a review for a book
export async function POST(req: NextRequest, { params }: { params: { bookId: string } }) {
  const body = await req.json()
  const { userId, rating, text } = body
  if (!userId || typeof rating !== "number" || !text) {
    return NextResponse.json({ error: "Missing data" }, { status: 400 })
  }
  try {
    const review = await prisma.review.create({
      data: {
        userId,
        bookId: params.bookId,
        rating,
        text,
      },
    })
    return NextResponse.json({ review })
  } catch (error) {
    return NextResponse.json({ error: "Failed to submit review" }, { status: 500 })
  }
}
