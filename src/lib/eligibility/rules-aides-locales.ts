/**
 * Aides locales départementales — générique.
 * Toujours mentionné : chaque département a des dispositifs.
 */

import type { Situation } from "@/types/situation";
import type { RegleResultat } from "./engine";

export function rulesAidesLocales(situation: Situation): RegleResultat {
  return {
    eligible: true,
    priorite: "complementaire",
    explication: `Des aides spécifiques existent dans votre département (${situation.departement || "votre département"}). Contactez le Conseil départemental ou votre mairie pour un accueil de proximité.`,
  };
}
