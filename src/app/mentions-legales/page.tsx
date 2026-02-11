import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function MentionsLegalesPage() {
  return (
    <div className="container mx-auto max-w-3xl px-4 py-10">
      <h1 className="font-sans text-2xl font-bold text-gray-900">Mentions légales & Disclaimer</h1>

      <Card className="mt-8 border-aideo-border">
        <CardHeader>
          <CardTitle className="text-lg">Information importante</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4 text-sm text-gray-700">
          <p>
            <strong>Aidéo</strong> est une plateforme d’orientation aux aides et droits sociaux
            pour les personnes âgées et les aidants. Elle ne remplace pas les organismes publics
            et n’attribue aucune aide.
          </p>
          <p>
            Aidéo analyse une situation déclarative et indique les aides et droits
            potentiellement mobilisables, avec des estimations et des liens vers les sources
            officielles. Les montants et critères affichés sont indicatifs et basés sur les
            données publiques disponibles au moment de l’analyse.
          </p>
          <p>
            <strong>L’éligibilité définitive et l’attribution des aides relèvent des organismes
            compétents</strong> (Conseils départementaux, CAF, CPAM, caisses de retraite, etc.).
            Seules leurs décisions font foi.
          </p>
          <p>
            Les sources utilisées sont publiques (service-public.fr, sites des organismes).
            Aucun scraping sauvage n’est effectué. Les données personnelles sont traitées dans
            le respect du RGPD, avec collecte minimale et hébergement en Union européenne.
          </p>
        </CardContent>
      </Card>

      <div className="mt-8">
        <Link href="/">
          <Button variant="outline">Retour à l’accueil</Button>
        </Link>
      </div>
    </div>
  );
}
