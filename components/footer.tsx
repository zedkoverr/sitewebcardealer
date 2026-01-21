import Link from 'next/link';

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-950">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-4 py-10 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-lg font-semibold">CarDealer Premium</p>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Concession automobile premium • Paris &amp; Île-de-France
          </p>
        </div>
        <div className="flex flex-wrap gap-4 text-sm text-slate-600 dark:text-slate-300">
          <Link href="/contact">Contact</Link>
          <Link href="/faq">FAQ</Link>
          <Link href="/financement">Financement</Link>
          <Link href="/reprise">Reprise</Link>
          <Link href="/politique-confidentialite">Confidentialité</Link>
        </div>
      </div>
    </footer>
  );
}
