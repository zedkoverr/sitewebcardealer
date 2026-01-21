export default function PolitiquePage() {
  return (
    <div className="mx-auto w-full max-w-4xl space-y-6 px-4 py-10">
      <h1 className="text-3xl font-semibold">Politique de confidentialité</h1>
      <p className="text-sm text-slate-600 dark:text-slate-300">
        Nous utilisons vos données uniquement pour traiter vos demandes (essai, financement, contact) et ne les partageons pas
        sans consentement explicite.
      </p>
      <div className="card space-y-3 p-6 text-sm text-slate-600 dark:text-slate-300">
        <p>Données collectées : nom, email, téléphone, informations véhicule.</p>
        <p>Durée de conservation : 24 mois maximum.</p>
        <p>Vous pouvez demander la suppression de vos données à tout moment.</p>
      </div>
    </div>
  );
}
