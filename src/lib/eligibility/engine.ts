/**
 * Moteur d'éligibilité déclaratif.
 * Chaque aide est évaluée via des règles explicables (decision tree simple).
 */

import type { Situation } from "@/types/situation";
import type { AideEligible, PrioriteAide } from "@/types/aides";
import { DISPOSITIFS } from "@/data/dispositifs";
import { AIDES_IDS } from "@/types/aides";
import { rulesAPA } from "./rules-apa";
import { rulesAPL } from "./rules-apl";
import { rulesReversion } from "./rules-reversion";
import { rulesCSS } from "./rules-css";
import { rulesCreditImpot } from "./rules-credit-impot";
import { rulesAidesLocales } from "./rules-aides-locales";

export interface RegleResultat {
  eligible: boolean;
  priorite: PrioriteAide;
  explication?: string;
  montantMinAnnuel?: number;
  montantMaxAnnuel?: number;
}

type RegleAide = (situation: Situation) => RegleResultat;

const REGLES: Record<string, RegleAide> = {
  [AIDES_IDS.APA]: rulesAPA,
  [AIDES_IDS.APL_ALS]: rulesAPL,
  [AIDES_IDS.REVERSION]: rulesReversion,
  [AIDES_IDS.CSS]: rulesCSS,
  [AIDES_IDS.CREDIT_IMPOT]: rulesCreditImpot,
  [AIDES_IDS.AIDES_LOCALES]: rulesAidesLocales,
};

/**
 * Calcule les aides éligibles pour une situation donnée.
 */
export function calculerAidesEligibles(situation: Situation): AideEligible[] {
  const resultats: AideEligible[] = [];

  for (const [id, regle] of Object.entries(REGLES)) {
    const dispositif = DISPOSITIFS[id];
    if (!dispositif) continue;

    const resultat = regle(situation);
    if (!resultat.eligible) continue;

    resultats.push({
      ...dispositif,
      priorite: resultat.priorite,
      explication: resultat.explication,
      montantMinAnnuel: resultat.montantMinAnnuel ?? dispositif.montantMinAnnuel,
      montantMaxAnnuel: resultat.montantMaxAnnuel ?? dispositif.montantMaxAnnuel,
    });
  }

  return resultats;
}

/**
 * Estimation totale annuelle (fourchette) à partir des aides éligibles.
 */
export function estimationTotaleAnnuelle(aides: AideEligible[]): {
  min: number;
  max: number;
} {
  let min = 0;
  let max = 0;
  for (const aide of aides) {
    min += aide.montantMinAnnuel ?? 0;
    max += aide.montantMaxAnnuel ?? 0;
  }
  return { min, max };
}
