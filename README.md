# CarDealer Premium

Site web de concession automobile premium construit avec Next.js 14 (App Router), TypeScript et TailwindCSS.

## ✅ Installation

```bash
npm install
```

## ✅ Démarrer le projet

```bash
npm run db:push
npm run db:seed
npm run dev
```

Accès: http://localhost:3000

## Variables d'environnement

Créer un fichier `.env`:

```bash
DATABASE_URL="file:./dev.db"
ADMIN_TOKEN="change-me"
```

## Arborescence principale

```
app/
  api/
  admin/
  contact/
  faq/
  financement/
  politique-confidentialite/
  prendre-rdv/
  reprise/
  stock/
  vehicule/[slug]/
components/
lib/
prisma/
```

## Ajouter un véhicule

1. Mettre à jour `prisma/seed.ts` avec un nouveau véhicule.
2. Lancer `npm run db:seed`.

## Gérer les horaires

Modifier les horaires d’ouverture dans `prisma/seed.ts` (table `OpeningHours`).

## Scripts utiles

- `npm run dev` : lancer le serveur
- `npm run db:push` : appliquer le schéma Prisma
- `npm run db:seed` : injecter les données mock

## Notes

- Les routes admin utilisent un header `x-admin-token` (valeur = `ADMIN_TOKEN`).
- Les formulaires envoient des leads en base via `/api/leads`.
- Les images utilisent `next/image` avec des URLs Unsplash.
