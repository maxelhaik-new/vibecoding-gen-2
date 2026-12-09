// Banque de questions du Quizz de certification Vibe Coding.
// Toutes les questions sont originales. Contrôles : node tools/validate-quiz-bank.mjs
// et node tools/check-similarity.mjs (voir CLAUDE.md).
import { QUIZ_THEMES, QUIZ_CONFIG } from './config.js?v=20261209-quiz-v11';
import T1 from './t1.js?v=20261209-quiz-v10';
import T2 from './t2.js?v=20261209-quiz-v10';
import T3 from './t3.js?v=20261209-quiz-v10';
import T4 from './t4.js?v=20261209-quiz-v10';
import T5 from './t5.js?v=20261209-quiz-v10';

const withTheme = (list, theme) => list.map(q => ({ ...q, theme }));

export const QUIZ_QUESTIONS = [
  ...withTheme(T1, 't1'),
  ...withTheme(T2, 't2'),
  ...withTheme(T3, 't3'),
  ...withTheme(T4, 't4'),
  ...withTheme(T5, 't5')
];

export { QUIZ_THEMES, QUIZ_CONFIG };
