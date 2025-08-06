import { NextRequest, NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"

export async function GET(req: NextRequest, { params }: { params: { bookId: string } }) {
  const userId = req.nextUrl.searchParams.get("userId")
  if (!userId) return NextResponse.json({ error: "Missing userId" }, { status: 400 })
  try {
    const highlights = await prisma.highlight.findMany({
      where: { bookId: params.bookId, userId },
      orderBy: { page: "asc" },
    })
    return NextResponse.json(highlights)
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch highlights" }, { status: 500 })
  }
}

export async function POST(req: NextRequest, { params }: { params: { bookId: string } }) {
  const body = await req.json()
  const { userId, page, text } = body
  if (!userId || typeof page !== "number" || !text) return NextResponse.json({ error: "Missing data" }, { status: 400 })
  try {
    await prisma.highlight.create({
      data: { userId, bookId: params.bookId, page, text },
    })
    return NextResponse.json({ success: true })
  } catch (error) {
    return NextResponse.json({ error: "Failed to save highlight" }, { status: 500 })
  }
}
