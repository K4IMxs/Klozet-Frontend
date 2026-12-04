import { createContext, useContext, useState } from "react";
import { atualizarPerfil, cadastrarUsuario, entrar } from "../services/usuarioService";

const AuthContext = createContext(null);

function load(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function saveSession(session) {
  try {
    if (session) localStorage.setItem("klozet_session", JSON.stringify(session));
    else localStorage.removeItem("klozet_session");
  } catch {
    throw new Error("Não foi possível salvar a sessão neste navegador.");
  }
}

function loadSession() {
  const session = load("klozet_session", null);
  if (!session?.accessToken || !session?.user) return null;
  const expiration = Date.parse(session.expiraEm);
  if (Number.isFinite(expiration) && expiration <= Date.now()) return null;
  return session;
}

export function AuthProvider({ children }) {
  const [session, setSession] = useState(loadSession);
  const user = session?.user || null;

  function start(nextSession) {
    if (!nextSession?.accessToken || !nextSession?.user) {
      throw new Error("A API não retornou uma sessão válida.");
    }
    saveSession(nextSession);
    setSession(nextSession);
  }

  async function register({ name, email, password, phone, role }) {
    try {
      await cadastrarUsuario({ name, email, password, phone, role });
    } catch (error) {
      return { ok: false, error: error.message };
    }

    try {
      const nextSession = await entrar(email, password);
      start(nextSession);
      return { ok: true, role: nextSession.user.role };
    } catch (error) {
      return {
        ok: false,
        error: `A conta foi criada, mas não foi possível iniciar a sessão: ${error.message} Faça login para continuar.`,
      };
    }
  }

  async function login(email, password) {
    try {
      const nextSession = await entrar(email, password);
      start(nextSession);
      return { ok: true, role: nextSession.user.role };
    } catch (error) {
      return { ok: false, error: error.message };
    }
  }

  function logout() {
    saveSession(null);
    setSession(null);
  }

  async function updateProfile(changes) {
    if (!session?.accessToken) {
      throw new Error("Sua sessão expirou. Entre novamente para atualizar o perfil.");
    }

    try {
      const updatedUser = await atualizarPerfil(session.accessToken, changes);
      const updatedSession = { ...session, user: updatedUser };
      saveSession(updatedSession);
      setSession(updatedSession);
      return updatedUser;
    } catch (error) {
      if (error.status === 401) logout();
      throw error;
    }
  }

  const value = {
    user,
    isLogged: Boolean(user && session?.accessToken),
    register,
    login,
    logout,
    updateProfile,
  };
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth precisa estar dentro de <AuthProvider>");
  return ctx;
}
