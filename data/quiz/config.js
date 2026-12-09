// Configuration du Quizz de certification Vibe Coding
// Format de l'épreuve QCM : 35 questions, 5 thèmes, réussite à 24/35.
// Banque : 32 questions par thème (jamais affiché aux apprenants).

export const QUIZ_THEMES = [
  {
    id: 't1',
    code: 'T1',
    title: 'IA et outils de Vibe Coding',
    description: "Fonctionnement des modèles, agents de code, contexte, outils et extensions de l'assistant IA."
  },
  {
    id: 't2',
    code: 'T2',
    title: 'Prompt engineering',
    description: 'Cadrage du projet, structure des prompts, découpage, itérations, débogage et retours en arrière.'
  },
  {
    id: 't3',
    code: 'T3',
    title: 'Sécurité',
    description: 'Clés secrètes, authentification, RLS, droits d’accès et principes de base du RGPD.'
  },
  {
    id: 't4',
    code: 'T4',
    title: 'Déploiement',
    description: 'Git et GitHub, mise en ligne, variables d’environnement, bases de données, API et organisation du projet.'
  },
  {
    id: 't5',
    code: 'T5',
    title: 'Bonnes pratiques',
    description: 'Choix et limites des outils, coûts, vérification, biais, transparence, impact environnemental et veille.'
  }
];

export const QUIZ_CONFIG = {
  // Examen blanc (seul mode qui simule les conditions de l'épreuve)
  examQuestionCount: 35,
  examPerTheme: 7,             // répartition équitable : 7 questions par thème
  examPassingScore: 24,        // 24/35 ≈ 69 %
  examDurationMinutes: 30,
  examAllowBack: false,        // pas de retour arrière en examen blanc

  // Entraînement par thème et révision des erreurs
  practiceSeriesLength: 10,
  reviewSeriesLength: 10,
  reviewSuccessStreak: 2,      // une question ratée sort de la révision après 2 bonnes réponses consécutives

  // Indicateur de préparation
  themePassingRate: 0.7        // chaque thème ≥ 70 % au dernier examen blanc (5/7)
};
