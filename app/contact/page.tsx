'use client';

import { toast } from 'sonner';

export default function ContactPage() {
  return (
    <div className="mx-auto w-full max-w-4xl space-y-8 px-4 py-10">
      <div>
        <h1 className="text-3xl font-semibold">Contact</h1>
        <p className="text-sm text-slate-600 dark:text-slate-300">
          Un conseiller vous répond en moins de 2 heures ouvrées.
        </p>
      </div>
      <div className="grid gap-6 lg:grid-cols-[1fr_0.7fr]">
        <form
          className="card space-y-6 p-6"
          onSubmit={(event) => {
            event.preventDefault();
            toast.success('Votre message a été envoyé.');
          }}
        >
          <label className="space-y-2 text-sm font-medium">
            Nom complet
            <input className="focus-ring w-full rounded-xl border border-slate-200 px-3 py-2" />
          </label>
          <label className="space-y-2 text-sm font-medium">
            Email
            <input className="focus-ring w-full rounded-xl border border-slate-200 px-3 py-2" />
          </label>
          <label className="space-y-2 text-sm font-medium">
            Téléphone
            <input className="focus-ring w-full rounded-xl border border-slate-200 px-3 py-2" />
          </label>
          <label className="space-y-2 text-sm font-medium">
            Message
            <textarea className="focus-ring min-h-[140px] w-full rounded-xl border border-slate-200 px-3 py-2" />
          </label>
          <button className="focus-ring w-full rounded-xl bg-brand px-4 py-3 text-sm font-semibold text-white">
            Envoyer
          </button>
        </form>
        <aside className="card space-y-4 p-6">
          <h2 className="text-xl font-semibold">Nos coordonnées</h2>
          <div className="space-y-2 text-sm text-slate-600 dark:text-slate-300">
            <p>CarDealer Premium</p>
            <p>12 avenue des Champs Élysées, Paris</p>
            <p>contact@cardealer.fr</p>
            <p>+33 1 23 45 67 89</p>
          </div>
          <div className="rounded-xl bg-slate-100 p-4 text-sm text-slate-600 dark:bg-slate-800 dark:text-slate-300">
            Horaires: Lun-Ven 9h-19h • Sam 10h-18h
          </div>
        </aside>
      </div>
    </div>
  );
}
