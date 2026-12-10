# CLAUDE.md

Ce dépôt contient **deux projets distincts** qui partagent la même racine :

1. **La Plateforme Formation Vibe Coding** (Wemodo) — application web statique pour les apprenants : parcours coaching, glossaire, prompts, outils et **quizz de certification**. **C'est la partie sur laquelle on travaille en priorité.**
2. **Le pipeline de génération de slides de cours pour Figma** (agents IA + plugin Figma). Hors périmètre sauf demande explicite.

La langue de travail (UI, contenus, commits, docs) est le **français**.

---

## 1. Plateforme — périmètre des fichiers

| Chemin | Rôle |
|---|---|
| `index.html` | Point d'entrée unique. Contient les points de montage (`#viewWelcome`, `#viewQuizz`, …). |
| `js/app.js` | `AppController` : navigation par onglets, routage `?tab=…`, état d'auth, init paresseuse des vues. |
| `js/supabaseClient.js` | Client Supabase (chargé via CDN jsDelivr) : auth email/mot de passe + progression du Parcours. |
| `components/*.js` | Une vue / un composant par fichier. `components/index.js` est le barrel d'export. |
| `components/QuizzView.js` | **Quizz** : contrôleur et rendu des écrans (accueil, session, examen, bilan). |
| `components/quiz/engine.js` | Logique pure du quizz : tirages, sessions, scores, indicateur de préparation. |
| `components/quiz/storage.js` | Persistance locale du quizz (`localStorage`, repli mémoire). |
| `data/quiz/` | Banque de questions (`t1.js` … `t5.js`), `config.js` (thèmes + paramètres d'épreuve), `index.js` (agrégation). |
| `data/app-data.js` | Données hors quizz : `GLOSSARY_DATA`, `PROMPTS_DATA`, `TOOLS_DATA`, `PARCOURS_DATA`. |
| `css/tokens.css`, `css/layout.css`, `css/components.css`, `css/quiz.css` | Design tokens, layout, composants ; styles du quizz dans `quiz.css` (classes `qz-*`). |
| `tools/` | Outils Node sans dépendance : `validate-quiz-bank.mjs`, `check-similarity.mjs`, `serve.mjs` (serveur local). |
| `assets/wemodo/` | Logos, favicons, réseaux sociaux et Qualiopi de Wemodo. |
| `assets/tools/` | Logos officiels des outils (`<id>.svg`, même `id` que dans `TOOLS_DATA`), affichés par `ToolsView.js` (liste `TOOL_LOGO_IDS`, repli sur l'initiale). Sources : Simple Icons et LobeHub Icons. Le reste d'`assets/` appartient au pipeline de slides. |
| `supabase/` | `config.toml` + migrations SQL (tables `allowed_emails`, `profiles`, `parcours_homework_progress`, RPC `is_email_allowed`). |
| `vercel.json` | Déploiement statique (`buildCommand: null`, `outputDirectory: "."`, `cleanUrls`). |
| `PRODUCT.md`, `DESIGN.md`, `.impeccable/` | Brief produit, design system néo-brutaliste, critiques UI. |

**À ne pas confondre :**
- `quizz-export/` : export React/TS d'un autre produit (« Quizz IA Grand Public », `wemodo-ia-lab`). Sans lien avec la plateforme.
- `studio/`, `scripts/`, `figma-slide-generator/`, `M1`…`M5`, `templates.json`, `FINAL_*.json`, `scratch/`, `backups/`, `Archives/` : pipeline de slides.
- `glossaire_interactive.html`, `glossaire_cheatsheet_*.html` : anciennes versions monolithiques, obsolètes.

## 2. Lancer en local

Aucun build, aucune dépendance npm. Les `<script type="module">` exigent un serveur HTTP :

```bash
node tools/serve.mjs 8000
```

(`python3 -m http.server 8000` fonctionne aussi, mais sert aussi `_private/` ; `tools/serve.mjs` le bloque. Configuration d'aperçu : `.claude/launch.json`.)

Puis ouvrir `http://localhost:8000/?tab=quizz`. Onglets accessibles par URL : `welcome` (défaut), `quizz`|`quiz`, `glossary`|`glossaire`, `prompts` (+ `?prompt=<id>`), `tools`|`outils`, `parcours` (connexion requise), `auth`|`connexion`|`login`.

Il n'y a ni tests unitaires ni linter. Pour la banque de questions : `node tools/validate-quiz-bank.mjs` et `node tools/check-similarity.mjs` (doivent passer avant tout commit qui touche `data/quiz/`). Pour l'interface : vérifier dans le navigateur (console sans erreur, parcours complet des 3 modes).

## 3. Architecture & conventions

- **Vanilla JS ES Modules, zéro framework, zéro bundler.** Ne pas introduire de dépendance npm ni d'étape de build.
- Chaque vue exporte `initXxxView(container, data, options)` qui écrit son HTML via `innerHTML` puis branche ses listeners. `app.js` n'initialise une vue qu'au premier affichage (`initializedViews`) ; changer d'onglet ne fait que basculer la classe `.active` — **la vue cachée continue de tourner** (timers, listeners `window`). Le quizz expose `onShow()` / `onHide()`, appelés par `switchTab`, pour suspendre son chrono et ses raccourcis clavier.
- Toujours échapper les données injectées dans du HTML (`escapeHtml` local à chaque composant).
- Jamais de `confirm()` / `alert()` natifs : utiliser `confirmDialog()` de `components/ConfirmDialog.js` (renvoie une promesse ; `<dialog>` dans la page).
- **Cache-busting manuel** via query string `?v=YYYYMMDD-…` sur les CSS/JS (`index.html`, imports de `js/app.js` et `components/index.js`). Version courante : `20261210-quiz-v15` (alignée presque partout ; `20261210-tools-logos` pour `js/app.js`, `components/index.js`, `ToolsView.js` et `components.css` ; quelques imports internes historiques diffèrent, ex. `./Toast.js` dans `PromptsView.js`). Après modification d'un fichier, bumper la version de ses imports.
- Design : respecter `DESIGN.md` (Midnight Fig `#18093B`, Electric Violet `#6634D9`, Sunny `#FFFF77` ; Plus Jakarta Sans / Inter / Cousine ; cibles tactiles ≥ 44px ; champs ≥ 16px sur mobile). Utiliser les variables de `css/tokens.css` plutôt que des couleurs en dur.
- Responsive : barre d'onglets desktop (`TabNav.js`), menu plein écran < 1024px (`MobileMenu.js`). Toute nouvelle vue doit être ajoutée aux deux, à `index.html` (section de montage) et à `switchTab` dans `app.js`.

### ⚠️ Source de vérité des données

`data/app-data.js` est **maintenu à la main** (c'était autrefois la sortie de `scripts/build_interactive_web_glossary.py` + `scripts/quiz_data.py`). **Ne jamais relancer ce script** : il réécrit `data/app-data.js` sans `PARCOURS_DATA` et écrase `index.html` avec une ancienne coquille (sans Accueil, Parcours ni Auth), ce qui casse l'app. `scripts/quiz_data.py` est l'ancien quizz C1–C6 (20 questions), abandonné : la banque officielle est `data/quiz/`.

## 4. Le Quizz (`components/QuizzView.js`, `components/quiz/`, `data/quiz/`)

Accès libre (sans connexion), progression locale uniquement. Prépare l'**épreuve QCM de la certification** « Construire une application grâce au Vibe Coding » (IQ Project). Suivi détaillé de la refonte : **`docs/plan-quizz.md`**.

**Format de l'épreuve (2026-12-09, provisoire en attendant le CS d'IQ ; prime sur `certification.md`)** : 35 questions, 4 options, une seule bonne réponse, pas de points négatifs, **réussite à 24/35**, 5 thèmes (examen blanc chronométré à 30 min) :
`t1` IA et outils de Vibe Coding · `t2` Prompt engineering · `t3` Sécurité (dont RGPD) · `t4` Déploiement · `t5` Bonnes pratiques (usages responsables, veille). Libellés dans `data/quiz/config.js`. Passée sur la plateforme IQ sous télésurveillance.

### 🔒 Règle de confidentialité absolue

Les questions d'exemple de l'épreuve et le référentiel fournis par l'utilisateur sont dans `_private/` (ignoré par Git, jamais poussé ni déployé, bloqué par `tools/serve.mjs`). Ils servent **uniquement à calibrer** sujets et difficulté. Il est interdit :
- de les publier sur la plateforme, telles quelles ou sous forme **proche ou dérivée** (même sujet autorisé, jamais la même question ni une reformulation) ;
- de copier leur contenu hors de `_private/` (code, données, commits, docs) ;
- de faire référence à des « questions officielles » ou à une provenance dans la plateforme.

Avant tout commit : `git ls-files _private` doit être vide et `node tools/check-similarity.mjs` doit passer. Notes de calibrage : `_private/calibrage.md`.

### Modes

| Mode | Questions | Chrono | Retour arrière | Correction |
|---|---|---|---|---|
| Entraînement par thème | 10 du thème ; jamais vues d'abord, puis à revoir, puis les plus anciennes | non | oui (navigateur de questions, ←/→) | immédiate + lien glossaire |
| Révision des erreurs | jusqu'à 10 questions « à revoir », tous thèmes | non | oui | immédiate |
| Examen blanc | 35, **7 par thème**, sans répétition, ordre mélangé | **30 min global** | **non** | à la fin seulement |

- Options mélangées à chaque session (`item.order`) ; réponses stockées en indice d'origine.
- Entraînement et révision : un clic sur une option = réponse validée ; les options passent en vert/rouge, puis après 1 s (`REVEAL_DELAY_MS`) **la correction s'affiche dans le panneau de la question**, sans modale : seules la bonne réponse (et la réponse fausse choisie) restent, remontées et étiquetées, suivies de « Pourquoi », du lien glossaire et de « Question suivante » (Espace/Entrée ; Entrée pendant l'attente affiche la correction tout de suite). Une question déjà corrigée se réaffiche directement dans cet état. Jamais de correction en examen blanc.
- Styles : les écrans du quizz utilisent les classes `qz-*` de `css/quiz.css` ; les anciens `.quiz-*` de `components.css` sont hérités et en grande partie inutilisés.
- Question « à revoir » : déjà ratée et pas encore réussie `reviewSuccessStreak` (2) fois de suite. Une question sans réponse en examen compte comme ratée.
- Examen blanc : mode concentration (en-tête, navigation et pied de page masqués via `body.quiz-exam-mode`), plein écran proposé, sorties d'onglet du navigateur comptées et signalées, remise automatique à la fin du temps. Le chrono est **en pause** quand l'apprenant change d'onglet de la plateforme ou ferme la page.
- Indicateur de préparation : dernier examen blanc ≥ 24/35 **et** chaque thème ≥ 70 %, soit 5/7 (`themePassingRate`).
- Paramètres : `data/quiz/config.js` (`QUIZ_CONFIG`). Ne rien coder en dur dans les vues.

### Persistance (jamais de perte de données)

`localStorage` (repli en mémoire si bloqué, avec un avertissement visible) :
- `vibecoding_quiz_progress_v2` : statistiques par question (`seen`, `correct`, `wrong`, `streak`, `lastSeen`) + 20 derniers examens blancs ;
- `vibecoding_quiz_session_v2` : session en cours (enregistrée à chaque action, et toutes les 5 s pendant l'examen) → proposée à la reprise ;
- `vibecoding_quiz_last_result_v2` : dernier bilan (« Revoir le dernier bilan »).
Les anciennes clés `vibecoding_quiz_scores_v1` / `_last_user` sont supprimées au chargement. Si l'identifiant d'une question change, ses statistiques sont perdues : **ne jamais renommer un `id` existant**. Une question retirée ou remplacée sur le fond prend un nouvel `id` ; l'ancien est noté en tête du fichier du thème et n'est jamais réutilisé.

### Banque de questions (`data/quiz/t1.js` … `t5.js`)

```js
{ id: 't3-05',            // stable, préfixe = thème ; ne jamais réutiliser ni renommer
  difficulty: 1 | 2 | 3,
  text: '…',
  options: ['…', '…', '…', '…'],   // exactement 4
  correctAnswer: 0-3,
  explanation: '…',                  // pourquoi c'est la bonne réponse (≥ 40 caractères)
  glossary: 'Mode plan' }            // optionnel : terme EXACT de GLOSSARY_DATA → lien vers le glossaire
```
Le thème est ajouté par `data/quiz/index.js` selon le fichier. 160 questions (32 par thème) au 2026-12-09. **Ne jamais afficher la taille de la banque aux apprenants** : on met en avant les séries de 10 (la barre de progression par thème reste).

**Règles de rédaction** (contrôlées par `tools/validate-quiz-bank.mjs`) : une seule bonne réponse sans ambiguïté ; distracteurs plausibles et de **longueur comparable** (la bonne réponse ne doit pas être la plus longue dans plus de 35 % des questions) ; pas de « toutes / aucune des réponses » ni de double négation ; explication qui renvoie au cours ou au glossaire ; style factuel et concis (`brand_voice.md`) ; public non-développeur, niveau facile à moyen ; **agnostique côté agent** : jamais « Claude Code » seul, mais « votre agent de code » ou « un outil comme Claude Code, Codex ou Antigravity » ; de même pour les plateformes web : « une plateforme comme Bolt.new, Lovable ou Google AI Studio » ; outils de référence pour le reste : Supabase, GitHub, Vercel. Éviter « selon le cours » tant que la source de référence du cours n'est pas fixée.

## 5. Supabase (Parcours uniquement)

- Projet `vibecoding-wemodo` ; URL et clé **anon** (publique, normale côté client) dans `js/supabaseClient.js`.
- Inscription limitée aux emails de `allowed_emails` ou au domaine `@wemodo.com` (RPC `is_email_allowed` + trigger).
- Toute évolution de schéma passe par une nouvelle migration dans `supabase/migrations/`. Ne jamais committer de clé `service_role` ; `.env*` est gitignoré.

## 6. Règles de travail

- **Jamais de `git push`** : les push et déploiements (Vercel) sont faits manuellement par l'utilisateur. Les commits locaux sont autorisés quand ils sont demandés.
- Ne pas créer de nouveaux fichiers de règles / guides : enrichir ce fichier (plateforme) ou les sources existantes.
- `PRODUCT.md` et `DESIGN.md` décrivent le produit et le design ; en cas de contradiction avec le code, le code fait foi.

## 7. Pipeline de slides Figma (hors périmètre plateforme)

Si une tâche concerne la génération de cours/slides, lire d'abord `.agents/AGENTS.md` (règles opératoires : séquentialité, pipeline `scripts/generate_course_pipeline.py`, accès partiel à `templates.json`), `ai.md` (règles techniques) et `brand_voice.md` (style rédactionnel). Plan de formation : `plan-formation-vibe-coding.md`.
