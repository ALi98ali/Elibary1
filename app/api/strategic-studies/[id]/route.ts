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

// GET - Fetch single strategic study
export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const study = await prisma.strategicStudy.findUnique({
      where: { id: params.id },
      include: {
        requests: {
          orderBy: { createdAt: 'desc' },
          take: 10, // Latest 10 requests
        },
        _count: {
          select: { requests: true }
        }
      }
    });

    if (!study) {
      return NextResponse.json(
        { error: 'Strategic study not found' },
        { status: 404 }
      );
    }

    return NextResponse.json({ study }, { status: 200 });
  } catch (error) {
    console.error('Error fetching strategic study:', error);
    return NextResponse.json(
      { error: 'Failed to fetch strategic study' },
      { status: 500 }
    );
  }
}

// PUT - Update strategic study (Admin only)
export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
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

    // Check if study exists
    const existingStudy = await prisma.strategicStudy.findUnique({
      where: { id: params.id }
    });

    if (!existingStudy) {
      return NextResponse.json(
        { error: 'Strategic study not found' },
        { status: 404 }
      );
    }

    // Validate category if provided
    if (category) {
      const validCategories = ['GEOPOLITICS', 'CYBERSECURITY', 'MILITARY_STRATEGY', 'ECONOMIC_INTELLIGENCE'];
      if (!validCategories.includes(category.toUpperCase())) {
        return NextResponse.json(
          { error: 'Invalid category' },
          { status: 400 }
        );
      }
    }

    // Validate status if provided
    if (status) {
      const validStatuses = ['DRAFT', 'PUBLISHED', 'ARCHIVED'];
      if (!validStatuses.includes(status.toUpperCase())) {
        return NextResponse.json(
          { error: 'Invalid status' },
          { status: 400 }
        );
      }
    }

    const updateData: any = {};
    if (title !== undefined) updateData.title = title;
    if (description !== undefined) updateData.description = description;
    if (category !== undefined) updateData.category = category.toUpperCase();
    if (status !== undefined) updateData.status = status.toUpperCase();
    if (icon !== undefined) updateData.icon = icon;
    if (color !== undefined) updateData.color = color;
    if (content !== undefined) updateData.content = content;
    if (featured !== undefined) updateData.featured = featured;

    const study = await prisma.strategicStudy.update({
      where: { id: params.id },
      data: updateData,
      include: {
        _count: {
          select: { requests: true }
        }
      }
    });

    return NextResponse.json({ study }, { status: 200 });
  } catch (error) {
    console.error('Error updating strategic study:', error);
    return NextResponse.json(
      { error: 'Failed to update strategic study' },
      { status: 500 }
    );
  }
}

// DELETE - Delete strategic study (Admin only)
export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const user = await verifyAdmin(request);
    if (!user) {
      return NextResponse.json(
        { error: 'Unauthorized. Admin access required.' },
        { status: 401 }
      );
    }

    // Check if study exists
    const existingStudy = await prisma.strategicStudy.findUnique({
      where: { id: params.id },
      include: {
        _count: {
          select: { requests: true }
        }
      }
    });

    if (!existingStudy) {
      return NextResponse.json(
        { error: 'Strategic study not found' },
        { status: 404 }
      );
    }

    // Check if there are associated requests
    if (existingStudy._count.requests > 0) {
      return NextResponse.json(
        { 
          error: 'Cannot delete strategic study with associated requests. Archive it instead.',
          requestCount: existingStudy._count.requests
        },
        { status: 400 }
      );
    }

    await prisma.strategicStudy.delete({
      where: { id: params.id }
    });

    return NextResponse.json(
      { message: 'Strategic study deleted successfully' },
      { status: 200 }
    );
  } catch (error) {
    console.error('Error deleting strategic study:', error);
    return NextResponse.json(
      { error: 'Failed to delete strategic study' },
      { status: 500 }
    );
  }
}