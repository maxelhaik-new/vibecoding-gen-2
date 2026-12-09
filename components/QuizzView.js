// QuizzView — Entraînement à l'épreuve QCM de la certification Vibe Coding
// 3 modes : entraînement par thème, révision des erreurs, examen blanc (seul mode qui simule l'épreuve).
// Toute la progression est enregistrée localement et reprise après un rechargement.
import { showToast } from './Toast.js?v=20261209-quiz-v1';
import * as E from './quiz/engine.js?v=20261209-quiz-v1';
import * as S from './quiz/storage.js?v=20261209-quiz-v1';

const LETTERS = ['A', 'B', 'C', 'D'];
const MODE_LABELS = { practice: 'Entraînement', review: 'Révision des erreurs', exam: 'Examen blanc' };

function esc(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
}

function formatDate(ts) {
  return new Date(ts).toLocaleDateString('fr-FR', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' });
}

function formatMinutes(ms) {
  const totalSec = Math.round(ms / 1000);
  const m = Math.floor(totalSec / 60);
  const s = totalSec % 60;
  return m > 0 ? `${m} min ${String(s).padStart(2, '0')} s` : `${s} s`;
}

export function initQuizzView(container, { questions, themes, config }, { onNavigate } = {}) {
  const byId = new Map(questions.map(q => [q.id, q]));
  const themeById = new Map(themes.map(t => [t.id, t]));

  let progress = S.loadProgress();
  let session = S.loadSession();
  let lastResult = S.loadLastResult();
  let screen = 'home';           // home | exam-intro | play | result
  let reviewFilter = 'all';
  let visible = false;
  let timerId = null;
  let lastTick = 0;
  let tickCount = 0;
  let keyHandler = null;
  let focusTarget = null;        // sélecteur à focaliser après le rendu

  // Retire de la session les questions qui n'existent plus dans la banque (mise à jour du contenu)
  if (session) {
    session.items = session.items.filter(it => byId.has(it.qid));
    if (session.items.length === 0) { S.clearSession(); session = null; }
    else session.index = Math.min(session.index, session.items.length - 1);
  }

  const themeCode = id => themeById.get(id)?.code || '';
  const themeTitle = id => themeById.get(id)?.title || '';
  const stats = () => progress.questions;

  function persistSession() {
    if (session) S.saveSession(session);
  }

  function persistProgress() {
    if (!S.saveProgress(progress) && S.isPersistent()) {
      showToast("Impossible d'enregistrer la progression sur cet appareil");
    }
  }

  // ---------------------------------------------------------------------------
  // Chronomètre (examen blanc uniquement). Le temps ne s'écoule que lorsque l'examen
  // est affiché : il est mis en pause si l'apprenant change d'onglet de la plateforme
  // ou ferme la page, et reprend là où il s'était arrêté.
  // ---------------------------------------------------------------------------
  function timerShouldRun() {
    return visible && screen === 'play' && session?.mode === 'exam';
  }

  function tick() {
    if (!session || session.mode !== 'exam') return;
    const now = Date.now();
    session.remainingMs = Math.max(0, session.remainingMs - (now - lastTick));
    lastTick = now;
    updateTimerDisplay();
    if (++tickCount % 5 === 0) persistSession();
    if (session.remainingMs <= 0) submitExam(true);
  }

  function startTimer() {
    if (timerId || !timerShouldRun()) return;
    lastTick = Date.now();
    timerId = setInterval(tick, 1000);
  }

  function stopTimer() {
    if (!timerId) return;
    clearInterval(timerId);
    timerId = null;
    if (session?.mode === 'exam') {
      session.remainingMs = Math.max(0, session.remainingMs - (Date.now() - lastTick));
      persistSession();
    }
  }

  function updateTimerDisplay() {
    const el = container.querySelector('#quizTimer');
    if (!el || !session) return;
    el.textContent = E.formatDuration(session.remainingMs);
    el.classList.toggle('urgent', session.remainingMs <= 5 * 60 * 1000);
    const sr = container.querySelector('#quizTimerSr');
    const minutesLeft = Math.ceil(session.remainingMs / 60000);
    if (sr && [10, 5, 1].includes(minutesLeft) && sr.dataset.last !== String(minutesLeft)) {
      sr.dataset.last = String(minutesLeft);
      sr.textContent = `Il reste ${minutesLeft} minute${minutesLeft > 1 ? 's' : ''}.`;
    }
  }

  // ---------------------------------------------------------------------------
  // Démarrage et fin des sessions
  // ---------------------------------------------------------------------------
  function confirmReplace() {
    if (!session) return true;
    const label = session.mode === 'exam' ? 'un examen blanc' : 'une série';
    return confirm(`Vous avez ${label} en cours. Le remplacer par une nouvelle session ?` +
      (session.mode === 'exam' ? "\nL'examen en cours sera abandonné sans être noté." : ''));
  }

  function beginSession(newSession) {
    stopTimer();
    session = newSession;
    persistSession();
    screen = 'play';
    focusTarget = '#quizQuestionText';
    render();
  }

  function startPractice(themeId) {
    if (!confirmReplace()) return;
    beginSession(E.buildPracticeSession(questions, themeId, stats(), config));
  }

  function startReview() {
    const s = E.buildReviewSession(questions, stats(), config);
    if (!s) { showToast('Aucune question à revoir pour le moment'); return; }
    if (!confirmReplace()) return;
    beginSession(s);
  }

  function openExamIntro() {
    if (session?.mode === 'exam') { resume(); return; }
    screen = 'exam-intro';
    focusTarget = '#quizExamIntroTitle';
    render();
  }

  function startExam() {
    if (!confirmReplace()) return;
    const wantsFullscreen = container.querySelector('#quizFullscreen')?.checked;
    if (wantsFullscreen && document.documentElement.requestFullscreen && !document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(() => {});
    }
    beginSession(E.buildExamSession(questions, themes, config));
  }

  function resume() {
    if (!session) return;
    screen = 'play';
    focusTarget = '#quizQuestionText';
    render();
  }

  function abandon() {
    if (!session) return;
    const msg = session.mode === 'exam'
      ? "Abandonner l'examen blanc en cours ? Il ne sera pas noté."
      : 'Abandonner la série en cours ? Les réponses déjà validées restent enregistrées.';
    if (!confirm(msg)) return;
    stopTimer();
    S.clearSession();
    session = null;
    goHome();
  }

  function goHome() {
    stopTimer();
    exitFullscreen();
    screen = 'home';
    focusTarget = '#quizHomeTitle';
    render();
  }

  // Mode concentration : pendant l'examen, l'en-tête et la navigation de la plateforme sont masqués
  function applyExamFocusMode() {
    document.body.classList.toggle('quiz-exam-mode', visible && screen === 'play' && session?.mode === 'exam');
  }

  function exitFullscreen() {
    if (document.fullscreenElement && document.exitFullscreen) document.exitFullscreen().catch(() => {});
  }

  function finishPractice() {
    const unanswered = session.items.filter(it => !it.validated).length;
    if (unanswered > 0 &&
        !confirm(`${unanswered} question${unanswered > 1 ? 's' : ''} sans réponse ne ${unanswered > 1 ? 'seront' : 'sera'} pas comptée${unanswered > 1 ? 's' : ''}. Terminer la série ?`)) {
      return;
    }
    closeSession(false);
  }

  function submitExam(timeout = false) {
    if (!session || session.mode !== 'exam') return;
    if (!timeout) {
      const unanswered = session.items.filter(it => it.answer === null).length;
      const msg = unanswered > 0
        ? `Il reste ${unanswered} question${unanswered > 1 ? 's' : ''} sans réponse (comptée${unanswered > 1 ? 's' : ''} fausse${unanswered > 1 ? 's' : ''}). Terminer l'examen ?`
        : "Terminer l'examen et voir votre résultat ?";
      if (!confirm(msg)) return;
    }
    stopTimer();
    // Toutes les questions de l'examen alimentent le suivi ; une question sans réponse compte comme ratée.
    session.items.forEach(it => {
      const q = byId.get(it.qid);
      if (q) S.recordAnswer(progress, q.id, E.isCorrect(it, q));
    });
    closeSession(timeout);
  }

  function closeSession(timeout) {
    const summary = E.scoreSession(session, byId, themes);
    const finished = { ...session, finishedAt: Date.now(), timeout };
    if (session.mode === 'exam') {
      const durationMs = config.examDurationMinutes * 60000 - session.remainingMs;
      finished.durationMs = durationMs;
      S.recordExam(progress, {
        date: finished.finishedAt,
        score: summary.score,
        total: summary.total,
        perTheme: summary.perTheme,
        durationMs,
        leaveCount: session.leaveCount || 0,
        timeout
      });
    }
    persistProgress();
    lastResult = { session: finished, summary };
    S.saveLastResult(lastResult);
    S.clearSession();
    session = null;
    exitFullscreen();
    reviewFilter = finished.mode === 'exam' && summary.score < summary.total ? 'errors' : 'all';
    screen = 'result';
    focusTarget = '#quizResultTitle';
    render();
    if (timeout) showToast("Temps écoulé : l'examen a été remis automatiquement", 3500);
  }

  // ---------------------------------------------------------------------------
  // Actions pendant une session
  // ---------------------------------------------------------------------------
  function currentItem() {
    return session?.items[session.index];
  }

  function selectOption(orig) {
    const item = currentItem();
    if (!item || item.validated) return;
    item.answer = orig;
    persistSession();
    // Mise à jour ciblée (sans re-rendu complet) pour éviter le clignotement
    container.querySelectorAll('.quiz-option-btn').forEach(btn => {
      const isSel = Number(btn.dataset.orig) === orig;
      btn.classList.toggle('active', isSel);
      btn.setAttribute('aria-pressed', String(isSel));
      if (isSel && visible) btn.focus();
    });
    const primary = container.querySelector('[data-action="primary"]');
    if (primary) primary.disabled = false;
  }

  function selectByPosition(pos) {
    const item = currentItem();
    if (!item || pos < 0 || pos > 3) return;
    selectOption(item.order[pos]);
  }

  function validate() {
    const item = currentItem();
    if (!item || item.answer === null || item.validated) return;
    item.validated = true;

    if (session.mode === 'exam') {
      // Examen : pas de correction ni de retour arrière
      if (session.index < session.items.length - 1) {
        session.index++;
        persistSession();
        focusTarget = '#quizQuestionText';
        render();
      } else {
        persistSession();
        submitExam(false);
      }
      return;
    }

    const q = byId.get(item.qid);
    S.recordAnswer(progress, q.id, E.isCorrect(item, q));
    persistProgress();
    persistSession();
    focusTarget = '#quizFeedback';
    render();
  }

  function goTo(index) {
    if (!session || session.mode === 'exam') return;
    if (index < 0 || index >= session.items.length) return;
    session.index = index;
    persistSession();
    focusTarget = '#quizQuestionText';
    render();
  }

  function next() {
    if (!session) return;
    if (session.index < session.items.length - 1) { goTo(session.index + 1); return; }
    const firstOpen = session.items.findIndex(it => !it.validated);
    if (firstOpen >= 0) goTo(firstOpen);
    else closeSession(false);
  }

  function primaryAction() {
    const item = currentItem();
    if (!item) return;
    if (!item.validated) validate();
    else if (session.mode === 'exam') submitExam(false); // dernière question déjà validée (remise annulée)
    else next();
  }

  function quitToHome() {
    if (session) showToast('Session enregistrée : vous pourrez la reprendre');
    goHome();
  }

  function resetAll() {
    if (!confirm('Effacer toute votre progression du quizz sur cet appareil (statistiques, examens blancs, session en cours) ? Cette action est définitive.')) return;
    stopTimer();
    S.resetProgress();
    progress = S.loadProgress();
    session = null;
    lastResult = null;
    showToast('Progression effacée');
    goHome();
  }

  // ---------------------------------------------------------------------------
  // Rendu
  // ---------------------------------------------------------------------------
  function render() {
    if (screen === 'play' && !session) screen = 'home';
    if (screen === 'result' && !lastResult) screen = 'home';

    if (screen === 'home') container.innerHTML = renderHome();
    else if (screen === 'exam-intro') container.innerHTML = renderExamIntro();
    else if (screen === 'play') container.innerHTML = renderPlay();
    else container.innerHTML = renderResult();

    container.dataset.quizScreen = screen;
    applyExamFocusMode();

    if (screen === 'play' && session?.mode === 'exam') {
      updateTimerDisplay();
      startTimer();
    } else {
      stopTimer();
    }

    if (focusTarget && visible) {
      const el = container.querySelector(focusTarget);
      if (el) el.focus({ preventScroll: false });
    }
    focusTarget = null;
  }

  function renderHome() {
    const st = stats();
    const toReview = E.countToReview(questions, st, config);
    const lastExam = progress.exams[0] || null;
    const ready = E.readiness(lastExam, themes, config);
    const bestExam = progress.exams.reduce((b, e) => (!b || e.score > b.score ? e : b), null);

    const resumeBanner = session ? (() => {
      const answered = session.items.filter(it => session.mode === 'exam' ? it.answer !== null : it.validated).length;
      const what = session.mode === 'practice'
        ? `Entraînement ${esc(themeCode(session.theme))} — ${esc(themeTitle(session.theme))}`
        : esc(MODE_LABELS[session.mode]);
      const extra = session.mode === 'exam' ? ` · ${E.formatDuration(session.remainingMs)} restantes` : '';
      return `
        <div class="quiz-resume-banner" role="region" aria-label="Session en cours">
          <div>
            <p class="quiz-resume-kicker">Session en cours</p>
            <p class="quiz-resume-title">${what}</p>
            <p class="quiz-resume-meta">${answered}/${session.items.length} question${session.items.length > 1 ? 's' : ''} répondue${answered > 1 ? 's' : ''}${extra}</p>
          </div>
          <div class="quiz-resume-actions">
            <button type="button" class="tool-card-btn quiz-btn-auto" data-action="resume">Reprendre →</button>
            <button type="button" class="filter-pill quiz-btn-secondary" data-action="abandon">Abandonner</button>
          </div>
        </div>`;
    })() : '';

    let readyHtml;
    if (ready.status === 'unknown') {
      readyHtml = `<p class="quiz-ready-text">Passez un examen blanc pour mesurer votre niveau sur les 5 thèmes.</p>`;
    } else {
      const chips = themes.map(t => {
        const r = lastExam.perTheme?.[t.id] || { correct: 0, total: 0 };
        const ok = r.total > 0 && r.correct / r.total >= config.themePassingRate;
        return `<span class="quiz-theme-chip ${ok ? 'is-ok' : 'is-ko'}" title="${esc(t.title)}">${esc(t.code)} ${r.correct}/${r.total}</span>`;
      }).join('');
      readyHtml = `
        <p class="quiz-ready-text">${ready.status === 'ready'
          ? `Dernier examen blanc : <strong>${lastExam.score}/${lastExam.total}</strong>, au-dessus du seuil et tous les thèmes à ${Math.round(config.themePassingRate * 100)} % ou plus.`
          : `Dernier examen blanc : <strong>${lastExam.score}/${lastExam.total}</strong>. ${ready.passed ? '' : `Seuil de réussite : ${config.examPassingScore}/${config.examQuestionCount}. `}${ready.weakThemes.length ? `À renforcer : ${ready.weakThemes.map(id => esc(themeCode(id))).join(', ')}.` : ''}`}
        </p>
        <div class="quiz-theme-chips">${chips}</div>`;
    }

    const themeCards = themes.map(t => {
      const ts = E.themeStats(questions, t.id, st, config);
      const pct = Math.round((ts.seen / ts.total) * 100);
      return `
        <button type="button" class="quiz-card quiz-theme-card" data-action="start-practice" data-theme="${t.id}">
          <span class="quiz-card-header">
            <span class="ref-code">${esc(t.code)}</span>
            <span class="filter-pill ${ts.successRate === null ? 'quiz-score-pill-empty' : 'quiz-score-pill-done'}">${ts.successRate === null ? 'Pas commencé' : `${ts.successRate} % de réussite`}</span>
          </span>
          <span class="quiz-card-title">${esc(t.title)}</span>
          <span class="quiz-card-desc">${esc(t.description)}</span>
          <span class="quiz-progress" aria-hidden="true"><span class="quiz-progress-fill" style="width:${pct}%"></span></span>
          <span class="quiz-card-footer">
            <span class="quiz-card-meta">${ts.seen}/${ts.total} questions vues${ts.toReview ? ` · ${ts.toReview} à revoir` : ''}</span>
            <span class="quiz-card-cta">S'entraîner (${config.practiceSeriesLength} Q) →</span>
          </span>
        </button>`;
    }).join('');

    const history = progress.exams.slice(0, 5).map(e => `
      <li class="quiz-history-item">
        <span>${esc(formatDate(e.date))}</span>
        <span class="quiz-history-score">${e.score}/${e.total}</span>
        <span class="quiz-verdict ${e.score >= config.examPassingScore ? 'is-ok' : 'is-ko'}">${e.score >= config.examPassingScore ? 'Réussi' : 'Non atteint'}</span>
      </li>`).join('');

    return `
      <div class="quiz-home">
        <h2 class="visually-hidden" id="quizHomeTitle" tabindex="-1">Accueil du quizz</h2>
        ${resumeBanner}

        <div class="quiz-home-top">
          <div class="quiz-featured-card quiz-exam-card">
            <div class="quiz-featured-top">
              <div class="quiz-featured-badges">
                <span class="brand-badge">Conditions d'examen</span>
                <span class="quiz-card-meta">${config.examQuestionCount} questions · ${config.examDurationMinutes} min</span>
              </div>
              ${bestExam ? `<span class="filter-pill quiz-score-pill-done">Meilleur : ${bestExam.score}/${bestExam.total}</span>` : '<span class="filter-pill quiz-score-pill-empty">Jamais passé</span>'}
            </div>
            <h3 class="quiz-featured-title">Examen blanc</h3>
            <p class="quiz-featured-desc">
              ${config.examPerTheme} questions par thème, dans un ordre mélangé. Chronomètre de ${config.examDurationMinutes} minutes, pas de retour en arrière, correction à la fin. Réussite à ${config.examPassingScore}/${config.examQuestionCount}.
            </p>
            <div class="quiz-featured-footer">
              <span class="quiz-card-meta">Aucun point négatif : répondez à toutes les questions.</span>
              <button type="button" class="tool-card-btn quiz-btn-auto" data-action="exam-intro">${session?.mode === 'exam' ? "Reprendre l'examen →" : "Lancer l'examen blanc →"}</button>
            </div>
          </div>

          <div class="card-item quiz-ready-card quiz-ready-${ready.status}">
            <div>
              <p class="quiz-ready-kicker">Prêt pour l'examen ?</p>
              <p class="quiz-ready-status">${ready.status === 'ready' ? '✓ Oui' : ready.status === 'not-ready' ? 'Pas encore' : 'À évaluer'}</p>
              ${readyHtml}
            </div>
            ${history ? `<div><p class="quiz-ready-kicker">Derniers examens blancs</p><ul class="quiz-history">${history}</ul></div>` : ''}
          </div>
        </div>

        <div class="quiz-section-head">
          <h3 class="quiz-section-title">S'entraîner par thème</h3>
          <p class="quiz-section-desc">Séries de ${config.practiceSeriesLength} questions, sans chrono, avec la correction après chaque réponse. Les questions jamais vues passent en premier.</p>
        </div>
        <div class="quiz-modules-grid">
          ${themeCards}
          <button type="button" class="quiz-card quiz-review-card" data-action="start-review" ${toReview ? '' : 'aria-disabled="true"'}>
            <span class="quiz-card-header">
              <span class="ref-code">Révision</span>
              <span class="filter-pill ${toReview ? 'quiz-score-pill-done' : 'quiz-score-pill-empty'}">${toReview} à revoir</span>
            </span>
            <span class="quiz-card-title">Revoir mes erreurs</span>
            <span class="quiz-card-desc">${toReview
              ? `Les questions ratées reviennent jusqu'à ce que vous les réussissiez ${config.reviewSuccessStreak} fois de suite.`
              : 'Aucune erreur à revoir pour le moment. Les questions ratées apparaîtront ici.'}</span>
            <span class="quiz-card-footer">
              <span class="quiz-card-meta">Tous thèmes confondus</span>
              <span class="quiz-card-cta">${toReview ? 'Réviser →' : ''}</span>
            </span>
          </button>
        </div>

        <div class="quiz-home-footer">
          <span>${S.isPersistent()
            ? 'Votre progression est enregistrée sur cet appareil, dans ce navigateur.'
            : '⚠ Votre navigateur bloque l’enregistrement local : la progression sera perdue à la fermeture de la page.'}</span>
          ${lastResult ? '<button type="button" class="quiz-link-btn" data-action="show-last-result">Revoir le dernier bilan</button>' : ''}
          <button type="button" class="quiz-link-btn" data-action="reset">Effacer ma progression</button>
        </div>
      </div>`;
  }

  function renderExamIntro() {
    return `
      <div class="card-item quiz-exam-intro">
        <h2 class="quiz-featured-title" id="quizExamIntroTitle" tabindex="-1">Examen blanc : conditions de l'épreuve</h2>
        <ul class="quiz-rules">
          <li><strong>${config.examQuestionCount} questions</strong>, ${config.examPerTheme} par thème, dans un ordre mélangé.</li>
          <li><strong>${config.examDurationMinutes} minutes</strong> au total. À la fin du temps, l'examen est remis automatiquement.</li>
          <li><strong>Pas de retour en arrière</strong> : chaque réponse validée est définitive.</li>
          <li><strong>Pas de correction pendant l'épreuve</strong> : le détail s'affiche dans le bilan.</li>
          <li>Une seule bonne réponse par question, <strong>aucun point négatif</strong>.</li>
          <li>Réussite à <strong>${config.examPassingScore}/${config.examQuestionCount}</strong>.</li>
          <li>Travaillez sans notes ni autre onglet, comme lors de l'épreuve surveillée. Si vous quittez l'onglet, cela sera signalé.</li>
          <li>Si vous fermez la page, l'examen et le temps restant sont conservés.</li>
        </ul>
        <label class="quiz-checkbox">
          <input type="checkbox" id="quizFullscreen" checked>
          <span>Passer en plein écran</span>
        </label>
        <div class="quiz-bilan-actions quiz-actions-left">
          <button type="button" class="tool-card-btn quiz-btn-auto" data-action="start-exam">Commencer l'examen</button>
          <button type="button" class="filter-pill quiz-btn-secondary" data-action="home">← Retour</button>
        </div>
      </div>`;
  }

  function renderOptions(item, q, isExam) {
    return item.order.map((orig, pos) => {
      const selected = item.answer === orig;
      let cls = '';
      let stateLabel = '';
      if (item.validated && !isExam) {
        if (orig === q.correctAnswer) { cls = 'correct'; stateLabel = ' (bonne réponse)'; }
        else if (selected) { cls = 'incorrect'; stateLabel = ' (votre réponse, incorrecte)'; }
        else cls = 'is-locked-neutral';
      } else if (selected) {
        cls = 'active';
      }
      const locked = item.validated && !isExam;
      return `
        <button type="button" class="quiz-option-btn filter-pill ${cls}" data-action="select" data-orig="${orig}"
          aria-pressed="${selected}" ${locked ? 'aria-disabled="true"' : ''}>
          <span class="quiz-option-key" aria-hidden="true">${LETTERS[pos]}</span>
          <span>${esc(q.options[orig])}<span class="visually-hidden">${stateLabel}</span></span>
        </button>`;
    }).join('');
  }

  function renderNavigator() {
    return `
      <nav class="quiz-nav" aria-label="Questions de la série">
        ${session.items.map((it, i) => {
          const q = byId.get(it.qid);
          let state = '';
          let label = 'sans réponse';
          if (it.validated) {
            const ok = E.isCorrect(it, q);
            state = ok ? 'is-ok' : 'is-ko';
            label = ok ? 'correcte' : 'incorrecte';
          }
          const current = i === session.index;
          return `<button type="button" class="quiz-nav-dot ${state} ${current ? 'is-current' : ''}" data-action="goto" data-index="${i}"
            aria-label="Question ${i + 1}, ${label}" ${current ? 'aria-current="step"' : ''}>${i + 1}</button>`;
        }).join('')}
      </nav>`;
  }

  function renderPlay() {
    const isExam = session.mode === 'exam';
    const item = currentItem();
    const q = byId.get(item.qid);
    const total = session.items.length;
    const allValidated = session.items.every(it => it.validated);
    const isLast = session.index === total - 1;

    const title = session.mode === 'practice'
      ? `${esc(themeCode(session.theme))} · ${esc(themeTitle(session.theme))}`
      : esc(MODE_LABELS[session.mode]);

    let feedback = '';
    if (item.validated && !isExam) {
      const ok = E.isCorrect(item, q);
      feedback = `
        <div id="quizFeedback" class="quiz-explanation-box ${ok ? 'is-correct' : 'is-wrong'}" tabindex="-1" style="display:block">
          <div class="quiz-explanation-status">${ok ? '✓ Bonne réponse' : '✗ Réponse incorrecte'}</div>
          <p class="quiz-explanation-text">${esc(q.explanation)}</p>
          ${q.glossary ? `<button type="button" class="quiz-link-btn quiz-glossary-link" data-action="glossary" data-term="${esc(q.glossary)}">Voir « ${esc(q.glossary)} » dans le glossaire →</button>` : ''}
        </div>`;
    }

    let primaryLabel;
    let primaryDisabled = false;
    if (isExam) {
      primaryLabel = isLast ? "Valider et terminer l'examen" : 'Valider et continuer →';
      primaryDisabled = item.answer === null;
    } else if (!item.validated) {
      primaryLabel = 'Valider ma réponse';
      primaryDisabled = item.answer === null;
    } else if (isLast && allValidated) {
      primaryLabel = 'Voir le bilan →';
    } else if (isLast) {
      primaryLabel = 'Question sans réponse suivante →';
    } else {
      primaryLabel = 'Question suivante →';
    }

    return `
      <div class="quiz-play quiz-play-${session.mode}">
        <div class="quiz-game-toolbar">
          <button type="button" class="filter-pill quiz-btn-secondary" data-action="quit">← Accueil du quizz</button>
          <div class="quiz-game-status">
            ${isExam ? `<span id="quizTimer" class="quiz-timer-tag" aria-label="Temps restant" role="timer"></span><span id="quizTimerSr" class="visually-hidden" aria-live="polite"></span>` : ''}
            <span class="counter-tag">Question ${session.index + 1} / ${total}</span>
            ${isExam
              ? `<button type="button" class="filter-pill quiz-btn-secondary" data-action="finish-exam">Terminer l'examen</button>`
              : `<button type="button" class="filter-pill quiz-btn-secondary" data-action="finish">Terminer la série</button>`}
          </div>
        </div>

        ${isExam
          ? `<div class="quiz-exam-progress" aria-hidden="true"><span style="width:${Math.round((session.index / total) * 100)}%"></span></div>`
          : renderNavigator()}

        <div class="card-item quiz-question-card">
          <div class="quiz-question-category">${isExam ? esc(MODE_LABELS.exam) : (session.mode === 'review' ? `${esc(themeCode(q.theme))} · ${esc(themeTitle(q.theme))}` : title)}</div>
          <h2 id="quizQuestionText" class="quiz-question-title" tabindex="-1">${esc(q.text)}</h2>
          <div class="quiz-options-list" role="group" aria-label="Réponses proposées">
            ${renderOptions(item, q, isExam)}
          </div>
          <div aria-live="polite">${feedback}</div>
          <div class="quiz-game-footer">
            <span class="quiz-shortcuts-hint">Raccourcis : [1]–[4] ou [A]–[D], puis [Entrée]${isExam ? '' : ' · [←] [→] pour naviguer'}</span>
            <div class="quiz-footer-buttons">
              ${!isExam && session.index > 0 ? '<button type="button" class="filter-pill quiz-btn-secondary" data-action="prev">← Précédente</button>' : ''}
              <button type="button" class="tool-card-btn quiz-validate-btn" data-action="primary" ${primaryDisabled ? 'disabled' : ''}>${primaryLabel}</button>
            </div>
          </div>
        </div>
      </div>`;
  }

  function renderResult() {
    const { session: s, summary } = lastResult;
    const isExam = s.mode === 'exam';
    const pct = summary.total ? Math.round((summary.score / summary.total) * 100) : 0;
    const passed = summary.score >= config.examPassingScore;

    let headline;
    if (isExam) {
      headline = passed
        ? `<span class="quiz-verdict is-ok">Seuil atteint</span>`
        : `<span class="quiz-verdict is-ko">Seuil non atteint (${config.examPassingScore}/${config.examQuestionCount} requis)</span>`;
    } else {
      headline = `<span class="counter-tag">${pct} %</span>`;
    }

    const notes = [];
    if (isExam) {
      notes.push(`Durée : ${formatMinutes(s.durationMs || 0)} sur ${config.examDurationMinutes} min`);
      if (s.timeout) notes.push('Temps écoulé, examen remis automatiquement');
      if (s.leaveCount) notes.push(`Onglet quitté ${s.leaveCount} fois pendant l'épreuve`);
    } else if (summary.answered < summary.total) {
      notes.push(`${summary.total - summary.answered} question(s) sans réponse`);
    }

    const showThemes = s.mode !== 'practice';
    const themeRows = showThemes ? themes.map(t => {
      const r = summary.perTheme[t.id];
      if (!r || r.total === 0) return '';
      const rate = r.correct / r.total;
      const ok = rate >= config.themePassingRate;
      return `
        <li class="quiz-theme-row">
          <span class="quiz-theme-row-label"><span class="ref-code">${esc(t.code)}</span> ${esc(t.title)}</span>
          <span class="quiz-bar" aria-hidden="true">
            <span class="quiz-bar-fill ${ok ? 'is-ok' : 'is-ko'}" style="width:${Math.round(rate * 100)}%"></span>
            ${isExam ? `<span class="quiz-bar-mark" style="left:${Math.round(config.themePassingRate * 100)}%"></span>` : ''}
          </span>
          <span class="quiz-theme-row-score ${ok ? 'is-ok' : 'is-ko'}">${r.correct}/${r.total}</span>
        </li>`;
    }).join('') : '';

    const toReview = E.countToReview(questions, stats(), config);
    const actions = [];
    if (s.mode === 'practice') actions.push(`<button type="button" class="tool-card-btn quiz-btn-auto" data-action="start-practice" data-theme="${s.theme}">Nouvelle série ${esc(themeCode(s.theme))} →</button>`);
    if (isExam) actions.push(`<button type="button" class="tool-card-btn quiz-btn-auto" data-action="exam-intro">Nouvel examen blanc →</button>`);
    if (toReview) actions.push(`<button type="button" class="${s.mode === 'review' ? 'tool-card-btn quiz-btn-auto' : 'filter-pill quiz-btn-secondary'}" data-action="start-review">Revoir mes erreurs (${toReview})</button>`);
    actions.push(`<button type="button" class="filter-pill quiz-btn-secondary" data-action="home">← Accueil du quizz</button>`);

    const items = s.items.map((it, i) => ({ it, i, q: byId.get(it.qid) })).filter(x => x.q);
    const errorsCount = items.filter(x => !E.isCorrect(x.it, x.q)).length;
    const list = items
      .filter(x => reviewFilter === 'all' || !E.isCorrect(x.it, x.q))
      .map(({ it, i, q }) => {
        const ok = E.isCorrect(it, q);
        const yours = it.answer !== null ? q.options[it.answer] : 'Sans réponse';
        return `
          <li class="card-item quiz-review-item">
            <div class="quiz-review-item-top">
              <span class="quiz-review-q-label">Question ${i + 1} · ${esc(themeCode(q.theme))}</span>
              <span class="ref-code ${ok ? 'quiz-review-badge-ok' : 'quiz-review-badge-ko'}">${ok ? '✓ Correct' : '✗ Erreur'}</span>
            </div>
            <h4 class="quiz-review-q-title">${esc(q.text)}</h4>
            <div class="quiz-review-answers">
              <div><strong>Votre réponse :</strong> <span class="${ok ? 'quiz-review-ans-ok' : 'quiz-review-ans-ko'}">${esc(yours)}</span></div>
              ${ok ? '' : `<div><strong>Bonne réponse :</strong> <span class="quiz-review-ans-ok">${esc(q.options[q.correctAnswer])}</span></div>`}
            </div>
            <div class="quiz-review-expl">${esc(q.explanation)}
              ${q.glossary ? `<button type="button" class="quiz-link-btn" data-action="glossary" data-term="${esc(q.glossary)}">Glossaire : ${esc(q.glossary)} →</button>` : ''}
            </div>
          </li>`;
      }).join('');

    return `
      <div class="card-item quiz-bilan-card">
        <p class="quiz-ready-kicker">${esc(MODE_LABELS[s.mode])}${s.mode === 'practice' ? ` · ${esc(themeCode(s.theme))} ${esc(themeTitle(s.theme))}` : ''}</p>
        <h2 class="quiz-featured-title" id="quizResultTitle" tabindex="-1">Bilan</h2>
        <div class="quiz-bilan-score-row">
          <span class="quiz-bilan-score">${summary.score}</span>
          <span class="quiz-bilan-total">/ ${summary.total}</span>
        </div>
        <div class="quiz-bilan-headline">${headline}</div>
        ${notes.length ? `<p class="quiz-bilan-comment">${notes.map(esc).join(' · ')}</p>` : ''}
        ${themeRows ? `<ul class="quiz-theme-rows">${themeRows}</ul>${isExam ? `<p class="quiz-section-desc">Repère : ${Math.round(config.themePassingRate * 100)} % par thème.</p>` : ''}` : ''}
        <div class="quiz-bilan-actions">${actions.join('')}</div>

        <div class="quiz-review-container">
          <div class="quiz-review-head">
            <h3 class="quiz-section-title">Correction détaillée</h3>
            <div class="filter-pills" role="group" aria-label="Filtrer la correction">
              <button type="button" class="filter-pill ${reviewFilter === 'all' ? 'active' : ''}" data-action="filter" data-filter="all" aria-pressed="${reviewFilter === 'all'}">Toutes (${items.length})</button>
              <button type="button" class="filter-pill ${reviewFilter === 'errors' ? 'active' : ''}" data-action="filter" data-filter="errors" aria-pressed="${reviewFilter === 'errors'}">Erreurs (${errorsCount})</button>
            </div>
          </div>
          <ul class="quiz-review-list">${list || '<li class="quiz-section-desc">Aucune erreur : bravo !</li>'}</ul>
        </div>
      </div>`;
  }

  // ---------------------------------------------------------------------------
  // Événements
  // ---------------------------------------------------------------------------
  container.addEventListener('click', (e) => {
    const el = e.target.closest('[data-action]');
    if (!el || !container.contains(el)) return;
    const { action } = el.dataset;
    switch (action) {
      case 'start-practice': startPractice(el.dataset.theme); break;
      case 'start-review': startReview(); break;
      case 'exam-intro': openExamIntro(); break;
      case 'start-exam': startExam(); break;
      case 'resume': resume(); break;
      case 'abandon': abandon(); break;
      case 'home': goHome(); break;
      case 'quit': quitToHome(); break;
      case 'reset': resetAll(); break;
      case 'select': selectOption(Number(el.dataset.orig)); break;
      case 'primary': primaryAction(); break;
      case 'prev': goTo(session.index - 1); break;
      case 'goto': goTo(Number(el.dataset.index)); break;
      case 'finish': finishPractice(); break;
      case 'finish-exam': submitExam(false); break;
      case 'filter': reviewFilter = el.dataset.filter; render(); break;
      case 'show-last-result': screen = 'result'; focusTarget = '#quizResultTitle'; render(); break;
      case 'glossary': if (onNavigate) onNavigate('glossary', el.dataset.term); break;
      default: break;
    }
  });

  function onKeydown(e) {
    if (!visible || screen !== 'play' || !session) return;
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    const t = e.target;
    if (t && (['INPUT', 'TEXTAREA', 'SELECT'].includes(t.tagName) || t.isContentEditable)) return;

    const key = e.key.toLowerCase();
    const pos = ['1', '2', '3', '4'].indexOf(key) >= 0 ? Number(key) - 1 : ['a', 'b', 'c', 'd'].indexOf(key);
    if (pos >= 0) {
      e.preventDefault();
      selectByPosition(pos);
      return;
    }
    if (e.key === 'Enter') {
      if (t && t.tagName === 'BUTTON' && t.dataset.action !== 'select') return; // laisse le bouton focalisé agir
      e.preventDefault();
      primaryAction();
      return;
    }
    if (session.mode !== 'exam' && (e.key === 'ArrowLeft' || e.key === 'ArrowRight')) {
      e.preventDefault();
      goTo(session.index + (e.key === 'ArrowRight' ? 1 : -1));
    }
  }

  // Examen : sortie de l'onglet du navigateur signalée (le chrono continue, comme en conditions réelles)
  document.addEventListener('visibilitychange', () => {
    if (!timerShouldRun() || !session) return;
    if (document.hidden) {
      session.leaveCount = (session.leaveCount || 0) + 1;
      persistSession();
    } else {
      showToast(`Vous avez quitté l'onglet de l'examen (${session.leaveCount} fois). En conditions réelles, l'épreuve est surveillée.`, 4000);
    }
  });

  // Rechargement / fermeture : on enregistre le temps restant
  window.addEventListener('pagehide', () => {
    if (timerId) stopTimer();
    else persistSession();
  });

  // ---------------------------------------------------------------------------
  // API pour le contrôleur de l'application
  // ---------------------------------------------------------------------------
  render();

  return {
    onShow() {
      visible = true;
      if (!keyHandler) {
        keyHandler = onKeydown;
        window.addEventListener('keydown', keyHandler);
      }
      applyExamFocusMode();
      startTimer();
    },
    onHide() {
      visible = false;
      stopTimer();
      applyExamFocusMode();
      if (keyHandler) {
        window.removeEventListener('keydown', keyHandler);
        keyHandler = null;
      }
    }
  };
}
