import type { Metadata } from 'next';
import './globals.css';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { CtaBar } from '@/components/cta-bar';
import { CookieBanner } from '@/components/cookie-banner';
import { ChatWidget } from '@/components/chat-widget';
import { Toaster } from 'sonner';

export const metadata: Metadata = {
  title: 'CarDealer Premium | Concession automobile nouvelle génération',
  description:
    'Découvrez un stock premium de véhicules neufs et d’occasion, des services de financement et une expérience d’achat fluide.',
  openGraph: {
    title: 'CarDealer Premium',
    description: 'Stock premium, financement et expérience client haut de gamme.',
    images: [{ url: 'https://placehold.co/1200x630/png' }],
    locale: 'fr_FR',
    type: 'website'
  },
  robots: {
    index: true,
    follow: true
  }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className="scroll-smooth">
      <body>
        <Header />
        <main className="min-h-screen bg-white dark:bg-slate-950">
          {children}
        </main>
        <Footer />
        <CtaBar />
        <CookieBanner />
        <ChatWidget />
        <Toaster position="top-right" richColors />
      </body>
    </html>
  );
}
