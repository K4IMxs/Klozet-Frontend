import { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import Field from "../components/Field";
import { redefinirSenha } from "../services/usuarioService";

export default function ResetPassword() {
  const [searchParams] = useSearchParams();
  const token = searchParams.get("token");
  const [password, setPassword] = useState("");
  const [confirmation, setConfirmation] = useState("");
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(ev) {
    ev.preventDefault();
    setError("");
    if (password.length < 6) return setError("A senha precisa ter pelo menos 6 caracteres.");
    if (password !== confirmation) return setError("As senhas não conferem.");

    setSubmitting(true);
    try {
      const response = await redefinirSenha(token, password);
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
        {!token ? (
          <>
            <h1>Link incompleto</h1>
            <p className="sub">O link não contém o token. Peça um novo e-mail de redefinição.</p>
            <Link to="/recuperar-senha" className="btn block">Pedir novo link</Link>
          </>
        ) : message ? (
          <>
            <h1>Senha alterada</h1>
            <p role="status" className="form-ok">{message}</p>
            <Link to="/login" className="btn block">Ir para o login</Link>
          </>
        ) : (
          <>
            <h1>Criar nova senha</h1>
            <p className="sub">Escolha uma senha com pelo menos 6 caracteres.</p>
            {error && <p role="alert" className="form-alert">{error}</p>}
            <form onSubmit={handleSubmit} noValidate>
              <Field id="nova-senha" label="Nova senha" type="password" autoComplete="new-password"
                placeholder="Crie uma nova senha" value={password}
                onChange={(e) => setPassword(e.target.value)} />
              <Field id="confirmar-senha" label="Confirmar nova senha" type="password" autoComplete="new-password"
                placeholder="Repita a nova senha" value={confirmation}
                onChange={(e) => setConfirmation(e.target.value)} />
              <button type="submit" className="btn block" style={{ marginTop: "1rem" }} disabled={submitting}>
                {submitting ? "Salvando..." : "Salvar nova senha"}
              </button>
            </form>
            <p className="center"><Link to="/recuperar-senha">Pedir um novo link</Link></p>
          </>
        )}
      </div>
    </div>
  );
}
