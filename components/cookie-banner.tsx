'use client';

import { useEffect, useState } from 'react';

export function CookieBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const accepted = localStorage.getItem('cookiesAccepted');
    if (!accepted) {
      setVisible(true);
    }
  }, []);

  if (!visible) return null;

  return (
    <div className="fixed bottom-24 left-1/2 z-40 w-[92%] -translate-x-1/2 rounded-2xl border border-slate-200 bg-white p-4 shadow-lg md:bottom-6 md:w-[420px]">
      <p className="text-xs text-slate-600">
        Nous utilisons des cookies pour améliorer votre expérience et mesurer la performance.
      </p>
      <div className="mt-3 flex gap-2">
        <button
          className="focus-ring flex-1 rounded-xl bg-brand px-3 py-2 text-xs font-semibold text-white"
          onClick={() => {
            localStorage.setItem('cookiesAccepted', 'true');
            setVisible(false);
          }}
        >
          Accepter
        </button>
        <button
          className="focus-ring flex-1 rounded-xl border border-slate-200 px-3 py-2 text-xs font-semibold"
          onClick={() => setVisible(false)}
        >
          Refuser
        </button>
      </div>
    </div>
  );
}
