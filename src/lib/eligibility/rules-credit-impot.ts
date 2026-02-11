/**
 * Règles crédit d'impôt services à la personne.
 * Aide à domicile, emploi à domicile — ouvert à tous sous conditions de dépenses.
 */

import type { Situation } from "@/types/situation";
import type { RegleResultat } from "./engine";

export function rulesCreditImpot(situation: Situation): RegleResultat {
  // Crédit d'impôt : dépenses pour services à la personne (aide à domicile, etc.)
  const peutAvoirDesDepenses =
    situation.difficultesQuotidien || situation.aideDomicileExistante || situation.age >= 65;

  if (!peutAvoirDesDepenses) {
    return {
      eligible: true,
      priorite: "complementaire",
      explication: "Si vous employez une aide à domicile ou payez des services à la personne, 50 % des dépenses peuvent être déduites (crédit d'impôt).",
    };
  }

  return {
    eligible: true,
    priorite: "prioritaire",
    explication: "Les dépenses pour aide à domicile ou services à la personne ouvrent droit à un crédit d'impôt de 50 %. Pensez-y lors de votre déclaration.",
  };
}
