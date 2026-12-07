# Token Quest

Jeu de questionnaire à choix multiples, en anglais, en français et en néerlandais (sélecteur FR | EN | NL), pour apprendre le fonctionnement de l'IA, du code et des workflows IA. Usage personnel, société Arcanes.

En ligne : https://token-quest-roan.vercel.app (tout push sur `master` y est déployé par Vercel, projet `token-quest` de l'équipe « Advizio »).

## Lancer en local

```bash
yarn install
yarn dev
```

Puis ouvrir http://localhost:3000.

## Vérifier avant de pousser

```bash
yarn build
```

Enchaîne le contrôle des questions (`yarn validate`), le lint (`yarn lint`) et l'export statique dans `out/`. Vercel lance la même commande : une erreur bloque le déploiement et laisse la version précédente en ligne.

## Ajouter une question

Ajouter un objet dans la liste `questions` de `data/questions.json`, avec ses deux langues :

```json
{
  "id": "web-026",
  "theme": "web",
  "level": "practitioner",
  "type": "scenario",
  "en": { "term": "…", "question": "…", "correct": "…", "distractors": ["…", "…", "…"],
          "principle": "…", "example": "…", "pitfall": "…", "practice": "…" },
  "fr": { "term": "… (terme anglais)", "question": "…", "correct": "…", "distractors": ["…", "…", "…"],
          "principle": "…", "example": "…", "pitfall": "…", "practice": "…" },
  "nl": { "term": "…", "question": "…", "correct": "…", "distractors": ["…", "…", "…"],
          "principle": "…", "example": "…", "pitfall": "…", "practice": "…" }
}
```

| Champ | Contenu |
|---|---|
| `id` | Identifiant unique au format `theme-001` |
| `theme` | Un `id` de la liste `themes` (`llm`, `prompting`, `agents`, `coding`, `web`, `security`) |
| `level` | `basics`, `practitioner` ou `expert` |
| `type` | `definition`, `distinction` ou `scenario` |
| `term` | Le terme travaillé, affiché sous l'explication ; en français, suivi du terme anglais entre parenthèses |
| `question` | L'énoncé |
| `correct` | La bonne réponse |
| `distractors` | Exactement 3 mauvaises réponses, plausibles et de longueur comparable |
| `principle` | « Le principe » : ce qui se passe et pourquoi la bonne réponse est juste, en langage simple, chaque terme technique expliqué là où il apparaît (60 à 110 mots) |
| `example` | « Exemple » : une situation générique d'entreprise avec des chiffres ou des phrases réelles ; retours à la ligne permis (50 à 100 mots) ; `""` pour ne pas l'afficher |
| `pitfall` | « Le piège » : l'erreur classique, en une ou deux phrases ; `""` s'il n'y en a pas |
| `practice` | « Dans ta pratique » : 1 à 3 actions applicables, mises en évidence (30 à 70 mots) ; `""` pour ne pas l'afficher |

Les réponses sont mélangées à chaque affichage. Varier la longueur : la bonne réponse ne doit pas être systématiquement la plus longue (le build bloque au-delà de 40 % des questions, dans chaque langue). Vocabulaire : lexique unique `data/lexique.json`, dans les trois langues. Le jargon technique garde sa forme (LLM, token, prompt, repository, merge, staging…), jamais traduit ni remplacé par un synonyme ; il est expliqué une fois entre parenthèses à sa première mention dans une carte de niveau Bases. Un synonyme interdit (« le modèle », « jeton », « dépôt »…) bloque le build ; le contenu entre parenthèses et les exceptions du lexique ne sont pas contrôlés. En français : tutoiement, espace insécable avant « : ; ? ! % » (le contrôle avertit sinon). Un nouveau thème s'ajoute dans la liste `themes` (`id`, puis `en`, `fr` et `nl` avec `label` et `description`), sans toucher au code.

## Modifier l'onglet « Comprendre »

`data/guide.json` contient les onze fiches de l'onglet « Comprendre » (« Learn »), dans l'ordre d'affichage. Chaque fiche :

| Champ | Contenu |
|---|---|
| `id` | Identifiant en minuscules, mots reliés par des tirets |
| `updated` | Date de la dernière vérification des chiffres (`AAAA-MM-JJ`) |
| `questions` | Au moins 3 identifiants de questions du quiz, joués par le bouton « Teste-toi » |
| `ordered` | Facultatif ; `false` si les étapes du schéma ne se suivent pas (pastilles, pas de flèches) |
| `schema` | `fr`, `en` et `nl` : 2 à 8 étapes `{ "label", "detail" }`, même nombre dans les trois langues |
| `fr`, `en`, `nl` | `title`, `summary`, `principle`, `example`, `pitfall` (`""` s'il n'y en a pas), `practice` |
| `figures` | Au moins 1 chiffre : `fr`, `en`, `nl`, `source`, `url` (https), `date` (`AAAA`, `AAAA-MM` ou `AAAA-MM-JJ`), `estimate` (`true` pour une estimation) |

Règle : aucun chiffre sans source, adresse et date ; une estimation dit qui estime. `scripts/validate-guide.mjs` contrôle ces champs, l'existence des questions liées et le lexique, et bloque le build en cas d'erreur.

## Fonctionnement

- `app/page.tsx` affiche `components/TokenQuest.tsx`, qui enchaîne trois écrans : accueil (`Home`), partie (`Play`), résultats (`Results`).
- `lib/deck.ts` tire 10 questions au hasard, en favorisant celles ratées et jamais vues (répétition espacée simplifiée).
- `lib/progress.ts` garde la progression dans le navigateur (`localStorage`) : rien n'est envoyé à un serveur. Elle est commune aux deux langues.
- `lib/lang.ts` et `lib/i18n.ts` gèrent la langue (celle du navigateur à la première visite, puis le choix du sélecteur) et les textes de l'interface.

## Design

Piste « affiche » : fond blanc, texte noir, titres en capitales condensées (Archivo Narrow), texte courant en Geist, un aplat de couleur franche par thème. Pas de mode sombre.

- **Couleurs et polices** : `app/globals.css` (couleurs de thème `--color-t-*`, encre, papier, vert et rouge de jugement) et `app/layout.tsx` (polices).
- **Couleur d'un thème** : `lib/themeStyle.ts`, la même partout (accueil, partie, fiches). Pour changer une couleur, modifier `app/globals.css` ; elle doit garder un contraste d'au moins 4,5 pour 1 avec le texte noir.
- **Jugement d'une réponse** : toujours un ✓ ou un ✗ et un mot, jamais la couleur seule.

## Mesure des visites

Les visites sont comptées par **Vercel Web Analytics** (composant `<Analytics />` dans `app/layout.tsx`), sans cookie. Rien n'est envoyé tant que Vercel Analytics n'est pas activé dans le projet (Vercel, projet, onglet « Analytics », bouton « Enable »). Plan gratuit : 50 000 événements par mois, usage non commercial. Les durées de jeu et de lecture ne sont pas mesurées : elles demandent des événements personnalisés, absents du plan gratuit. Décision de Cedric du 06/12/2026 ; elle remplace le choix initial « pas de mesure d'audience ».
