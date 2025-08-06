import { NextRequest, NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"

export async function GET(req: NextRequest, { params }: { params: { bookId: string } }) {
  try {
    const contents = await prisma.bookContent.findMany({
      where: { bookId: params.bookId },
      orderBy: { page: "asc" },
    })
    const pages = contents.map((c: { text: string }) => c.text)
    return NextResponse.json({ pages })
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch book content" }, { status: 500 })
  }
}
