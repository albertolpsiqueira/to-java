import axios from "axios";
import { baseURL } from "./user";

export const TOKEN_KEY = "token";

// Instância do axios já apontando para a base da API de usuários.
export const api = axios.create({ baseURL });

// Adiciona o token JWT em todas as requisições autenticadas.
api.interceptors.request.use((config) => {
  const token = localStorage.getItem(TOKEN_KEY);
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Se uma requisição autenticada receber 401 (token inválido/expirado),
// limpa o token e manda o usuário para o login.
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem(TOKEN_KEY);
      window.location.href = "/login";
    }
    return Promise.reject(error);
  }
);
