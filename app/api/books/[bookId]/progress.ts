import { NextRequest, NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"

export async function GET(req: NextRequest, { params }: { params: { bookId: string } }) {
  const userId = req.nextUrl.searchParams.get("userId")
  if (!userId) return NextResponse.json({ error: "Missing userId" }, { status: 400 })
  try {
    const progress = await prisma.readingProgress.findFirst({
      where: { bookId: params.bookId, userId },
    })
    return NextResponse.json({ page: progress?.page || 1 })
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch progress" }, { status: 500 })
  }
}

export async function POST(req: NextRequest, { params }: { params: { bookId: string } }) {
  const body = await req.json()
  const { userId, page } = body
  if (!userId || typeof page !== "number") return NextResponse.json({ error: "Missing userId or page" }, { status: 400 })
  try {
    await prisma.readingProgress.upsert({
      where: { userId_bookId: { userId, bookId: params.bookId } },
      update: { page },
      create: { userId, bookId: params.bookId, page },
    })
    return NextResponse.json({ success: true })
  } catch (error) {
    return NextResponse.json({ error: "Failed to save progress" }, { status: 500 })
  }
}
