import { useEffect } from 'react';

const FOCUSABLE_SELECTOR = [
  'a[href]:not([tabindex="-1"])',
  'button:not(:disabled):not([tabindex="-1"])',
  'input:not(:disabled):not([tabindex="-1"])',
  'select:not(:disabled):not([tabindex="-1"])',
  'textarea:not(:disabled):not([tabindex="-1"])',
  '[tabindex]:not([tabindex="-1"])',
].join(', ');

function isVisible(element) {
  return element.getClientRects().length > 0;
}

function isNavigable(element) {
  if (element.classList.contains('skip-link')) return true;
  if (element.getAttribute('aria-hidden') === 'true') return false;
  if (element.closest('[inert]')) return false;
  return isVisible(element);
}

function getFocusableElements() {
  return Array.from(document.querySelectorAll(FOCUSABLE_SELECTOR)).filter(
    isNavigable,
  );
}

function getActiveModal() {
  const modalDialogs = Array.from(document.querySelectorAll('[role="dialog"][aria-modal="true"]'));

  for (let index = modalDialogs.length - 1; index >= 0; index -= 1) {
    if (isVisible(modalDialogs[index])) return modalDialogs[index];
  }

  return null;
}

function getScopedFocusableElements(container) {
  if (!container) return getFocusableElements();

  return Array.from(container.querySelectorAll(FOCUSABLE_SELECTOR)).filter(
    isNavigable,
  );
}

function shouldIgnoreTarget(target) {
  if (!(target instanceof HTMLElement)) return true;
  if (target.isContentEditable) return true;

  const tag = target.tagName;

  if (tag === 'TEXTAREA' || tag === 'SELECT') return true;

  if (tag === 'INPUT') {
    const type = target.type || 'text';
    return !['checkbox', 'radio', 'button', 'submit', 'reset'].includes(type);
  }

  return false;
}

export function useGlobalArrowNavigation() {
  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return;
      if (event.altKey || event.ctrlKey || event.metaKey) return;
      if (shouldIgnoreTarget(event.target)) return;

      const activeModal = getActiveModal();
      const focusable = getScopedFocusableElements(activeModal);
      const currentIndex = focusable.indexOf(document.activeElement);
      const isForward = event.key === 'ArrowRight';

      event.preventDefault();

      if (focusable.length === 0) {
        activeModal?.focus();
        return;
      }

      if (currentIndex === -1) {
        focusable[isForward ? 0 : focusable.length - 1]?.focus();
        return;
      }

      const nextIndex = isForward ? currentIndex + 1 : currentIndex - 1;
      focusable[nextIndex]?.focus();
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, []);
}
