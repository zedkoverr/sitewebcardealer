import { prisma } from '@/lib/prisma';
import { VehicleCard } from '@/components/vehicle-card';
import Link from 'next/link';

const filters = [
  { label: 'Marque', options: ['Tesla', 'BMW', 'Audi', 'Peugeot'] },
  { label: 'Énergie', options: ['Essence', 'Diesel', 'Hybride', 'Électrique'] },
  { label: 'Boîte', options: ['Automatique', 'Manuelle'] },
  { label: 'Disponibilité', options: ['disponible', 'reservé'] }
];

export default async function StockPage() {
  const vehicles = await prisma.vehicle.findMany({ orderBy: { createdAt: 'desc' } });

  return (
    <div className="mx-auto w-full max-w-6xl space-y-8 px-4 py-10">
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <h1 className="text-3xl font-semibold">Stock premium</h1>
          <p className="text-sm text-slate-600 dark:text-slate-300">
            {vehicles.length} véhicules disponibles avec livraison rapide.
          </p>
        </div>
        <div className="flex gap-2">
          {['Prix', 'Kilométrage', 'Année', 'Nouveauté'].map((sort) => (
            <button key={sort} className="rounded-full border border-slate-200 px-3 py-2 text-xs font-semibold dark:border-slate-700">
              Trier par {sort}
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-[280px_1fr]">
        <aside className="space-y-6">
          <div className="card space-y-4 p-5">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-semibold">Filtres avancés</h2>
              <button className="text-xs font-semibold text-brand-accent">Réinitialiser</button>
            </div>
            {filters.map((group) => (
              <div key={group.label} className="space-y-2">
                <p className="text-xs font-semibold uppercase text-slate-500">{group.label}</p>
                <div className="flex flex-wrap gap-2">
                  {group.options.map((option) => (
                    <span key={option} className="rounded-full border border-slate-200 px-3 py-1 text-xs dark:border-slate-700">
                      {option}
                    </span>
                  ))}
                </div>
              </div>
            ))}
            <Link className="focus-ring inline-flex w-full items-center justify-center rounded-xl bg-brand px-4 py-2 text-sm font-semibold text-white" href="/prendre-rdv">
              Demander un essai
            </Link>
          </div>
        </aside>
        <section className="space-y-6">
          <div className="flex flex-wrap gap-2">
            {['Tesla', 'Électrique', 'Automatique'].map((chip) => (
              <span key={chip} className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600 dark:bg-slate-800 dark:text-slate-200">
                {chip}
              </span>
            ))}
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {vehicles.map((vehicle) => (
              <VehicleCard key={vehicle.id} vehicle={vehicle} />
            ))}
          </div>
          <div className="flex justify-center">
            <button className="rounded-full border border-slate-200 px-6 py-2 text-sm font-semibold dark:border-slate-700">
              Charger plus
            </button>
          </div>
        </section>
      </div>
    </div>
  );
}
