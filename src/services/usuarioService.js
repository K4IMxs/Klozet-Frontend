const API_URL = (import.meta.env.VITE_API_URL || "http://localhost:8000").replace(/\/+$/, "");

async function requisicao(path, { method = "POST", body, token } = {}) {
  let response;
  try {
    response = await fetch(`${API_URL}${path}`, {
      method,
      headers: {
        ...(body !== undefined ? { "Content-Type": "application/json" } : {}),
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
      ...(body !== undefined ? { body: JSON.stringify(body) } : {}),
    });
  } catch (error) {
    if (error instanceof TypeError) {
      throw new Error(
        "Não foi possível conectar à API. Verifique se o backend está em execução e se o CORS permite esta origem.",
        { cause: error },
      );
    }
    throw error;
  }

  const data = await response.json();
  if (!response.ok) {
    const error = new Error(
      typeof data.detail === "string" ? data.detail : "Não foi possível concluir a solicitação.",
    );
    error.status = response.status;
    throw error;
  }
  return data;
}

export function cadastrarUsuario(dados) {
  return requisicao("/usuarios", { body: dados });
}

export function entrar(email, password) {
  return requisicao("/usuarios/login", { body: { email, password } });
}

export function atualizarPerfil(token, alteracoes) {
  return requisicao("/usuarios/me", { method: "PATCH", body: alteracoes, token });
}

export function solicitarRedefinicao(email) {
  return requisicao("/usuarios/esqueci-senha", { body: { email } });
}

export function redefinirSenha(token, novaSenha) {
  return requisicao("/usuarios/redefinir-senha", { body: { token, novaSenha } });
}
