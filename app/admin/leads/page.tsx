import { prisma } from '@/lib/prisma';

export default async function AdminLeadsPage() {
  const leads = await prisma.lead.findMany({ orderBy: { createdAt: 'desc' } });

  return (
    <div className="mx-auto w-full max-w-5xl space-y-6 px-4 py-10">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-semibold">Gestion des leads</h1>
          <p className="text-sm text-slate-600 dark:text-slate-300">{leads.length} demandes reçues.</p>
        </div>
        <button className="rounded-full border border-slate-200 px-4 py-2 text-sm font-semibold dark:border-slate-700">
          Export CSV
        </button>
      </div>
      <div className="overflow-hidden rounded-2xl border border-slate-200 dark:border-slate-800">
        <table className="w-full text-left text-sm">
          <thead className="bg-slate-100 text-xs uppercase tracking-wide text-slate-500 dark:bg-slate-900">
            <tr>
              <th className="px-4 py-3">Nom</th>
              <th className="px-4 py-3">Type</th>
              <th className="px-4 py-3">Contact</th>
              <th className="px-4 py-3">Statut</th>
            </tr>
          </thead>
          <tbody>
            {leads.map((lead) => (
              <tr key={lead.id} className="border-t border-slate-200 dark:border-slate-800">
                <td className="px-4 py-3">{lead.name}</td>
                <td className="px-4 py-3">{lead.type}</td>
                <td className="px-4 py-3">
                  <div>{lead.email}</div>
                  <div className="text-xs text-slate-500">{lead.phone}</div>
                </td>
                <td className="px-4 py-3 capitalize">{lead.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
