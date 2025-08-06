import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { currentUser } from '@clerk/nextjs/server';

// Helper function to get Clerk user
async function getClerkUser() {
  const user = await currentUser();
  if (!user) return null;
  return { id: user.id };
}

// GET - Fetch user's wishlist
export async function GET(request: NextRequest) {
  try {
    const user = await getClerkUser();
    if (!user) {
      return NextResponse.json(
        { error: 'Unauthorized. Please log in.' },
        { status: 401 }
      );
    }

    const wishlistItems = await prisma.wishlistItem.findMany({
      where: { userId: user.id },
      include: {
        book: {
          select: {
            id: true,
            title: true,
            author: true,
            price: true,
            category: true,
            image: true,
            releaseStatus: true,
          }
        }
      },
      orderBy: { createdAt: 'desc' }
    });

    return NextResponse.json({ wishlistItems }, { status: 200 });
  } catch (error) {
    console.error('Error fetching wishlist:', error);
    return NextResponse.json(
      { error: 'Failed to fetch wishlist' },
      { status: 500 }
    );
  }
}

// POST - Add book to wishlist
export async function POST(request: NextRequest) {
  try {
    const user = await getClerkUser();
    if (!user) {
      return NextResponse.json(
        { error: 'Unauthorized. Please log in to add items to your wishlist.' },
        { status: 401 }
      );
    }

    const { bookId } = await request.json();

    if (!bookId) {
      return NextResponse.json(
        { error: 'Book ID is required' },
        { status: 400 }
      );
    }

    // Check if book exists
    const book = await prisma.book.findUnique({
      where: { id: bookId }
    });

    if (!book) {
      return NextResponse.json(
        { error: 'Book not found' },
        { status: 404 }
      );
    }

    // Check if already in wishlist
    const existingItem = await prisma.wishlistItem.findUnique({
      where: {
        userId_bookId: {
          userId: user.id,
          bookId: bookId
        }
      }
    });

    if (existingItem) {
      return NextResponse.json(
        { error: 'Book is already in your wishlist' },
        { status: 400 }
      );
    }

    // Add to wishlist
    const wishlistItem = await prisma.wishlistItem.create({
      data: {
        userId: user.id,
        bookId: bookId,
      },
      include: {
        book: {
          select: {
            id: true,
            title: true,
            author: true,
            price: true,
            category: true,
            image: true,
            releaseStatus: true,
          }
        }
      }
    });

    return NextResponse.json(
      { 
        message: 'Book added to wishlist successfully',
        wishlistItem 
      },
      { status: 201 }
    );
  } catch (error) {
    console.error('Error adding to wishlist:', error);
    return NextResponse.json(
      { error: 'Failed to add book to wishlist' },
      { status: 500 }
    );
  }
}

// DELETE - Remove book from wishlist
export async function DELETE(request: NextRequest) {
  try {
    const user = await getClerkUser();
    if (!user) {
      return NextResponse.json(
        { error: 'Unauthorized. Please log in.' },
        { status: 401 }
      );
    }

    const { searchParams } = new URL(request.url);
    const bookId = searchParams.get('bookId');

    if (!bookId) {
      return NextResponse.json(
        { error: 'Book ID is required' },
        { status: 400 }
      );
    }

    // Find and delete the wishlist item
    const deletedItem = await prisma.wishlistItem.deleteMany({
      where: {
        userId: user.id,
        bookId: bookId,
      }
    });

    if (deletedItem.count === 0) {
      return NextResponse.json(
        { error: 'Book not found in wishlist' },
        { status: 404 }
      );
    }

    return NextResponse.json(
      { message: 'Book removed from wishlist successfully' },
      { status: 200 }
    );
  } catch (error) {
    console.error('Error removing from wishlist:', error);
    return NextResponse.json(
      { error: 'Failed to remove book from wishlist' },
      { status: 500 }
    );
  }
}