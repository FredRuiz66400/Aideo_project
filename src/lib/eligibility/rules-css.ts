/**
 * Règles d'éligibilité Complémentaire santé solidaire (CSS).
 * Revenus sous plafond (approximation).
 */

import type { Situation } from "@/types/situation";
import type { RegleResultat } from "./engine";

export function rulesCSS(situation: Situation): RegleResultat {
  const revenusTresModestes =
    situation.revenusMensuels === "moins_1000" ||
    situation.revenusMensuels === "1000_1500";

  if (revenusTresModestes) {
    return {
      eligible: true,
      priorite: "prioritaire",
      explication: "Vos revenus peuvent être dans le plafond de la CSS. Renseignez-vous auprès de votre caisse d'assurance maladie.",
    };
  }

  if (situation.revenusMensuels === "1500_2000") {
    return {
      eligible: true,
      priorite: "a_verifier",
      explication: "La CSS dépend du revenu fiscal de référence. Vérifiez votre éligibilité sur ameli.fr.",
    };
  }

  return { eligible: false, priorite: "prioritaire" };
}
