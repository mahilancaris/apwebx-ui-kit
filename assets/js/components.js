/* ==========================================================================
   APWEBX UI Kit — Interactive Component Behaviors (v1.0.0)
   https://apwebx.lk | MIT License
   Drop this file into any HTML project for modals, dropdowns, and toasts.
   ========================================================================== */

window.APWEBX = window.APWEBX || {};

/**
 * Show a toast notification.
 * @param {string} title - Heading text
 * @param {string} message - Body text
 * @param {'default'|'success'|'warning'|'error'} type - Visual style
 * @param {number} duration - Auto-dismiss in ms
 */
window.APWEBX.toast = function (title, message, type = 'default', duration = 3200) {
  let container = document.querySelector('.apx-toast-container');
  if (!container) {
    container = document.createElement('div');
    container.className = 'apx-toast-container';
    container.setAttribute('aria-live', 'polite');
    container.setAttribute('aria-atomic', 'true');
    document.body.appendChild(container);
  }

  const toast = document.createElement('div');
  toast.className = 'apx-toast' + (type !== 'default' ? ' is-' + type : '');
  toast.setAttribute('role', 'status');

  const body = document.createElement('div');
  const titleEl = document.createElement('div');
  titleEl.className = 'apx-toast-title';
  titleEl.textContent = title;
  const msgEl = document.createElement('div');
  msgEl.className = 'apx-toast-msg';
  msgEl.textContent = message;

  body.appendChild(titleEl);
  body.appendChild(msgEl);
  toast.appendChild(body);
  container.appendChild(toast);

  window.setTimeout(() => {
    toast.classList.add('is-leaving');
    window.setTimeout(() => toast.remove(), 240);
  }, duration);
};

/**
 * Open a modal overlay by ID.
 */
window.APWEBX.openModal = function (id) {
  const modal = document.getElementById(id);
  if (!modal) return;
  modal.classList.add('is-open');
  modal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
};

/**
 * Close a modal overlay by ID (or all open modals if omitted).
 */
window.APWEBX.closeModal = function (id) {
  const targets = id
    ? [document.getElementById(id)].filter(Boolean)
    : Array.from(document.querySelectorAll('.apx-modal-overlay.is-open'));

  targets.forEach((modal) => {
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
  });

  if (!document.querySelector('.apx-modal-overlay.is-open')) {
    document.body.style.overflow = '';
  }
};

/* Global delegated bindings for modals, dropdowns, and toast triggers */
document.addEventListener('DOMContentLoaded', () => {
  // Open modal triggers
  document.addEventListener('click', (e) => {
    const openBtn = e.target.closest('[data-apx-modal-open]');
    if (openBtn) {
      e.preventDefault();
      window.APWEBX.openModal(openBtn.getAttribute('data-apx-modal-open'));
      return;
    }

    // Close modal triggers
    const closeBtn = e.target.closest('[data-apx-modal-close]');
    if (closeBtn) {
      e.preventDefault();
      const targetId = closeBtn.getAttribute('data-apx-modal-close');
      window.APWEBX.closeModal(targetId || undefined);
      return;
    }

    // Clicking overlay backdrop closes modal
    if (e.target.classList.contains('apx-modal-overlay')) {
      window.APWEBX.closeModal(e.target.id);
      return;
    }

    // Dropdown toggles
    const ddToggle = e.target.closest('[data-apx-dropdown-toggle]');
    if (ddToggle) {
      e.preventDefault();
      e.stopPropagation();
      const dd = ddToggle.closest('.apx-dropdown');
      const wasOpen = dd.classList.contains('is-open');
      document.querySelectorAll('.apx-dropdown.is-open').forEach((el) => {
        el.classList.remove('is-open');
        const btn = el.querySelector('[data-apx-dropdown-toggle]');
        if (btn) btn.setAttribute('aria-expanded', 'false');
      });
      if (!wasOpen) {
        dd.classList.add('is-open');
        ddToggle.setAttribute('aria-expanded', 'true');
      }
      return;
    }

    // Close open dropdowns on outside click
    if (!e.target.closest('.apx-dropdown-menu')) {
      document.querySelectorAll('.apx-dropdown.is-open').forEach((el) => {
        el.classList.remove('is-open');
        const btn = el.querySelector('[data-apx-dropdown-toggle]');
        if (btn) btn.setAttribute('aria-expanded', 'false');
      });
    }

    // Declarative toast trigger buttons
    const toastBtn = e.target.closest('[data-apx-toast-title]');
    if (toastBtn) {
      window.APWEBX.toast(
        toastBtn.getAttribute('data-apx-toast-title'),
        toastBtn.getAttribute('data-apx-toast-msg') || '',
        toastBtn.getAttribute('data-apx-toast-type') || 'default'
      );
    }

    // Interactive progress demo button
    const progBtn = e.target.closest('[data-apx-progress-target]');
    if (progBtn) {
      const target = document.getElementById(progBtn.getAttribute('data-apx-progress-target'));
      const label = document.getElementById(progBtn.getAttribute('data-apx-progress-label'));
      if (target) {
        const current = parseInt(target.style.width || '0', 10);
        const next = current >= 100 ? 25 : Math.min(100, current + 25);
        target.style.width = next + '%';
        if (label) label.textContent = next + '%';
      }
      return;
    }

    // Accordion toggle
    const accTrigger = e.target.closest('.apx-accordion-trigger');
    if (accTrigger) {
      const item = accTrigger.closest('.apx-accordion-item');
      const group = accTrigger.closest('.apx-accordion');
      const wasOpen = item.classList.contains('is-open');
      if (group) {
        group.querySelectorAll('.apx-accordion-item').forEach((el) => {
          el.classList.remove('is-open');
          const t = el.querySelector('.apx-accordion-trigger');
          if (t) t.setAttribute('aria-expanded', 'false');
        });
      }
      if (!wasOpen) {
        item.classList.add('is-open');
        accTrigger.setAttribute('aria-expanded', 'true');
      }
      return;
    }

    // Tabs component switcher
    const tabBtn = e.target.closest('.apx-tab-btn');
    if (tabBtn) {
      const wrap = tabBtn.closest('.apx-tabs');
      const targetId = tabBtn.getAttribute('data-apx-tab');
      if (wrap && targetId) {
        wrap.querySelectorAll('.apx-tab-btn').forEach((b) => {
          const match = b === tabBtn;
          b.classList.toggle('is-active', match);
          b.setAttribute('aria-selected', String(match));
        });
        wrap.querySelectorAll('.apx-tab-panel').forEach((p) => {
          p.classList.toggle('is-active', p.getAttribute('data-apx-panel') === targetId);
        });
      }
      return;
    }

    // Interactive pagination buttons
    const pageBtn = e.target.closest('.apx-page-btn[data-page]');
    if (pageBtn) {
      const nav = pageBtn.closest('.apx-pagination');
      if (nav) {
        nav.querySelectorAll('.apx-page-btn[data-page]').forEach((b) => {
          b.classList.toggle('is-active', b === pageBtn);
        });
      }
      return;
    }

    // Command box copy button
    const cmdCopy = e.target.closest('.apx-cmd-copy[data-cmd]');
    if (cmdCopy) {
      const text = cmdCopy.getAttribute('data-cmd');
      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(text).catch(() => {});
      }
      cmdCopy.textContent = 'Copied!';
      window.APWEBX.toast('Command Copied', text, 'success', 2000);
      window.setTimeout(() => { cmdCopy.textContent = 'Copy'; }, 1600);
    }
  });

  // Live range slider value binding
  document.addEventListener('input', (e) => {
    const range = e.target.closest('.apx-range[data-range-output]');
    if (range) {
      const out = document.getElementById(range.getAttribute('data-range-output'));
      if (out) out.textContent = range.value + (range.getAttribute('data-range-suffix') || '');
    }
  });

  // Escape closes modals & dropdowns
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      window.APWEBX.closeModal();
      document.querySelectorAll('.apx-dropdown.is-open').forEach((el) => {
        el.classList.remove('is-open');
        const btn = el.querySelector('[data-apx-dropdown-toggle]');
        if (btn) btn.setAttribute('aria-expanded', 'false');
      });
    }
  });
});
