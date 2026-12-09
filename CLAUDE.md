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
| `components/QuizzView.js` | **Moteur de quizz** (≈500 lignes, autonome). |
| `data/app-data.js` | Toutes les données : `GLOSSARY_DATA`, `PROMPTS_DATA`, `QUIZ_DATA`, `TOOLS_DATA`, `PARCOURS_DATA`. |
| `css/tokens.css`, `css/layout.css`, `css/components.css` | Design tokens, layout, composants (styles quizz : sélecteurs `.quiz-*` dans `components.css`). |
| `assets/wemodo/` | Seul sous-dossier d'`assets/` utilisé par la plateforme (logos, favicons, réseaux sociaux, Qualiopi). |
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
python3 -m http.server 8000
```

Puis ouvrir `http://localhost:8000/?tab=quizz`. Onglets accessibles par URL : `welcome` (défaut), `quizz`|`quiz`, `glossary`|`glossaire`, `prompts` (+ `?prompt=<id>`), `tools`|`outils`, `parcours` (connexion requise), `auth`|`connexion`|`login`.

Il n'y a **ni tests ni linter** : vérifier les changements dans le navigateur (console sans erreur, parcours complet du quizz).

## 3. Architecture & conventions

- **Vanilla JS ES Modules, zéro framework, zéro bundler.** Ne pas introduire de dépendance npm ni d'étape de build.
- Chaque vue exporte `initXxxView(container, data, options)` qui écrit son HTML via `innerHTML` puis branche ses listeners. `app.js` n'initialise une vue qu'au premier affichage (`initializedViews`) ; changer d'onglet ne fait que basculer la classe `.active` — **la vue cachée continue de tourner** (timers, listeners `window`).
- Toujours échapper les données injectées dans du HTML (`escapeHtml` local à chaque composant).
- **Cache-busting manuel** via query string `?v=YYYYMMDD-…` sur les CSS/JS (`index.html`, imports de `js/app.js` et `components/index.js`). Les versions sont actuellement incohérentes (v8 dans `index.html`, v6 dans les imports, aucune sur `./Toast.js` dans `QuizzView.js`). Après modification d'un fichier, bumper la version de ses imports pour que les apprenants récupèrent la nouvelle version en production.
- Design : respecter `DESIGN.md` (Midnight Fig `#18093B`, Electric Violet `#6634D9`, Sunny `#FFFF77` ; Plus Jakarta Sans / Inter / Cousine ; cibles tactiles ≥ 44px ; champs ≥ 16px sur mobile). Utiliser les variables de `css/tokens.css` plutôt que des couleurs en dur.
- Responsive : barre d'onglets desktop (`TabNav.js`), menu plein écran < 1024px (`MobileMenu.js`). Toute nouvelle vue doit être ajoutée aux deux, à `index.html` (section de montage) et à `switchTab` dans `app.js`.

### ⚠️ Source de vérité des données

`data/app-data.js` est **maintenu à la main**. Son en-tête dit « Généré automatiquement » : c'est un vestige de `scripts/build_interactive_web_glossary.py` (+ `scripts/quiz_data.py`). **Ne jamais relancer ce script** : il réécrit `data/app-data.js` sans `PARCOURS_DATA` et écrase `index.html` avec une ancienne coquille (sans Accueil, Parcours ni Auth), ce qui casse l'app. `scripts/quiz_data.py` est une copie ancienne du quizz, non synchronisée.

## 4. Le Quizz (`components/QuizzView.js` + `QUIZ_DATA`)

Accès libre (sans connexion). Prépare l'**épreuve QCM de la certification** « Construire une application grâce au Vibe Coding » (IQ Project).

**Format officiel de l'épreuve (mis à jour le 2026-12-09, prime sur `certification.md`)** :
- 50 questions, **réussite à 35/50 (70 %)** ;
- 5 thèmes : (1) IA générative appliquée au développement d'applications, (2) prompt engineering et techniques d'itération, (3) sécurité des applications et protection des données (RGPD, principes de base), (4) déploiement et bonnes pratiques techniques, (5) usages responsables et veille technologique ;
- passée sur la plateforme IQ, sous télésurveillance (identité, écran, caméra, son). Format horaire encore à décider (session commune ou fenêtre d'une semaine).

Le moteur actuel est encore organisé en 6 compétences C1–C6, avec un seuil à 75 % : **il n'est pas encore aligné sur ce format**. Refonte en cours : suivre **`docs/plan-quizz.md`** (plan, décisions actées, checklist à cocher, informations manquantes).

### 🔒 Règle de confidentialité absolue

Les questions d'exemple de l'épreuve fournies par l'utilisateur servent **uniquement à calibrer** sujets et difficulté. Elles sont rangées dans `_private/` (ignoré par Git, donc jamais poussé ni déployé). Il est interdit :
- de les publier sur la plateforme, telles quelles ou sous forme **proche ou dérivée** ;
- de les copier hors de `_private/` (code, données, commits, docs) ;
- de faire référence à des « questions officielles » ou à une provenance dans la plateforme.

Toute question de la banque doit être originale. Avant tout commit, vérifier que `git ls-files _private` est vide.

### Schéma de données

```js
QUIZ_DATA = {
  modules: [{
    id: "c1", code: "C1", title, subtitle, description, icon, color, badge,
    questionsPerSeries: 10,           // déclaré mais non lu par le moteur (10 codé en dur)
    questions: [{
      id: 101,                        // convention : centaine = n° de compétence (1xx = C1, 6xx = C6)
      text: "…",
      options: ["…", "…", "…", "…"],  // toujours 4 options
      correctAnswer: 1,               // index 0-3
      explanation: "…"                // affiché après validation et dans la revue
      // competence?: "…"             // optionnel, lu par le moteur ; absent partout → libellé générique
    }]
  }],                                  // 6 modules C1 → C6
  finalExam: { id: "final-exam", code: "EXAM", title, subtitle, description, icon,
               targetQuestionsCount: 50 } // déclaré mais non lu (50 codé en dur)
}
```

### Fonctionnement

- 3 écrans dans le même conteneur : liste des modules → session → bilan (bascule via `style.display`).
- Série module : 10 questions tirées du module. Examen blanc : 50 questions tirées de tous les modules, seuil 75 % (38/50).
- Chrono 60 s par question (temps écoulé = faux), raccourcis `1`–`4` + `Entrée`, explication immédiate, bilan avec revue détaillée repliable.
- Scores : `localStorage` clé `vibecoding_quiz_scores_v1` (`{ [moduleId]: [{pseudo, score, total, percentage, date}] }`, top 10, pseudo toujours `'Session'`). Pas de synchronisation Supabase.

### Limites connues (état au 2026-12-09)

- **Banque de questions trop petite : 20 questions** (5 en C1, 3 dans C2–C6). Le moteur re-mélange et **répète** les questions pour remplir 10 ou 50 ; la description de l'examen (« sans remise ») est donc fausse.
- Les options ne sont pas mélangées : la bonne réponse est toujours à la même position pour une question donnée.
- Aucune question n'a de champ `competence` → l'en-tête de question affiche toujours « Compétence Vibe Coding ».
- `questionsPerSeries` et `targetQuestionsCount` sont ignorés.
- Le bilan de l'examen ne détaille pas le score par compétence.
- Quitter l'onglet Quizz en pleine session ne met pas le chrono en pause et laisse actif le listener clavier global (`1`–`4`/`Entrée` agissent depuis un autre onglet).
- Rédaction des questions : style factuel et concis de `brand_voice.md` ; distracteurs plausibles et de longueur comparable à la bonne réponse.

## 5. Supabase (Parcours uniquement)

- Projet `vibecoding-wemodo` ; URL et clé **anon** (publique, normale côté client) dans `js/supabaseClient.js`.
- Inscription limitée aux emails de `allowed_emails` ou au domaine `@wemodo.com` (RPC `is_email_allowed` + trigger).
- Toute évolution de schéma passe par une nouvelle migration dans `supabase/migrations/`. Ne jamais committer de clé `service_role` ; `.env*` est gitignoré.

## 6. Règles de travail

- **Jamais de `git push`** : les push et déploiements (Vercel) sont faits manuellement par l'utilisateur. Les commits locaux sont autorisés quand ils sont demandés.
- Ne pas créer de nouveaux fichiers de règles / guides : enrichir ce fichier (plateforme) ou les sources existantes.
- `PRODUCT.md` mentionne des chemins obsolètes (`js/data/glossary.js`, `js/data/quizz.js`…) : les données sont toutes dans `data/app-data.js`.

## 7. Pipeline de slides Figma (hors périmètre plateforme)

Si une tâche concerne la génération de cours/slides, lire d'abord `.agents/AGENTS.md` (règles opératoires : séquentialité, pipeline `scripts/generate_course_pipeline.py`, accès partiel à `templates.json`), `ai.md` (règles techniques) et `brand_voice.md` (style rédactionnel). Plan de formation : `plan-formation-vibe-coding.md`.
