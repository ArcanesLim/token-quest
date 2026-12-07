# CLAUDE.md — token-quest

Token Quest : jeu de QCM en anglais, en français et en néerlandais (sélecteur FR | EN | NL) pour apprendre le fonctionnement de l'IA, du code et des workflows IA. Usage personnel de Cedric, société Arcanes.
Règles communes : `~/Developer/CLAUDE.md`. Setup et format des questions : `README.md`.
Projet Dropbox : `/Users/cedricroos/Dropbox/Societes/Arcanes lim srl 100% cedric/1. Portefeuille/IA developer/` (contexte : son `0. Contexte IA/`).
Roadmap (jamais dans Git) : `/Users/cedricroos/Dropbox/Societes/Arcanes lim srl 100% cedric/1. Portefeuille/IA developer/1. Opérations/roadmap-token-quest.md`.

## Stack
- Next.js 16 (App Router), TypeScript, Tailwind CSS 4, Yarn 1.
- Next.js 16 diffère des versions connues : lire `node_modules/next/dist/docs/` avant de coder (voir `AGENTS.md`, réécrit par `next dev` : le committer tel quel).
- Export statique (`output: "export"`) : `yarn build` produit `out/`. Aucun serveur, aucune base de données, aucune variable d'environnement. `cacheComponents` et `partialPrefetching` sont incompatibles avec l'export statique.
- Questions : `data/questions.json`, source unique du jeu, sans lien automatique avec l'abécédaire Dropbox (`/Users/cedricroos/Dropbox/Formation/Abecedaire-IA-Web/`). Trilingue : chaque thème et chaque question portent un bloc `en`, un bloc `fr` et un bloc `nl` (format dans `README.md`).
- Onglet « Comprendre » (« Learn ») : `data/guide.json` (onze fiches, format dans `README.md`), affiché par `components/Guide.tsx` ; chaque fiche lance une mini-partie « Teste-toi » sur ses questions liées (mode `guide` de `lib/game.ts`). Règle : aucun chiffre sans source, adresse et date ; contenu relu par ChatGPT (comparateur) avant publication, arbitrages consignés dans la roadmap.
- Langue de l'interface : `lib/lang.ts` (langue du navigateur à la première visite, puis choix mémorisé, clé `token-quest:lang`) ; textes de l'interface dans `lib/i18n.ts` ; sélecteur `components/LanguageToggle.tsx`. Le titre de l'onglet est rendu par `components/TokenQuest.tsx` (pas dans les métadonnées de `app/layout.tsx`, que Next.js réapplique après coup).
- Progression du joueur : `localStorage` du navigateur uniquement (clé `token-quest:v1`, `lib/progress.ts`).

## Contrôles automatiques
- `yarn build` enchaîne `scripts/validate-questions.mjs` (contrôle de `data/questions.json`), `scripts/validate-guide.mjs` (contrôle de `data/guide.json`), `eslint`, puis `next build`. Un échec bloque le déploiement Vercel ; la version précédente reste en ligne.
- Le contrôle **bloque** si une question n'a pas ses trois langues, ou si la bonne réponse est la plus longue dans plus de 40 % des questions dans l'une des trois langues (au hasard : 25 %). Sans cette règle, choisir toujours la réponse la plus longue donnait 87 % de réussite (constat de la relecture du 05/12/2026). Il **bloque** aussi tout synonyme interdit par le lexique (`data/lexique.json`, champs `interdits` et `exceptions`), après avoir retiré le contenu entre parenthèses. Il avertit (sans bloquer) quand une bonne réponse est nettement plus longue que les mauvaises, et quand un texte français a une espace ordinaire avant « : ; ? ! % ».

## Déploiement
- Branche principale : `master`.
- **Exception à la Règle 8, décidée par Cedric le 05/12/2026** : pas de branche `staging` ni de preview ; le travail se fait directement sur `master`. Garde-fous : vérification locale (`yarn dev`, navigateur intégré de Claude Code) et `yarn build` réussi avant chaque push.
- **Vercel = production** : tout push sur `master` déploie sur https://token-quest-roan.vercel.app (projet `token-quest`, équipe Vercel « Advizio », plan Hobby, société Arcanes). `token-quest.vercel.app` appartient à un autre site.
- Tableau de bord Vercel : https://vercel.com/advizio/token-quest — le connecteur Vercel de Claude est relié à l'équipe « Snootme » (Luminaries), pas à celle-ci : vérifier les déploiements par l'adresse publique ou demander à Cedric.
- Les adresses techniques (`token-quest-advizio.vercel.app`…) demandent une connexion Vercel (protection par défaut) ; l'adresse de production est publique.

## Identité et cloisonnement
- Compte GitHub `ArcanesLim`, alias SSH `github-arcanes`, repository privé `ArcanesLim/token-quest`.
- E-mail Git du repository : `cedric@snootme.com`, réglé en local (`git config --local`).

## Contenu
- Questions en anglais, en français et en néerlandais (tutoiement « je / jij », jamais « u » ; néerlandais de Flandre ; même jargon anglais non traduit), niveau pointu et professionnel. **Lexique unique** (décision de Cedric, 05/12/2026) : `data/lexique.json`, pour tout le jeu et les trois langues. Le jargon technique devenu générique garde sa forme (LLM, token, prompt, system prompt, context window, agent, harness, repository, commit, merge, staging, endpoint, prompt injection, sandbox…), jamais traduit ni remplacé par un synonyme (ni « le modèle », ni « jeton », ni « dépôt », ni « recette ») ; il est expliqué une fois entre parenthèses à sa première mention dans une carte de niveau Bases, avec l'explication du lexique. Les mots français restent pour l'usage courant (serveur, navigateur, base de données, application web, déploiement, branche, entraînement, poids). IA seulement pour le domaine, jamais pour désigner un LLM. Écart assumé : l'abécédaire Dropbox impose encore « dépôt » et « point de terminaison ». Français : tutoiement, jamais « repo », « app », « la base », « mise en prod » ; espaces insécables (U+00A0 avant « : % » et dans « », U+202F avant « ; ? ! »). Exemples génériques : jamais snootme.com ni détail d'infrastructure réelle (l'adresse du jeu est publique, même si le site n'est pas indexé).
- Chaque question : une seule bonne réponse défendable, trois mauvaises réponses plausibles et de longueur comparable.
- **Priorité : la didactique** (décision de Cedric, 05/12/2026). L'explication affichée après la réponse a quatre parties, dans chaque langue : `principle` (le principe en langage simple, aucun mot à connaître d'avance), `example` (situation générique d'entreprise : boutique en ligne, service client, factures… ; jamais les sociétés de Cedric), `pitfall` (le piège, facultatif) et `practice` (« Dans ta pratique » : actions concrètes applicables). Modèles validés : prompting-006 et llm-019. Composant d'affichage : `components/Explanation.tsx`.
