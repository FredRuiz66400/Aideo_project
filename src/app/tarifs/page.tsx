import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Check } from "lucide-react";

const offres = [
  {
    nom: "Gratuit",
    prix: "0 €",
    period: "—",
    description: "Faire le point sur vos droits",
    features: [
      "Parcours « Faire le point » illimité",
      "Résultats indicatifs des aides",
      "Liens vers les démarches officielles",
      "Aucune création de compte requise",
    ],
    cta: "Faire le point gratuitement",
    href: "/faire-le-point",
    highlighted: false,
  },
  {
    nom: "Aidant",
    prix: "19",
    period: "/mois",
    description: "Pour les proches aidants",
    features: [
      "Tout du forfait Gratuit",
      "Sauvegarde des situations",
      "Rappels et suivi des démarches",
      "Support par email",
    ],
    cta: "Bientôt disponible",
    href: "#",
    highlighted: true,
  },
  {
    nom: "Pro",
    prix: "149",
    period: "/mois",
    description: "Pour les professionnels",
    features: [
      "Tout du forfait Aidant",
      "Multi-utilisateurs",
      "Rapports et export",
      "Formation et support dédié",
    ],
    cta: "Nous contacter",
    href: "#",
    highlighted: false,
  },
];

export default function TarifsPage() {
  return (
    <div className="container mx-auto max-w-5xl px-4 py-10">
      <div className="text-center">
        <h1 className="font-sans text-2xl font-bold text-gray-900">Tarifs</h1>
        <p className="mt-2 text-aideo-muted">
          Un forfait gratuit pour faire le point, des offres payantes à venir pour aller plus loin.
        </p>
      </div>

      <div className="mt-12 grid gap-6 md:grid-cols-3">
        {offres.map((offre) => (
          <Card
            key={offre.nom}
            className={`border-aideo-border ${offre.highlighted ? "ring-2 ring-aideo-primary" : ""}`}
          >
            <CardHeader>
              <CardTitle className="text-lg">{offre.nom}</CardTitle>
              <p className="text-sm text-aideo-muted">{offre.description}</p>
              <div className="flex items-baseline gap-1 pt-2">
                <span className="text-2xl font-bold text-gray-900">{offre.prix}</span>
                <span className="text-aideo-muted">{offre.period}</span>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <ul className="space-y-2 text-sm text-gray-700">
                {offre.features.map((f) => (
                  <li key={f} className="flex items-start gap-2">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-aideo-secondary" />
                    {f}
                  </li>
                ))}
              </ul>
              <Link href={offre.href} className="block">
                <Button
                  className="w-full"
                  variant={offre.highlighted ? "default" : "outline"}
                  disabled={offre.href === "#"}
                >
                  {offre.cta}
                </Button>
              </Link>
            </CardContent>
          </Card>
        ))}
      </div>

      <p className="mt-8 text-center text-sm text-aideo-muted">
        Le paiement pour les offres Aidant et Pro sera disponible dans une prochaine version.
      </p>

      <div className="mt-8 text-center">
        <Link href="/">
          <Button variant="ghost">Retour à l’accueil</Button>
        </Link>
      </div>
    </div>
  );
}
