import Link from 'next/link';
import { prisma } from '@/lib/prisma';
import { VehicleCard } from '@/components/vehicle-card';
import { VehicleSkeleton } from '@/components/vehicle-skeleton';
import { Suspense } from 'react';
import { ArrowRight, Sparkles, Shield, Wallet, BatteryCharging } from 'lucide-react';

async function LatestVehicles() {
  const vehicles = await prisma.vehicle.findMany({ take: 6, orderBy: { createdAt: 'desc' } });
  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {vehicles.map((vehicle) => (
        <VehicleCard key={vehicle.id} vehicle={vehicle} />
      ))}
    </div>
  );
}

export default function HomePage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'AutoDealer',
    name: 'CarDealer Premium',
    url: 'https://example.com',
    areaServed: 'Île-de-France',
    openingHours: 'Mo-Fr 09:00-19:00, Sa 10:00-18:00',
    makesOffer: {
      '@type': 'OfferCatalog',
      name: 'Stock de véhicules premium'
    }
  };

  return (
    <div className="space-y-20 pb-16">
      <section className="bg-gradient-to-br from-slate-50 to-white py-16 dark:from-slate-950 dark:to-slate-900">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-10 px-4 lg:flex-row lg:items-center">
          <div className="flex-1 space-y-6">
            <span className="badge">Concession premium</span>
            <h1 className="text-4xl font-semibold leading-tight md:text-5xl">
              L&apos;expérience d&apos;achat automobile la plus fluide de France.
            </h1>
            <p className="text-lg text-slate-600 dark:text-slate-300">
              Stock premium, financement express, reprise instantanée et accompagnement dédié de A à Z.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link className="rounded-full bg-brand px-6 py-3 text-sm font-semibold text-white" href="/stock">
                Voir le stock
              </Link>
              <Link className="rounded-full border border-slate-200 px-6 py-3 text-sm font-semibold" href="/prendre-rdv">
                Planifier un essai
              </Link>
            </div>
          </div>
          <div className="card flex-1 space-y-4 p-6">
            <h2 className="text-lg font-semibold">Recherche rapide</h2>
            <div className="grid gap-4 md:grid-cols-2">
              {['Marque', 'Modèle', 'Énergie', 'Prix max', 'Kilométrage', 'Boîte'].map((label) => (
                <label key={label} className="space-y-2 text-sm font-medium">
                  {label}
                  <input
                    className="focus-ring w-full rounded-xl border border-slate-200 px-3 py-2 text-sm dark:border-slate-700"
                    placeholder={label}
                    aria-label={label}
                  />
                </label>
              ))}
            </div>
            <Link className="focus-ring inline-flex w-full items-center justify-center gap-2 rounded-xl bg-brand px-4 py-3 text-sm font-semibold text-white" href="/stock">
              Lancer la recherche <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-6xl space-y-6 px-4">
        <div className="flex items-center justify-between">
          <h2 className="section-title">Véhicules récents</h2>
          <Link className="text-sm font-semibold text-brand-accent" href="/stock">
            Voir tout le stock
          </Link>
        </div>
        <Suspense
          fallback={
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {Array.from({ length: 6 }).map((_, index) => (
                <VehicleSkeleton key={index} />
              ))}
            </div>
          }
        >
          <LatestVehicles />
        </Suspense>
      </section>

      <section className="mx-auto grid w-full max-w-6xl gap-6 px-4 md:grid-cols-2 lg:grid-cols-4">
        {[
          {
            title: 'Bonnes affaires',
            description: 'Nos meilleures opportunités du moment.',
            icon: Wallet
          },
          {
            title: 'Véhicules électriques',
            description: 'Autonomie élevée et recharge rapide.',
            icon: BatteryCharging
          },
          {
            title: 'Services premium',
            description: 'Financement, reprise et livraison.',
            icon: Sparkles
          },
          {
            title: 'Garantie sereine',
            description: 'Jusqu’à 24 mois de garantie.',
            icon: Shield
          }
        ].map((item) => (
          <div key={item.title} className="card space-y-3 p-6">
            <item.icon className="h-8 w-8 text-brand-accent" />
            <h3 className="text-lg font-semibold">{item.title}</h3>
            <p className="text-sm text-slate-600 dark:text-slate-300">{item.description}</p>
          </div>
        ))}
      </section>

      <section className="mx-auto w-full max-w-6xl space-y-8 px-4">
        <h2 className="section-title">Pourquoi nous ?</h2>
        <div className="grid gap-6 md:grid-cols-3">
          {[
            {
              title: 'Conseillers dédiés',
              description: 'Un expert vous accompagne pour trouver votre véhicule idéal.'
            },
            {
              title: 'Processus 100% digital',
              description: 'Signature électronique, paiement sécurisé, livraison rapide.'
            },
            {
              title: 'Transparence totale',
              description: 'Historique vérifié et reconditionnement premium.'
            }
          ].map((item) => (
            <div key={item.title} className="card space-y-3 p-6">
              <h3 className="text-lg font-semibold">{item.title}</h3>
              <p className="text-sm text-slate-600 dark:text-slate-300">{item.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto w-full max-w-6xl space-y-6 px-4">
        <h2 className="section-title">Avis clients</h2>
        <div className="grid gap-6 md:grid-cols-3">
          {[
            {
              name: 'Camille R.',
              text: 'Achat ultra fluide, équipe à l’écoute et livraison plus rapide que prévue.'
            },
            {
              name: 'Nicolas B.',
              text: 'Financement validé en 24h et reprise avantageuse, je recommande.'
            },
            {
              name: 'Sarah L.',
              text: 'Expérience premium, interface claire et suivi personnalisé.'
            }
          ].map((review) => (
            <div key={review.name} className="card space-y-3 p-6">
              <p className="text-sm text-slate-600 dark:text-slate-300">“{review.text}”</p>
              <p className="text-sm font-semibold">{review.name}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto w-full max-w-6xl px-4">
        <div className="card flex flex-col items-center gap-6 p-8 text-center md:flex-row md:justify-between md:text-left">
          <div className="space-y-2">
            <h2 className="text-2xl font-semibold">Prêt à passer à l&apos;action ?</h2>
            <p className="text-sm text-slate-600 dark:text-slate-300">
              Réservez un essai ou obtenez une offre personnalisée en 2 minutes.
            </p>
          </div>
          <Link className="rounded-full bg-brand px-6 py-3 text-sm font-semibold text-white" href="/prendre-rdv">
            Prendre RDV
          </Link>
        </div>
      </section>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
    </div>
  );
}
