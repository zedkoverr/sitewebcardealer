import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { prisma } from '@/lib/prisma';
import { formatNumber, formatPrice } from '@/lib/format';
import { VehicleCard } from '@/components/vehicle-card';

export default async function VehicleDetailPage({ params }: { params: { slug: string } }) {
  const vehicle = await prisma.vehicle.findUnique({ where: { slug: params.slug } });

  if (!vehicle) {
    notFound();
  }

  const images = vehicle.imageUrls.split(',');
  const similar = await prisma.vehicle.findMany({
    where: { id: { not: vehicle.id }, bodyType: vehicle.bodyType },
    take: 3
  });

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Vehicle',
    name: `${vehicle.brand} ${vehicle.model}`,
    brand: vehicle.brand,
    model: vehicle.model,
    vehicleModelDate: vehicle.year,
    fuelType: vehicle.fuel,
    mileageFromOdometer: {
      '@type': 'QuantitativeValue',
      value: vehicle.mileage,
      unitCode: 'KMT'
    },
    offers: {
      '@type': 'Offer',
      price: vehicle.price,
      priceCurrency: 'EUR',
      availability: vehicle.availability === 'disponible' ? 'https://schema.org/InStock' : 'https://schema.org/Reserved'
    }
  };

  return (
    <div className="mx-auto w-full max-w-6xl space-y-10 px-4 py-10">
      <div className="grid gap-8 lg:grid-cols-[1.3fr_0.7fr]">
        <div className="space-y-4">
          <div className="grid gap-4">
            <div className="relative h-80 w-full overflow-hidden rounded-2xl">
              <Image src={images[0]} alt={vehicle.model} fill className="object-cover" />
            </div>
            <div className="grid grid-cols-3 gap-3">
              {images.slice(1).map((src) => (
                <div key={src} className="relative h-28 overflow-hidden rounded-xl">
                  <Image src={src} alt={vehicle.model} fill className="object-cover" />
                </div>
              ))}
            </div>
          </div>
          <div className="card space-y-4 p-6">
            <h1 className="text-3xl font-semibold">
              {vehicle.brand} {vehicle.model}
            </h1>
            <p className="text-sm text-slate-600 dark:text-slate-300">{vehicle.description}</p>
            <div className="grid gap-4 md:grid-cols-2">
              {[
                { label: 'Année', value: vehicle.year },
                { label: 'Kilométrage', value: `${formatNumber(vehicle.mileage)} km` },
                { label: 'Énergie', value: vehicle.fuel },
                { label: 'Boîte', value: vehicle.transmission },
                { label: 'Puissance', value: `${vehicle.power} ch` },
                { label: 'Couleur', value: vehicle.color }
              ].map((item) => (
                <div key={item.label} className="flex items-center justify-between text-sm">
                  <span className="text-slate-500">{item.label}</span>
                  <span className="font-medium">{item.value}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="card space-y-4 p-6">
            <h2 className="text-xl font-semibold">FAQ</h2>
            {[
              {
                question: 'Quel est le délai de livraison ?',
                answer: 'Livraison sous 48h après validation du financement.'
              },
              {
                question: 'La garantie est-elle incluse ?',
                answer: 'Oui, 12 à 24 mois selon le véhicule.'
              },
              {
                question: 'Puis-je réserver en ligne ?',
                answer: 'Oui, via un acompte sécurisé et remboursable.'
              }
            ].map((item) => (
              <details key={item.question} className="rounded-xl border border-slate-200 p-4 dark:border-slate-700">
                <summary className="cursor-pointer text-sm font-semibold">{item.question}</summary>
                <p className="pt-2 text-sm text-slate-600 dark:text-slate-300">{item.answer}</p>
              </details>
            ))}
          </div>
        </div>
        <aside className="space-y-4 lg:sticky lg:top-24">
          <div className="card space-y-4 p-6">
            <p className="text-sm text-slate-500">Prix premium</p>
            <p className="text-3xl font-semibold text-brand-accent">{formatPrice(vehicle.price)}</p>
            <p className="text-sm text-slate-600 dark:text-slate-300">Financement dès 549 €/mois.</p>
            <div className="space-y-2">
              {[
                'Réserver ce véhicule',
                'Demander un essai',
                'Demander une offre',
                'Évaluer ma reprise',
                'Prendre RDV en concession',
                'Contacter un conseiller'
              ].map((label) => (
                <Link
                  key={label}
                  href="/prendre-rdv"
                  className="focus-ring inline-flex w-full items-center justify-center rounded-xl border border-slate-200 px-4 py-2 text-sm font-semibold dark:border-slate-700"
                >
                  {label}
                </Link>
              ))}
            </div>
          </div>
          <div className="card space-y-3 p-6">
            <h3 className="text-lg font-semibold">Comparer</h3>
            <p className="text-sm text-slate-600 dark:text-slate-300">
              Ajoutez ce véhicule au comparateur (2-3 véhicules).
            </p>
            <button className="focus-ring rounded-xl bg-brand px-4 py-2 text-sm font-semibold text-white">
              Ajouter à la comparaison
            </button>
          </div>
        </aside>
      </div>

      <section className="space-y-6">
        <h2 className="section-title">Véhicules similaires</h2>
        <div className="grid gap-6 md:grid-cols-3">
          {similar.map((item) => (
            <VehicleCard key={item.id} vehicle={item} />
          ))}
        </div>
      </section>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </div>
  );
}
