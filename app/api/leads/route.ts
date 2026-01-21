import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function POST(request: Request) {
  const body = await request.json();

  if (body.honey) {
    return NextResponse.json({ ok: true });
  }

  const lead = await prisma.lead.create({
    data: {
      type: body.type ?? 'contact',
      name: body.name ?? 'Inconnu',
      email: body.email ?? 'non-renseigne@example.com',
      phone: body.phone ?? 'N/A',
      message: body.message ?? '',
      vehicleId: body.vehicleId ?? null,
      status: 'nouveau'
    }
  });

  return NextResponse.json({ ok: true, leadId: lead.id });
}
