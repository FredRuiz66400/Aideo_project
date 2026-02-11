/**
 * Catalogue des dispositifs d'aides (données publiques, descriptifs).
 * Les règles d'éligibilité sont dans eligibility/.
 */

import type { AideEligible } from "@/types/aides";
import { AIDES_IDS } from "@/types/aides";

/** Descriptifs et liens officiels des aides (sources publiques) */
export const DISPOSITIFS: Record<string, Omit<AideEligible, "priorite" | "explication">> = {
  [AIDES_IDS.APA]: {
    id: AIDES_IDS.APA,
    nom: "Allocation personnalisée d'autonomie (APA)",
    description:
      "Aide financière pour les personnes de 60 ans et plus en perte d'autonomie, pour financer des aides à domicile ou un placement en établissement.",
    montantMinAnnuel: 0,
    montantMaxAnnuel: 21000,
    organisme: "Conseil départemental",
    lienDemarche: "https://www.service-public.fr/particuliers/vosdroits/F32100",
  },
  [AIDES_IDS.APL_ALS]: {
    id: AIDES_IDS.APL_ALS,
    nom: "Aide personnalisée au logement (APL) / Allocation de logement social (ALS)",
    description:
      "Aide au paiement du loyer ou des charges pour les locataires sous conditions de ressources.",
    montantMinAnnuel: 0,
    montantMaxAnnuel: 6000,
    organisme: "Caisse d'allocations familiales (CAF) ou MSA",
    lienDemarche: "https://www.service-public.fr/particuliers/vosdroits/N31996",
  },
  [AIDES_IDS.REVERSION]: {
    id: AIDES_IDS.REVERSION,
    nom: "Retraite de réversion",
    description:
      "Part de la retraite du conjoint décédé versée au survivant, sous conditions (âge, ressources, durée de mariage).",
    montantMinAnnuel: 0,
    montantMaxAnnuel: 12000,
    organisme: "Caisse de retraite du défunt",
    lienDemarche: "https://www.service-public.fr/particuliers/vosdroits/F23408",
  },
  [AIDES_IDS.CSS]: {
    id: AIDES_IDS.CSS,
    nom: "Complémentaire santé solidaire (CSS)",
    description:
      "Prise en charge du reste à charge des soins (mutuelle) pour les personnes à revenus modestes.",
    montantMinAnnuel: 0,
    montantMaxAnnuel: 1200,
    organisme: "Caisse d'assurance maladie (CPAM)",
    lienDemarche: "https://www.service-public.fr/particuliers/vosdroits/F31800",
  },
  [AIDES_IDS.CREDIT_IMPOT]: {
    id: AIDES_IDS.CREDIT_IMPOT,
    nom: "Crédit d'impôt services à la personne",
    description:
      "Réduction ou crédit d'impôt de 50 % des dépenses engagées pour des services à la personne (aide à domicile, etc.).",
    montantMinAnnuel: 0,
    montantMaxAnnuel: 7500,
    organisme: "Impôts (déclaration de revenus)",
    lienDemarche: "https://www.service-public.fr/particuliers/vosdroits/F20466",
  },
  [AIDES_IDS.AIDES_LOCALES]: {
    id: AIDES_IDS.AIDES_LOCALES,
    nom: "Aides locales départementales",
    description:
      "Chaque département peut proposer des aides spécifiques (fonds de solidarité logement, aides à l'équipement, etc.).",
    montantMinAnnuel: 0,
    montantMaxAnnuel: undefined,
    organisme: "Conseil départemental, CCAS, mairie",
    lienDemarche: "https://www.service-public.fr/particuliers/vosdroits/N31800",
  },
};
