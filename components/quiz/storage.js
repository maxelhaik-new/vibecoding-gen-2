// Persistance locale du Quizz (localStorage, avec repli en mémoire si indisponible).
// Rien n'est envoyé à un serveur.

const PROGRESS_KEY = 'vibecoding_quiz_progress_v2';
const SESSION_KEY = 'vibecoding_quiz_session_v2';
const LAST_RESULT_KEY = 'vibecoding_quiz_last_result_v2';
const LEGACY_KEYS = ['vibecoding_quiz_scores_v1', 'vibecoding_quiz_last_user'];
const MAX_EXAMS = 20;

const memory = new Map();
let storageAvailable = true;

try {
  const probe = '__vibecoding_quiz_probe__';
  window.localStorage.setItem(probe, '1');
  window.localStorage.removeItem(probe);
} catch {
  storageAvailable = false;
}

function read(key) {
  try {
    const raw = storageAvailable ? window.localStorage.getItem(key) : memory.get(key);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

function write(key, value) {
  const raw = JSON.stringify(value);
  memory.set(key, raw);
  if (!storageAvailable) return false;
  try {
    window.localStorage.setItem(key, raw);
    return true;
  } catch {
    return false;
  }
}

function remove(key) {
  memory.delete(key);
  if (!storageAvailable) return;
  try { window.localStorage.removeItem(key); } catch {}
}

// Nettoyage des anciennes clés (scores C1–C6, plus comparables avec le nouveau format)
LEGACY_KEYS.forEach(remove);

export function isPersistent() {
  return storageAvailable;
}

function emptyProgress() {
  return { version: 2, questions: {}, exams: [] };
}

export function loadProgress() {
  const p = read(PROGRESS_KEY);
  if (!p || p.version !== 2 || typeof p.questions !== 'object') return emptyProgress();
  if (!Array.isArray(p.exams)) p.exams = [];
  return p;
}

export function saveProgress(progress) {
  return write(PROGRESS_KEY, progress);
}

// Enregistre une réponse dans les statistiques par question.
export function recordAnswer(progress, qid, correct) {
  const s = progress.questions[qid] || { seen: 0, correct: 0, wrong: 0, streak: 0, lastSeen: 0 };
  s.seen++;
  s.lastSeen = Date.now();
  if (correct) {
    s.correct++;
    s.streak = (s.streak || 0) + 1;
  } else {
    s.wrong++;
    s.streak = 0;
  }
  s.lastResult = correct ? 'ok' : 'ko';
  progress.questions[qid] = s;
}

export function recordExam(progress, result) {
  progress.exams.unshift(result);
  progress.exams = progress.exams.slice(0, MAX_EXAMS);
}

export function resetProgress() {
  remove(PROGRESS_KEY);
  remove(SESSION_KEY);
  remove(LAST_RESULT_KEY);
}

export function loadSession() {
  const s = read(SESSION_KEY);
  if (!s || s.version !== 2 || !Array.isArray(s.items) || s.items.length === 0) return null;
  return s;
}

export function saveSession(session) {
  return write(SESSION_KEY, session);
}

export function clearSession() {
  remove(SESSION_KEY);
}

// Dernier bilan terminé (pour pouvoir le revoir après un rechargement)
export function loadLastResult() {
  const r = read(LAST_RESULT_KEY);
  return r && r.version === 2 && r.session ? r : null;
}

export function saveLastResult(result) {
  return write(LAST_RESULT_KEY, { version: 2, ...result });
}
