// RecoverPassword: tela "Esqueci minha senha".
// A confirmação é genérica para não revelar quem tem cadastro.
import { useState } from "react";
import { Link } from "react-router-dom";
import Field from "../components/Field";
import { solicitarRedefinicao } from "../services/usuarioService";

export default function RecoverPassword() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(ev) {
    ev.preventDefault();
    if (!email.trim()) return setError("Digite seu e-mail.");
    if (!/^\S+@\S+\.\S+$/.test(email)) return setError("Digite um e-mail válido, como voce@exemplo.com.");
    setError("");
    setSubmitting(true);
    try {
      const response = await solicitarRedefinicao(email.trim());
      setMessage(response.mensagem);
    } catch (requestError) {
      setError(requestError.message || "Não foi possível conectar à API.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="container auth-wrap">
      <div className="card auth-card">
        <h1>Recuperar senha</h1>

        {message ? (
          <>
            <p role="status" className="form-ok">{message}</p>
            <p className="sub">Não chegou? Confira a caixa de spam ou tente de novo em alguns minutos.</p>
            <Link to="/login" className="btn block">Voltar para o login</Link>
          </>
        ) : (
          <>
            <p className="sub">
              Digite o e-mail da sua conta. Ela precisa estar cadastrada na API para receber as instruções.
            </p>
            <form onSubmit={handleSubmit} noValidate>
              <Field id="email-recuperar" label="E-mail" type="email" autoComplete="email"
                placeholder="você@exemplo.com" value={email}
                onChange={(e) => setEmail(e.target.value)} error={error} />
              <button type="submit" className="btn block" style={{ marginTop: "1rem" }} disabled={submitting}>
                {submitting ? "Enviando..." : "Enviar instruções"}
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