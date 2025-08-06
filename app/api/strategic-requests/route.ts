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

// GET - Fetch all strategic requests (Admin only)
export async function GET(request: NextRequest) {
  try {
    const user = await verifyAdmin(request);
    if (!user) {
      return NextResponse.json(
        { error: 'Unauthorized. Admin access required.' },
        { status: 401 }
      );
    }

    const { searchParams } = new URL(request.url);
    const status = searchParams.get('status');
    const priority = searchParams.get('priority');
    const studyId = searchParams.get('studyId');

    const where: any = {};
    
    if (status) {
      where.status = status;
    }
    
    if (priority) {
      where.priority = priority;
    }
    
    if (studyId) {
      where.studyId = studyId;
    }

    const requests = await prisma.strategicRequest.findMany({
      where,
      include: {
        study: {
          select: {
            id: true,
            title: true,
            category: true
          }
        }
      },
      orderBy: [
        { priority: 'desc' },
        { createdAt: 'desc' }
      ]
    });

    return NextResponse.json({ requests }, { status: 200 });
  } catch (error) {
    console.error('Error fetching strategic requests:', error);
    return NextResponse.json(
      { error: 'Failed to fetch strategic requests' },
      { status: 500 }
    );
  }
}

// POST - Create new strategic request (Public)
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, email, phone, subject, request: requestText, studyId } = body;

    // Validation
    if (!name || !email || !subject || !requestText) {
      return NextResponse.json(
        { error: 'Missing required fields: name, email, subject, request' },
        { status: 400 }
      );
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: 'Invalid email format' },
        { status: 400 }
      );
    }

    // Check if study exists if studyId is provided
    if (studyId) {
      const study = await prisma.strategicStudy.findUnique({
        where: { id: studyId }
      });

      if (!study) {
        return NextResponse.json(
          { error: 'Strategic study not found' },
          { status: 404 }
        );
      }
    }

    const strategicRequest = await prisma.strategicRequest.create({
      data: {
        name,
        email,
        phone: phone || null,
        subject,
        request: requestText,
        studyId: studyId || null,
        status: 'pending',
        priority: 'normal',
      },
      include: {
        study: {
          select: {
            id: true,
            title: true,
            category: true
          }
        }
      }
    });

    return NextResponse.json({ request: strategicRequest }, { status: 201 });
  } catch (error) {
    console.error('Error creating strategic request:', error);
    return NextResponse.json(
      { error: 'Failed to create strategic request' },
      { status: 500 }
    );
  }
}