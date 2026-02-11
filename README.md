# Aidéo

Plateforme française d’orientation aux aides et droits sociaux pour personnes âgées et aidants.

Le produit **n’attribue pas d’aides** et ne remplace pas les organismes publics. Il analyse une situation déclarative et indique les aides et droits potentiellement mobilisables, avec des estimations et des liens officiels.

## Stack

- **Frontend** : Next.js (App Router), TypeScript, Tailwind CSS, composants type shadcn/ui
- **Backend** : Supabase (auth magic link, PostgreSQL, RLS), logique métier côté serveur

## Démarrage

```bash
npm install
cp .env.example .env.local
# Renseigner NEXT_PUBLIC_SUPABASE_URL et NEXT_PUBLIC_SUPABASE_ANON_KEY
npm run dev
```

Ouvrir [http://localhost:3000](http://localhost:3000).

## Parcours MVP

1. **Accueil** — Headline, CTA « Faire le point gratuitement », réassurance (gratuit, données non conservées, indicatif).
2. **Faire le point** — Formulaire multi-étapes : Profil (âge, situation familiale, département), Logement & ressources, Autonomie.
3. **Résultats** — Aides prioritaires / à vérifier / complémentaires, estimation annuelle, liens « Voir la démarche ».
4. **Mentions légales** — Disclaimer : informations indicatives, éligibilité définitive par les organismes compétents.
5. **Tarifs** — Gratuit, Aidant 19 €/mois, Pro 149 €/mois (paiement mocké en MVP).

## Éligibilité (V1)

Règles déclaratives pour : APA, APL/ALS, Retraite de réversion, Complémentaire santé solidaire (CSS), Crédit d’impôt services à domicile, Aides locales départementales. Fichiers dans `src/lib/eligibility/`.

## Backend (roadmap)

- Phase 1 implémentée: `docs/backend/PHASE_1.md`
- Phase 2 plan: `docs/backend/PHASE_2.md`
- Phase 3 plan: `docs/backend/PHASE_3.md`

Endpoint principal:

- `POST /api/assess` (validation serveur + calcul + persistance optionnelle)
- `GET /api/assess/:runId?token=...` (récupération d'un résultat persisté)

Endpoints admin (MVP technique):

- `GET /api/admin/programs`
- `POST /api/admin/programs`
- `GET /api/admin/rules`
- `POST /api/admin/rules/publish`

Protection admin:

- Header requis: `x-admin-key`
- Secret: `AIDEO_ADMIN_API_KEY` dans `.env.local`

## Mode stable (présentation)

- Guide: `docs/STABLE_MVP.md`
- Smoke test: `npm run check:smoke`

## Structure

- `src/app/` — Pages (accueil, faire-le-point, resultats, tarifs, mentions-legales)
- `src/components/` — UI réutilisable et layout
- `src/lib/` — Utilitaires, moteur d’éligibilité, Supabase
- `src/types/` — Types situation et aides
- `src/data/` — Catalogue des dispositifs

## Conformité

- Données minimales, pas de données de santé stockées
- RGPD by design, hébergement UE
- Sources publiques citées
