// RecoverPassword: tela "Esqueci minha senha".
// A pessoa digita o e-mail e recebe uma confirmação.
// ATENÇÃO: neste protótipo NÃO existe envio real de e-mail (isso exige um backend).
// A mensagem é a mesma exista ou não a conta, para não revelar quem tem cadastro.
import { useState } from "react";
import { Link } from "react-router-dom";
import Field from "../components/Field";

export default function RecoverPassword() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [sent, setSent] = useState(false);

  function handleSubmit(ev) {
    ev.preventDefault();
    if (!email.trim()) return setError("Digite seu e-mail.");
    if (!/^\S+@\S+\.\S+$/.test(email)) return setError("Digite um e-mail válido, como voce@exemplo.com.");
    setError("");
    setSent(true);
  }

  return (
    <div className="container auth-wrap">
      <div className="card auth-card">
        <h1>Recuperar senha</h1>

        {sent ? (
          <>
            <p role="status" className="form-ok">
              Se o e-mail {email.trim()} estiver cadastrado, enviamos as instruções para criar uma nova senha.
            </p>
            <p className="sub">Não chegou? Confira a caixa de spam ou tente de novo em alguns minutos.</p>
            <Link to="/login" className="btn block">Voltar para o login</Link>
          </>
        ) : (
          <>
            <p className="sub">Digite o e-mail da sua conta e enviaremos as instruções para criar uma nova senha.</p>
            <form onSubmit={handleSubmit} noValidate>
              <Field id="email-recuperar" label="E-mail" type="email" autoComplete="email"
                placeholder="você@exemplo.com" value={email}
                onChange={(e) => setEmail(e.target.value)} error={error} />
              <button type="submit" className="btn block" style={{ marginTop: "1rem" }}>
                Enviar instruções
              </button>
            </form>
            <p className="center">
              Lembrou a senha? <Link to="/login">Voltar para o login</Link>
            </p>
          </>
        )}
      </div>
    </div>
  );
}