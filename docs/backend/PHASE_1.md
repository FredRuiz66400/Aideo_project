# Aidéo - Backend Phase 1 (implémentée)

## Objectif

Poser une base backend solide, sécurisée et maintenable :

- schéma PostgreSQL clair
- RLS activée
- endpoint API serveur pour l'évaluation
- persistance minimale des évaluations

## Ce qui est en place

- Migration SQL: `supabase/migrations/20260210150000_phase1_core.sql`
  - tables: `profiles`, `benefit_programs`, `eligibility_rules`, `situations`, `assessment_runs`, `assessment_results`, `audit_events`
  - index de base
  - RLS activée
  - policies minimales (profiles, lecture publique des `benefit_programs`)
  - seed des dispositifs V1

- API sécurisée:
  - `POST /api/assess`
  - validation d'entrée stricte avec `zod`
  - calcul d'éligibilité côté serveur
  - persistance anonyme (si activée) dans `situations`, `assessment_runs`, `assessment_results`

- Supabase serveur:
  - `createAdminSupabaseClient()` avec `SUPABASE_SERVICE_ROLE_KEY`
  - clé **jamais exposée au frontend**

## Lancer la phase 1 localement

1. Configurer `.env.local`:

```bash
NEXT_PUBLIC_SUPABASE_URL=...
NEXT_PUBLIC_SUPABASE_ANON_KEY=...
SUPABASE_SERVICE_ROLE_KEY=...
```

2. Appliquer la migration dans Supabase:

- via SQL Editor (copier/coller la migration), ou
- via Supabase CLI (`supabase db push`) si tu as un environnement local.

3. Tester l'API:

```bash
curl -X POST http://localhost:3000/api/assess \
  -H "Content-Type: application/json" \
  -d '{
    "persist": true,
    "situation": {
      "age": 72,
      "situationFamiliale": "seul",
      "vitSeul": true,
      "departement": "75 - Paris",
      "statutLogement": "locataire",
      "revenusMensuels": "1000_1500",
      "aidesDejaPerques": false,
      "difficultesQuotidien": true,
      "aideDomicileExistante": false
    }
  }'
```

## Sécurité - points importants

- Toutes les tables sont sous RLS.
- Les tables sensibles (`situations`, `assessment_*`, `audit_events`) ne sont pas exposées directement au client.
- L'accès passe par des API routes serveur.
- Données minimales: aucune donnée médicale détaillée, uniquement des indicateurs déclaratifs.
