'use client';

import { toast } from 'sonner';

export default function AdminLoginPage() {
  return (
    <div className="mx-auto w-full max-w-md space-y-6 px-4 py-16">
      <div className="text-center">
        <h1 className="text-3xl font-semibold">Admin</h1>
        <p className="text-sm text-slate-600 dark:text-slate-300">Connexion sécurisée pour gérer le stock.</p>
      </div>
      <form
        className="card space-y-4 p-6"
        onSubmit={(event) => {
          event.preventDefault();
          toast.success('Connexion mock réussie.');
        }}
      >
        <label className="space-y-2 text-sm font-medium">
          Email
          <input className="focus-ring w-full rounded-xl border border-slate-200 px-3 py-2" type="email" />
        </label>
        <label className="space-y-2 text-sm font-medium">
          Mot de passe
          <input className="focus-ring w-full rounded-xl border border-slate-200 px-3 py-2" type="password" />
        </label>
        <button className="focus-ring w-full rounded-xl bg-brand px-4 py-3 text-sm font-semibold text-white">
          Se connecter
        </button>
      </form>
    </div>
  );
}
