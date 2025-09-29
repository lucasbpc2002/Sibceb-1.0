import { API_BASE_URL, getHeaders } from "./apiConfig";

const CURRICULO_URL = `${API_BASE_URL}/curriculo`;

const fetchCurriculoAPI = async (
  endpoint,
  { method = "GET", body = null, isFormData = false } = {},
  defaultError = "Erro na operação"
) => {
  const headers = await getHeaders(isFormData);
  const options = {
    method,
    headers,
    body: isFormData ? body : body ? JSON.stringify(body) : null,
  };
  const response = await fetch(`${CURRICULO_URL}${endpoint}`, options);
  if (!response.ok) throw new Error((await response.text()) || defaultError);
  return method === "GET" ? response.json() : response.text();
};

export const curriculoService = {
  async buscarCurriculo() {
    // retorna { curriculo: "/arquivos/curriculos/xxx.pdf" }
    return fetchCurriculoAPI("", { method: "GET" }, "Erro ao buscar currículo");
  },

  async atualizarCurriculo(arquivo) {
    const formData = new FormData();
    formData.append("arquivo", arquivo);
    return fetchCurriculoAPI(
      "",
      { method: "POST", body: formData, isFormData: true },
      "Erro ao enviar currículo"
    );
  },
};
