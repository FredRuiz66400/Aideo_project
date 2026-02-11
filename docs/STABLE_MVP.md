# Aidéo - Version MVP stable (présentation)

## Objectif de cette version

Avoir une version fiable, démontrable et cohérente:

- parcours utilisateur complet
- résultats lisibles et actionnables
- backend sommaire mais robuste
- sans dépendre d'une configuration complexe pour la démo

## Fonctionnalités stables validées

- Accueil: `GET /`
- Formulaire multi-étapes: `GET /faire-le-point`
- Résultats: `GET /resultats` (mode local fallback + mode persisté)
- Tarifs: `GET /tarifs`
- Mentions légales: `GET /mentions-legales`
- API évaluation: `POST /api/assess`

## Mode démo recommandé (prioritaire)

Pour une présentation stable:

```bash
npm run build
npm run start -- -p 3000
```

Puis vérifier:

```bash
npm run check:smoke
```

## Variables d'environnement

Minimum pour démo front + logique métier:

- aucune variable strictement obligatoire (fallback local opérationnel)

Pour persistance Supabase:

- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- `SUPABASE_SERVICE_ROLE_KEY`

Pour endpoints admin:

- `AIDEO_ADMIN_API_KEY`

## Points de vigilance avant démonstration

- utiliser `next start` plutôt que `next dev` (plus stable)
- fermer les anciens process Node sur 3000 si nécessaire
- si souci d'assets: supprimer `.next` puis rebuild
- ne pas montrer les endpoints admin sans clé
