// AuthContext (versão ampliada): quem está logado.
// Novidade: as edições de perfil ficam guardadas por e-mail ("klozet_profiles")
// e voltam quando a pessoa entra de novo. Antes, o nome editado se perdia.
// ATENÇÃO: senha em texto puro é só para protótipo. Com backend, nunca no navegador.

import { createContext, useContext, useState } from "react";

const AuthContext = createContext(null);

const DEMO_USERS = [
  { name: "Ryan Oliveira", email: "comprador@klozet.com", password: "123456", role: "buyer" },
  { name: "Aconchego Vintage", email: "brecho@klozet.com", password: "123456", role: "seller" },
];

function load(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}
function save(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* sem armazenamento: o site segue funcionando */
  }
}

// Junta o usuário com o que ele já editou no perfil (sem a senha)
function buildSession(account) {
  const { name, email, phone, role } = account;
  const safe = { name, email, phone, role };
  const extra = load("klozet_profiles", {})[account.email] || {};
  return { ...safe, ...extra, email: account.email, role: account.role };
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => load("klozet_user", null));

  function start(account) {
    const session = buildSession(account);
    setUser(session);
    save("klozet_user", session);
  }

  function register({ name, email, password, phone, role }) {
    const users = [...DEMO_USERS, ...load("klozet_users", [])];
    if (users.some((u) => u.email.toLowerCase() === email.toLowerCase())) {
      return { ok: false, error: "Este e-mail já está cadastrado." };
    }
    const account = { name, email, password, phone, role };
    save("klozet_users", [...load("klozet_users", []), account]);
    start(account);
    return { ok: true, role };
  }

  function login(email, password) {
    const users = [...DEMO_USERS, ...load("klozet_users", [])];
    const found = users.find(
      (u) => u.email.toLowerCase() === email.toLowerCase() && u.password === password
    );
    if (!found) return { ok: false, error: "E-mail ou senha incorretos." };
    start(found);
    return { ok: true, role: found.role };
  }

  function logout() {
    setUser(null);
    save("klozet_user", null);
  }

  // Chamado pelos perfis (comprador e loja). Nunca troca e-mail nem papel.
  function updateProfile(changes) {
    const updated = { ...user, ...changes, email: user.email, role: user.role };
    setUser(updated);
    save("klozet_user", updated);
    const profiles = load("klozet_profiles", {});
    save("klozet_profiles", { ...profiles, [user.email]: { ...(profiles[user.email] || {}), ...changes } });
  }

  const value = { user, isLogged: !!user, register, login, logout, updateProfile };
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth precisa estar dentro de <AuthProvider>");
  return ctx;
}
