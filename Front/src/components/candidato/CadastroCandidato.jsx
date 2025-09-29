import React, { useState } from 'react';
import { createCandidato } from '../../services/candidatoService';
import { consultarCep } from '../../services/consultaCEPService';

const CadastroCandidato = () => {
  const [form, setForm] = useState({
    nomeCompleto: '', nomePreferencia: '', cpf: '', telefone: '', email: '', senha: '', confirmarSenha: '',
    cursoArea: '', rua: '', numero: '', bairro: '', complemento: '', cidade: '', cep: '',
    estado: '', curriculo: '', status: 'Ativo', instituicao: '', matricula: '',
  });

  const [errorMessage, setErrorMessage] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  const formatarCPF = (value) => {
    return value.replace(/\D/g, '').replace(/(\d{3})(\d)/, '$1.$2').replace(/(\d{3})(\d)/, '$1.$2').replace(/(\d{3})(\d{1,2})$/, '$1-$2');
  };

  const formatarTelefone = (value) => {
    return value.replace(/\D/g, '').replace(/(\d{2})(\d)/, '($1) $2').replace(/(\d{5})(\d)/, '$1-$2').replace(/(-\d{4})\d+?$/, '$1');
  };

  const formatarCEP = (value) => {
    return value.replace(/\D/g, '').replace(/(\d{5})(\d)/, '$1-$2').replace(/(-\d{3})\d+?$/, '$1');
  };

  const handleChange = (field, value) => {
    let formattedValue = value;

    if (field === 'cpf') formattedValue = formatarCPF(value);
    else if (field === 'telefone') formattedValue = formatarTelefone(value);
    else if (field === 'cep') formattedValue = formatarCEP(value);

    setForm((prev) => ({ ...prev, [field]: formattedValue }));

    if (field === 'cep' && formattedValue.replace(/\D/g, '').length === 8) {
      handleConsultarCEP(formattedValue.replace(/\D/g, ''));
    }
  };

  const handleConsultarCEP = async (cep) => {
    try {
      const data = await consultarCep(cep);
      setForm((prev) => ({
        ...prev,
        rua: data.logradouro,
        bairro: data.bairro,
        cidade: data.localidade,
        estado: data.uf,
      }));
    } catch (error) {
      alert(error.message);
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
      const { confirmarSenha, ...formData } = form;
      await createCandidato(formData);
      setSuccessMessage('Cadastro finalizado com sucesso!');
      setForm({
        nomeCompleto: '', nomePreferencia: '', cpf: '', telefone: '', email: '', senha: '', confirmarSenha: '',
        cursoArea: '', rua: '', numero: '', bairro: '', complemento: '', cidade: '', cep: '',
        estado: '', curriculo: '', status: 'Ativo', instituicao: '', matricula: '',
      });
    } catch (error) {
      console.error('Erro ao cadastrar candidato:', error);
      setErrorMessage(error.message);
    }
  };

  return (
    <div className="relative min-h-screen bg-cover bg-center flex justify-center items-center py-10 px-4" style={{ backgroundImage: "url('/images/fundogeral.png')" }}>
      <div className="absolute inset-0 bg-black opacity-60 z-0"></div>

      <div className="relative z-10 max-w-5xl w-full p-8 bg-white bg-opacity-90 shadow-2xl rounded-2xl">
        <h2 className="text-3xl font-bold text-gray-800 mb-6 text-center">Cadastro de Candidato</h2>

        <p className="text-sm text-gray-600 mb-4 text-center">Campos com <span className="text-red-600">*</span> são obrigatórios</p>

        {errorMessage && (
          <div className="mb-6 p-4 bg-red-100 text-red-700 rounded-md text-center font-medium">
            {errorMessage}
          </div>
        )}

        {successMessage && (
          <div className="mt-6 mb-6 bg-green-100 border-l-4 border-green-500 text-green-700 p-6 rounded-md shadow-md text-center">
            <p className="text-lg font-medium">{successMessage}</p>
          </div>
        )}

        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block mb-1 font-semibold">Nome Completo <span className="text-red-600">*</span></label>
            <input type="text" value={form.nomeCompleto} onChange={(e) => handleChange('nomeCompleto', e.target.value)} required className="w-full border border-gray-300 rounded-md p-2" />

            <label className="block mt-4 mb-1 font-semibold">Nome de Preferência <span className="text-red-600">*</span></label>
            <input type="text" value={form.nomePreferencia} onChange={(e) => handleChange('nomePreferencia', e.target.value)} required className="w-full border border-gray-300 rounded-md p-2" />

            <label className="block mt-4 mb-1 font-semibold">CPF <span className="text-red-600">*</span></label>
            <input type="text" value={form.cpf} onChange={(e) => handleChange('cpf', e.target.value)} required className="w-full border border-gray-300 rounded-md p-2" />

            <label className="block mt-4 mb-1 font-semibold">Telefone <span className="text-red-600">*</span></label>
            <input type="text" value={form.telefone} onChange={(e) => handleChange('telefone', e.target.value)} required className="w-full border border-gray-300 rounded-md p-2" />

            <label className="block mt-4 mb-1 font-semibold">Email <span className="text-red-600">*</span></label>
            <input type="email" value={form.email} onChange={(e) => handleChange('email', e.target.value)} required className="w-full border border-gray-300 rounded-md p-2" />

            <label className="block mt-4 mb-1 font-semibold">Senha <span className="text-red-600">*</span></label>
            <input type="password" value={form.senha} onChange={(e) => handleChange('senha', e.target.value)} required className="w-full border border-gray-300 rounded-md p-2" />

            <label className="block mt-4 mb-1 font-semibold">Confirmar Senha <span className="text-red-600">*</span></label>
            <input type="password" value={form.confirmarSenha} onChange={(e) => handleChange('confirmarSenha', e.target.value)} required className="w-full border border-gray-300 rounded-md p-2" />
          </div>

          <div>
            <label className="block mb-1 font-semibold">CEP <span className="text-red-600">*</span></label>
            <input type="text" value={form.cep} onChange={(e) => handleChange('cep', e.target.value)} required className="w-full border border-gray-300 rounded-md p-2" />

            <label className="block mt-4 mb-1 font-semibold">Rua <span className="text-red-600">*</span></label>
            <input type="text" value={form.rua} onChange={(e) => handleChange('rua', e.target.value)} required className="w-full border border-gray-300 rounded-md p-2" />

            <label className="block mt-4 mb-1 font-semibold">Número <span className="text-red-600">*</span></label>
            <input type="number" value={form.numero} onChange={(e) => handleChange('numero', e.target.value)} required className="w-full border border-gray-300 rounded-md p-2" />

            <label className="block mt-4 mb-1 font-semibold">Bairro <span className="text-red-600">*</span></label>
            <input type="text" value={form.bairro} onChange={(e) => handleChange('bairro', e.target.value)} required className="w-full border border-gray-300 rounded-md p-2" />

            <label className="block mt-4 mb-1 font-semibold">Complemento</label>
            <input type="text" value={form.complemento} onChange={(e) => handleChange('complemento', e.target.value)} className="w-full border border-gray-300 rounded-md p-2" />

            <label className="block mt-4 mb-1 font-semibold">Cidade <span className="text-red-600">*</span></label>
            <input type="text" value={form.cidade} onChange={(e) => handleChange('cidade', e.target.value)} required className="w-full border border-gray-300 rounded-md p-2" />

            <label className="block mt-4 mb-1 font-semibold">Estado <span className="text-red-600">*</span></label>
            <input type="text" value={form.estado} onChange={(e) => handleChange('estado', e.target.value)} required className="w-full border border-gray-300 rounded-md p-2" />
          </div>

          <div className="md:col-span-2">
            <label className="block mb-1 font-semibold">Instituição <span className="text-red-600">*</span></label>
            <input type="text" value={form.instituicao} onChange={(e) => handleChange('instituicao', e.target.value)} required className="w-full border border-gray-300 rounded-md p-2" />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-4">
              <div>
                <label className="block mb-1 font-semibold">Matrícula <span className="text-red-600">*</span></label>
                <input type="text" value={form.matricula} onChange={(e) => handleChange('matricula', e.target.value)} required className="w-full border border-gray-300 rounded-md p-2" />
              </div>
              <div>
                <label className="block mb-1 font-semibold">Curso <span className="text-red-600">*</span></label>
                <input type="text" value={form.cursoArea} onChange={(e) => handleChange('cursoArea', e.target.value)} required className="w-full border border-gray-300 rounded-md p-2" />
              </div>
            </div>
          </div>

          <div className="md:col-span-2 flex justify-center mt-4">
            <button type="submit" className="bg-green-600 hover:bg-green-700 text-white font-semibold py-2 px-6 rounded-md transition">
              Finalizar Cadastro
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CadastroCandidato;
