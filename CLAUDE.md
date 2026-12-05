# CLAUDE.md — token-quest

Token Quest : jeu de QCM en anglais pour apprendre le fonctionnement de l'IA, du code et des workflows IA. Usage personnel de Cedric, société Arcanes.
Règles communes : `~/Developer/CLAUDE.md`. Setup et format des questions : `README.md`.
Projet Dropbox : `/Users/cedricroos/Dropbox/Societes/Arcanes lim srl 100% cedric/1. Portefeuille/IA developer/` (contexte : son `0. Contexte IA/`).
Roadmap (jamais dans Git) : `/Users/cedricroos/Dropbox/Societes/Arcanes lim srl 100% cedric/1. Portefeuille/IA developer/1. Opérations/roadmap-token-quest.md`.

## Stack
- Next.js 16 (App Router), TypeScript, Tailwind CSS 4, Yarn 1.
- Next.js 16 diffère des versions connues : lire `node_modules/next/dist/docs/` avant de coder (voir `AGENTS.md`, réécrit par `next dev` : le committer tel quel).
- Export statique (`output: "export"`) : `yarn build` produit `out/`. Aucun serveur, aucune base de données, aucune variable d'environnement. `cacheComponents` et `partialPrefetching` sont incompatibles avec l'export statique.
- Questions : `data/questions.json`, source unique du jeu, sans lien automatique avec l'abécédaire Dropbox (`/Users/cedricroos/Dropbox/Formation/Abecedaire-IA-Web/`).
- Progression du joueur : `localStorage` du navigateur uniquement (clé `token-quest:v1`, `lib/progress.ts`).

## Contrôles automatiques
- `yarn build` enchaîne `scripts/validate-questions.mjs` (contrôle de `data/questions.json`), `eslint`, puis `next build`. Un échec bloque le déploiement Vercel ; la version précédente reste en ligne.
- Le contrôle avertit (sans bloquer) quand une bonne réponse est nettement plus longue que les mauvaises, et **bloque** si la bonne réponse est la plus longue dans plus de 40 % des questions (au hasard : 25 %). Sans cette règle, choisir toujours la réponse la plus longue donnait 87 % de réussite (constat de la relecture du 05/12/2026).

## Déploiement
- Branche principale : `master`.
- **Exception à la Règle 8, décidée par Cedric le 05/12/2026** : pas de branche `staging` ni de preview ; le travail se fait directement sur `master`. Garde-fous : vérification locale (`yarn dev`, navigateur intégré de Claude Code) et `yarn build` réussi avant chaque push.
- **Vercel = production** : tout push sur `master` déploie sur https://token-quest-roan.vercel.app (projet `token-quest`, équipe Vercel « Advizio », plan Hobby, société Arcanes). `token-quest.vercel.app` appartient à un autre site.
- Tableau de bord Vercel : https://vercel.com/advizio/token-quest — le connecteur Vercel de Claude est relié à l'équipe « Snootme » (Luminaries), pas à celle-ci : vérifier les déploiements par l'adresse publique ou demander à Cedric.
- Les adresses techniques (`token-quest-advizio.vercel.app`…) demandent une connexion Vercel (protection par défaut) ; l'adresse de production est publique.

## Identité et cloisonnement
- Compte GitHub `ArcanesLim`, alias SSH `github-arcanes`, repository privé `ArcanesLim/token-quest`.
- E-mail Git du dépôt : `cedric@snootme.com`, réglé en local (`git config --local`).

## Contenu
- Questions en anglais, niveau pointu et professionnel. Exemples génériques : jamais snootme.com ni détail d'infrastructure réelle (l'adresse du jeu est publique, même si le site n'est pas indexé).
- Chaque question : une seule bonne réponse défendable, trois mauvaises réponses plausibles et de longueur comparable, explication de deux phrases environ.
