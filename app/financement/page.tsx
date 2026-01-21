'use client';

import { useState } from 'react';
import { formatPrice } from '@/lib/format';

export default function FinancementPage() {
  const [price, setPrice] = useState(32000);
  const [deposit, setDeposit] = useState(5000);
  const [duration, setDuration] = useState(48);
  const [rate, setRate] = useState(3.2);

  const loanAmount = Math.max(price - deposit, 0);
  const monthly = loanAmount ? (loanAmount * (1 + rate / 100)) / duration : 0;

  return (
    <div className="mx-auto w-full max-w-5xl space-y-8 px-4 py-10">
      <div>
        <h1 className="text-3xl font-semibold">Financement</h1>
        <p className="text-sm text-slate-600 dark:text-slate-300">
          Simulez votre mensualité en quelques secondes pour un financement flexible.
        </p>
      </div>
      <div className="grid gap-6 lg:grid-cols-[1fr_0.9fr]">
        <div className="card space-y-6 p-6">
          <label className="space-y-2 text-sm font-medium">
            Prix du véhicule
            <input
              type="number"
              className="focus-ring w-full rounded-xl border border-slate-200 px-3 py-2"
              value={price}
              onChange={(event) => setPrice(Number(event.target.value))}
            />
          </label>
          <label className="space-y-2 text-sm font-medium">
            Apport
            <input
              type="number"
              className="focus-ring w-full rounded-xl border border-slate-200 px-3 py-2"
              value={deposit}
              onChange={(event) => setDeposit(Number(event.target.value))}
            />
          </label>
          <label className="space-y-2 text-sm font-medium">
            Durée (mois)
            <input
              type="range"
              min={12}
              max={72}
              step={6}
              value={duration}
              onChange={(event) => setDuration(Number(event.target.value))}
            />
            <div className="text-xs text-slate-500">{duration} mois</div>
          </label>
          <label className="space-y-2 text-sm font-medium">
            Taux annuel (%)
            <input
              type="number"
              step={0.1}
              className="focus-ring w-full rounded-xl border border-slate-200 px-3 py-2"
              value={rate}
              onChange={(event) => setRate(Number(event.target.value))}
            />
          </label>
        </div>
        <div className="card space-y-4 p-6">
          <h2 className="text-xl font-semibold">Estimation</h2>
          <div className="space-y-2 text-sm text-slate-600 dark:text-slate-300">
            <p>Montant financé: {formatPrice(loanAmount)}</p>
            <p>Durée: {duration} mois</p>
            <p>Taux: {rate}%</p>
          </div>
          <div className="rounded-2xl bg-slate-900 p-4 text-white">
            <p className="text-sm">Mensualité estimée</p>
            <p className="text-3xl font-semibold">{formatPrice(Math.round(monthly))}</p>
          </div>
          <button className="focus-ring w-full rounded-xl bg-brand px-4 py-3 text-sm font-semibold text-white">
            Demander un financement
          </button>
        </div>
      </div>
    </div>
  );
}
