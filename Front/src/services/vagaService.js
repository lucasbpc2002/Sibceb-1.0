import { API_BASE_URL, getHeaders } from './apiConfig';

const fetchAPI = async (endpoint, options = {}, errorMessage = 'Erro na requisição') => {
  const response = await fetch(`${API_BASE_URL}${endpoint}`, options);

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(errorText || errorMessage);
  }

  return response.json();
};

// Formata os dados antes de enviar para o backend
const formatarPayloadVaga = (vaga) => ({
  ...vaga,
  fasesSelecao: vaga.fasesSelecao.split(',').map(fase => fase.trim()),
  remuneracao: parseFloat(vaga.remuneracao),
});

// 🔹 Cadastrar nova vaga
export const cadastrarVaga = async (vaga) => {
  const payload = formatarPayloadVaga(vaga);

  return fetchAPI('/vagas', {
    method: 'POST',
    headers: await getHeaders(),
    body: JSON.stringify(payload),
  });
};

// 🔹 Vagas disponíveis para o candidato (exclui as que ele já está inscrito)
export const listarVagas = async () => {
  return fetchAPI('/vagas/disponiveis', {
    method: 'GET',
    headers: await getHeaders(),
  }, 'Erro ao buscar vagas disponíveis');
};

// 🔹 Vagas filtradas por departamento (e também disponíveis para o candidato)
export const listarVagasPorDepartamento = async (dep) => {
  return fetchAPI(`/vagas/departamento/${dep}`, {
    method: 'GET',
    headers: await getHeaders(),
  }, 'Erro ao buscar vagas por departamento');
};

// 🔹 Todas as vagas abertas no sistema (sem filtro por candidato)
export const listarTodasVagasAbertas = async () => {
  return fetchAPI('/vagas/todas-abertas', {
    method: 'GET',
    headers: await getHeaders(),
  }, 'Erro ao buscar todas as vagas abertas');
};

// 🔹 Vagas aleatórias abertas (ex: homepage)
export const listarVagasAleatorias = async () => {
  const vagas = await fetchAPI('/vagas/aleatorias', {
    method: 'GET',
    headers: await getHeaders(),
  }, 'Erro ao buscar vagas aleatórias');

  return vagas.map(vaga => ({
    ...vaga,
    empresaId: vaga.empresa?.id || vaga.empresaId,
  }));
};

// 🔹 Buscar candidatos inscritos em uma vaga específica
export const listarCandidatosPorVaga = async (vagaId) => {
  return fetchAPI(`/vagas/${vagaId}/candidatos`, {
    method: 'GET',
    headers: await getHeaders(),
  }, 'Erro ao buscar candidatos inscritos');
};
