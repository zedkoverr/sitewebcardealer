import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const page = Number(searchParams.get('page') ?? '1');
  const limit = Number(searchParams.get('limit') ?? '9');

  const where: Record<string, unknown> = {
    brand: searchParams.get('brand') ?? undefined,
    fuel: searchParams.get('fuel') ?? undefined,
    transmission: searchParams.get('transmission') ?? undefined,
    bodyType: searchParams.get('bodyType') ?? undefined,
    availability: searchParams.get('availability') ?? undefined
  };

  const minPrice = searchParams.get('minPrice');
  const maxPrice = searchParams.get('maxPrice');
  if (minPrice || maxPrice) {
    where.price = {
      gte: minPrice ? Number(minPrice) : undefined,
      lte: maxPrice ? Number(maxPrice) : undefined
    };
  }

  const [items, total] = await Promise.all([
    prisma.vehicle.findMany({
      where,
      skip: (page - 1) * limit,
      take: limit,
      orderBy: { createdAt: 'desc' }
    }),
    prisma.vehicle.count({ where })
  ]);

  return NextResponse.json({ items, total, page, limit });
}
