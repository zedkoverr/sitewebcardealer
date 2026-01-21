export default function FaqPage() {
  const faqs = [
    {
      question: 'Proposez-vous la livraison à domicile ?',
      answer: 'Oui, livraison partout en France avec suivi personnalisé.'
    },
    {
      question: 'Puis-je réserver un véhicule ?',
      answer: 'Oui, un acompte sécurisé permet de bloquer le véhicule 72h.'
    },
    {
      question: 'Comment fonctionne la reprise ?',
      answer: 'Nous estimons votre véhicule en ligne et finalisons l’offre en concession.'
    },
    {
      question: 'Les véhicules sont-ils reconditionnés ?',
      answer: 'Chaque véhicule passe 120 points de contrôle et bénéficie d’une garantie.'
    }
  ];

  return (
    <div className="mx-auto w-full max-w-4xl space-y-6 px-4 py-10">
      <div>
        <h1 className="text-3xl font-semibold">FAQ</h1>
        <p className="text-sm text-slate-600 dark:text-slate-300">Réponses rapides à vos questions fréquentes.</p>
      </div>
      <div className="space-y-4">
        {faqs.map((faq) => (
          <details key={faq.question} className="card p-6">
            <summary className="cursor-pointer text-sm font-semibold">{faq.question}</summary>
            <p className="pt-3 text-sm text-slate-600 dark:text-slate-300">{faq.answer}</p>
          </details>
        ))}
      </div>
    </div>
  );
}
