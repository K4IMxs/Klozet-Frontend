// PasswordField: campo de senha com o "olhinho" para mostrar/ocultar o que foi digitado.
// Funciona igual ao Field (mesmas props), só que cuida sozinho do "mostrar".
import { useState } from "react";

export default function PasswordField({ id, label, error, hint, ...inputProps }) {
  const [visible, setVisible] = useState(false);
  const describedBy = error ? `${id}-erro` : hint ? `${id}-dica` : undefined;

  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      <div className="pw-wrap">
        <input id={id} type={visible ? "text" : "password"}
          aria-invalid={error ? "true" : undefined} aria-describedby={describedBy} {...inputProps} />
        <button type="button" className="pw-toggle" onClick={() => setVisible(!visible)}
          aria-label={visible ? "Ocultar senha" : "Mostrar senha"} aria-pressed={visible}>
          {visible ? (
            /* olho riscado: a senha está aparecendo */
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor"
              strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94" />
              <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19" />
              <path d="M14.12 14.12a3 3 0 1 1-4.24-4.24" />
              <line x1="1" y1="1" x2="23" y2="23" />
            </svg>
          ) : (
            /* olho aberto: a senha está escondida */
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor"
              strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
              <circle cx="12" cy="12" r="3" />
            </svg>
          )}
        </button>
      </div>
      {hint && !error && <p id={`${id}-dica`} className="field-hint">{hint}</p>}
      {error && <p id={`${id}-erro`} className="field-error">{error}</p>}
    </div>
  );
}