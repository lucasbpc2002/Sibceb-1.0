import React, { useState, useEffect } from 'react';
import { getEmpresaIdFromToken } from '../../services/apiConfig';
import { cadastrarVaga } from '../../services/vagaService';
import PageTitle from '../geral/titulos/PageTitle';

const CadastroVaga = () => {
  const [vaga, setVaga] = useState({
    titulo: '',
    descricao: '',
    departamento: '',
    tipoVaga: '',
    modalidadeVaga: '',
    fasesSelecao: '',
    remuneracao: '',
    beneficios: '',
    dataInicioInscricao: '',
    dataFinalInscricao: '',
    empresaId: ''
  });

  const [mensagemSucesso, setMensagemSucesso] = useState(false);

  useEffect(() => {
    const id = getEmpresaIdFromToken();
    if (id && id !== 'Usuário') {
      setVaga((prev) => ({ ...prev, empresaId: id }));
    } else {
      alert("Empresa não está logada.");
      window.location.href = '/login';
    }
  }, []);

  const formatarMoeda = (valor) => {
    const valorNumerico = valor.replace(/\D/g, '');
    const valorFormatado = (Number(valorNumerico) / 100).toLocaleString('pt-BR', {
      style: 'currency',
      currency: 'BRL',
    });
    return valorFormatado;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    let valorFormatado = value;

    if (name === 'remuneracao') {
      valorFormatado = formatarMoeda(value);
    }

    setVaga({ ...vaga, [name]: valorFormatado });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const vagaParaEnviar = {
        ...vaga,
        remuneracao: Number(vaga.remuneracao.replace(/\D/g, '')) / 100
      };

      await cadastrarVaga(vagaParaEnviar);
      setMensagemSucesso(true);

      setVaga({
        titulo: '',
        descricao: '',
        departamento: '',
        tipoVaga: '',
        modalidadeVaga: '',
        fasesSelecao: '',
        remuneracao: '',
        beneficios: '',
        dataInicioInscricao: '',
        dataFinalInscricao: '',
        empresaId: vaga.empresaId
      });
    } catch (error) {
      console.log(error);
      alert('❌ Erro ao cadastrar vaga.');
    }
  };

  return (
    <div
      className="relative min-h-screen bg-cover bg-center px-4 py-10"
      style={{ backgroundImage: "url('/images/fundogeral.png')" }}
    >
      <div className="absolute inset-0 bg-black opacity-60 z-0" />
      <div className="relative z-10 max-w-4xl mx-auto">
        <form
          onSubmit={handleSubmit}
          className="bg-white bg-opacity-90 p-8 rounded-2xl shadow-xl space-y-6 border border-gray-300"
        >
          <h2 className="text-3xl font-bold mb-4 text-center text-gray-800">
            <PageTitle>🧾 Cadastro de Vaga</PageTitle>
          </h2>

          <p className="text-sm text-gray-600 text-center mb-6">
            Campos com <span className="text-red-600 font-bold">*</span> são obrigatórios.
          </p>

          {mensagemSucesso && (
            <div className="mb-6 bg-green-100 border-l-4 border-green-500 text-green-700 p-6 rounded-md shadow-md text-center">
              <p className="text-lg font-medium">Cadastro finalizado com sucesso!</p>
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-gray-800 font-semibold mb-1">
                Título <span className="text-red-600">*</span>
              </label>
              <input
                name="titulo"
                value={vaga.titulo}
                onChange={handleChange}
                placeholder="Título da vaga"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              />
            </div>

            <div>
              <label className="block text-gray-800 font-semibold mb-1">
                Departamento <span className="text-red-600">*</span>
              </label>
              <select
                name="departamento"
                value={vaga.departamento}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              >
                <option value="">Selecione a área do departamento</option>
                <option value="ADMINISTRACAOENEGOCIOS">Administração e Negócios</option>
                <option value="AGRONEGOCIOECIENCIASAGRARIAS">Agronegócio e Ciências Agrárias</option>
                <option value="ARQUITETURAEURBANISMO">Arquitetura e Urbanismo</option>
                <option value="CIENCIASDASAUDE">Ciências da Saúde</option>
                <option value="COMUNICACAOEMARKETING">Comunicação e Marketing</option>
                <option value="CONTABILIDADEEFINANCAS">Contabilidade e Finanças</option>
                <option value="DESIGNEARTESVISUAIS">Design e Artes Visuais</option>
                <option value="DIREITO">Direito</option>
                <option value="EDUCACAO">Educação</option>
                <option value="ENGENHARIAS">Engenharias</option>
                <option value="LOGISTICAEPRODUCAO">Logística e Produção</option>
                <option value="MEIOAMBIENTEESUSTENTABILIDADE">Meio Ambiente e Sustentabilidade</option>
                <option value="PSICOLOGIA">Psicologia</option>
                <option value="RECURSOSHUMANOS">Recursos Humanos</option>
                <option value="TECNOLOGIADAINFORMACAO">Tecnologia da Informação (TI)</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-gray-800 font-semibold mb-1">
              Descrição <span className="text-red-600">*</span>
            </label>
            <textarea
              name="descricao"
              value={vaga.descricao}
              onChange={handleChange}
              placeholder="Descrição da vaga"
              rows={4}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-gray-800 font-semibold mb-1">
                Tipo da Vaga <span className="text-red-600">*</span>
              </label>
              <select
                name="tipoVaga"
                value={vaga.tipoVaga}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              >
                <option value="">Selecione o tipo</option>
                <option value="PRESENCIAL">Presencial</option>
                <option value="SEMIPRESENCIAL">Semi Presencial</option>
                <option value="REMOTO">Remoto</option>
              </select>
            </div>

            <div>
              <label className="block text-gray-800 font-semibold mb-1">
                Modalidade <span className="text-red-600">*</span>
              </label>
              <select
                name="modalidadeVaga"
                value={vaga.modalidadeVaga}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              >
                <option value="">Selecione a modalidade</option>
                <option value="BOLSA">Bolsa</option>
                <option value="ESTAGIO">Estágio</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-gray-800 font-semibold mb-1">Fases da Seleção</label>
            <input
              name="fasesSelecao"
              value={vaga.fasesSelecao}
              onChange={handleChange}
              placeholder="Ex: Triagem, Entrevista, Dinâmica"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-gray-800 font-semibold mb-1">Remuneração</label>
              <input
                type="text"
                name="remuneracao"
                value={vaga.remuneracao}
                onChange={handleChange}
                placeholder="R$"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div>
              <label className="block text-gray-800 font-semibold mb-1">Benefícios</label>
              <input
                name="beneficios"
                value={vaga.beneficios}
                onChange={handleChange}
                placeholder="Vale transporte, refeição..."
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-gray-800 font-semibold mb-1">
                Início das Inscrições <span className="text-red-600">*</span>
              </label>
              <input
                type="datetime-local"
                name="dataInicioInscricao"
                value={vaga.dataInicioInscricao}
                onChange={handleChange}
                required
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div>
              <label className="block text-gray-800 font-semibold mb-1">
                Fim das Inscrições <span className="text-red-600">*</span>
              </label>
              <input
                type="datetime-local"
                name="dataFinalInscricao"
                value={vaga.dataFinalInscricao}
                onChange={handleChange}
                required
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>

          <input type="hidden" name="empresaId" value={vaga.empresaId} />

          <div className="md:col-span-2 flex justify-center mt-4">
            <button type="submit" className="bg-green-600 hover:bg-green-700 text-white font-semibold py-2 px-6 rounded-md transition">
              Cadastrar Vaga
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CadastroVaga;
