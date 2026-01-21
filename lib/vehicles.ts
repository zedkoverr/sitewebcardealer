import { prisma } from '@/lib/prisma';

export type VehicleFilters = {
  brand?: string;
  fuel?: string;
  transmission?: string;
  bodyType?: string;
  availability?: string;
  minPrice?: number;
  maxPrice?: number;
  minYear?: number;
  maxYear?: number;
};

export async function getVehicles(filters: VehicleFilters, page = 1, limit = 9) {
  const where: Record<string, unknown> = {};

  if (filters.brand) where.brand = filters.brand;
  if (filters.fuel) where.fuel = filters.fuel;
  if (filters.transmission) where.transmission = filters.transmission;
  if (filters.bodyType) where.bodyType = filters.bodyType;
  if (filters.availability) where.availability = filters.availability;
  if (filters.minPrice || filters.maxPrice) {
    where.price = {
      gte: filters.minPrice ?? undefined,
      lte: filters.maxPrice ?? undefined
    };
  }
  if (filters.minYear || filters.maxYear) {
    where.year = {
      gte: filters.minYear ?? undefined,
      lte: filters.maxYear ?? undefined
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

  return { items, total };
}

export async function getVehicleBySlug(slug: string) {
  return prisma.vehicle.findUnique({ where: { slug } });
}
