import Link from 'next/link';
import { PhoneCall, MessageCircle, Calendar, Car } from 'lucide-react';

export function CtaBar() {
  return (
    <div className="fixed bottom-4 left-1/2 z-50 flex w-[92%] -translate-x-1/2 items-center justify-between gap-2 rounded-2xl border border-slate-200 bg-white/95 px-3 py-3 shadow-lg backdrop-blur md:hidden">
      <Link className="flex flex-1 items-center justify-center gap-1 rounded-xl bg-brand px-2 py-2 text-xs font-semibold text-white" href="tel:+33123456789">
        <PhoneCall className="h-4 w-4" /> Appeler
      </Link>
      <Link className="flex flex-1 items-center justify-center gap-1 rounded-xl border border-slate-200 px-2 py-2 text-xs font-semibold" href="https://wa.me/33123456789">
        <MessageCircle className="h-4 w-4" /> WhatsApp
      </Link>
      <Link className="flex flex-1 items-center justify-center gap-1 rounded-xl border border-slate-200 px-2 py-2 text-xs font-semibold" href="/prendre-rdv">
        <Calendar className="h-4 w-4" /> RDV
      </Link>
      <Link className="flex flex-1 items-center justify-center gap-1 rounded-xl border border-slate-200 px-2 py-2 text-xs font-semibold" href="/stock">
        <Car className="h-4 w-4" /> Stock
      </Link>
    </div>
  );
}
