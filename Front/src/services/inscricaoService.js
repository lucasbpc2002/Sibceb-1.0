import { API_BASE_URL, getHeaders, getCandidatoIdFromToken } from './apiConfig';

const INSCRICOES_URL = `${API_BASE_URL}/inscricoes`;

const fetchInscricaoAPI = async (endpoint = '', { method = 'GET', body = null } = {}, errorMessage = 'Erro na operação') => {
  const headers = await getHeaders();
  const options = {
    method,
    headers,
    body: body ? JSON.stringify(body) : null,
  };

  const response = await fetch(`${INSCRICOES_URL}${endpoint}`, options);

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(errorText || errorMessage);
  }

  return response.json();
};

export const inscreverEmVaga = async (candidatoId, vagaId) => {
  return fetchInscricaoAPI('', {
    method: 'POST',
    body: { candidatoId, vagaId }
  }, 'Erro ao se inscrever na vaga');
};

export const fetchInscricoesDoUsuario = async () => {
  const idCandidato = getCandidatoIdFromToken();
  if (!idCandidato) throw new Error('Candidato não autenticado');

  return fetchInscricaoAPI(`/candidato/${idCandidato}`, {}, 'Erro ao buscar inscrições');
};

export const cancelarInscricao = async (id) => {
  const headers = await getHeaders();
  const response = await fetch(`${INSCRICOES_URL}/${id}`, {
    method: 'DELETE',
    headers,
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(errorText || 'Erro ao cancelar inscrição');
  }
};

export async function eliminarCandidato(inscricaoId) {
  const headers = await getHeaders();

  const response = await fetch(`${API_BASE_URL}/inscricoes/${inscricaoId}/recusar`, {
    method: "PUT",
    headers,
  });

  if (!response.ok) {
    throw new Error("Erro ao eliminar candidato");
  }
}

// Função nova para buscar dados do candidato pelo ID da inscrição
export async function buscarCandidatoPorInscricao(inscricaoId) {
  const headers = await getHeaders();

  const response = await fetch(`${INSCRICOES_URL}/${inscricaoId}/candidato`, {
    method: 'GET',
    headers,
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(errorText || 'Erro ao buscar candidato por inscrição');
  }

  return response.json(); // Espera-se retornar objeto do candidato { nomeCompleto, email, telefone, ... }
}
