import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { verify } from 'jsonwebtoken';

// Helper function to verify admin access
async function verifyAdmin(request: NextRequest) {
  const token = request.cookies.get('session-token')?.value;
  
  if (!token) {
    return null;
  }

  try {
    const decoded = verify(token, process.env.NEXTAUTH_SECRET!) as { userId: string };
    
    const session = await prisma.session.findFirst({
      where: {
        token,
        expires: { gt: new Date() },
      },
      include: { user: true },
    });

    if (!session || session.user.role !== 'ADMIN') {
      return null;
    }

    return session.user;
  } catch (error) {
    return null;
  }
}

// GET - Fetch all strategic studies
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const status = searchParams.get('status');
    const category = searchParams.get('category');
    const featured = searchParams.get('featured');

    const where: any = {};
    
    if (status) {
      where.status = status.toUpperCase();
    }
    
    if (category) {
      where.category = category.toUpperCase();
    }
    
    if (featured !== null) {
      where.featured = featured === 'true';
    }

    const studies = await prisma.strategicStudy.findMany({
      where,
      include: {
        _count: {
          select: { requests: true }
        }
      },
      orderBy: [
        { featured: 'desc' },
        { createdAt: 'desc' }
      ]
    });

    return NextResponse.json({ studies }, { status: 200 });
  } catch (error) {
    console.error('Error fetching strategic studies:', error);
    return NextResponse.json(
      { error: 'Failed to fetch strategic studies' },
      { status: 500 }
    );
  }
}

// POST - Create new strategic study (Admin only)
export async function POST(request: NextRequest) {
  try {
    const user = await verifyAdmin(request);
    if (!user) {
      return NextResponse.json(
        { error: 'Unauthorized. Admin access required.' },
        { status: 401 }
      );
    }

    const body = await request.json();
    const { title, description, category, status, icon, color, content, featured } = body;

    // Validation
    if (!title || !description || !category) {
      return NextResponse.json(
        { error: 'Missing required fields: title, description, category' },
        { status: 400 }
      );
    }

    // Validate category
    const validCategories = ['GEOPOLITICS', 'CYBERSECURITY', 'MILITARY_STRATEGY', 'ECONOMIC_INTELLIGENCE'];
    if (!validCategories.includes(category.toUpperCase())) {
      return NextResponse.json(
        { error: 'Invalid category' },
        { status: 400 }
      );
    }

    // Validate status
    const validStatuses = ['DRAFT', 'PUBLISHED', 'ARCHIVED'];
    if (status && !validStatuses.includes(status.toUpperCase())) {
      return NextResponse.json(
        { error: 'Invalid status' },
        { status: 400 }
      );
    }

    const study = await prisma.strategicStudy.create({
      data: {
        title,
        description,
        category: category.toUpperCase(),
        status: status ? status.toUpperCase() : 'DRAFT',
        icon: icon || null,
        color: color || null,
        content: content || null,
        featured: featured || false,
      },
      include: {
        _count: {
          select: { requests: true }
        }
      }
    });

    return NextResponse.json({ study }, { status: 201 });
  } catch (error) {
    console.error('Error creating strategic study:', error);
    return NextResponse.json(
      { error: 'Failed to create strategic study' },
      { status: 500 }
    );
  }
}