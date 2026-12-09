#!/usr/bin/env node
// Contrôle qualité de la banque de questions du Quizz.
// Usage : node tools/validate-quiz-bank.mjs
// Code de sortie 1 si une erreur bloquante est détectée.

import { QUIZ_QUESTIONS, QUIZ_THEMES, QUIZ_CONFIG } from '../data/quiz/index.js';
import { GLOSSARY_DATA } from '../data/app-data.js';
import { normalize, tokens, jaccard } from './quiz-text-utils.mjs';

const errors = [];
const warnings = [];
const err = (id, msg) => errors.push(`✗ [${id}] ${msg}`);
const warn = (id, msg) => warnings.push(`! [${id}] ${msg}`);

const themeIds = new Set(QUIZ_THEMES.map(t => t.id));
const glossaryWords = new Set(GLOSSARY_DATA.map(g => g.word));
const FORBIDDEN_OPTIONS = /(toutes? (les|ces) r[ée]ponses|aucune (des|de ces) r[ée]ponses|les deux r[ée]ponses|r[ée]ponses? [a-d] et [a-d])/i;

const seenIds = new Set();
let correctIsLongest = 0;

for (const q of QUIZ_QUESTIONS) {
  const id = q.id || '(sans id)';

  if (!/^t[1-5]-\d{2,3}$/.test(q.id || '')) err(id, 'identifiant invalide (format attendu : t1-01)');
  if (seenIds.has(q.id)) err(id, 'identifiant en double');
  seenIds.add(q.id);

  if (!themeIds.has(q.theme)) err(id, `thème inconnu : ${q.theme}`);
  else if (q.id && !q.id.startsWith(q.theme + '-')) err(id, `l'identifiant ne correspond pas au thème ${q.theme}`);

  if (![1, 2, 3].includes(q.difficulty)) err(id, 'difficulty doit valoir 1, 2 ou 3');
  if (!q.text || q.text.trim().length < 15) err(id, 'énoncé absent ou trop court');

  if (!Array.isArray(q.options) || q.options.length !== 4) {
    err(id, 'il faut exactement 4 options');
    continue;
  }
  if (q.options.some(o => !o || !String(o).trim())) err(id, 'option vide');
  const normOpts = q.options.map(normalize);
  if (new Set(normOpts).size !== 4) err(id, 'options en double');
  q.options.forEach((o, i) => { if (FORBIDDEN_OPTIONS.test(o)) err(id, `formulation interdite dans l'option ${i + 1}`); });

  if (!Number.isInteger(q.correctAnswer) || q.correctAnswer < 0 || q.correctAnswer > 3) {
    err(id, 'correctAnswer doit être un entier entre 0 et 3');
    continue;
  }

  if (!q.explanation || q.explanation.trim().length < 40) err(id, 'explication absente ou trop courte (40 caractères min.)');
  if (q.glossary && !glossaryWords.has(q.glossary)) err(id, `terme de glossaire introuvable : "${q.glossary}"`);
  if (/\b(ne|n')\s?\S+\s+pas\b.*\b(ne|n')\s?\S+\s+pas\b/i.test(q.text)) warn(id, 'double négation possible dans l’énoncé');

  // Biais de longueur : la bonne réponse ne doit pas se repérer à sa longueur
  const lens = q.options.map(o => o.length);
  const correctLen = lens[q.correctAnswer];
  const others = lens.filter((_, i) => i !== q.correctAnswer);
  const avgOthers = others.reduce((a, b) => a + b, 0) / others.length;
  if (correctLen > Math.max(...others)) correctIsLongest++;
  if (correctLen > avgOthers * 1.45) warn(id, `bonne réponse nettement plus longue que les distracteurs (${correctLen} vs ${Math.round(avgOthers)} car.)`);
  if (correctLen < avgOthers * 0.55) warn(id, `bonne réponse nettement plus courte que les distracteurs (${correctLen} vs ${Math.round(avgOthers)} car.)`);
}

// Quasi-doublons internes (énoncés trop proches)
for (let i = 0; i < QUIZ_QUESTIONS.length; i++) {
  for (let j = i + 1; j < QUIZ_QUESTIONS.length; j++) {
    const a = QUIZ_QUESTIONS[i];
    const b = QUIZ_QUESTIONS[j];
    const s = jaccard(tokens(a.text), tokens(b.text));
    if (s >= 0.6) warn(`${a.id} ~ ${b.id}`, `énoncés très proches (similarité ${s.toFixed(2)})`);
  }
}

// Biais global de longueur
const total = QUIZ_QUESTIONS.length;
const longestShare = total ? correctIsLongest / total : 0;
if (longestShare > 0.35) {
  err('banque', `la bonne réponse est l'option la plus longue dans ${(longestShare * 100).toFixed(0)} % des questions (max 35 %)`);
}

// Volume par thème
const byTheme = {};
const byDiff = { 1: 0, 2: 0, 3: 0 };
for (const t of QUIZ_THEMES) byTheme[t.id] = 0;
for (const q of QUIZ_QUESTIONS) {
  if (byTheme[q.theme] !== undefined) byTheme[q.theme]++;
  if (byDiff[q.difficulty] !== undefined) byDiff[q.difficulty]++;
}
for (const [t, n] of Object.entries(byTheme)) {
  if (n < QUIZ_CONFIG.examPerTheme) err(t, `seulement ${n} questions : l'examen blanc en exige ${QUIZ_CONFIG.examPerTheme}`);
}

console.log('\n=== Banque de questions du Quizz ===');
console.log(`Total : ${total} questions`);
console.log('Par thème :', Object.entries(byTheme).map(([t, n]) => `${t}=${n}`).join('  '));
console.log('Par difficulté :', Object.entries(byDiff).map(([d, n]) => `${d}=${n}`).join('  '));
console.log(`Bonne réponse = option la plus longue : ${(longestShare * 100).toFixed(0)} %`);

if (warnings.length) {
  console.log(`\nAvertissements (${warnings.length}) :`);
  warnings.forEach(w => console.log('  ' + w));
}
if (errors.length) {
  console.log(`\nErreurs (${errors.length}) :`);
  errors.forEach(e => console.log('  ' + e));
  process.exit(1);
}
console.log('\n✓ Aucune erreur bloquante.');
