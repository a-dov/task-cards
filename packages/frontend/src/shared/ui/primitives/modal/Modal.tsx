import { ReactNode, useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import * as styles from "@/shared/ui/primitives/modal/Modal.css.ts";

export type ModalProps = {
  isOpen: boolean;
  ariaLabel: string;
  onClose: () => void;
  children: ReactNode;
};

const getFocusableElements = (container: HTMLElement): HTMLElement[] => {
  const nodes = container.querySelectorAll<HTMLElement>(
    [
      'a[href]:not([tabindex="-1"])',
      'button:not([disabled]):not([tabindex="-1"])',
      'input:not([disabled]):not([tabindex="-1"])',
      'select:not([disabled]):not([tabindex="-1"])',
      'textarea:not([disabled]):not([tabindex="-1"])',
      '[tabindex]:not([tabindex="-1"])',
    ].join(", "),
  );

  return Array.from(nodes).filter((node) => !node.hasAttribute("disabled"));
};

export const Modal = ({ isOpen, ariaLabel, onClose, children }: ModalProps) => {
  const panelRef = useRef<HTMLDivElement | null>(null);
  const previousActiveElementRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!isOpen) return;

    previousActiveElementRef.current = document.activeElement as HTMLElement | null;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();

      if (event.key === "Tab") {
        const panel = panelRef.current;
        if (!panel) return;

        const focusable = getFocusableElements(panel);
        if (!focusable.length) {
          event.preventDefault();
          panel.focus();
          return;
        }

        const active = document.activeElement;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        const isShift = event.shiftKey;

        if (!panel.contains(active)) {
          event.preventDefault();
          first.focus();
          return;
        }

        if (isShift && active === first) {
          event.preventDefault();
          last.focus();
          return;
        }

        if (!isShift && active === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKeyDown);

    queueMicrotask(() => {
      const panel = panelRef.current;
      if (!panel) return;
      const focusable = getFocusableElements(panel);
      (focusable[0] ?? panel).focus();
    });

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);

      const previousActiveElement = previousActiveElementRef.current;
      previousActiveElementRef.current = null;
      previousActiveElement?.focus();
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return createPortal(
    <div className={styles.overlay} onClick={onClose}>
      <div
        role="dialog"
        aria-modal="true"
        aria-label={ariaLabel}
        className={styles.panel}
        onClick={(event) => event.stopPropagation()}
        ref={panelRef}
        tabIndex={-1}
      >
        {children}
      </div>
    </div>,
    document.body,
  );
};
