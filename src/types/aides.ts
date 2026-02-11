/**
 * Types pour les dispositifs d'aides et droits sociaux.
 * Chaque aide a une description, un organisme, des critères d'éligibilité.
 */

/** Niveau de priorité / confiance du résultat */
export type PrioriteAide = "prioritaire" | "a_verifier" | "complementaire";

/** Résultat d'éligibilité pour une aide */
export interface AideEligible {
  id: string;
  nom: string;
  description: string;
  /** Montant estimé annuel (fourchette basse) */
  montantMinAnnuel?: number;
  /** Montant estimé annuel (fourchette haute) */
  montantMaxAnnuel?: number;
  /** Organisme compétent pour la démarche */
  organisme: string;
  /** Lien vers la démarche officielle (service-public, etc.) */
  lienDemarche: string;
  priorite: PrioriteAide;
  /** Explication courte pour l'utilisateur */
  explication?: string;
}

/** Catalogue des aides (V1 : APA, APL, réversion, CSS, crédit d'impôt, aides locales) */
export const AIDES_IDS = {
  APA: "apa",
  APL_ALS: "apl_als",
  REVERSION: "reversion",
  CSS: "css",
  CREDIT_IMPOT: "credit_impot",
  AIDES_LOCALES: "aides_locales",
} as const;

export type AideId = (typeof AIDES_IDS)[keyof typeof AIDES_IDS];
