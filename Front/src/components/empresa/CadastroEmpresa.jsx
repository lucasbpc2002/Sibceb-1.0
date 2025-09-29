import React, { useState } from 'react';
import { cadastrarEmpresa } from '../../services/empresaService';
import { consultarCNPJ } from '../../services/consultaCNPJService';

const CadastroEmpresa = () => {
  const [form, setForm] = useState({
    nomeEmpresarial: '',
    fantasia: '',
    descricao: '',
    setorAtuacao: '',
    telefone: '',
    email: '',
    senha: '',
    confirmarSenha: '',
    rua: '',
    numero: '',
    bairro: '',
    complemento: '',
    cidade: '',
    cep: '',
    estado: '',
    cnpj: ''
  });

  const [errorMessage, setErrorMessage] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  const maskCNPJ = (value) =>
    value
      .replace(/\D/g, '')
      .replace(/^(\d{2})(\d)/, '$1.$2')
      .replace(/^(\d{2})\.(\d{3})(\d)/, '$1.$2.$3')
      .replace(/\.(\d{3})(\d)/, '.$1/$2')
      .replace(/(\d{4})(\d)/, '$1-$2')
      .slice(0, 18);

  const maskTelefone = (value) =>
    value
      .replace(/\D/g, '')
      .replace(/(\d{2})(\d)/, '($1) $2')
      .replace(/(\d{5})(\d)/, '$1-$2')
      .slice(0, 15);

  const maskCEP = (value) =>
    value
      .replace(/\D/g, '')
      .replace(/(\d{5})(\d)/, '$1-$2')
      .slice(0, 9);

  const handleChange = (field, value) => {
    let maskedValue = value;

    if (field === 'telefone') maskedValue = maskTelefone(value);
    else if (field === 'cep') maskedValue = maskCEP(value);
    else if (field === 'cnpj') maskedValue = maskCNPJ(value);

    setForm((prev) => ({ ...prev, [field]: maskedValue }));
  };

  const handleConsultaCNPJ = async (value) => {
    const cleanedCNPJ = maskCNPJ(value).replace(/\D/g, '');

    setForm((prev) => ({ ...prev, cnpj: maskCNPJ(value) }));

    if (cleanedCNPJ.length < 14) {
      setErrorMessage('');
      return;
    }

    try {
      const data = await consultarCNPJ(cleanedCNPJ);

      setForm((prev) => ({
        ...prev,
        nomeEmpresarial: data.nome || '',
        fantasia: data.fantasia || '',
        descricao: data.atividade_principal?.[0]?.text || '',
        rua: data.logradouro || '',
        numero: data.numero || '',
        complemento: data.complemento || '',
        cidade: data.municipio || '',
        bairro: data.bairro || '',
        estado: data.uf || '',
        cep: maskCEP(data.cep || ''),
        telefone: maskTelefone(data.telefone || ''),
      }));

      setErrorMessage('');
    } catch (error) {
      console.error('Erro na consulta de CNPJ:', error);
      setErrorMessage(error.message);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMessage('');
    setSuccessMessage('');

    if (form.senha !== form.confirmarSenha) {
      setErrorMessage('As senhas não coincidem.');
      return;
    }

    try {
      const { confirmarSenha, ...empresaData } = form;
      await cadastrarEmpresa(empresaData);

      setSuccessMessage('Cadastro finalizado com sucesso!');
      setForm({
        nomeEmpresarial: '',
        fantasia: '',
        descricao: '',
        setorAtuacao: '',
        telefone: '',
        email: '',
        senha: '',
        confirmarSenha: '',
        rua: '',
        numero: '',
        bairro: '',
        complemento: '',
        cidade: '',
        cep: '',
        estado: '',
        cnpj: '',
      });
    } catch (error) {
      console.error('Erro ao cadastrar empresa:', error);
      setErrorMessage(error.message);
    }
  };

  return (
    <div
      className="relative min-h-screen bg-cover bg-center flex justify-center items-center py-10 px-4"
      style={{ backgroundImage: "url('/images/fundogeral.png')" }}
    >
      <div className="absolute inset-0 bg-black opacity-60 z-0"></div>

      <div className="relative z-10 max-w-5xl w-full p-8 bg-white bg-opacity-90 shadow-2xl rounded-2xl">
        <h2 className="text-3xl font-bold text-gray-800 mb-3 text-center">Cadastro de Empresa</h2>

        {/* Mensagem obrigatoriedade */}
        <p className="mb-6 text-center text-gray-600 font-semibold">
          Campos com <span className="text-red-600">*</span> são obrigatórios
        </p>

        {errorMessage && (
          <div className="mb-6 p-4 bg-red-100 text-red-700 rounded-md text-center font-medium">
            {errorMessage}
          </div>
        )}

        {successMessage && (
          <div className="mb-6 p-4 bg-green-100 border-l-4 border-green-500 text-green-700 rounded-md shadow-md text-center font-medium">
            {successMessage}
          </div>
        )}

        <form onSubmit={(e) => e.preventDefault()}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

            <div>
              <label className="block mb-1 font-semibold">
                CNPJ <span className="text-red-600">*</span>
              </label>
              <input
                type="text"
                value={form.cnpj}
                onChange={(e) => handleConsultaCNPJ(e.target.value)}
                required
                className="w-full border border-gray-300 rounded-md p-2"
              />
            </div>

            <div>
              <label className="block mb-1 font-semibold">
                Nome Empresarial <span className="text-red-600">*</span>
              </label>
              <input
                type="text"
                value={form.nomeEmpresarial}
                onChange={(e) => handleChange('nomeEmpresarial', e.target.value)}
                required
                className="w-full border border-gray-300 rounded-md p-2"
              />
            </div>

            <div>
              <label className="block mb-1 font-semibold">
                Nome Fantasia <span className="text-red-600">*</span>
              </label>
              <input
                type="text"
                value={form.fantasia}
                onChange={(e) => handleChange('fantasia', e.target.value)}
                required
                className="w-full border border-gray-300 rounded-md p-2"
              />
            </div>

            <div>
              <label className="block mb-1 font-semibold">
                Setor de Atuação <span className="text-red-600">*</span>
              </label>
              <input
                type="text"
                value={form.setorAtuacao}
                onChange={(e) => handleChange('setorAtuacao', e.target.value)}
                required
                className="w-full border border-gray-300 rounded-md p-2"
              />
            </div>

            <div>
              <label className="block mb-1 font-semibold">
                Telefone <span className="text-red-600">*</span>
              </label>
              <input
                type="text"
                value={form.telefone}
                onChange={(e) => handleChange('telefone', e.target.value)}
                required
                className="w-full border border-gray-300 rounded-md p-2"
              />
            </div>

            <div>
              <label className="block mb-1 font-semibold">
                E-mail <span className="text-red-600">*</span>
              </label>
              <input
                type="email"
                value={form.email}
                onChange={(e) => handleChange('email', e.target.value)}
                required
                className="w-full border border-gray-300 rounded-md p-2"
              />
            </div>

            <div>
              <label className="block mb-1 font-semibold">
                Senha <span className="text-red-600">*</span>
              </label>
              <input
                type="password"
                value={form.senha}
                onChange={(e) => handleChange('senha', e.target.value)}
                required
                className="w-full border border-gray-300 rounded-md p-2"
              />
            </div>

            <div>
              <label className="block mb-1 font-semibold">
                Confirmar Senha <span className="text-red-600">*</span>
              </label>
              <input
                type="password"
                value={form.confirmarSenha}
                onChange={(e) => handleChange('confirmarSenha', e.target.value)}
                required
                className="w-full border border-gray-300 rounded-md p-2"
              />
            </div>

            {form.senha && form.confirmarSenha && form.senha !== form.confirmarSenha && (
              <p className="md:col-span-2 text-red-600 text-sm font-semibold">As senhas não coincidem.</p>
            )}

            <div className="md:col-span-2">
              <label className="block mb-1 font-semibold">
                Descrição <span className="text-red-600">*</span>
              </label>
              <textarea
                rows={4}
                value={form.descricao}
                onChange={(e) => handleChange('descricao', e.target.value)}
                required
                className="w-full border border-gray-300 rounded-md p-2"
              />
            </div>

            <div>
              <label className="block mb-1 font-semibold">
                CEP <span className="text-red-600">*</span>
              </label>
              <input
                type="text"
                value={form.cep}
                onChange={(e) => handleChange('cep', e.target.value)}
                required
                className="w-full border border-gray-300 rounded-md p-2"
              />
            </div>

            <div>
              <label className="block mb-1 font-semibold">
                Rua <span className="text-red-600">*</span>
              </label>
              <input
                type="text"
                value={form.rua}
                onChange={(e) => handleChange('rua', e.target.value)}
                required
                className="w-full border border-gray-300 rounded-md p-2"
              />
            </div>

            <div>
              <label className="block mb-1 font-semibold">
                Número <span className="text-red-600">*</span>
              </label>
              <input
                type="number"
                value={form.numero}
                onChange={(e) => handleChange('numero', e.target.value)}
                required
                className="w-full border border-gray-300 rounded-md p-2"
              />
            </div>

            <div>
              <label className="block mb-1 font-semibold">
                Bairro <span className="text-red-600">*</span>
              </label>
              <input
                type="text"
                value={form.bairro}
                onChange={(e) => handleChange('bairro', e.target.value)}
                required
                className="w-full border border-gray-300 rounded-md p-2"
              />
            </div>

            <div>
              <label className="block mb-1 font-semibold">Complemento</label>
              <input
                type="text"
                value={form.complemento}
                onChange={(e) => handleChange('complemento', e.target.value)}
                className="w-full border border-gray-300 rounded-md p-2"
              />
            </div>

            <div>
              <label className="block mb-1 font-semibold">
                Cidade <span className="text-red-600">*</span>
              </label>
              <input
                type="text"
                value={form.cidade}
                onChange={(e) => handleChange('cidade', e.target.value)}
                required
                className="w-full border border-gray-300 rounded-md p-2"
              />
            </div>

            <div>
              <label className="block mb-1 font-semibold">
                Estado <span className="text-red-600">*</span>
              </label>
              <input
                type="text"
                value={form.estado}
                onChange={(e) => handleChange('estado', e.target.value)}
                required
                className="w-full border border-gray-300 rounded-md p-2"
              />
            </div>
          </div>

          <div className="flex justify-center mt-6">
            <button
              type="submit"
              onClick={handleSubmit}
              disabled={form.senha !== form.confirmarSenha}
              className={`px-6 py-3 rounded-md text-white font-semibold transition-colors ${
                form.senha !== form.confirmarSenha
                  ? 'bg-gray-400 cursor-not-allowed'
                  : 'bg-green-600 hover:bg-green-700'
              }`}
            >
              Finalizar Cadastro
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CadastroEmpresa;
