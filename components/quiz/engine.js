// Moteur du Quizz : logique pure (tirages, sessions, scores). Aucun accès au DOM ni au stockage.

export function shuffle(list) {
  const copy = [...list];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

// Une question est « à revoir » si elle a déjà été ratée et pas encore réussie
// `reviewSuccessStreak` fois de suite depuis la dernière erreur.
export function needsReview(stat, config) {
  return Boolean(stat && stat.wrong > 0 && (stat.streak || 0) < config.reviewSuccessStreak);
}

function newItem(question) {
  return {
    qid: question.id,
    order: shuffle([0, 1, 2, 3]),   // ordre d'affichage des options (indices d'origine)
    answer: null,                   // indice d'origine choisi, ou null
    validated: false                // correction affichée (entraînement / révision)
  };
}

function newSession(mode, items, extra = {}) {
  return {
    version: 2,
    id: `${mode}-${Date.now()}`,
    mode,
    items,
    index: 0,
    startedAt: Date.now(),
    ...extra
  };
}

// Entraînement par thème : priorité aux questions jamais vues, puis à revoir, puis les plus anciennes.
export function buildPracticeSession(questions, themeId, stats, config) {
  const pool = questions.filter(q => q.theme === themeId);
  const unseen = shuffle(pool.filter(q => !stats[q.id]?.seen));
  const toReview = shuffle(pool.filter(q => stats[q.id]?.seen && needsReview(stats[q.id], config)));
  const others = pool
    .filter(q => stats[q.id]?.seen && !needsReview(stats[q.id], config))
    .sort((a, b) => (stats[a.id].lastSeen || 0) - (stats[b.id].lastSeen || 0));

  const picked = [...unseen, ...toReview, ...others].slice(0, config.practiceSeriesLength);
  return newSession('practice', shuffle(picked).map(newItem), { theme: themeId });
}

// Examen blanc : tirage stratifié (même nombre de questions par thème), sans répétition, ordre mélangé.
export function buildExamSession(questions, themes, config) {
  const picked = [];
  for (const theme of themes) {
    const pool = shuffle(questions.filter(q => q.theme === theme.id));
    picked.push(...pool.slice(0, config.examPerTheme));
  }
  return newSession('exam', shuffle(picked).map(newItem), {
    remainingMs: config.examDurationMinutes * 60 * 1000,
    leaveCount: 0
  });
}

// Révision : uniquement les questions à revoir, les plus anciennement vues d'abord.
export function buildReviewSession(questions, stats, config) {
  const pool = questions
    .filter(q => needsReview(stats[q.id], config))
    .sort((a, b) => (stats[a.id].lastSeen || 0) - (stats[b.id].lastSeen || 0))
    .slice(0, config.reviewSeriesLength);
  if (pool.length === 0) return null;
  return newSession('review', shuffle(pool).map(newItem));
}

export function countToReview(questions, stats, config) {
  return questions.filter(q => needsReview(stats[q.id], config)).length;
}

export function isCorrect(item, question) {
  return item.answer !== null && item.answer === question.correctAnswer;
}

// Score global et par thème d'une session.
export function scoreSession(session, byId, themes) {
  const perTheme = {};
  themes.forEach(t => { perTheme[t.id] = { correct: 0, total: 0 }; });
  let score = 0;
  let answered = 0;
  for (const item of session.items) {
    const q = byId.get(item.qid);
    if (!q) continue;
    const ok = isCorrect(item, q);
    if (item.answer !== null) answered++;
    if (ok) score++;
    if (perTheme[q.theme]) {
      perTheme[q.theme].total++;
      if (ok) perTheme[q.theme].correct++;
    }
  }
  return { score, total: session.items.length, answered, perTheme };
}

// Indicateur de préparation : dernier examen blanc au-dessus du seuil ET chaque thème ≥ themePassingRate.
export function readiness(lastExam, themes, config) {
  if (!lastExam) return { status: 'unknown', weakThemes: [] };
  const weakThemes = themes
    .filter(t => {
      const r = lastExam.perTheme?.[t.id];
      return !r || r.total === 0 || r.correct / r.total < config.themePassingRate;
    })
    .map(t => t.id);
  const passed = lastExam.score >= config.examPassingScore;
  return { status: passed && weakThemes.length === 0 ? 'ready' : 'not-ready', passed, weakThemes };
}

// Statistiques d'un thème pour l'accueil.
export function themeStats(questions, themeId, stats, config) {
  const pool = questions.filter(q => q.theme === themeId);
  let seen = 0;
  let correct = 0;
  let attempts = 0;
  let toReview = 0;
  for (const q of pool) {
    const s = stats[q.id];
    if (!s) continue;
    if (s.seen) seen++;
    correct += s.correct || 0;
    attempts += (s.correct || 0) + (s.wrong || 0);
    if (needsReview(s, config)) toReview++;
  }
  return {
    total: pool.length,
    seen,
    successRate: attempts ? Math.round((correct / attempts) * 100) : null,
    toReview
  };
}

export function formatDuration(ms) {
  const total = Math.max(0, Math.ceil(ms / 1000));
  const m = Math.floor(total / 60);
  const s = total % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}
