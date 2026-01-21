'use client';

import Link from 'next/link';
import { PhoneCall, MessageCircle, Calendar } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useState } from 'react';

const navLinks = [
  { href: '/stock', label: 'Stock' },
  { href: '/financement', label: 'Financement' },
  { href: '/reprise', label: 'Reprise' },
  { href: '/contact', label: 'Contact' },
  { href: '/faq', label: 'FAQ' }
];

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur dark:border-slate-800 dark:bg-slate-950/90">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-4 py-4">
        <Link href="/" className="flex items-center gap-2 text-lg font-semibold">
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-brand text-white">
            CD
          </span>
          CarDealer Premium
        </Link>
        <nav className="hidden items-center gap-6 md:flex">
          {navLinks.map((link) => (
            <Link key={link.href} href={link.href} className="text-sm font-medium text-slate-600 hover:text-slate-900 dark:text-slate-200 dark:hover:text-white">
              {link.label}
            </Link>
          ))}
          <Link
            href="/prendre-rdv"
            className="rounded-full bg-brand px-4 py-2 text-sm font-semibold text-white transition hover:bg-brand-light"
          >
            Prendre RDV
          </Link>
        </nav>
        <button
          className="focus-ring rounded-lg border border-slate-200 px-3 py-2 text-sm font-medium md:hidden dark:border-slate-700"
          onClick={() => setOpen((prev) => !prev)}
          aria-expanded={open}
          aria-controls="mobile-nav"
        >
          Menu
        </button>
      </div>
      <div
        id="mobile-nav"
        className={cn(
          'border-t border-slate-200 px-4 pb-4 md:hidden dark:border-slate-800',
          open ? 'block' : 'hidden'
        )}
      >
        <div className="flex flex-col gap-3 pt-3">
          {navLinks.map((link) => (
            <Link key={link.href} href={link.href} className="text-sm font-medium text-slate-600 dark:text-slate-200">
              {link.label}
            </Link>
          ))}
          <div className="grid grid-cols-3 gap-2 pt-2 text-xs">
            <Link className="flex items-center justify-center gap-2 rounded-lg border border-slate-200 px-2 py-2 dark:border-slate-700" href="tel:+33123456789">
              <PhoneCall className="h-4 w-4" /> Appeler
            </Link>
            <Link className="flex items-center justify-center gap-2 rounded-lg border border-slate-200 px-2 py-2 dark:border-slate-700" href="https://wa.me/33123456789">
              <MessageCircle className="h-4 w-4" /> WhatsApp
            </Link>
            <Link className="flex items-center justify-center gap-2 rounded-lg border border-slate-200 px-2 py-2 dark:border-slate-700" href="/prendre-rdv">
              <Calendar className="h-4 w-4" /> RDV
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
