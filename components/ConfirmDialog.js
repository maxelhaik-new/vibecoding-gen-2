// ConfirmDialog — fenêtre de confirmation dans la page (remplace window.confirm).
// Utilise <dialog> en mode modal : couche supérieure, focus piégé, Échap = annuler.
// Usage : if (!(await confirmDialog({ title, message, confirmLabel }))) return;

function esc(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
}

let current = null;

export function confirmDialog({
  title,
  message = '',
  confirmLabel = 'Confirmer',
  cancelLabel = 'Annuler',
  danger = false
} = {}) {
  if (current) current._finish(false);

  return new Promise((resolve) => {
    const dialog = document.createElement('dialog');
    dialog.className = 'confirm-dialog';
    dialog.setAttribute('aria-labelledby', 'confirmDialogTitle');
    if (message) dialog.setAttribute('aria-describedby', 'confirmDialogText');
    dialog.innerHTML = `
      <div class="confirm-dialog-card">
        <h2 id="confirmDialogTitle" class="confirm-dialog-title">${esc(title)}</h2>
        ${message ? `<p id="confirmDialogText" class="confirm-dialog-text">${esc(message)}</p>` : ''}
        <div class="confirm-dialog-actions">
          <button type="button" data-value="cancel" class="confirm-dialog-btn confirm-dialog-cancel">${esc(cancelLabel)}</button>
          <button type="button" data-value="ok" class="confirm-dialog-btn ${danger ? 'confirm-dialog-danger' : 'confirm-dialog-ok'}">${esc(confirmLabel)}</button>
        </div>
      </div>`;

    const opener = document.activeElement;
    let done = false;
    // Résolution immédiate au clic (l'événement « close » peut être différé quand la page est masquée)
    const finish = (ok) => {
      if (done) return;
      done = true;
      if (dialog.open) dialog.close();
      dialog.remove();
      if (current === dialog) current = null;
      if (opener && opener.isConnected && typeof opener.focus === 'function') opener.focus({ preventScroll: true });
      resolve(ok);
    };
    dialog.addEventListener('click', (e) => {
      const btn = e.target.closest('button[data-value]');
      if (btn) finish(btn.dataset.value === 'ok');
      else if (e.target === dialog) finish(false); // clic sur le fond = annuler
    });
    dialog.addEventListener('cancel', (e) => { e.preventDefault(); finish(false); }); // Échap
    dialog.addEventListener('close', () => finish(false));
    dialog._finish = finish;

    document.body.appendChild(dialog);
    current = dialog;
    dialog.showModal();
    // Action sans risque par défaut quand elle est destructive
    dialog.querySelector(danger ? '.confirm-dialog-cancel' : '.confirm-dialog-ok')?.focus();
  });
}

export function closeConfirmDialog() {
  if (current) current._finish(false);
}

export function isConfirmDialogOpen() {
  return !!current;
}
