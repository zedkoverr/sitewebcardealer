'use client';

import { useState } from 'react';
import { toast } from 'sonner';

export default function ReprisePage() {
  const [files, setFiles] = useState<FileList | null>(null);

  return (
    <div className="mx-auto w-full max-w-4xl space-y-8 px-4 py-10">
      <div>
        <h1 className="text-3xl font-semibold">Estimer ma reprise</h1>
        <p className="text-sm text-slate-600 dark:text-slate-300">
          Recevez une estimation rapide et une offre personnalisée sous 24h.
        </p>
      </div>
      <form
        className="card space-y-6 p-6"
        onSubmit={(event) => {
          event.preventDefault();
          toast.success('Votre demande de reprise a été envoyée.');
        }}
      >
        <div className="grid gap-4 md:grid-cols-2">
          {['Marque', 'Modèle', 'Année', 'Kilométrage', 'État général'].map((label) => (
            <label key={label} className="space-y-2 text-sm font-medium">
              {label}
              <input className="focus-ring w-full rounded-xl border border-slate-200 px-3 py-2" placeholder={label} />
            </label>
          ))}
        </div>
        <label className="space-y-2 text-sm font-medium">
          Photos du véhicule (mock)
          <input
            type="file"
            multiple
            className="w-full text-sm"
            onChange={(event) => setFiles(event.target.files)}
          />
          {files && <p className="text-xs text-slate-500">{files.length} fichier(s) sélectionné(s).</p>}
        </label>
        <button className="focus-ring w-full rounded-xl bg-brand px-4 py-3 text-sm font-semibold text-white">
          Envoyer mon estimation
        </button>
      </form>
    </div>
  );
}
