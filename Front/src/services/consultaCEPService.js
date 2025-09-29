const VIACEP_URL = 'https://viacep.com.br/ws';

export const consultarCep = async (cep) => {
  if (!cep || cep.length !== 8) {
    throw new Error('CEP inválido');
  }

  const response = await fetch(`${VIACEP_URL}/${cep}/json/`, {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
    },
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(errorText || 'Erro ao consultar o CEP');
  }

  const data = await response.json();

  if (data.erro) {
    throw new Error('CEP não encontrado');
  }

  return data;
};
