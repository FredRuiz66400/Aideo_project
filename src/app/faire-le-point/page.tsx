"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Progress } from "@/components/ui/progress";
import type { Situation, RevenusMensuels, SituationFamiliale, StatutLogement } from "@/types/situation";
import type { AssessApiResponse } from "@/types/assessment";

const ETAPES = ["Profil", "Logement & ressources", "Autonomie"] as const;
const DEPARTEMENTS = [
  "01 - Ain", "02 - Aisne", "03 - Allier", "04 - Alpes-de-Haute-Provence", "05 - Hautes-Alpes",
  "06 - Alpes-Maritimes", "07 - Ardèche", "08 - Ardennes", "09 - Ariège", "10 - Aube",
  "11 - Aude", "12 - Aveyron", "13 - Bouches-du-Rhône", "14 - Calvados", "15 - Cantal",
  "16 - Charente", "17 - Charente-Maritime", "18 - Cher", "19 - Corrèze", "21 - Côte-d'Or",
  "22 - Côtes-d'Armor", "23 - Creuse", "24 - Dordogne", "25 - Doubs", "26 - Drôme",
  "27 - Eure", "28 - Eure-et-Loir", "29 - Finistère", "30 - Gard", "31 - Haute-Garonne",
  "32 - Gers", "33 - Gironde", "34 - Hérault", "35 - Ille-et-Vilaine", "36 - Indre",
  "37 - Indre-et-Loire", "38 - Isère", "39 - Jura", "40 - Landes", "41 - Loir-et-Cher",
  "42 - Loire", "43 - Haute-Loire", "44 - Loire-Atlantique", "45 - Loiret", "46 - Lot",
  "47 - Lot-et-Garonne", "48 - Lozère", "49 - Maine-et-Loire", "50 - Manche", "51 - Marne",
  "52 - Haute-Marne", "53 - Mayenne", "54 - Meurthe-et-Moselle", "55 - Meuse", "56 - Morbihan",
  "57 - Moselle", "58 - Nièvre", "59 - Nord", "60 - Oise", "61 - Orne", "62 - Pas-de-Calais",
  "63 - Puy-de-Dôme", "64 - Pyrénées-Atlantiques", "65 - Hautes-Pyrénées", "66 - Pyrénées-Orientales",
  "67 - Bas-Rhin", "68 - Haut-Rhin", "69 - Rhône", "70 - Haute-Saône", "71 - Saône-et-Loire",
  "72 - Sarthe", "73 - Savoie", "74 - Haute-Savoie", "75 - Paris", "76 - Seine-Maritime",
  "77 - Seine-et-Marne", "78 - Yvelines", "79 - Deux-Sèvres", "80 - Somme", "81 - Tarn",
  "82 - Tarn-et-Garonne", "83 - Var", "84 - Vaucluse", "85 - Vendée", "86 - Vienne",
  "87 - Haute-Vienne", "88 - Vosges", "89 - Yonne", "90 - Territoire de Belfort",
  "91 - Essonne", "92 - Hauts-de-Seine", "93 - Seine-Saint-Denis", "94 - Val-de-Marne",
  "95 - Val-d'Oise", "971 - Guadeloupe", "972 - Martinique", "973 - Guyane", "974 - La Réunion", "976 - Mayotte",
];

const REVENUS_OPTIONS: { value: RevenusMensuels; label: string }[] = [
  { value: "moins_1000", label: "Moins de 1 000 €" },
  { value: "1000_1500", label: "Entre 1 000 € et 1 500 €" },
  { value: "1500_2000", label: "Entre 1 500 € et 2 000 €" },
  { value: "2000_3000", label: "Entre 2 000 € et 3 000 €" },
  { value: "plus_3000", label: "Plus de 3 000 €" },
];

const defaultSituation: Partial<Situation> = {
  age: 65,
  situationFamiliale: "seul",
  vitSeul: true,
  departement: "",
  statutLogement: "locataire",
  revenusMensuels: "1500_2000",
  aidesDejaPerques: false,
  difficultesQuotidien: false,
  aideDomicileExistante: false,
};

export default function FaireLePointPage() {
  const router = useRouter();
  const [etape, setEtape] = useState(0);
  const [situation, setSituation] = useState<Partial<Situation>>(defaultSituation);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const update = <K extends keyof Situation>(key: K, value: Situation[K]) => {
    setSituation((prev) => ({ ...prev, [key]: value }));
  };

  const handleNext = async () => {
    if (etape < ETAPES.length - 1) setEtape((e) => e + 1);
    else {
      setSubmitError(null);
      setIsSubmitting(true);
      const full: Situation = {
        age: situation.age ?? 65,
        situationFamiliale: (situation.situationFamiliale ?? "seul") as SituationFamiliale,
        vitSeul: situation.vitSeul ?? true,
        departement: situation.departement ?? "",
        statutLogement: (situation.statutLogement ?? "locataire") as StatutLogement,
        revenusMensuels: (situation.revenusMensuels ?? "1500_2000") as RevenusMensuels,
        aidesDejaPerques: situation.aidesDejaPerques ?? false,
        difficultesQuotidien: situation.difficultesQuotidien ?? false,
        aideDomicileExistante: situation.aideDomicileExistante ?? false,
      };
      try {
        const response = await fetch("/api/assess", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ situation: full, persist: true }),
        });

        if (!response.ok) {
          throw new Error("Impossible de calculer vos résultats.");
        }

        const data = (await response.json()) as AssessApiResponse;
        const params = new URLSearchParams();
        if (data.runId && data.runToken) {
          params.set("runId", data.runId);
          params.set("token", data.runToken);
        } else {
          params.set("s", btoa(JSON.stringify(full)));
        }
        router.push(`/resultats?${params.toString()}`);
      } catch {
        // Fallback local pour garder un parcours robuste même sans Supabase configuré
        const params = new URLSearchParams();
        params.set("s", btoa(JSON.stringify(full)));
        setSubmitError(
          "La sauvegarde serveur est indisponible pour le moment. Vos résultats sont affichés en mode local indicatif."
        );
        router.push(`/resultats?${params.toString()}`);
      } finally {
        setIsSubmitting(false);
      }
    }
  };

  const handlePrev = () => {
    if (etape > 0) setEtape((e) => e - 1);
  };

  return (
    <div className="container mx-auto max-w-2xl px-4 py-10">
      <div className="mb-8">
        <h1 className="font-sans text-2xl font-bold text-gray-900">Faire le point</h1>
        <p className="mt-1 text-aideo-muted">Répondez en quelques minutes pour voir les aides susceptibles de vous concerner.</p>
        <Progress value={((etape + 1) / ETAPES.length) * 100} className="mt-4" />
        <p className="mt-2 text-sm text-aideo-muted">
          Étape {etape + 1} sur {ETAPES.length} — {ETAPES[etape]}
        </p>
      </div>

      <Card className="border-aideo-border">
        <CardHeader>
          <CardTitle>{ETAPES[etape]}</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          {etape === 0 && (
            <>
              <div className="space-y-2">
                <Label htmlFor="age">Âge</Label>
                <Input
                  id="age"
                  type="number"
                  min={18}
                  max={120}
                  value={situation.age ?? ""}
                  onChange={(e) => update("age", parseInt(e.target.value, 10) || 0)}
                />
              </div>
              <div className="space-y-2">
                <Label>Situation familiale</Label>
                <RadioGroup
                  value={situation.situationFamiliale ?? "seul"}
                  onValueChange={(v) => update("situationFamiliale", v as SituationFamiliale)}
                  className="flex flex-col gap-2"
                >
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="seul" id="sf-seul" />
                    <Label htmlFor="sf-seul" className="font-normal">Seul(e)</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="couple" id="sf-couple" />
                    <Label htmlFor="sf-couple" className="font-normal">En couple</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="famille" id="sf-famille" />
                    <Label htmlFor="sf-famille" className="font-normal">En famille</Label>
                  </div>
                </RadioGroup>
              </div>
              <div className="space-y-2">
                <Label>Vivez-vous seul(e) au domicile ?</Label>
                <RadioGroup
                  value={situation.vitSeul ? "oui" : "non"}
                  onValueChange={(v) => update("vitSeul", v === "oui")}
                  className="flex gap-4"
                >
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="oui" id="vs-oui" />
                    <Label htmlFor="vs-oui" className="font-normal">Oui</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="non" id="vs-non" />
                    <Label htmlFor="vs-non" className="font-normal">Non</Label>
                  </div>
                </RadioGroup>
              </div>
              <div className="space-y-2">
                <Label htmlFor="dep">Département</Label>
                <Select
                  value={situation.departement || ""}
                  onValueChange={(v) => update("departement", v)}
                >
                  <SelectTrigger id="dep">
                    <SelectValue placeholder="Choisir un département" />
                  </SelectTrigger>
                  <SelectContent>
                    {DEPARTEMENTS.map((d) => (
                      <SelectItem key={d} value={d}>
                        {d}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </>
          )}

          {etape === 1 && (
            <>
              <div className="space-y-2">
                <Label>Logement</Label>
                <RadioGroup
                  value={situation.statutLogement ?? "locataire"}
                  onValueChange={(v) => update("statutLogement", v as StatutLogement)}
                  className="flex flex-col gap-2"
                >
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="proprietaire" id="log-prop" />
                    <Label htmlFor="log-prop" className="font-normal">Propriétaire</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="locataire" id="log-loc" />
                    <Label htmlFor="log-loc" className="font-normal">Locataire</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="heberge" id="log-heb" />
                    <Label htmlFor="log-heb" className="font-normal">Hébergé(e)</Label>
                  </div>
                </RadioGroup>
              </div>
              <div className="space-y-2">
                <Label>Revenus mensuels du foyer (fourchette)</Label>
                <Select
                  value={situation.revenusMensuels ?? ""}
                  onValueChange={(v) => update("revenusMensuels", v as RevenusMensuels)}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Choisir une fourchette" />
                  </SelectTrigger>
                  <SelectContent>
                    {REVENUS_OPTIONS.map((o) => (
                      <SelectItem key={o.value} value={o.value}>
                        {o.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Percevez-vous déjà des aides (APA, APL, etc.) ?</Label>
                <RadioGroup
                  value={situation.aidesDejaPerques ? "oui" : "non"}
                  onValueChange={(v) => update("aidesDejaPerques", v === "oui")}
                  className="flex gap-4"
                >
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="oui" id="aid-oui" />
                    <Label htmlFor="aid-oui" className="font-normal">Oui</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="non" id="aid-non" />
                    <Label htmlFor="aid-non" className="font-normal">Non</Label>
                  </div>
                </RadioGroup>
              </div>
            </>
          )}

          {etape === 2 && (
            <>
              <div className="space-y-2">
                <Label>Avez-vous des difficultés dans les gestes du quotidien ?</Label>
                <RadioGroup
                  value={situation.difficultesQuotidien ? "oui" : "non"}
                  onValueChange={(v) => update("difficultesQuotidien", v === "oui")}
                  className="flex gap-4"
                >
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="oui" id="diff-oui" />
                    <Label htmlFor="diff-oui" className="font-normal">Oui</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="non" id="diff-non" />
                    <Label htmlFor="diff-non" className="font-normal">Non</Label>
                  </div>
                </RadioGroup>
              </div>
              <div className="space-y-2">
                <Label>Bénéficiez-vous déjà d&apos;une aide à domicile ?</Label>
                <RadioGroup
                  value={situation.aideDomicileExistante ? "oui" : "non"}
                  onValueChange={(v) => update("aideDomicileExistante", v === "oui")}
                  className="flex gap-4"
                >
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="oui" id="dom-oui" />
                    <Label htmlFor="dom-oui" className="font-normal">Oui</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="non" id="dom-non" />
                    <Label htmlFor="dom-non" className="font-normal">Non</Label>
                  </div>
                </RadioGroup>
              </div>
            </>
          )}

          <div className="flex justify-between pt-4">
            <Button type="button" variant="outline" onClick={handlePrev} disabled={etape === 0}>
              Précédent
            </Button>
            <Button type="button" onClick={handleNext} disabled={isSubmitting}>
              {etape < ETAPES.length - 1
                ? "Suivant"
                : isSubmitting
                  ? "Analyse en cours..."
                  : "Voir mes résultats"}
            </Button>
          </div>
          {submitError && (
            <p className="text-sm text-aideo-muted">{submitError}</p>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
