import { type NextRequest, NextResponse } from 'next/server';
import { db } from '@/server/db';

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as {
      providerId: string;
      userId?: string;
      userName: string;
      userPhone?: string;
      serviceName?: string;
      scheduledAt: string;
      price: number;
      address: string;
      notes?: string;
    };

    const {
      providerId,
      userId,
      userName,
      userPhone,
      serviceName,
      scheduledAt,
      price,
      address,
      notes,
    } = body;

    if (!providerId || !userName || !scheduledAt || price === undefined || !address) {
      return NextResponse.json(
        { error: 'Missing required booking fields' },
        { status: 400 }
      );
    }

    const booking = await db.booking.create({
      data: {
        providerId,
        userId: userId ?? null,
        userName,
        userPhone,
        serviceName,
        scheduledAt: new Date(scheduledAt),
        price,
        address,
        notes,
      },
    });

    return NextResponse.json({ data: booking }, { status: 201 });
  } catch (error) {
    console.error('Error creating booking:', error);
    return NextResponse.json(
      { error: 'Failed to create booking' },
      { status: 500 }
    );
  }
}
