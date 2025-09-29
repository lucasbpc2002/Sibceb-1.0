import { API_BASE_URL, getHeaders } from "./apiConfig";

const PERFIL_URL = `${API_BASE_URL}/perfil`;

const fetchPerfilAPI = async (endpoint, { method = 'GET', body = null, isFormData = false } = {}, defaultError = 'Erro na operação') => {
  const headers = await getHeaders(isFormData);
  const options = { method, headers, body: isFormData ? body : body ? JSON.stringify(body) : null };
  const response = await fetch(`${PERFIL_URL}${endpoint}`, options);
  if (!response.ok) throw new Error(await response.text() || defaultError);
  return method === 'GET' ? response.json() : response.text();
};

export const PerfilService = {
  async buscarPerfil() {
    return fetchPerfilAPI('', { method: 'GET' }, 'Erro ao buscar perfil');
  },

  async atualizarPerfil(dados) {
    return fetchPerfilAPI('', { method: 'PATCH', body: dados }, 'Erro ao atualizar perfil');
  },

  async atualizarFoto(arquivo) {
    const formData = new FormData();
    formData.append('arquivo', arquivo);
    return fetchPerfilAPI('/foto', { method: 'POST', body: formData, isFormData: true }, 'Erro ao enviar foto');
  },

  async atualizarSenha(senhaAtual, novaSenha) {
    return fetchPerfilAPI('/senha', { method: 'PATCH', body: { senhaAtual, novaSenha } }, 'Erro ao atualizar senha');
  }
};
