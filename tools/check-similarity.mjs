#!/usr/bin/env node
// Vérifie qu'aucune question de la banque n'est proche des questions d'exemple privées.
// Usage : node tools/check-similarity.mjs
// Lit _private/samples.json (jamais versionné). N'affiche que des identifiants et des scores,
// jamais le texte des questions d'exemple.

import { readFileSync, existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { QUIZ_QUESTIONS } from '../data/quiz/index.js';
import { tokens, bigrams, jaccard, containment } from './quiz-text-utils.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const samplesPath = join(root, '_private', 'samples.json');

if (!existsSync(samplesPath)) {
  console.log('ℹ _private/samples.json absent : contrôle de similarité ignoré.');
  process.exit(0);
}

const samples = JSON.parse(readFileSync(samplesPath, 'utf-8')).map((s, i) => {
  const stem = tokens(s.text);
  const opts = tokens(s.options.join(' '));
  return { n: i + 1, stem, stemBi: bigrams(stem), opts, optsBi: bigrams(opts) };
});

// Seuils : au-delà, la question est jugée trop proche et doit être réécrite.
const LIMITS = { stem: 0.45, stemBigrams: 0.34, options: 0.4, optionBigrams: 0.25 };

const flagged = [];
for (const q of QUIZ_QUESTIONS) {
  const stem = tokens(q.text);
  const stemBi = bigrams(stem);
  const opts = tokens(q.options.join(' '));
  const optsBi = bigrams(opts);

  for (const s of samples) {
    const scores = {
      stem: jaccard(stem, s.stem),
      stemBigrams: Math.max(containment(stemBi, s.stemBi), containment(s.stemBi, stemBi)),
      options: jaccard(opts, s.opts),
      optionBigrams: jaccard(optsBi, s.optsBi)
    };
    const hits = Object.keys(LIMITS).filter(k => scores[k] >= LIMITS[k]);
    if (hits.length) {
      flagged.push(`✗ [${q.id}] trop proche de l'exemple n°${s.n} — ` +
        hits.map(k => `${k}=${scores[k].toFixed(2)}`).join(', '));
    }
  }
}

console.log(`\n=== Similarité avec les questions d'exemple (${samples.length}) ===`);
if (flagged.length) {
  flagged.forEach(f => console.log('  ' + f));
  console.log(`\n${flagged.length} alerte(s) : réécrire ces questions sous un autre angle.`);
  process.exit(1);
}
console.log(`✓ ${QUIZ_QUESTIONS.length} questions contrôlées, aucune proximité détectée.`);
