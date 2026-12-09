# Plan d'implémentation — Refonte du Quizz de certification

> Document de suivi. Cocher chaque case au fur et à mesure (`- [x]`) et noter la date de fin de chaque phase.
> Ordre impératif : une phase ne démarre que lorsque la précédente est cochée (sauf mention contraire).
> Créé le 2026-12-09.

## Objectif

Entraîner les apprenants à l'épreuve QCM de la certification Vibe Coding (IQ Project) :
**35 questions, 5 thèmes, réussite à 24/35** (mise à jour du 2026-12-09 ; auparavant 50 questions, 35/50), passée sous télésurveillance sur la plateforme IQ.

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
6. Pas de marge de sécurité au-dessus de 24/35 ; le rythme d'entraînement par séance relève du formateur (hors plateforme).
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

## Phase 0 — Cadrage et protection des données ✅ (2026-12-09)

- [x] Dossier `_private/` ignoré par Git (jamais poussé ni déployé), vérifié avec `git check-ignore`.
- [x] Questions d'exemple (34) et référentiel de compétences déposés dans `_private/`.
- [x] Informations manquantes recueillies (voir § Réponses).
- [x] Paramètres de l'examen blanc fixés : 35 questions, 7 par thème, 30 min, pas de retour arrière.
- [x] Travail sur `main`, commit de départ `8a408c1`.

## Phase 1 — Modèle de données et outillage ✅ (2026-12-09)

- [x] `data/quiz/config.js` : `QUIZ_THEMES` (5 thèmes) et `QUIZ_CONFIG` (tous les paramètres d'épreuve et de révision).
- [x] `data/quiz/t1.js` … `t5.js` + `data/quiz/index.js` : `QUIZ_QUESTIONS` `{ id, theme, difficulty, text, options[4], correctAnswer, explanation, glossary? }`, identifiants stables `t1-01`.
- [x] `tools/validate-quiz-bank.mjs` : ids, thèmes, 4 options distinctes, bornes, explication, formulations interdites, biais de longueur (global ≤ 35 % + alerte par question), quasi-doublons, termes du glossaire, répartition.
- [x] `tools/check-similarity.mjs` : comparaison avec `_private/samples.json` (mots et bigrammes de l'énoncé et des options), n'affiche que des identifiants et des scores.
- [x] `QUIZ_DATA` retiré de `data/app-data.js`, `js/app.js` branché sur `data/quiz/index.js`.
- [x] Les 20 anciennes questions C1–C6 abandonnées (décision utilisateur : repartir de zéro).
- [x] Règles de rédaction, commandes de contrôle et règle de confidentialité dans `CLAUDE.md`.
- [ ] Renvois vers les leçons (`refs.lesson`) : en attente de la source de référence du cours.

## Phase 2 — Banque de questions ✅ v1 (2026-12-09) — relecture utilisateur à faire

- [x] Calibrage privé : `_private/calibrage.md` (sujets par thème, niveau, style, liste des questions-sujets à ne pas reprendre).
- [x] 160 questions originales, 32 par thème (difficulté : 24 faciles, 108 moyennes, 28 difficiles).
- [x] `validate-quiz-bank` : aucune erreur ; bonne réponse = option la plus longue dans 14 % des cas.
- [x] `check-similarity` : aucune proximité avec les questions d'exemple (2 questions réécrites sous un autre angle pendant la rédaction).
- [ ] Relecture par l'utilisateur dans l'interface (`t1` → `t5`), corrections éventuelles.
- [ ] Matrice de couverture formelle (sous-notions × difficulté) à valider — à faire avec la source de référence du cours.
- [ ] Étendre vers 200 questions si la relecture révèle des sous-notions peu couvertes.

## Phase 3 — Moteur et interface ✅ (2026-12-09)

### Structure
- [x] `components/quiz/engine.js` (logique pure), `components/quiz/storage.js` (persistance), `components/QuizzView.js` (écrans), `css/quiz.css`.
- [x] Tous les paramètres lus depuis `QUIZ_CONFIG`.

### Accueil
- [x] 5 cartes thème (questions vues, taux de réussite, nombre à revoir).
- [x] Carte examen blanc (meilleur score) + historique des 5 derniers examens.
- [x] Carte « Revoir mes erreurs » (compteur, état vide).
- [x] Indicateur de préparation (dernier examen ≥ 24/35 et chaque thème ≥ 70 %).
- [x] Bandeau de reprise de session, « Revoir le dernier bilan », « Effacer ma progression ».

### Entraînement par thème
- [x] 10 questions sans répétition ; priorité jamais vues → à revoir → plus anciennes.
- [x] Options mélangées ; correction immédiate + explication + lien glossaire.
- [x] Retour arrière (navigateur de questions, boutons, flèches ←/→). Pas de chrono (décision utilisateur).

### Examen blanc
- [x] 35 questions, 7 par thème, sans répétition, ordre et options mélangés.
- [x] Chrono global 30 min, remise automatique à la fin du temps.
- [x] Aucune correction pendant l'épreuve, pas de retour arrière.
- [x] Écran de consignes, plein écran proposé, mode concentration (en-tête et navigation masqués), sorties d'onglet comptées et signalées.
- [x] Confirmation avant remise (nombre de questions sans réponse).
- [x] Bilan : score /35, verdict 24/35, barres par thème avec repère 70 %, correction filtrable (toutes / erreurs).

### Révision des erreurs
- [x] Questions ratées tous modes confondus ; sortie après 2 réussites consécutives ; correction immédiate.

### Persistance
- [x] `vibecoding_quiz_progress_v2`, `vibecoding_quiz_session_v2`, `vibecoding_quiz_last_result_v2` ; anciennes clés supprimées.
- [x] Reprise après rechargement (session, réponses, temps restant) ; chrono en pause hors de l'onglet Quizz et page fermée.
- [x] Repli en mémoire + avertissement si `localStorage` est bloqué.

### Corrections et cohérence
- [x] `onShow` / `onHide` appelés par `js/app.js` : plus de chrono ni de raccourcis « fantômes » hors de l'onglet Quizz.
- [x] Raccourcis limités à la vue active : `1`–`4` / `A`–`D`, `Entrée`, `←`/`→`.
- [x] Textes mis à jour : en-tête de l'onglet, `TourGuide.js`, `Footer.js`, `PRODUCT.md`.
- [x] Accessibilité : focus géré à chaque écran, `aria-live` (feedback, alertes de temps), `aria-pressed`, `aria-current`, cibles ≥ 44 px, rendu mobile vérifié.
- [x] Versions de cache-busting alignées sur `20261209-quiz-v1`.

## Phase 4 — Suivi formateur (Supabase) — ⏸ REPORTÉE (décision du 2026-12-09)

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

- [x] `validate-quiz-bank` et `check-similarity` au vert.
- [x] Recette dans le navigateur (serveur local `tools/serve.mjs`, 2026-12-09) :
  - [x] entraînement : sélection clavier, validation, correction, navigation arrière, bilan ;
  - [x] révision : 7 erreurs → 7 après une réussite → 0 après la deuxième ;
  - [x] examen blanc : 35 questions uniques, 7 par thème, chrono, mode concentration, pas de navigateur ni de retour, bilan par thème, verdict, indicateur de préparation ;
  - [x] remise automatique à la fin du temps ;
  - [x] rechargement en plein examen : session et temps restant conservés ;
  - [x] changement d'onglet de la plateforme : chrono en pause, pas de raccourcis fantômes ;
  - [x] lien vers le glossaire (recherche pré-remplie) ;
  - [x] rendu mobile (375 px) ;
  - [x] console sans erreur.
  - [ ] navigation privée Safari (`localStorage` bloqué) : à vérifier sur un vrai appareil.
- [x] `git ls-files _private` vide.
- [x] `CLAUDE.md` et `PRODUCT.md` à jour.
- [ ] Relecture du contenu par l'utilisateur dans l'interface.
- [ ] Push et déploiement Vercel par l'utilisateur.

---

## Réponses et informations (2026-12-09)

### Format de l'épreuve (provisoire, en attente du CS d'IQ)
- [x] Durée : **30 min, uniquement en examen blanc**. Aucun chrono en entraînement ni en révision.
- [x] Retour arrière : **oui** en entraînement et révision, **non** en examen blanc.
- [x] 4 options par question, **exactement une** bonne réponse, pas de points négatifs.
- [x] Examen blanc : répartition **équitable** (10 questions par thème), ordre **mélangé**.
- [ ] Confirmation définitive du CS d'IQ (format horaire, durée réelle, navigation).

### Contenu
- [x] Référentiel de compétences et 34 questions d'exemple déposés dans `_private/` (calibrage uniquement).
- [x] Les 20 questions actuelles sont abandonnées : banque réécrite de zéro.
- [x] Relecture : l'utilisateur teste directement dans l'interface.
- [ ] **Source de référence du cours** (pour aligner le vocabulaire et ajouter les renvois aux leçons) : à définir plus tard.

### Produit
- [x] Quizz en **libre accès**, persistance locale (`localStorage`).
- [x] Indicateur de préparation : dernier examen blanc ≥ 24/35 **et** chaque thème ≥ 70 % (pas de marge).
- [x] Rechargement / fermeture : **jamais de perte de données** ; toute session en cours est sauvegardée et proposée à la reprise.

### Suivi formateur
- [x] **Reporté** : pas de comptes formateurs pour l'instant. La Phase 4 est mise en attente ; la plateforme apprenant doit fonctionner seule.

### Organisation
- [x] Travail sur `main`, commit avant le début de l'implémentation (fait : `8a408c1`).
