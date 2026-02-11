# Aidéo - Backend Phase 2 (prochaine étape)

## Objectif

Rendre la logique métier pilotée par données et administrable sans redeploiement complet.

## Plan recommandé

- **Moteur de règles versionné en base**
  - stocker les decision trees dans `eligibility_rules.rule_tree`
  - versionner les règles (`version`, `effective_from`, `effective_to`)
  - prévoir un fallback si aucune règle active

- **Backoffice admin minimal**
  - CRUD sur `benefit_programs`
  - activation/désactivation de règles
  - aperçu "test règle" sur cas fictif

- **Historisation et audit**
  - tracer les changements dans `audit_events`
  - inclure l'utilisateur admin, la version avant/après

- **Qualité**
  - tests unitaires du parseur de rules JSON
  - tests d'intégration sur 10-15 profils types

## Livrables techniques

- endpoints:
  - `GET /api/admin/programs` ✅ implémenté
  - `POST /api/admin/programs` ✅ implémenté
  - `GET /api/admin/rules` ✅ implémenté
  - `POST /api/admin/rules/publish` ✅ implémenté

- sécurité:
  - protection via `x-admin-key` (`AIDEO_ADMIN_API_KEY`) ✅ implémenté (MVP technique)
  - rate limiting admin ⏳ à ajouter
  - audit systématique des actions d'édition ✅ implémenté

## Avancement supplémentaire réalisé

- Ajout d'un token public par simulation persistée (`assessment_runs.public_token`).
- Endpoint `GET /api/assess/:runId?token=...` pour récupérer un résultat persisté.
- Le parcours frontend utilise maintenant `POST /api/assess` au lieu d'un calcul uniquement local.
