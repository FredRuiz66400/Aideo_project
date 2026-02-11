/**
 * Types pour la situation déclarative (parcours "Faire le point").
 * Données minimales, pas de données de santé stockées.
 */

/** Fourchette de revenus mensuels (pour éligibilité) */
export type RevenusMensuels =
  | "moins_1000"
  | "1000_1500"
  | "1500_2000"
  | "2000_3000"
  | "plus_3000";

/** Situation familiale */
export type SituationFamiliale = "seul" | "couple" | "famille";

/** Statut logement */
export type StatutLogement = "proprietaire" | "locataire" | "heberge";

/** Situation complète saisie par l'utilisateur */
export interface Situation {
  // Étape 1 — Profil
  age: number;
  situationFamiliale: SituationFamiliale;
  vitSeul: boolean;
  departement: string;

  // Étape 2 — Logement & ressources
  statutLogement: StatutLogement;
  revenusMensuels: RevenusMensuels;
  aidesDejaPerques: boolean;

  // Étape 3 — Autonomie
  difficultesQuotidien: boolean;
  aideDomicileExistante: boolean;
}

/** Valeurs par défaut pour initialisation du formulaire */
export const SITUATION_DEFAULT: Partial<Situation> = {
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
