// QuizzView — Entraînement à l'épreuve QCM de la certification Vibe Coding
// 3 modes : entraînement par thème, révision des erreurs, examen blanc (seul mode qui simule l'épreuve).
// Toute la progression est enregistrée localement et reprise après un rechargement.
import { showToast } from './Toast.js?v=20261209-quiz-v1';
import { confirmDialog, closeConfirmDialog, isConfirmDialogOpen } from './ConfirmDialog.js?v=20261209-quiz-v12';
import * as E from './quiz/engine.js?v=20261209-quiz-v1';
import * as S from './quiz/storage.js?v=20261209-quiz-v1';

const LETTERS = ['A', 'B', 'C', 'D'];
const REVEAL_DELAY_MS = 1000; // temps de lecture des couleurs avant d'afficher la correction
const REVEAL_ANIM_MS = 320;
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
  let revealTimer = null;         // affichage différé de la correction dans le panneau
  let pendingReveal = null;       // qid dont la correction attend la fin de la temporisation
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
  async function confirmReplace() {
    if (!session) return true;
    const isExam = session.mode === 'exam';
    return confirmDialog({
      title: isExam ? 'Un examen blanc est en cours' : 'Une série est en cours',
      message: isExam
        ? "Si vous lancez une nouvelle session, l'examen en cours sera abandonné sans être noté."
        : 'Si vous lancez une nouvelle session, la série en cours sera remplacée. Les réponses déjà validées restent enregistrées.',
      confirmLabel: 'Lancer la nouvelle session',
      cancelLabel: 'Garder la session en cours',
      danger: isExam
    });
  }

  function beginSession(newSession) {
    stopTimer();
    session = newSession;
    persistSession();
    screen = 'play';
    focusTarget = '#quizQuestionText';
    render();
  }

  async function startPractice(themeId) {
    if (!(await confirmReplace())) return;
    beginSession(E.buildPracticeSession(questions, themeId, stats(), config));
  }

  async function startReview() {
    const s = E.buildReviewSession(questions, stats(), config);
    if (!s) { showToast('Aucune question à revoir pour le moment'); return; }
    if (!(await confirmReplace())) return;
    beginSession(s);
  }

  function openExamIntro() {
    if (session?.mode === 'exam') { resume(); return; }
    screen = 'exam-intro';
    focusTarget = '#quizExamIntroTitle';
    render();
  }

  async function startExam() {
    const wantsFullscreenBox = container.querySelector('#quizFullscreen')?.checked;
    if (!(await confirmReplace())) return;
    const wantsFullscreen = wantsFullscreenBox;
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

  async function abandon() {
    if (!session) return;
    const isExam = session.mode === 'exam';
    const ok = await confirmDialog({
      title: isExam ? "Abandonner l'examen blanc ?" : 'Abandonner la série ?',
      message: isExam ? "L'examen en cours ne sera pas noté." : 'Les réponses déjà validées restent enregistrées.',
      confirmLabel: 'Abandonner',
      cancelLabel: 'Continuer',
      danger: true
    });
    if (!ok || !session) return;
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

  async function submitExam(timeout = false) {
    if (!session || session.mode !== 'exam') return;
    if (timeout) closeConfirmDialog();
    if (!timeout) {
      const unanswered = session.items.filter(it => it.answer === null).length;
      const ok = await confirmDialog({
        title: "Terminer l'examen ?",
        message: unanswered > 0
          ? `Il reste ${unanswered} question${unanswered > 1 ? 's' : ''} sans réponse, comptée${unanswered > 1 ? 's' : ''} fausse${unanswered > 1 ? 's' : ''}.`
          : 'Vous verrez votre score et la correction complète.',
        confirmLabel: 'Terminer et voir le résultat',
        cancelLabel: unanswered > 0 ? "Continuer l'examen" : 'Annuler'
      });
      // Le temps a pu s'écouler pendant la confirmation (remise automatique déjà faite)
      if (!ok || !session || session.mode !== 'exam') return;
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
    reviewFilter = summary.score < summary.total ? 'errors' : 'all';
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
    if (session.mode !== 'exam') {
      // Entraînement / révision : un clic = une réponse, correction immédiate
      validate();
      return;
    }
    persistSession();
    // Mise à jour ciblée (sans re-rendu complet) pour éviter le clignotement
    container.querySelectorAll('.qz-option').forEach(btn => {
      const isSel = Number(btn.dataset.orig) === orig;
      btn.classList.toggle('is-selected', isSel);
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
    // 1) les options se colorent ; 2) après la temporisation, seules les réponses utiles restent
    cancelReveal();
    pendingReveal = item.qid;
    render();
    const qid = item.qid;
    revealTimer = setTimeout(() => {
      revealTimer = null;
      if (pendingReveal === qid) reveal();
    }, REVEAL_DELAY_MS);
  }

  // ---------------------------------------------------------------------------
  // Correction dans le panneau (entraînement et révision ; jamais en examen blanc)
  // ---------------------------------------------------------------------------
  function cancelReveal() {
    if (revealTimer) { clearTimeout(revealTimer); revealTimer = null; }
    pendingReveal = null;
  }

  function reveal() {
    cancelReveal();
    const art = container.querySelector('.qz-question');
    if (!art || art.classList.contains('is-revealed')) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const kept = [...art.querySelectorAll('.qz-option:not(.is-dim)')];
    const before = kept.map(o => o.getBoundingClientRect().top);
    const h1 = art.offsetHeight;
    art.classList.add('is-revealed');
    const nextBtn = art.querySelector('[data-action="primary"]');
    const settle = () => {
      if (!visible || !nextBtn?.isConnected) return;
      nextBtn.focus({ preventScroll: true });
      nextBtn.scrollIntoView({ block: 'nearest', behavior: reduce ? 'auto' : 'smooth' });
    };
    if (reduce || !art.animate) { settle(); return; }

    // Les réponses conservées glissent vers le haut, le panneau change de hauteur en douceur
    const h2 = art.offsetHeight;
    const easing = 'cubic-bezier(0.25, 1, 0.5, 1)';
    kept.forEach((o, i) => {
      const dy = before[i] - o.getBoundingClientRect().top;
      if (dy) o.animate([{ transform: `translateY(${dy}px)` }, { transform: 'none' }], { duration: REVEAL_ANIM_MS, easing });
    });
    art.querySelectorAll('.qz-feedback, .qz-next-wrap').forEach(el => el.animate(
      [{ opacity: 0, transform: 'translateY(6px)' }, { opacity: 1, transform: 'none' }],
      { duration: 240, delay: 120, easing, fill: 'backwards' }
    ));
    if (Math.abs(h2 - h1) > 1) {
      art.style.overflow = 'hidden';
      const anim = art.animate([{ height: `${h1}px` }, { height: `${h2}px` }], { duration: REVEAL_ANIM_MS, easing });
      anim.onfinish = anim.oncancel = () => { art.style.overflow = ''; settle(); };
    } else {
      setTimeout(settle, REVEAL_ANIM_MS);
    }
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
    else if (pendingReveal === item.qid) reveal(); // ne pas attendre la fin de la temporisation
    else if (session.mode === 'exam') submitExam(false); // dernière question déjà validée (remise annulée)
    else next();
  }

  function quitToHome() {
    if (session) showToast('Session enregistrée : vous pourrez la reprendre');
    goHome();
  }

  async function resetAll() {
    const ok = await confirmDialog({
      title: 'Effacer ma progression ?',
      message: 'Statistiques, examens blancs et session en cours seront supprimés de cet appareil. Cette action est définitive.',
      confirmLabel: 'Tout effacer',
      danger: true
    });
    if (!ok) return;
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
    if (pendingReveal && (screen !== 'play' || currentItem()?.qid !== pendingReveal)) cancelReveal();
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
    const passMark = `${config.examPassingScore}/${config.examQuestionCount}`;

    const resume = session ? (() => {
      const n = session.items.length;
      const answered = session.items.filter(it => session.mode === 'exam' ? it.answer !== null : it.validated).length;
      const what = session.mode === 'practice'
        ? `${esc(themeCode(session.theme))} · ${esc(themeTitle(session.theme))}`
        : esc(MODE_LABELS[session.mode]);
      const extra = session.mode === 'exam' ? ` · ${E.formatDuration(session.remainingMs)} restantes` : '';
      return `
        <section class="qz-resume" aria-labelledby="qzResumeTitle">
          <div class="qz-resume-text">
            <h3 class="qz-resume-title" id="qzResumeTitle">${what}</h3>
            <p class="qz-resume-meta">En cours : ${answered} sur ${n} question${n > 1 ? 's' : ''}${extra}</p>
          </div>
          <div class="qz-resume-actions">
            <button type="button" class="qz-btn qz-btn-sunny" data-action="resume">Reprendre</button>
            <button type="button" class="qz-btn qz-btn-on-dark" data-action="abandon">Abandonner</button>
          </div>
        </section>`;
    })() : '';

    const rows = themes.map(t => {
      const ts = E.themeStats(questions, t.id, st, config);
      const pct = Math.round((ts.seen / ts.total) * 100);
      const meta = ts.seen === 0
        ? 'Pas encore commencé'
        : `${ts.successRate} % de réussite${ts.toReview ? ` · ${ts.toReview} à revoir` : ''}`;
      return `
        <li>
          <button type="button" class="qz-row" data-action="start-practice" data-theme="${t.id}">
            <span class="qz-row-code">${esc(t.code)}</span>
            <span class="qz-row-main">
              <span class="qz-row-title">${esc(t.title)}</span>
              <span class="qz-row-meta">${meta}</span>
              ${ts.seen ? `<span class="qz-row-bar" aria-hidden="true"><span style="width:${pct}%"></span></span>` : ''}
            </span>
            <span class="qz-row-go" aria-hidden="true">→</span>
          </button>
        </li>`;
    }).join('');

    const reviewRow = toReview ? `
        <li>
          <button type="button" class="qz-row qz-row-review" data-action="start-review">
            <span class="qz-row-code">${toReview}</span>
            <span class="qz-row-main">
              <span class="qz-row-title">Revoir mes erreurs</span>
              <span class="qz-row-meta">${toReview} question${toReview > 1 ? 's' : ''} à revoir, tous thèmes confondus</span>
            </span>
            <span class="qz-row-go" aria-hidden="true">→</span>
          </button>
        </li>` : '';

    let readyTitle;
    let readyText;
    if (ready.status === 'unknown') {
      readyTitle = 'Niveau à évaluer';
      readyText = `Passez un premier examen blanc pour situer votre niveau sur les ${themes.length} thèmes.`;
    } else {
      const weak = ready.weakThemes.map(id => esc(themeCode(id))).join(', ');
      readyTitle = ready.status === 'ready' ? 'Prêt pour l’épreuve' : 'Pas encore prêt';
      readyText = ready.status === 'ready'
        ? `Dernier examen : ${lastExam.score}/${lastExam.total}, tous les thèmes à ${Math.round(config.themePassingRate * 100)} % ou plus.`
        : `Dernier examen : ${lastExam.score}/${lastExam.total}${ready.passed ? '' : ` (${passMark} requis)`}.${weak ? ` À renforcer : ${weak}.` : ''}`;
    }
    const chips = lastExam ? `
          <ul class="qz-chips" aria-label="Résultats du dernier examen par thème">
            ${themes.map(t => {
              const r = lastExam.perTheme?.[t.id] || { correct: 0, total: 0 };
              const ok = r.total > 0 && r.correct / r.total >= config.themePassingRate;
              return `<li class="qz-chip ${ok ? 'is-ok' : 'is-ko'}" title="${esc(t.title)}">${esc(t.code)} <strong>${r.correct}/${r.total}</strong></li>`;
            }).join('')}
          </ul>` : '';
    const examCount = progress.exams.length;

    return `
      <div class="qz-home">
        <h2 class="visually-hidden" id="quizHomeTitle" tabindex="-1">Accueil du quizz</h2>
        ${resume}

        <div class="qz-home-grid">
          <section class="qz-practice" aria-labelledby="qzPracticeTitle">
            <div class="qz-section-head">
              <h3 class="qz-section-title" id="qzPracticeTitle">S'entraîner par thème</h3>
              <p class="qz-section-desc">Une série = ${config.practiceSeriesLength} questions, avec la correction après chaque réponse.</p>
            </div>
            <ul class="qz-rows">${rows}${reviewRow}</ul>
          </section>

          <section class="qz-exam qz-ready-${ready.status}" aria-labelledby="qzExamTitle">
            <div class="qz-section-head">
              <h3 class="qz-section-title" id="qzExamTitle">Examen blanc</h3>
              <p class="qz-section-desc">${config.examQuestionCount} questions · ${config.examDurationMinutes} min · réussite à ${passMark}</p>
            </div>
            <div class="qz-ready">
              <p class="qz-ready-title">${readyTitle}</p>
              <p class="qz-ready-text">${readyText}</p>
              ${chips}
            </div>
            <button type="button" class="qz-btn qz-btn-primary qz-btn-block" data-action="exam-intro">${session?.mode === 'exam' ? "Reprendre l'examen blanc" : "Passer un examen blanc"}</button>
            ${bestExam ? `<p class="qz-exam-foot">Meilleur score : ${bestExam.score}/${bestExam.total} · ${examCount} examen${examCount > 1 ? 's' : ''} passé${examCount > 1 ? 's' : ''}</p>` : ''}
          </section>
        </div>

        <p class="qz-home-foot">
          <span>${S.isPersistent()
            ? 'Votre progression est enregistrée dans ce navigateur.'
            : '⚠ Votre navigateur bloque l’enregistrement : la progression sera perdue à la fermeture de la page.'}</span>
          ${lastResult ? '<button type="button" class="quiz-link-btn" data-action="show-last-result">Revoir le dernier bilan</button>' : ''}
          <button type="button" class="quiz-link-btn" data-action="reset">Effacer ma progression</button>
        </p>
      </div>`;
  }

  function renderExamIntro() {
    return `
      <section class="qz-panel qz-exam-intro" aria-labelledby="quizExamIntroTitle">
        <h2 class="qz-title" id="quizExamIntroTitle" tabindex="-1">Examen blanc</h2>
        <p class="qz-lead">Les conditions de l'épreuve, pour vous mesurer avant le jour J.</p>
        <ul class="quiz-rules">
          <li><strong>${config.examQuestionCount} questions</strong>, ${config.examPerTheme} par thème, dans un ordre mélangé.</li>
          <li><strong>${config.examDurationMinutes} minutes</strong> au total. À la fin du temps, l'examen est remis automatiquement.</li>
          <li><strong>Pas de retour en arrière</strong> et pas de correction avant la fin.</li>
          <li>Une seule bonne réponse par question, <strong>aucun point négatif</strong> : répondez à tout.</li>
          <li>Réussite à <strong>${config.examPassingScore}/${config.examQuestionCount}</strong>.</li>
          <li>Restez sur cet onglet, sans notes : chaque sortie est signalée. Si vous fermez la page, l'examen et le temps restant sont conservés.</li>
        </ul>
        <label class="quiz-checkbox">
          <input type="checkbox" id="quizFullscreen" checked>
          <span>Passer en plein écran</span>
        </label>
        <div class="qz-actions">
          <button type="button" class="qz-btn qz-btn-primary" data-action="start-exam">Commencer l'examen</button>
          <button type="button" class="qz-btn qz-btn-quiet" data-action="home">Retour</button>
        </div>
      </section>`;
  }

  function renderOptions(item, q, isExam) {
    const corrected = item.validated && !isExam;
    return item.order.map((orig, pos) => {
      const selected = item.answer === orig;
      let cls = '';
      let tag = '';
      if (corrected) {
        if (orig === q.correctAnswer) { cls = 'is-correct'; tag = selected ? 'Votre réponse' : 'Bonne réponse'; }
        else if (selected) { cls = 'is-wrong'; tag = 'Votre réponse'; }
        else cls = 'is-dim';
      } else if (selected) {
        cls = 'is-selected';
      }
      const key = corrected && cls !== 'is-dim' ? (cls === 'is-correct' ? '✓' : '✗') : LETTERS[pos];
      const srState = cls === 'is-correct' ? ' (bonne réponse)' : cls === 'is-wrong' ? ' (votre réponse, incorrecte)' : '';
      return `
        <button type="button" class="qz-option ${cls}" data-action="select" data-orig="${orig}"
          aria-pressed="${selected}" ${corrected ? 'aria-disabled="true"' : ''}>
          <span class="qz-option-key" aria-hidden="true">${key}</span>
          <span class="qz-option-text">${tag ? `<span class="qz-option-tag" aria-hidden="true">${tag}</span>` : ''}${esc(q.options[orig])}<span class="visually-hidden">${srState}</span></span>
        </button>`;
    }).join('');
  }

  function renderSteps() {
    return `
      <nav class="qz-steps" aria-label="Questions de la série">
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
          return `<button type="button" class="qz-step ${state} ${current ? 'is-current' : ''}" data-action="goto" data-index="${i}"
            aria-label="Question ${i + 1}, ${label}" ${current ? 'aria-current="step"' : ''}></button>`;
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

    const label = session.mode === 'practice'
      ? `${esc(themeCode(session.theme))} · ${esc(themeTitle(session.theme))}`
      : session.mode === 'review'
        ? `Révision · ${esc(themeCode(q.theme))} ${esc(themeTitle(q.theme))}`
        : esc(MODE_LABELS.exam);

    let left = '';
    let right = '';
    if (isExam) {
      left = `<button type="button" class="qz-btn qz-btn-quiet" data-action="finish-exam">Terminer l'examen</button>`;
      right = `<button type="button" class="qz-btn qz-btn-primary" data-action="primary" ${item.answer === null ? 'disabled' : ''}>${isLast ? "Valider et terminer" : 'Valider et continuer →'}</button>`;
    } else {
      if (session.index > 0) left = `<button type="button" class="qz-btn qz-btn-quiet" data-action="prev" aria-label="Question précédente">←<span class="qz-prev-label"> Précédente</span></button>`;
      if (item.validated) {
        const nextText = isLast ? (allValidated ? 'Voir le bilan →' : 'Question sans réponse →') : 'Question suivante →';
        right = `<span class="qz-next-wrap"><button type="button" class="qz-btn qz-btn-primary qz-next" data-action="primary" aria-describedby="quizVerdict quizWhy">${nextText}</button></span>`;
      }
    }
    const corrected = item.validated && !isExam;
    const revealed = corrected && pendingReveal !== item.qid;
    const ok = corrected && E.isCorrect(item, q);
    const feedback = corrected ? `
          <div class="qz-feedback">
            <p id="quizVerdict" class="visually-hidden">${ok ? 'Bonne réponse.' : `Réponse incorrecte. Bonne réponse : ${esc(q.options[q.correctAnswer])}.`}</p>
            <p id="quizWhy" class="qz-feedback-text"><strong>Pourquoi :</strong> ${esc(q.explanation)}</p>
            ${q.glossary ? `<button type="button" class="quiz-link-btn" data-action="glossary" data-term="${esc(q.glossary)}">Voir « ${esc(q.glossary)} » dans le glossaire</button>` : ''}
          </div>` : '';
    const footOnlyAfterReveal = corrected && !left;

    return `
      <div class="qz-play qz-play-${session.mode}">
        <div class="qz-bar">
          <button type="button" class="qz-btn qz-btn-quiet qz-bar-quit" data-action="quit">← Quitter</button>
          <p class="qz-bar-title">${label}</p>
          <div class="qz-bar-right">
            ${isExam ? `<span id="quizTimer" class="quiz-timer-tag" aria-label="Temps restant" role="timer"></span><span id="quizTimerSr" class="visually-hidden" aria-live="polite"></span>` : ''}
            <span class="qz-count" aria-label="Question ${session.index + 1} sur ${total}">${session.index + 1}<span>/${total}</span></span>
          </div>
        </div>

        ${isExam
          ? `<div class="qz-track" aria-hidden="true"><span style="width:${Math.round((session.index / total) * 100)}%"></span></div>`
          : renderSteps()}

        <article class="qz-panel qz-question ${corrected ? 'is-answered' : ''} ${revealed ? 'is-revealed' : ''}">
          <h2 id="quizQuestionText" class="qz-question-title" tabindex="-1">${esc(q.text)}</h2>
          <div class="qz-options" role="group" aria-label="Réponses proposées">
            ${renderOptions(item, q, isExam)}
          </div>
          ${feedback}
          ${left || right ? `<div class="qz-play-foot ${footOnlyAfterReveal ? 'qz-after-reveal' : ''}"><div class="qz-play-foot-left">${left}</div><div class="qz-play-foot-right">${right}</div></div>` : ''}
        </article>
      </div>`;
  }

  function renderResult() {
    const { session: s, summary } = lastResult;
    const isExam = s.mode === 'exam';
    const passed = summary.score >= config.examPassingScore;
    const errors = summary.total - summary.score;

    const title = isExam ? 'Examen blanc terminé'
      : s.mode === 'review' ? 'Révision terminée'
      : `Série ${esc(themeCode(s.theme))} terminée`;
    const subtitle = s.mode === 'practice' ? `<p class="qz-lead">${esc(themeTitle(s.theme))}</p>` : '';

    let verdict;
    if (isExam) {
      verdict = passed
        ? `<p class="qz-verdict is-ok">Seuil atteint</p>`
        : `<p class="qz-verdict is-ko">Seuil non atteint : ${config.examPassingScore}/${config.examQuestionCount} requis</p>`;
    } else {
      verdict = `<p class="qz-verdict ${errors ? '' : 'is-ok'}">${errors
        ? `${summary.score} bonne${summary.score > 1 ? 's' : ''} réponse${summary.score > 1 ? 's' : ''} · ${errors} à revoir`
        : 'Sans faute !'}</p>`;
    }

    const notes = [];
    if (isExam) {
      notes.push(`Durée : ${formatMinutes(s.durationMs || 0)} sur ${config.examDurationMinutes} min`);
      if (s.timeout) notes.push('temps écoulé, examen remis automatiquement');
      if (s.leaveCount) notes.push(`onglet quitté ${s.leaveCount} fois`);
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
          <span class="quiz-theme-row-label"><strong>${esc(t.code)}</strong> ${esc(t.title)}</span>
          <span class="quiz-bar" aria-hidden="true">
            <span class="quiz-bar-fill ${ok ? 'is-ok' : 'is-ko'}" style="width:${Math.round(rate * 100)}%"></span>
            ${isExam ? `<span class="quiz-bar-mark" style="left:${Math.round(config.themePassingRate * 100)}%"></span>` : ''}
          </span>
          <span class="quiz-theme-row-score ${ok ? 'is-ok' : 'is-ko'}">${r.correct}/${r.total}</span>
        </li>`;
    }).join('') : '';

    const toReview = E.countToReview(questions, stats(), config);
    const actions = [];
    if (s.mode === 'practice') actions.push(`<button type="button" class="qz-btn qz-btn-primary" data-action="start-practice" data-theme="${s.theme}">Nouvelle série ${esc(themeCode(s.theme))}</button>`);
    if (isExam) actions.push(`<button type="button" class="qz-btn qz-btn-primary" data-action="exam-intro">Nouvel examen blanc</button>`);
    if (toReview) actions.push(`<button type="button" class="qz-btn ${s.mode === 'review' ? 'qz-btn-primary' : 'qz-btn-secondary'}" data-action="start-review">${s.mode === 'review' ? 'Continuer la révision' : 'Revoir toutes mes erreurs'} (${toReview})</button>`);
    actions.push(`<button type="button" class="qz-btn qz-btn-quiet" data-action="home">Accueil du quizz</button>`);

    const items = s.items.map((it, i) => ({ it, i, q: byId.get(it.qid) })).filter(x => x.q);
    const errorsCount = items.filter(x => !E.isCorrect(x.it, x.q)).length;
    const filter = errorsCount ? reviewFilter : 'all';
    const list = items
      .filter(x => filter === 'all' || !E.isCorrect(x.it, x.q))
      .map(({ it, i, q }) => {
        const ok = E.isCorrect(it, q);
        const yours = it.answer !== null ? esc(q.options[it.answer]) : '<em>Sans réponse</em>';
        return `
          <li class="qz-corr ${ok ? 'is-ok' : 'is-ko'}">
            <p class="qz-corr-head"><span class="qz-corr-mark" aria-hidden="true">${ok ? '✓' : '✗'}</span>Question ${i + 1} · ${esc(themeCode(q.theme))}<span class="visually-hidden">, ${ok ? 'correcte' : 'erreur'}</span></p>
            <p class="qz-corr-q">${esc(q.text)}</p>
            ${ok
              ? `<p class="qz-ans is-right"><span>Votre réponse</span>${esc(q.options[q.correctAnswer])}</p>`
              : `<p class="qz-ans is-wrong"><span>Votre réponse</span>${yours}</p>
                 <p class="qz-ans is-right"><span>Bonne réponse</span>${esc(q.options[q.correctAnswer])}</p>`}
            <p class="qz-corr-why">${esc(q.explanation)}</p>
            ${q.glossary ? `<button type="button" class="quiz-link-btn" data-action="glossary" data-term="${esc(q.glossary)}">Voir « ${esc(q.glossary)} » dans le glossaire</button>` : ''}
          </li>`;
      }).join('');

    return `
      <div class="qz-result">
        <section class="qz-panel qz-summary" aria-labelledby="quizResultTitle">
          <h2 class="qz-title" id="quizResultTitle" tabindex="-1">${title}</h2>
          ${subtitle}
          <p class="qz-score"><span class="qz-score-num">${summary.score}</span><span class="qz-score-total">/${summary.total}</span></p>
          ${verdict}
          ${notes.length ? `<p class="qz-notes">${notes.map(esc).join(' · ')}</p>` : ''}
          ${themeRows ? `<ul class="quiz-theme-rows">${themeRows}</ul>${isExam ? `<p class="qz-notes">Trait vertical : repère de ${Math.round(config.themePassingRate * 100)} % par thème.</p>` : ''}` : ''}
          <div class="qz-actions qz-actions-center">${actions.join('')}</div>
        </section>

        <section class="qz-correction" aria-labelledby="qzCorrTitle">
          <div class="qz-correction-head">
            <h3 class="qz-section-title" id="qzCorrTitle">Correction</h3>
            ${errorsCount && errorsCount < items.length ? `
            <div class="qz-toggle" role="group" aria-label="Filtrer la correction">
              <button type="button" class="${filter === 'errors' ? 'is-on' : ''}" data-action="filter" data-filter="errors" aria-pressed="${filter === 'errors'}">Erreurs (${errorsCount})</button>
              <button type="button" class="${filter === 'all' ? 'is-on' : ''}" data-action="filter" data-filter="all" aria-pressed="${filter === 'all'}">Toutes (${items.length})</button>
            </div>` : ''}
          </div>
          <ol class="qz-corr-list">${list}</ol>
        </section>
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
      case 'finish-exam': submitExam(false); break;
      case 'filter': reviewFilter = el.dataset.filter; render(); break;
      case 'show-last-result': screen = 'result'; focusTarget = '#quizResultTitle'; render(); break;
      case 'glossary': if (onNavigate) onNavigate('glossary', el.dataset.term); break;
      default: break;
    }
  });

  function onKeydown(e) {
    if (!visible || screen !== 'play' || !session || isConfirmDialogOpen()) return;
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
    const spaceNext = e.key === ' ' && session.mode !== 'exam' && currentItem()?.validated;
    if (e.key === 'Enter' || spaceNext) {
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
      cancelReveal();
      stopTimer();
      applyExamFocusMode();
      if (keyHandler) {
        window.removeEventListener('keydown', keyHandler);
        keyHandler = null;
      }
    }
  };
}
