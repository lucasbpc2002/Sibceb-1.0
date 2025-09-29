import { API_BASE_URL, getHeaders } from './apiConfig';

const EMPRESAS_URL = `${API_BASE_URL}/empresas`;

export const cadastrarEmpresa = async (empresaData) => {
  const response = await fetch(EMPRESAS_URL, {
    method: 'POST',
    headers: await getHeaders(),
    body: JSON.stringify(empresaData),
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(errorText || 'Falha ao cadastrar empresa');
  }

  return response.json();
};

export const buscarEmpresaPorId = async (id) => {
  const response = await fetch(`${EMPRESAS_URL}/${id}`, {
    method: 'GET',
    headers: await getHeaders(),
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(errorText || 'Empresa não encontrada');
  }

  return response.json();
};
