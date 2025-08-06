import { NextRequest, NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"

// GET: Personalized book recommendations for a user
export async function GET(req: NextRequest, { params }: { params: { userId: string } }) {
  const page = Number(req.nextUrl.searchParams.get("page") || 1)
  const pageSize = Number(req.nextUrl.searchParams.get("pageSize") || 10)
  try {
    // 1. Get user's wishlist and rated books
    const wishlist = await prisma.wishlist.findMany({ where: { userId: params.userId } })
    const reviews = await prisma.review.findMany({ where: { userId: params.userId } })
    const wishlistBookIds = wishlist.map((w: { bookId: string }) => w.bookId)
    const ratedBookIds = reviews.map((r: { bookId: string }) => r.bookId)
    // 2. Find similar users (who have wishlisted or rated the same books)
    const similarUsers = await prisma.review.findMany({
      where: { bookId: { in: [...wishlistBookIds, ...ratedBookIds] }, userId: { not: params.userId } },
      select: { userId: true },
      distinct: ['userId'],
    })
    const similarUserIds = similarUsers.map((u: { userId: string }) => u.userId)
    // 3. Get books highly rated by similar users, not already in user's wishlist/rated
    const recommendedBooks = await prisma.review.findMany({
      where: {
        userId: { in: similarUserIds },
        rating: { gte: 4 },
        bookId: { notIn: [...wishlistBookIds, ...ratedBookIds] },
      },
      select: { bookId: true },
      distinct: ['bookId'],
    })
    const recommendedBookIds = recommendedBooks.map((r: { bookId: string }) => r.bookId)
    // 4. Get book details, fallback to popular books if none
    let books = []
    if (recommendedBookIds.length > 0) {
      books = await prisma.book.findMany({
        where: { id: { in: recommendedBookIds } },
        take: pageSize,
        skip: (page - 1) * pageSize,
      })
    } else {
      // Fallback: popular books by average rating
      books = await prisma.book.findMany({
        orderBy: { reviews: { _avg: { rating: "desc" } } },
        take: pageSize,
        skip: (page - 1) * pageSize,
      })
    }
    return NextResponse.json({ books })
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch recommendations" }, { status: 500 })
  }
}
