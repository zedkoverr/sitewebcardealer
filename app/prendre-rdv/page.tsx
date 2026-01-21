'use client';

import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { toast } from 'sonner';

const schema = z.object({
  type: z.string().min(1, 'Choisissez un type de rendez-vous'),
  date: z.string().min(1, 'Sélectionnez une date'),
  slot: z.string().min(1, 'Sélectionnez un créneau'),
  name: z.string().min(2, 'Nom requis'),
  phone: z.string().min(8, 'Téléphone requis'),
  email: z.string().email('Email invalide'),
  message: z.string().optional(),
  consent: z.boolean().refine((value) => value, 'Consentement requis'),
  honey: z.string().max(0).optional()
});

type FormValues = z.infer<typeof schema>;

const slots = ['09:30', '11:00', '14:00', '16:30'];

export default function PrendreRdvPage() {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting }
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { type: 'Rdv concession', consent: false }
  });

  const onSubmit = async (data: FormValues) => {
    if (data.honey) return;

    await fetch('/api/leads', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...data, type: data.type })
    });

    toast.success('Votre demande est confirmée. Un conseiller vous recontacte rapidement.');
  };

  return (
    <div className="mx-auto w-full max-w-3xl space-y-8 px-4 py-10">
      <div>
        <h1 className="text-3xl font-semibold">Prendre rendez-vous</h1>
        <p className="text-sm text-slate-600 dark:text-slate-300">
          Choisissez le type de rendez-vous, une date et un créneau. Confirmation immédiate + email mock + ajout calendrier.
        </p>
      </div>
      <form onSubmit={handleSubmit(onSubmit)} className="card space-y-6 p-6">
        <input type="text" className="hidden" {...register('honey')} tabIndex={-1} autoComplete="off" />
        <div className="grid gap-4 md:grid-cols-2">
          <label className="space-y-2 text-sm font-medium">
            Type de rendez-vous
            <select className="focus-ring w-full rounded-xl border border-slate-200 px-3 py-2" {...register('type')}>
              {['Rdv concession', 'Essai', 'Visio', 'Rappel'].map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
            {errors.type && <p className="text-xs text-rose-500">{errors.type.message}</p>}
          </label>
          <label className="space-y-2 text-sm font-medium">
            Date
            <input type="date" className="focus-ring w-full rounded-xl border border-slate-200 px-3 py-2" {...register('date')} />
            {errors.date && <p className="text-xs text-rose-500">{errors.date.message}</p>}
          </label>
          <label className="space-y-2 text-sm font-medium">
            Créneau
            <select className="focus-ring w-full rounded-xl border border-slate-200 px-3 py-2" {...register('slot')}>
              <option value="">Choisir</option>
              {slots.map((slot) => (
                <option key={slot} value={slot}>
                  {slot}
                </option>
              ))}
            </select>
            {errors.slot && <p className="text-xs text-rose-500">{errors.slot.message}</p>}
          </label>
          <label className="space-y-2 text-sm font-medium">
            Nom complet
            <input className="focus-ring w-full rounded-xl border border-slate-200 px-3 py-2" {...register('name')} />
            {errors.name && <p className="text-xs text-rose-500">{errors.name.message}</p>}
          </label>
          <label className="space-y-2 text-sm font-medium">
            Téléphone
            <input className="focus-ring w-full rounded-xl border border-slate-200 px-3 py-2" {...register('phone')} />
            {errors.phone && <p className="text-xs text-rose-500">{errors.phone.message}</p>}
          </label>
          <label className="space-y-2 text-sm font-medium">
            Email
            <input className="focus-ring w-full rounded-xl border border-slate-200 px-3 py-2" {...register('email')} />
            {errors.email && <p className="text-xs text-rose-500">{errors.email.message}</p>}
          </label>
        </div>
        <label className="space-y-2 text-sm font-medium">
          Message
          <textarea className="focus-ring min-h-[120px] w-full rounded-xl border border-slate-200 px-3 py-2" {...register('message')} />
        </label>
        <label className="flex items-start gap-2 text-sm">
          <input type="checkbox" className="mt-1" {...register('consent')} />
          J’accepte d’être recontacté(e) et que mes données soient utilisées dans le cadre de ma demande.
        </label>
        {errors.consent && <p className="text-xs text-rose-500">{errors.consent.message}</p>}
        <button
          type="submit"
          className="focus-ring w-full rounded-xl bg-brand px-4 py-3 text-sm font-semibold text-white"
          disabled={isSubmitting}
        >
          Confirmer le rendez-vous
        </button>
      </form>
    </div>
  );
}
