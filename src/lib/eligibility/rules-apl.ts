/**
 * Règles d'éligibilité APL / ALS.
 * Locataire, plafonds de ressources (approximation fourchettes).
 */

import type { Situation } from "@/types/situation";
import type { RegleResultat } from "./engine";

export function rulesAPL(situation: Situation): RegleResultat {
  if (situation.statutLogement !== "locataire") {
    return { eligible: false, priorite: "prioritaire" };
  }

  // Revenus dans des fourchettes plausibles pour APL (très simplifié)
  const revenusModestes =
    situation.revenusMensuels === "moins_1000" ||
    situation.revenusMensuels === "1000_1500" ||
    situation.revenusMensuels === "1500_2000";

  if (revenusModestes) {
    return {
      eligible: true,
      priorite: "prioritaire",
      explication: "En tant que locataire avec des revenus dans les plafonds, vous pouvez déposer une demande d'APL auprès de la CAF ou de la MSA.",
    };
  }

  return {
    eligible: true,
    priorite: "a_verifier",
    explication: "L'APL dépend des plafonds de ressources et de votre situation. Faites une simulation sur caf.fr pour une estimation.",
  };
}
