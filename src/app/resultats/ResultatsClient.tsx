"use client";

import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import type { AideEligible } from "@/types/aides";
import { ExternalLink, Shield, AlertCircle, Info } from "lucide-react";

function formatMontant(n: number): string {
  return new Intl.NumberFormat("fr-FR", {
    style: "currency",
    currency: "EUR",
    maximumFractionDigits: 0,
  }).format(n);
}

function AideCard({ aide }: { aide: AideEligible }) {
  const icon =
    aide.priorite === "prioritaire"
      ? Shield
      : aide.priorite === "a_verifier"
        ? AlertCircle
        : Info;
  const Icon = icon;
  const label =
    aide.priorite === "prioritaire"
      ? "Prioritaire"
      : aide.priorite === "a_verifier"
        ? "À vérifier"
        : "Complémentaire";

  return (
    <Card className="border-aideo-border">
      <CardHeader className="pb-2">
        <div className="flex items-start justify-between gap-2">
          <CardTitle className="text-base">{aide.nom}</CardTitle>
          <span className="inline-flex items-center gap-1 rounded-full bg-aideo-background px-2 py-0.5 text-xs font-medium text-aideo-muted">
            <Icon className="h-3 w-3" />
            {label}
          </span>
        </div>
      </CardHeader>
      <CardContent className="space-y-3">
        <p className="text-sm text-gray-700">{aide.description}</p>
        {aide.explication && (
          <p className="text-sm text-aideo-muted">{aide.explication}</p>
        )}
        {(aide.montantMinAnnuel != null || aide.montantMaxAnnuel != null) && (
          <p className="text-sm font-medium text-aideo-primary">
            Estimation annuelle :{" "}
            {aide.montantMinAnnuel != null && aide.montantMaxAnnuel != null
              ? `${formatMontant(aide.montantMinAnnuel)} à ${formatMontant(aide.montantMaxAnnuel)}`
              : aide.montantMaxAnnuel != null
                ? `jusqu'à ${formatMontant(aide.montantMaxAnnuel)}`
                : "variable"}
          </p>
        )}
        <p className="text-xs text-aideo-muted">Organisme : {aide.organisme}</p>
        <a
          href={aide.lienDemarche}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex"
        >
          <Button variant="outline" size="sm" className="gap-1">
            Voir la démarche
            <ExternalLink className="h-3 w-3" />
          </Button>
        </a>
      </CardContent>
    </Card>
  );
}

function SectionAides({
  titre,
  aides,
}: {
  titre: string;
  aides: AideEligible[];
}) {
  if (aides.length === 0) return null;
  return (
    <section>
      <h2 className="mb-4 font-sans text-lg font-semibold text-gray-900">{titre}</h2>
      <div className="space-y-4">
        {aides.map((aide) => (
          <AideCard key={aide.id} aide={aide} />
        ))}
      </div>
    </section>
  );
}

export function ResultatsClient({
  aides,
  estimation,
}: {
  aides: AideEligible[];
  estimation: { min: number; max: number };
}) {

  const prioritaires = aides.filter((a) => a.priorite === "prioritaire");
  const aVerifier = aides.filter((a) => a.priorite === "a_verifier");
  const complementaires = aides.filter((a) => a.priorite === "complementaire");

  return (
    <div className="container mx-auto max-w-3xl px-4 py-10">
      <h1 className="font-sans text-2xl font-bold text-gray-900">Vos résultats</h1>
      <p className="mt-1 text-aideo-muted">
        Voici les aides susceptibles de vous concerner. Les montants sont indicatifs.
      </p>

      {(estimation.min > 0 || estimation.max > 0) && (
        <Card className="mt-8 border-aideo-primary/30 bg-aideo-primary/5">
          <CardContent className="py-6">
            <p className="text-sm font-medium text-aideo-muted">
              Estimation totale annuelle (fourchette)
            </p>
            <p className="mt-1 text-2xl font-bold text-aideo-primary">
              {formatMontant(estimation.min)} à {formatMontant(estimation.max)}
            </p>
          </CardContent>
        </Card>
      )}

      <div className="mt-10 space-y-10">
        <SectionAides titre="Aides prioritaires" aides={prioritaires} />
        <SectionAides titre="Aides à vérifier" aides={aVerifier} />
        <SectionAides titre="Aides complémentaires" aides={complementaires} />
      </div>

      <div className="mt-10 rounded-lg border border-aideo-border bg-aideo-background p-4">
        <p className="flex items-start gap-2 text-sm text-aideo-muted">
          <Shield className="mt-0.5 h-4 w-4 shrink-0 text-aideo-primary" />
          Aidéo fournit des informations indicatives basées sur les données publiques
          disponibles. L’éligibilité définitive et l’attribution relèvent des organismes
          compétents.
        </p>
      </div>

      <div className="mt-8 flex gap-4">
        <Link href="/faire-le-point">
          <Button variant="outline">Modifier ma situation</Button>
        </Link>
        <Link href="/">
          <Button variant="ghost">Retour à l’accueil</Button>
        </Link>
      </div>
    </div>
  );
}
