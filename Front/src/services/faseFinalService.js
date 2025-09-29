import { getHeaders, API_BASE_URL } from "./apiConfig";

export const selecionarInscricoesParaFaseFinal = async (faseFinalId, inscricaoIds) => {
  const headers = await getHeaders();
  const response = await fetch(`${API_BASE_URL}/fase-final/${faseFinalId}/selecionar-inscricoes`, {
    method: "PUT",
    headers: {
      ...headers,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(inscricaoIds),
  });

  if (!response.ok) {
    throw new Error("Erro ao selecionar inscrição para fase final");
  }
};

export const buscarFaseFinalPorVaga = async (vagaId) => {
  const headers = await getHeaders();
  const response = await fetch(`${API_BASE_URL}/fase-final/vaga/${vagaId}`, {
    method: "GET",
    headers,
  });

  if (!response.ok) {
    throw new Error("Erro ao buscar fase final da vaga");
  }

  return await response.json();
};
