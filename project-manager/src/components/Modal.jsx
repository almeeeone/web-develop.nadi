import { useEffect, useId, useRef } from "react";

export default function Modal({ title, onClose, children }) {
  const titleId = useId();
  const windowRef = useRef(null);

  useEffect(() => {
    const previousFocus = document.activeElement;
    windowRef.current.querySelector("input, select, textarea")?.focus();
    return () => {
      if (previousFocus?.isConnected) previousFocus.focus();
    };
  }, []);

  useEffect(() => {
    function handleKeyDown(event) {
      if (event.key === "Escape") {
        onClose();
      }
      if (event.key === "Tab") {
        const controls = windowRef.current.querySelectorAll("button, input, select, textarea");
        const first = controls[0];
        const last = controls[controls.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  return (
    <div className="modal">
      <div className="modal__backdrop" onClick={onClose} aria-hidden="true" />
      <div ref={windowRef} className="modal__window" role="dialog" aria-modal="true" aria-labelledby={titleId}>
        <h3 id={titleId} className="modal__title">{title}</h3>
        <button type="button" className="modal__close" onClick={onClose} aria-label="Закрыть">×</button>
        {children}
      </div>
    </div>
  );
}
