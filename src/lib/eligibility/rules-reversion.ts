/**
 * Règles d'éligibilité retraite de réversion.
 * Conjoint décédé, âge, ressources. Ici on signale la possibilité sans détail (cas complexe).
 */

import type { Situation } from "@/types/situation";
import type { RegleResultat } from "./engine";

export function rulesReversion(situation: Situation): RegleResultat {
  // Réversion : veuf/veuve, âge (souvent 55 ans ou plus), durée de mariage, etc.
  // En MVP on propose une info générique si situation couple → peut devenir concerné
  if (situation.age < 55) {
    return { eligible: false, priorite: "prioritaire" };
  }

  return {
    eligible: true,
    priorite: "a_verifier",
    explication:
      "Si vous êtes veuf ou veuve, la retraite de réversion peut vous concerner. Les conditions (âge, durée de mariage, ressources) varient selon les régimes. Contactez la caisse de retraite du défunt.",
  };
}
