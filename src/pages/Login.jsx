// Login: entra com e-mail e senha. Valida antes de enviar e mostra
// erros claros. Depois do login, o brechó vai ao painel e o comprador
// ao marketplace (ou volta para a página que tentou abrir antes).
import { useState } from "react";
import { Link, Navigate, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";
import Field from "../components/Field";
import PasswordField from "../components/PasswordField";

export default function Login() {
  const { login, isLogged, user } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname; // página que a pessoa queria

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState({});
  const [formError, setFormError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  // Quem já está logado não precisa ver o login
  if (isLogged) {
    return <Navigate to={user.role === "seller" ? "/painel" : "/marketplace"} replace />;
  }

  function validate() {
    const e = {};
    if (!email.trim()) e.email = "Digite seu e-mail.";
    else if (!/^\S+@\S+\.\S+$/.test(email)) e.email = "Digite um e-mail válido, como voce@exemplo.com.";
    if (!password) e.password = "Digite sua senha.";
    return e;
  }

  async function handleSubmit(ev) {
    ev.preventDefault();
    const e = validate();
    setErrors(e);
    setFormError("");
    if (Object.keys(e).length) return;

    setSubmitting(true);
    try {
      const result = await login(email.trim(), password);
      if (!result.ok) return setFormError(result.error);
      navigate(from || (result.role === "seller" ? "/painel" : "/marketplace"), { replace: true });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="container auth-wrap">
      <div className="card auth-card">
        <h1>Bem-vindo de volta!</h1>
        <p className="sub">Seu armário virtual te espera. Entre com seus dados.</p>

        {formError && <p role="alert" className="form-alert">{formError}</p>}

        <form onSubmit={handleSubmit} noValidate>
          <Field id="email" label="E-mail" type="email" autoComplete="email"
            placeholder="você@exemplo.com" value={email}
            onChange={(e) => setEmail(e.target.value)} error={errors.email} />

          <PasswordField id="senha" label="Senha"
            autoComplete="current-password" placeholder="Sua senha" value={password}
            onChange={(e) => setPassword(e.target.value)} error={errors.password} />

          <div className="auth-options">
            <Link to="/recuperar-senha">Esqueci minha senha</Link>
          </div>

          <button type="submit" className="btn block" style={{ marginTop: "1rem" }} disabled={submitting}>
            {submitting ? "Entrando..." : "Entrar"}
          </button>
        </form>

        <p className="center">
          Ainda não possui uma conta? <Link to="/cadastro">Criar conta</Link>
        </p>

        <p className="field-hint center">Seus dados estão protegidos e suas roupas também.</p>
      </div>
    </div>
  );
}