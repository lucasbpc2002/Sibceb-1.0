import { API_BASE_URL, getHeaders } from './apiConfig';

export async function cadastrarEntrevista(entrevista) {
  const headers = await getHeaders();

  const response = await fetch(`${API_BASE_URL}/entrevista`, {
    method: 'POST',
    headers,
    body: JSON.stringify(entrevista),
  });

  if (!response.ok) {
    throw new Error('Erro ao cadastrar entrevista');
  }

  return response.json();
}

export async function cancelarEntrevista(idEntrevista) {
  const headers = await getHeaders();

  const response = await fetch(`${API_BASE_URL}/entrevista/${idEntrevista}`, {
    method: 'DELETE',
    headers,
  });

  if (!response.ok) {
    throw new Error('Erro ao cancelar entrevista');
  }
}

export async function listarEntrevistasPorVaga(vagaId) {
  const headers = await getHeaders();

  const response = await fetch(`${API_BASE_URL}/entrevista/vaga/${vagaId}`, {
    method: 'GET',
    headers,
  });

  if (!response.ok) {
    throw new Error('Erro ao buscar entrevistas da vaga');
  }

  return response.json();
}

// Função nova para listar entrevistas por inscrição (id da inscrição)
export async function listarEntrevistasPorInscricao(inscricaoId) {
  const headers = await getHeaders();

  const response = await fetch(`${API_BASE_URL}/entrevista/inscricao/${inscricaoId}`, {
    method: 'GET',
    headers,
  });

  if (!response.ok) {
    throw new Error('Erro ao buscar entrevistas da inscrição');
  }

  return response.json();
}
