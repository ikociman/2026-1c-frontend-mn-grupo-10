import { useEffect, useRef } from "react";

const FOCUSABLE_SELECTOR = [
  "a[href]",
  "button:not([disabled])",
  "textarea:not([disabled])",
  "input:not([disabled])",
  "select:not([disabled])",
  "[tabindex]:not([tabindex='-1'])",
].join(", ");

function hideElementsOutsideContainer(container) {
  const hiddenElements = [];
  let currentElement = container;

  while (currentElement?.parentElement && currentElement.parentElement !== document.body) {
    Array.from(currentElement.parentElement.children).forEach((sibling) => {
      if (sibling === currentElement || sibling.contains(container)) return;

      hiddenElements.push({
        element: sibling,
        ariaHidden: sibling.getAttribute("aria-hidden"),
        hadAriaHidden: sibling.hasAttribute("aria-hidden"),
        inert: sibling.inert,
      });

      sibling.setAttribute("aria-hidden", "true");
      sibling.inert = true;
    });

    currentElement = currentElement.parentElement;
  }

  return () => {
    hiddenElements.forEach(({ element, ariaHidden, hadAriaHidden, inert }) => {
      if (hadAriaHidden) {
        element.setAttribute("aria-hidden", ariaHidden);
      } else {
        element.removeAttribute("aria-hidden");
      }

      element.inert = inert;
    });
  };
}

export default function useFocusTrap(isOpen, onClose) {
  const containerRef = useRef(null);
  const onCloseRef = useRef(onClose);
  const previousActiveElementRef = useRef(null);

  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  useEffect(() => {
    if (!isOpen) return undefined;

    previousActiveElementRef.current = document.activeElement;
    const container = containerRef.current;
    const restoreOutsideElements = container ? hideElementsOutsideContainer(container) : undefined;

    const getFocusableElements = () => {
      if (!container) return [];

      return Array.from(container.querySelectorAll(FOCUSABLE_SELECTOR)).filter(
        (element) => !element.hasAttribute("disabled") && element.getAttribute("aria-hidden") !== "true",
      );
    };

    const focusableElements = getFocusableElements();
    const firstFocusableElement = focusableElements[0] ?? container;
    firstFocusableElement?.focus();

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onCloseRef.current();
        return;
      }

      if (event.key !== "Tab") return;

      const currentFocusableElements = getFocusableElements();

      if (currentFocusableElements.length === 0) {
        event.preventDefault();
        container?.focus();
        return;
      }

      const firstElement = currentFocusableElements[0];
      const lastElement = currentFocusableElements[currentFocusableElements.length - 1];

      if (event.shiftKey && document.activeElement === firstElement) {
        event.preventDefault();
        lastElement.focus();
        return;
      }

      if (!event.shiftKey && document.activeElement === lastElement) {
        event.preventDefault();
        firstElement.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      restoreOutsideElements?.();
      previousActiveElementRef.current?.focus?.();
    };
  }, [isOpen]);

  return containerRef;
}
