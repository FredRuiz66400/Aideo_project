/**
 * Règles d'éligibilité APA (Allocation personnalisée d'autonomie).
 * Source : service-public.fr — 60 ans et plus, perte d'autonomie, résidence en France.
 */

import type { Situation } from "@/types/situation";
import type { RegleResultat } from "./engine";

export function rulesAPA(situation: Situation): RegleResultat {
  if (situation.age < 60) {
    return { eligible: false, priorite: "prioritaire" };
  }

  // APA à domicile : difficultés au quotidien ou aide déjà en place
  const potentiellementEligible = situation.difficultesQuotidien || situation.aideDomicileExistante;
  if (!potentiellementEligible) {
    return {
      eligible: true,
      priorite: "a_verifier",
      explication: "L'APA est ouverte aux 60 ans et plus. Un bilan d'autonomie (GIR) par le département confirmera l'éligibilité.",
    };
  }

  return {
    eligible: true,
    priorite: "prioritaire",
    explication: "Votre situation peut ouvrir droit à l'APA. Adressez-vous à votre Conseil départemental pour une demande.",
  };
}
