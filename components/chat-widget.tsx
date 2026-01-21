'use client';

import { MessageCircle } from 'lucide-react';
import { useState } from 'react';

export function ChatWidget() {
  const [open, setOpen] = useState(false);

  return (
    <div className="fixed bottom-24 right-4 z-40 md:bottom-6">
      {open && (
        <div className="mb-3 w-72 rounded-2xl border border-slate-200 bg-white p-4 shadow-lg">
          <p className="text-sm font-semibold">Conseiller en ligne</p>
          <p className="mt-1 text-xs text-slate-600">Bonjour ! Besoin d&apos;un conseil sur un véhicule ?</p>
          <button className="mt-3 w-full rounded-xl bg-brand px-3 py-2 text-xs font-semibold text-white">
            Lancer une conversation
          </button>
        </div>
      )}
      <button
        className="focus-ring flex items-center gap-2 rounded-full bg-brand px-4 py-3 text-sm font-semibold text-white shadow-lg"
        onClick={() => setOpen((prev) => !prev)}
      >
        <MessageCircle className="h-4 w-4" />
        Chat
      </button>
    </div>
  );
}
