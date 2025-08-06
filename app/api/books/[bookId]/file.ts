import { NextRequest, NextResponse } from "next/server"

export async function GET(req: NextRequest, { params }: { params: { bookId: string } }) {
  // TODO: Fetch book file URL from DB or storage
  return NextResponse.json({ url: "/public/sample-book.pdf" })
}
