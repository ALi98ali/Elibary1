import { NextRequest, NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"

// GET: Fetch comprehensive analytics data
export async function GET(req: NextRequest) {
  try {
    const [
      userStats,
      bookStats,
      revenueStats,
      engagementStats,
      topBooks,
      recentActivity
    ] = await Promise.all([
      // User Statistics
      prisma.$transaction([
        prisma.user.count(),
        prisma.user.count({ where: { createdAt: { gte: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000) } }),
        prisma.user.count({ where: { orders: { some: {} } } })
      ]),
      
      // Book Statistics
      prisma.$transaction([
        prisma.book.count(),
        prisma.readingProgress.groupBy({ by: ['bookId'], _count: true }),
        prisma.review.groupBy({ by: ['bookId'], _avg: { rating: true } })
      ]),
      
      // Revenue Statistics
      prisma.$transaction([
        prisma.order.aggregate({ _sum: { total: true } }),
        prisma.order.groupBy({
          by: ['status'],
          _count: true,
          _sum: { total: true }
        })
      ]),
      
      // Engagement Statistics
      prisma.$transaction([
        prisma.readingProgress.count(),
        prisma.highlight.count(),
        prisma.note.count(),
        prisma.review.count()
      ]),
      
      // Top Performing Books
      prisma.book.findMany({
        take: 10,
        include: {
          _count: {
            select: {
              orders: true,
              readingProgress: true,
              reviews: true
            }
          },
          reviews: {
            select: {
              rating: true
            }
          }
        },
        orderBy: {
          orders: {
            _count: 'desc'
          }
        }
      }),
      
      // Recent Activity (last 50 actions)
      prisma.$transaction([
        prisma.order.findMany({
          take: 50,
          orderBy: { createdAt: 'desc' },
          include: { user: true }
        }),
        prisma.review.findMany({
          take: 50,
          orderBy: { createdAt: 'desc' },
          include: { user: true, book: true }
        }),
        prisma.readingProgress.findMany({
          take: 50,
          orderBy: { updatedAt: 'desc' },
          include: { user: true, book: true }
        })
      ])
    ])

    // Process and format the data
    const analytics = {
      users: {
        total: userStats[0],
        newLastWeek: userStats[1],
        activeUsers: userStats[2],
      },
      books: {
        total: bookStats[0],
        reads: bookStats[1].reduce((acc, curr) => acc + curr._count, 0),
        averageRating: bookStats[2].reduce((acc, curr) => acc + (curr._avg.rating || 0), 0) / bookStats[2].length
      },
      revenue: {
        total: revenueStats[0]._sum.total || 0,
        byStatus: revenueStats[1].reduce((acc, curr) => ({
          ...acc,
          [curr.status]: {
            count: curr._count,
            total: curr._sum.total
          }
        }), {})
      },
      engagement: {
        totalReads: engagementStats[0],
        totalHighlights: engagementStats[1],
        totalNotes: engagementStats[2],
        totalReviews: engagementStats[3],
      },
      topBooks: topBooks.map(book => ({
        id: book.id,
        title: book.title,
        author: book.author,
        reads: book._count.readingProgress,
        orders: book._count.orders,
        reviews: book._count.reviews,
        averageRating: book.reviews.reduce((acc, curr) => acc + curr.rating, 0) / book.reviews.length || 0
      })),
      recentActivity: [
        ...recentActivity[0].map(order => ({
          type: 'order',
          timestamp: order.createdAt,
          user: { id: order.user.id, name: order.user.name },
          data: { total: order.total, status: order.status }
        })),
        ...recentActivity[1].map(review => ({
          type: 'review',
          timestamp: review.createdAt,
          user: { id: review.user.id, name: review.user.name },
          data: { bookTitle: review.book.title, rating: review.rating }
        })),
        ...recentActivity[2].map(progress => ({
          type: 'reading',
          timestamp: progress.updatedAt,
          user: { id: progress.user.id, name: progress.user.name },
          data: { bookTitle: progress.book.title, page: progress.page }
        }))
      ].sort((a, b) => b.timestamp.getTime() - a.timestamp.getTime()).slice(0, 50)
    }

    return NextResponse.json(analytics)
  } catch (error) {
    console.error('Analytics Error:', error)
    return NextResponse.json({ error: "Failed to fetch analytics" }, { status: 500 })
  }
}
