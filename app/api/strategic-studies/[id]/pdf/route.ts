import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { verify } from 'jsonwebtoken';
import { writeFile, mkdir } from 'fs/promises';
import { existsSync } from 'fs';
import path from 'path';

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

// GET - Download PDF file
export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const study = await prisma.strategicStudy.findUnique({
      where: { id: params.id },
      select: {
        id: true,
        title: true,
        pdfFileName: true,
        pdfFilePath: true,
        status: true,
      }
    });

    if (!study) {
      return NextResponse.json(
        { error: 'Strategic study not found' },
        { status: 404 }
      );
    }

    if (!study.pdfFilePath || !study.pdfFileName) {
      return NextResponse.json(
        { error: 'PDF file not found for this study' },
        { status: 404 }
      );
    }

    // Check if user has access (published studies are public, others require admin)
    if (study.status !== 'PUBLISHED') {
      const user = await verifyAdmin(request);
      if (!user) {
        return NextResponse.json(
          { error: 'Unauthorized. Admin access required for unpublished studies.' },
          { status: 401 }
        );
      }
    }

    const filePath = path.join(process.cwd(), 'public', 'strategic-studies', study.pdfFilePath);
    
    if (!existsSync(filePath)) {
      return NextResponse.json(
        { error: 'PDF file not found on server' },
        { status: 404 }
      );
    }

    // Read the file
    const fs = require('fs');
    const fileBuffer = fs.readFileSync(filePath);

    return new NextResponse(fileBuffer, {
      status: 200,
      headers: {
        'Content-Type': 'application/pdf',
        'Content-Disposition': `inline; filename="${study.pdfFileName}"`,
        'Cache-Control': 'public, max-age=31536000',
      },
    });
  } catch (error) {
    console.error('Error downloading PDF:', error);
    return NextResponse.json(
      { error: 'Failed to download PDF' },
      { status: 500 }
    );
  }
}

// POST - Upload PDF file (Admin only)
export async function POST(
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
    const study = await prisma.strategicStudy.findUnique({
      where: { id: params.id }
    });

    if (!study) {
      return NextResponse.json(
        { error: 'Strategic study not found' },
        { status: 404 }
      );
    }

    const formData = await request.formData();
    const file = formData.get('pdf') as File;

    if (!file) {
      return NextResponse.json(
        { error: 'No PDF file provided' },
        { status: 400 }
      );
    }

    // Validate file type
    if (file.type !== 'application/pdf') {
      return NextResponse.json(
        { error: 'File must be a PDF' },
        { status: 400 }
      );
    }

    // Validate file size (max 10MB)
    const maxSize = 10 * 1024 * 1024; // 10MB
    if (file.size > maxSize) {
      return NextResponse.json(
        { error: 'File size must be less than 10MB' },
        { status: 400 }
      );
    }

    // Create upload directory if it doesn't exist
    const uploadDir = path.join(process.cwd(), 'public', 'strategic-studies');
    if (!existsSync(uploadDir)) {
      await mkdir(uploadDir, { recursive: true });
    }

    // Generate unique filename
    const timestamp = Date.now();
    const sanitizedTitle = study.title.replace(/[^a-zA-Z0-9]/g, '_').toLowerCase();
    const fileName = `${sanitizedTitle}_${timestamp}.pdf`;
    const filePath = path.join(uploadDir, fileName);

    // Save file
    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);
    await writeFile(filePath, buffer);

    // Update database
    const updatedStudy = await prisma.strategicStudy.update({
      where: { id: params.id },
      data: {
        pdfFileName: file.name,
        pdfFilePath: fileName,
        pdfFileSize: file.size,
      },
      include: {
        _count: {
          select: { requests: true }
        }
      }
    });

    return NextResponse.json(
      { 
        message: 'PDF uploaded successfully',
        study: updatedStudy
      },
      { status: 200 }
    );
  } catch (error) {
    console.error('Error uploading PDF:', error);
    return NextResponse.json(
      { error: 'Failed to upload PDF' },
      { status: 500 }
    );
  }
}

// DELETE - Remove PDF file (Admin only)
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

    const study = await prisma.strategicStudy.findUnique({
      where: { id: params.id }
    });

    if (!study) {
      return NextResponse.json(
        { error: 'Strategic study not found' },
        { status: 404 }
      );
    }

    if (!study.pdfFilePath) {
      return NextResponse.json(
        { error: 'No PDF file to delete' },
        { status: 400 }
      );
    }

    // Delete file from filesystem
    const filePath = path.join(process.cwd(), 'public', 'strategic-studies', study.pdfFilePath);
    if (existsSync(filePath)) {
      const fs = require('fs');
      fs.unlinkSync(filePath);
    }

    // Update database
    const updatedStudy = await prisma.strategicStudy.update({
      where: { id: params.id },
      data: {
        pdfFileName: null,
        pdfFilePath: null,
        pdfFileSize: null,
      },
      include: {
        _count: {
          select: { requests: true }
        }
      }
    });

    return NextResponse.json(
      { 
        message: 'PDF deleted successfully',
        study: updatedStudy
      },
      { status: 200 }
    );
  } catch (error) {
    console.error('Error deleting PDF:', error);
    return NextResponse.json(
      { error: 'Failed to delete PDF' },
      { status: 500 }
    );
  }
}