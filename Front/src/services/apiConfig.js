import { jwtDecode } from 'jwt-decode';

export const API_BASE_URL = 'http://localhost:8080';
const TOKEN_KEY = 'token';

const getToken = () => localStorage.getItem(TOKEN_KEY);

const saveToken = (token) => localStorage.setItem(TOKEN_KEY, token);

const removeToken = () => localStorage.removeItem(TOKEN_KEY);

export async function getHeaders(isFormData = false) {
  const token = getToken();
  const headers = {
    ...(token && { Authorization: `Bearer ${token}` })
  };

  if (!isFormData) {
    headers['Content-Type'] = 'application/json';
  }

  return headers;
}
export const getAuthToken = async (email, senha) => {
  if (!email || !senha) throw new Error('Parâmetros de login ausentes.');

  const response = await fetch(`${API_BASE_URL}/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, senha }),
  });

  if (!response.ok) {
    const errorDetails = await response.text();
    throw new Error(errorDetails || 'Credenciais inválidas');
  }

  const token = await response.text();
  saveToken(token);
  return token;
};

export const logout = () => {
  removeToken();
  window.location.href = '/login';
};

const decodeToken = () => {
  const token = getToken();
  if (!token) return null;
  try {
    return jwtDecode(token);
  } catch (error) {
    console.error('Erro ao decodificar o token:', error);
    return null;
  }
};

export const getUserRoles = () => {
  const decoded = decodeToken();
  if (!decoded || !decoded.roles) return [];
  return Array.isArray(decoded.roles) ? decoded.roles : decoded.roles.split(' ');
};

export const getUserNameFromToken = () => {
  const decoded = decodeToken();
  return decoded?.fullName || 'Usuário';
};

export const getUserIdFromToken = () => {
  const decoded = decodeToken();
  return decoded?.id || '0';
};

export const getEmpresaIdFromToken = () => {
  const decoded = decodeToken();
  const empresa = decoded?.idEmpresa;
  return typeof empresa === 'object' ? empresa?.id : empresa ?? null;
};

export const getCandidatoIdFromToken = () => {
  const decoded = decodeToken();
  const candidato = decoded?.idCandidato;
  return typeof candidato === 'object' ? candidato?.id : candidato ?? null;
};

export const isTokenExpired = () => {
  const decoded = decodeToken();
  if (!decoded) return true;
  const now = Math.floor(Date.now() / 1000);
  return decoded.exp ? decoded.exp < now : true;
};


export const getIsAuthenticated = async () => {
  const token = getToken();
  if (!token || isTokenExpired()) {
    logout();
    return false;
  }

  try {
    const response = await fetch(`${API_BASE_URL}/login/verificarToken`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ token }),
    });

    if (!response.ok) throw new Error('Token inválido');

    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Erro ao verificar token:', error);
    return false;
  }
};
