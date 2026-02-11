# Aidéo - Backend Phase 3 (scalabilité et ops)

## Objectif

Passer d'un backend MVP fiable à un backend "production-ready" pour usage pro.

## Plan recommandé

- **Observabilité**
  - logs structurés API (correlation id)
  - dashboard erreurs et latence
  - alerting (Sentry / Grafana / Supabase logs)

- **Asynchrone**
  - file de jobs (exports PDF, emails, relances)
  - retries + dead-letter queue

- **Sécurité renforcée**
  - rotation régulière des secrets
  - limite stricte des permissions service role
  - revue trimestrielle des policies RLS

- **Performance**
  - index orientés usages réels
  - pagination server-side des historiques
  - cache de lecture sur règles actives

- **Multi-tenant pro**
  - structure "organisation/professionnel/usagers"
  - séparation stricte des données par tenant

## Critères de sortie phase 3

- incident response documenté
- SLA interne défini
- migration rollback testée
- coût infra suivi mensuellement
