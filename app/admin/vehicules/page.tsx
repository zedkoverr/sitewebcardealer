import { prisma } from '@/lib/prisma';
import { formatPrice } from '@/lib/format';

export default async function AdminVehiclesPage() {
  const vehicles = await prisma.vehicle.findMany({ orderBy: { createdAt: 'desc' } });

  return (
    <div className="mx-auto w-full max-w-5xl space-y-6 px-4 py-10">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-semibold">Gestion des véhicules</h1>
          <p className="text-sm text-slate-600 dark:text-slate-300">{vehicles.length} véhicules en base.</p>
        </div>
        <button className="rounded-full bg-brand px-4 py-2 text-sm font-semibold text-white">Ajouter un véhicule</button>
      </div>
      <div className="overflow-hidden rounded-2xl border border-slate-200 dark:border-slate-800">
        <table className="w-full text-left text-sm">
          <thead className="bg-slate-100 text-xs uppercase tracking-wide text-slate-500 dark:bg-slate-900">
            <tr>
              <th className="px-4 py-3">Véhicule</th>
              <th className="px-4 py-3">Prix</th>
              <th className="px-4 py-3">Statut</th>
              <th className="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody>
            {vehicles.map((vehicle) => (
              <tr key={vehicle.id} className="border-t border-slate-200 dark:border-slate-800">
                <td className="px-4 py-3">
                  {vehicle.brand} {vehicle.model}
                </td>
                <td className="px-4 py-3">{formatPrice(vehicle.price)}</td>
                <td className="px-4 py-3 capitalize">{vehicle.availability}</td>
                <td className="px-4 py-3">
                  <div className="flex gap-2">
                    <button className="rounded-full border border-slate-200 px-3 py-1 text-xs dark:border-slate-700">Éditer</button>
                    <button className="rounded-full border border-rose-200 px-3 py-1 text-xs text-rose-500">Supprimer</button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
