import { auth } from '@clerk/nextjs';
import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  try {
    const { email, password } = await req.json();

    // Input validation
    if (!email || !password) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    // Sanitize email
    const sanitizedEmail = email.trim().toLowerCase();

    // Sign in the user with Clerk
    const { userId, sessionId, getToken } = await auth.signIn({
      identifier: sanitizedEmail,
      password,
    });

    // If sign in is successful, userId and sessionId will be available
    if (userId && sessionId) {
      // Create a JWT token or any other session mechanism you prefer
      const token = await getToken();

      // Set secure cookie with session token
      const response = NextResponse.json(
        {
          user: {
            id: userId,
            email: sanitizedEmail,
          },
        },
        { status: 200 }
      );

      response.cookies.set({
        name: 'session-token',
        value: token,
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'lax',
        maxAge: 7 * 24 * 60 * 60, // 7 days
        path: '/',
      });

      return response;
    } else {
      return NextResponse.json(
        { error: 'Invalid credentials' },
        { status: 401 }
      );
    }
  } catch (error) {
    console.error('Login error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
