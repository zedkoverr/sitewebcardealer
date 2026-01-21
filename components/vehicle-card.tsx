import Link from 'next/link';
import Image from 'next/image';
import { formatNumber, formatPrice } from '@/lib/format';
import { cn } from '@/lib/utils';

export type VehicleCardData = {
  slug: string;
  brand: string;
  model: string;
  year: number;
  price: number;
  mileage: number;
  fuel: string;
  transmission: string;
  tags: string;
  imageUrls: string;
};

const badgeStyles: Record<string, string> = {
  Nouveau: 'border-emerald-200 text-emerald-600 dark:border-emerald-400 dark:text-emerald-300',
  Garantie: 'border-blue-200 text-blue-600 dark:border-blue-400 dark:text-blue-300',
  Réservé: 'border-amber-200 text-amber-600 dark:border-amber-400 dark:text-amber-300',
  'Bonnes affaires': 'border-rose-200 text-rose-600 dark:border-rose-400 dark:text-rose-300',
  Électrique: 'border-lime-200 text-lime-600 dark:border-lime-400 dark:text-lime-300'
};

export function VehicleCard({ vehicle }: { vehicle: VehicleCardData }) {
  const [cover] = vehicle.imageUrls.split(',');
  const badges = vehicle.tags.split(',').filter(Boolean);

  return (
    <article className="card overflow-hidden">
      <div className="relative h-48 w-full">
        <Image src={cover} alt={`${vehicle.brand} ${vehicle.model}`} fill className="object-cover" />
      </div>
      <div className="space-y-3 p-4">
        <div className="flex flex-wrap gap-2">
          {badges.map((badge) => (
            <span key={badge} className={cn('badge', badgeStyles[badge])}>
              {badge}
            </span>
          ))}
        </div>
        <div>
          <h3 className="text-lg font-semibold">
            {vehicle.brand} {vehicle.model}
          </h3>
          <p className="text-sm text-slate-500 dark:text-slate-300">
            {vehicle.year} • {vehicle.fuel} • {vehicle.transmission}
          </p>
        </div>
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xl font-semibold text-brand-accent">{formatPrice(vehicle.price)}</p>
            <p className="text-xs text-slate-500">À partir de 389 €/mois</p>
          </div>
          <div className="text-right text-xs text-slate-500">
            <p>{formatNumber(vehicle.mileage)} km</p>
            <p>Livrable sous 48h</p>
          </div>
        </div>
        <Link
          href={`/vehicule/${vehicle.slug}`}
          className="focus-ring inline-flex w-full items-center justify-center rounded-xl bg-brand px-3 py-2 text-sm font-semibold text-white"
        >
          Voir le véhicule
        </Link>
      </div>
    </article>
  );
}
