import { API_BASE_URL, getHeaders } from './apiConfig';

const CANDIDATO_API_URL = `${API_BASE_URL}/candidatos`;

const fetchCandidatoAPI = async (endpoint = '', { method = 'GET', body = null } = {}, errorMessage = 'Erro na operação') => {
  const headers = await getHeaders();
  const options = {
    method,
    headers,
    body: body ? JSON.stringify(body) : null,
  };

  
  const response = await fetch(`${CANDIDATO_API_URL}${endpoint}`, options);

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(errorText || errorMessage);
  }

  return method === 'DELETE' ? null : response.json();
};

export const getCandidatoById = async (id) => {
  return fetchCandidatoAPI(`/${id}`, { method: 'GET' }, 'Erro ao buscar Candidato');
};

export const createCandidato = async (candidato) => {
  return fetchCandidatoAPI('', { method: 'POST', body: candidato }, 'Erro ao criar Candidato');
};

export const deleteCandidato = async (id) => {
  return fetchCandidatoAPI(`/${id}`, { method: 'DELETE' }, 'Erro ao deletar Candidato');
};
