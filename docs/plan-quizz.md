# Plan d'implémentation — Refonte du Quizz de certification

> Document de suivi. Cocher chaque case au fur et à mesure (`- [x]`) et noter la date de fin de chaque phase.
> Ordre impératif : une phase ne démarre que lorsque la précédente est cochée (sauf mention contraire).
> Créé le 2026-12-09.

## Objectif

Entraîner les apprenants à l'épreuve QCM de la certification Vibe Coding (IQ Project) :
**50 questions, 5 thèmes, réussite à 35/50**, passée sous télésurveillance sur la plateforme IQ.

Thèmes (identifiants internes) :

| Id | Thème |
|---|---|
| `t1` | IA générative appliquée au développement d'applications |
| `t2` | Prompt engineering et techniques d'itération |
| `t3` | Sécurité des applications et protection des données (RGPD, principes de base) |
| `t4` | Déploiement et bonnes pratiques techniques |
| `t5` | Usages responsables et veille technologique |

## Décisions actées (2026-12-09)

1. **Questions officielles = calibrage uniquement.** Les questions d'exemple fournies par l'utilisateur servent à calibrer les sujets et la difficulté. Elles ne sont **jamais** publiées, ni telles quelles ni sous forme proche ou dérivée, et la plateforme ne fait **jamais** référence à des « questions officielles ». Pas de champ ni d'affichage de provenance.
2. **Banque large** : 150 à 200 questions originales (30 à 40 par thème).
3. **Règles de rédaction** (voir § Règles) obligatoires et vérifiées automatiquement.
4. **Architecture retenue** : banque séparée, 3 modes (entraînement par thème, examen blanc, révision des erreurs), suivi par question, suivi formateur via Supabase.
5. **Simulation des conditions d'épreuve uniquement en mode examen blanc.** Les autres modes restent des modes d'apprentissage (correction immédiate).
6. Pas de marge de sécurité au-dessus de 35/50 ; le rythme d'entraînement par séance relève du formateur (hors plateforme).
7. Stack inchangée : Vanilla JS ES Modules, zéro dépendance, zéro build. Déploiement : push manuel par l'utilisateur sur `main` → Vercel.

## Règles de rédaction des questions

- Une seule bonne réponse, sans ambiguïté.
- 4 options (à ajuster selon le format IQ).
- Distracteurs plausibles, du même registre, de **longueur comparable** à la bonne réponse ; la bonne réponse ne doit pas être systématiquement la plus longue ni la plus précise.
- Interdits : « toutes les réponses », « aucune des réponses », double négation, piège de vocabulaire.
- Explication obligatoire : pourquoi la bonne réponse est juste (et, si utile, pourquoi le distracteur le plus tentant est faux), avec renvoi au glossaire ou à la leçon.
- Style : factuel et concis (`brand_voice.md`).
- **Aucune question proche ou dérivée d'une question officielle** (vérification automatique de similarité + relecture).

---

## Phase 0 — Cadrage et protection des données

- [x] Créer le dossier `_private/` (ignoré par Git, donc jamais poussé sur GitHub ni servi par Vercel) et y ranger les questions d'exemple.
- [x] Vérifier avec `git check-ignore` que `_private/` est bien ignoré **avant** d'y déposer quoi que ce soit.
- [ ] Recueillir les informations manquantes (voir § Informations manquantes) et consigner les réponses dans ce document.
- [ ] Fixer les paramètres de l'examen blanc (durée, navigation, répartition par thème) dans ce document.
- [ ] Décider : branche de travail dédiée ou `main` directement.

## Phase 1 — Modèle de données et outillage

- [ ] Créer `data/quiz-bank.js` :
  - `QUIZ_THEMES` : les 5 thèmes (`id`, `code`, `title`, `description`).
  - `QUIZ_CONFIG` : `examQuestionCount: 50`, `examPassingScore: 35`, `examDurationMinutes`, `examPerTheme` (répartition), `practiceSeriesLength: 10`, `themePassingRate: 0.7`, `reviewSuccessStreak: 2`.
  - `QUIZ_QUESTIONS` : `{ id, theme, difficulty (1-3), text, options[], correctAnswer, explanation, refs: { lesson?, glossary? } }`. Identifiants stables (ex. `t3-012`) : ils servent de clé au suivi.
- [ ] Écrire `tools/validate-quiz-bank.mjs` (Node, sans dépendance) :
  - ids uniques et stables ; thème valide ; 4 options ; `correctAnswer` dans les bornes ; explication non vide ;
  - options distinctes ; formulations interdites (« toutes les réponses »…) ;
  - biais de longueur : alerte si la bonne réponse est l'option la plus longue dans plus de ~35 % des questions, ou nettement plus longue que la moyenne des distracteurs ;
  - doublons et quasi-doublons internes ;
  - `refs.glossary` existe bien dans `GLOSSARY_DATA` ;
  - répartition par thème et par difficulté (rapport).
- [ ] Écrire `tools/check-similarity.mjs` : compare chaque question de la banque aux questions de `_private/` (recouvrement de mots / n-grammes sur l'énoncé et les options) et signale tout cas au-dessus d'un seuil. Ne s'exécute qu'en local et n'affiche jamais le texte officiel en sortie publique.
- [ ] Retirer `QUIZ_DATA` de `data/app-data.js` et brancher `js/app.js` sur `data/quiz-bank.js`.
- [ ] Reclasser les 20 questions existantes dans les 5 thèmes : les conserver, les réécrire ou les supprimer selon les règles de rédaction.
- [ ] Ajouter les règles de rédaction et la commande de validation dans `CLAUDE.md`.

## Phase 2 — Banque de questions

- [ ] Analyser les questions d'exemple (en privé) et produire `_private/calibrage.md` : sujets couverts par thème, niveau de difficulté, type de formulation. Aucun texte de question recopié dans la banque publique.
- [ ] Construire une **matrice de couverture** par thème (sous-notions à couvrir × difficulté), à partir du calibrage, du plan de formation et du glossaire. La faire valider par l'utilisateur.
- [ ] Rédiger par lots d'un thème (30 à 40 questions), dans l'ordre `t1` → `t5`. Pour chaque lot :
  - [ ] `t1` — rédaction, `validate` OK, `check-similarity` OK, relecture utilisateur OK
  - [ ] `t2` — rédaction, `validate` OK, `check-similarity` OK, relecture utilisateur OK
  - [ ] `t3` — rédaction, `validate` OK, `check-similarity` OK, relecture utilisateur OK
  - [ ] `t4` — rédaction, `validate` OK, `check-similarity` OK, relecture utilisateur OK
  - [ ] `t5` — rédaction, `validate` OK, `check-similarity` OK, relecture utilisateur OK
- [ ] Vérifier l'équilibre final : volume par thème, difficulté, bonne réponse non devinable par la longueur.

> La Phase 3 peut démarrer en parallèle dès que le lot `t1` est validé (assez de questions pour tester le moteur).

## Phase 3 — Moteur et interface (`components/`)

### Structure
- [ ] Découper le quizz en modules :
  - `components/quiz/engine.js` : logique pure (tirage sans remise, tirage stratifié par thème, mélange des options, score global et par thème) ;
  - `components/quiz/storage.js` : suivi par question (`localStorage`) et synchronisation Supabase ;
  - `components/quiz/` : écrans (accueil, session d'entraînement, examen, bilan, révision) ;
  - `components/QuizzView.js` : point d'entrée `initQuizzView` conservé pour `app.js`.
- [ ] Lire tous les paramètres depuis `QUIZ_CONFIG` (plus de 10 / 50 / 75 % en dur).

### Accueil du quizz
- [ ] 5 cartes thème (progression : questions vues, taux de réussite).
- [ ] Carte « Examen blanc » (meilleur score, dernier score).
- [ ] Carte « Révision de mes erreurs » (nombre de questions à revoir, état vide si aucune).
- [ ] Indicateur de préparation (critère à confirmer, voir § Informations manquantes).

### Mode entraînement par thème
- [ ] Série de 10 questions du thème, sans répétition dans la série.
- [ ] Priorité aux questions jamais vues, puis ratées, puis les autres.
- [ ] Options mélangées à chaque affichage.
- [ ] Correction immédiate + explication + lien vers le glossaire ou la leçon.
- [ ] Chrono **optionnel** (désactivé par défaut).

### Mode examen blanc (seul mode qui simule l'épreuve)
- [ ] 50 questions, tirage stratifié selon `examPerTheme`, sans répétition, options mélangées.
- [ ] **Temps global** (`examDurationMinutes`), pas de chrono par question ; soumission automatique à la fin du temps.
- [ ] **Aucune correction pendant l'épreuve.**
- [ ] Navigation conforme au format IQ (retour arrière / marquage de questions, selon la réponse du CS).
- [ ] Passage en plein écran proposé au démarrage ; avertissement si l'apprenant quitte l'onglet ou la fenêtre (`visibilitychange`).
- [ ] Écran de confirmation avant soumission (nombre de questions sans réponse).
- [ ] Bilan : score /50, réussite à 35/50, score par thème avec le repère de 70 %, revue détaillée avec explications.

### Mode révision des erreurs
- [ ] Ne propose que les questions ratées (tous modes confondus).
- [ ] Une question sort de la liste après `reviewSuccessStreak` (2) bonnes réponses consécutives.
- [ ] Correction immédiate.

### Suivi local
- [ ] Nouvelle clé `localStorage` `vibecoding_quiz_progress_v2` : par question (`seen`, `correct`, `wrong`, `streak`, `lastSeen`) + historique des examens blancs (score, score par thème, date).
- [ ] Ancienne clé `vibecoding_quiz_scores_v1` : l'ignorer et la nettoyer (les scores C1–C6 ne sont plus comparables).
- [ ] Fonctionnement dégradé si `localStorage` est indisponible (navigation privée).

### Corrections de bugs et cohérence de l'app
- [ ] Mettre en pause / nettoyer le quizz quand on quitte l'onglet Quizz : ajouter un mécanisme de sortie de vue dans `js/app.js` (chrono et listener clavier global).
- [ ] Limiter les raccourcis clavier à la vue Quizz active.
- [ ] Import de `Toast.js` aligné sur le versionnage des autres imports.
- [ ] Mettre à jour les textes qui mentionnent l'ancien format : `js/app.js` (en-tête de l'onglet), `components/TourGuide.js` (étape 4 : « chrono 60s »), `components/Footer.js` (« Entraînement Quizz (50Q) »), `PRODUCT.md` (75 %, chrono 60 s, C1–C6).
- [ ] Accessibilité : navigation complète au clavier, focus géré à chaque changement d'écran, `aria-live` sur le chrono et le feedback, cibles ≥ 44 px, rendu mobile.
- [ ] Bumper les `?v=` de cache-busting de tous les fichiers modifiés.

## Phase 4 — Suivi formateur (Supabase)

- [ ] Nouvelle migration `supabase/migrations/<date>_quiz_tracking.sql` :
  - table `quiz_attempts` (`user_id`, `mode`, `theme`, `score`, `total`, `per_theme jsonb`, `duration_seconds`, `created_at`) ;
  - table `quiz_question_stats` ou réponses détaillées (selon le besoin du tableau de bord formateur) ;
  - RLS : l'apprenant lit et écrit uniquement ses propres lignes ; le formateur lit tout.
- [ ] Définir le rôle formateur (liste d'emails ou colonne `role` dans `profiles`).
- [ ] Synchronisation côté client quand l'apprenant est connecté (le `localStorage` reste la source hors connexion), sans bloquer l'interface en cas d'erreur réseau.
- [ ] Vue formateur : scores par apprenant, thèmes faibles du groupe, questions les plus ratées (forme à décider : onglet protégé dans la plateforme ou requêtes dans Supabase).
- [ ] Information des apprenants sur le suivi de leurs résultats (RGPD), dans la vue Quizz ou les mentions.
- [ ] Appliquer la migration sur le projet Supabase (par l'utilisateur ou via la CLI, à confirmer).

## Phase 5 — Recette et livraison

- [ ] `validate-quiz-bank` et `check-similarity` au vert.
- [ ] Recette manuelle desktop et mobile (serveur local) :
  - [ ] entraînement sur chaque thème ; priorité aux questions non vues ;
  - [ ] examen blanc complet : stratification, aucune répétition, temps global, soumission auto, bilan par thème, seuil 35/50 ;
  - [ ] révision : une question ratée apparaît, puis disparaît après 2 réussites ;
  - [ ] changement d'onglet en cours de session : pas de chrono ni de raccourcis fantômes ;
  - [ ] rechargement de page en plein examen (comportement attendu à confirmer) ;
  - [ ] navigation privée (`localStorage` indisponible) ;
  - [ ] apprenant connecté : données visibles dans Supabase ; non connecté : rien n'est envoyé ;
  - [ ] console sans erreur.
- [ ] Vérifier qu'aucun fichier de `_private/` n'est suivi par Git (`git ls-files _private` vide).
- [ ] Mettre à jour `CLAUDE.md` (section Quizz) et `PRODUCT.md`.
- [ ] Commits locaux par phase ; push et déploiement Vercel par l'utilisateur.

---

## Informations manquantes

À compléter au fil des réponses (réponse + date).

### Format de l'épreuve IQ (à demander au CS)
- [ ] Durée totale de l'épreuve.
- [ ] Retour arrière possible sur une question ? Marquage « à revoir » ?
- [ ] Nombre d'options par question ; questions à plusieurs bonnes réponses ?
- [ ] Points négatifs ou réponse non donnée = 0 ?
- [ ] Répartition des 50 questions entre les 5 thèmes (10 chacun ou pondérée ?).
- [ ] Ordre des questions : mélangé ou groupé par thème ?

### Contenu
- [ ] Les questions d'exemple (et leur thème si connu).
- [ ] Source de référence du cours pour rédiger et renvoyer (plan, transcriptions, glossaire) ; thèmes peu couverts par le cours (ex. RGPD, veille).
- [ ] Sort des 20 questions actuelles : réutilisables ou à repartir de zéro ?
- [ ] Mode de relecture : par lot de thème dans le chat, ou via un fichier à annoter ?

### Produit
- [ ] Le quizz reste-t-il en accès libre (suivi local seulement) avec synchronisation pour les apprenants connectés, ou devient-il réservé aux connectés ?
- [ ] Critère de l'indicateur de préparation (proposition : dernier examen blanc ≥ 35/50 et chaque thème ≥ 70 %).
- [ ] Rechargement de page en plein examen blanc : reprise de l'examen ou examen perdu ?

### Suivi formateur
- [ ] Qui est formateur (emails) ?
- [ ] Où consulter les résultats : vue dans la plateforme ou Supabase directement ?
- [ ] Indicateurs attendus.
- [ ] Application des migrations Supabase : par l'utilisateur, ou installation de la CLI Supabase pour le faire ici (projet déjà lié : `supabase/.temp/project-ref`, CLI non installée sur la machine).
