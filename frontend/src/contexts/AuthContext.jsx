import { createContext, useContext, useState } from "react";
import api from "../services/api";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [token, setToken] = useState(() => {
    return localStorage.getItem("access_token");
  });

  const autenticado = Boolean(token);

  async function login(email, senha) {
    const resposta = await api.post("/usuarios/login", {
      email,
      senha,
    });

    const novoToken = resposta.data.access_token;

    localStorage.setItem("access_token", novoToken);
    setToken(novoToken);
  }

  async function cadastro(nome, email, senha) {
    await api.post("/usuarios/cadastro", {
      nome,
      email,
      senha,
    });

    await login(email, senha);
  }

  function logout() {
    localStorage.removeItem("access_token");
    setToken(null);
  }

  return (
    <AuthContext.Provider
      value={{
        token,
        autenticado,
        login,
        cadastro,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}