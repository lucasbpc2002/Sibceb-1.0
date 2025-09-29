import { API_BASE_URL, getHeaders } from './apiConfig';

const CNPJ_URL = `${API_BASE_URL}/cnpj`;

export const consultarCNPJ = async (cnpj) => {
  if (!cnpj || cnpj.length !== 14) {
    throw new Error('CNPJ inválido');
  }

  const response = await fetch(`${CNPJ_URL}/${cnpj}`, {
    method: 'GET',
    headers: await getHeaders(),
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(errorText || 'Erro ao consultar CNPJ');
  }

  const data = await response.json();

  if (data.status !== 'OK') {
    throw new Error(data.message || 'CNPJ não encontrado ou inválido');
  }

  return data;
};
