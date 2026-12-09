// Utilitaires partagés par les outils de contrôle de la banque de questions (Node, sans dépendance).

const STOPWORDS = new Set((
  "a à au aux avec ce ces cet cette d de des du dans en et est il ils elle elles l la le les leur leurs " +
  "lui mais me même mes mon ne ni nos notre nous on ou où par pas pour qu que quel quelle quelles quels qui " +
  "sa se ses son sont sur ta te tes ton tu un une vos votre vous y faut-il faire fait doit peut " +
  "être avoir plus moins tout tous toute toutes c s n j t m qu'est-ce quoi comment pourquoi quand " +
  "lequel laquelle lesquels lesquelles ceci cela ça si sans entre chaque après avant selon"
).split(/\s+/));

export function normalize(str) {
  return String(str)
    .toLowerCase()
    .normalize('NFD').replace(/[̀-ͯ]/g, '')
    .replace(/[’']/g, ' ')
    .replace(/[^a-z0-9._-]+/g, ' ')
    .trim();
}

export function tokens(str) {
  return normalize(str).split(/\s+/).filter(w => w.length > 1 && !STOPWORDS.has(w));
}

export function bigrams(list) {
  const out = [];
  for (let i = 0; i < list.length - 1; i++) out.push(list[i] + ' ' + list[i + 1]);
  return out;
}

export function jaccard(a, b) {
  const A = new Set(a);
  const B = new Set(b);
  if (A.size === 0 || B.size === 0) return 0;
  let inter = 0;
  for (const x of A) if (B.has(x)) inter++;
  return inter / (A.size + B.size - inter);
}

// Part des éléments de `a` présents dans `b` (recouvrement asymétrique)
export function containment(a, b) {
  const A = new Set(a);
  const B = new Set(b);
  if (A.size === 0) return 0;
  let inter = 0;
  for (const x of A) if (B.has(x)) inter++;
  return inter / A.size;
}
