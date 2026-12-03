// Modal (versão corrigida). Acessível: fecha com Esc, clique fora ou no X;
// o foco fica preso dentro e volta ao botão que abriu quando fecha.
// Correção: guardamos o onClose numa "ref" para o modal não reiniciar
// (e roubar o foco do campo) toda vez que a tela de trás atualiza.

import { useEffect, useRef } from "react";

export default function Modal({ title, onClose, children }) {
  const dialogRef = useRef(null);
  const onCloseRef = useRef(onClose);

  // Mantém sempre a versão mais nova da função
  useEffect(() => {
    onCloseRef.current = onClose;
  });

  useEffect(() => {
    const previouslyFocused = document.activeElement;
    dialogRef.current?.focus();
    document.body.style.overflow = "hidden";

    function onKeyDown(e) {
      if (e.key === "Escape") onCloseRef.current();

      if (e.key === "Tab") {
        const focusable = dialogRef.current.querySelectorAll(
          'button:not([disabled]), a[href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
        );
        if (!focusable.length) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    }
    document.addEventListener("keydown", onKeyDown);

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
      previouslyFocused?.focus();
    };
  }, []); // roda só uma vez: quando o modal abre

  return (
    <div className="modal-overlay" onClick={() => onCloseRef.current()}>
      <div
        ref={dialogRef}
        className="modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
        tabIndex={-1}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="row between">
          <h2 id="modal-title">{title}</h2>
          <button className="btn outline small" onClick={() => onCloseRef.current()} aria-label="Fechar janela">
            ✕
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}
