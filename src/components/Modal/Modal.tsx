import { createPortal } from "react-dom";
import css from "../Modal/Modal.module.css";

import { useEffect } from "react";

interface ModalProps {
  onClose: () => void;
}

export function Modal({ onClose }: ModalProps) {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [onClose]);

  return createPortal(
    <div
      onClick={onClose}
      className={css.backdrop}
      role="dialog"
      aria-modal="true"
    >
      <div
        onClick={(event) => event.stopPropagation()}
        className={css.modal}
      ></div>
    </div>,
    document.body,
  );
}
