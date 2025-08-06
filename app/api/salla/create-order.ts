import { NextRequest, NextResponse } from 'next/server';
import axios from 'axios';

export async function POST(req: NextRequest) {
  try {
    const { access_token, orderData } = await req.json();
    const response = await axios.post('https://api.salla.dev/admin/v2/orders', orderData, {
      headers: { Authorization: `Bearer ${access_token}` }
    });
    return NextResponse.json(response.data, { status: 200 });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
