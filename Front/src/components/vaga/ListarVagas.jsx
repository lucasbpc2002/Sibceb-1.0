import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { listarVagas, listarVagasPorDepartamento } from '../../services/vagaService';
import { inscreverEmVaga } from '../../services/inscricaoService';
import { getCandidatoIdFromToken } from '../../services/apiConfig';

const ListarVagas = () => {
  const [vagas, setVagas] = useState([]);
  const [candidatoId, setCandidatoId] = useState(null);
  const [departamentoSelecionado, setDepartamentoSelecionado] = useState('');
  const [mensagemSucesso, setMensagemSucesso] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const id = getCandidatoIdFromToken();
    if (id) setCandidatoId(id);

    const fetchVagas = async () => {
      try {
        const data = await listarVagas();
        setVagas(data);
      } catch (error) {
        console.error(error.message);
      }
    };

    fetchVagas();
  }, []);

  const handleInscricao = async (vagaId) => {
    if (!candidatoId) {
      alert('Usuário não autenticado');
      return;
    }

    try {
      await inscreverEmVaga(candidatoId, vagaId);
      setMensagemSucesso(true);

      // Remove a vaga da lista após inscrição
      setVagas(prev => prev.filter(vaga => vaga.id !== vagaId));

      // Oculta a mensagem após 5 segundos
      setTimeout(() => setMensagemSucesso(false), 5000);
    } catch (error) {
      console.error(error.message);
      alert('Erro ao realizar a inscrição');
    }
  };

  const irParaDetalheVaga = (vagaId) => {
    navigate(`/vaga/${vagaId}`);
  };

  const handleDepartamentoChange = async (event) => {
    const dep = event.target.value;
    setDepartamentoSelecionado(dep);

    try {
      if (!dep || dep.toLowerCase() === 'todas') {
        const data = await listarVagas();
        setVagas(data);
      } else {
        const data = await listarVagasPorDepartamento(dep);
        setVagas(data);
      }
    } catch (error) {
      console.error(error.message);
      setVagas([]);
    }
  };

  // Função auxiliar para formatar data + hora
  const formatarDataHora = (dataString) => {
    const data = new Date(dataString);
    const dataFormatada = data.toLocaleDateString();
    const horaFormatada = data.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    return `${dataFormatada} ${horaFormatada}`;
  };

  return (
    <div
      className="relative min-h-screen flex flex-col items-center justify-start px-6 py-10"
      style={{
        backgroundImage: "url('/images/fundogeral.png')",
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      <div className="absolute inset-0 bg-black opacity-60 z-0"></div>

      <div className="relative z-10 max-w-7xl w-full">
        <h1 className="text-4xl font-bold text-white mb-10 ml-2">📋 Busca de Vagas por Departamento</h1>

        {mensagemSucesso && (
          <div className="mb-6 bg-green-100 border-l-4 border-green-500 text-green-700 p-6 rounded-md shadow-md text-center">
            <p className="text-lg font-medium">Inscrição realizada com sucesso!</p>
          </div>
        )}

        <div className="mb-8 max-w-sm">
          <label className="block text-white font-semibold mb-1">Departamento</label>
          <select
            name="departamento"
            value={departamentoSelecionado}
            onChange={handleDepartamentoChange}
            className="w-full bg-white px-4 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
          >
            <option value="todas">Todas vagas disponíveis</option>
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

        {vagas.length === 0 ? (
          <p className="text-gray-300 text-lg">
            {departamentoSelecionado
              ? 'Não existem vagas para o departamento selecionado.'
              : 'Nenhuma vaga disponível no momento.'}
          </p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {vagas.map((vaga) => (
              <div
                key={vaga.id}
                className="border border-gray-200 rounded-2xl shadow-md p-6 flex flex-col justify-between bg-white bg-opacity-90 transition-transform hover:scale-[1.01]"
              >
                <div>
                  <h2
                    onClick={() => irParaDetalheVaga(vaga.id)}
                    className="text-xl font-semibold text-green-600 mb-1 cursor-pointer hover:underline"
                    title="Clique para ver detalhes"
                  >
                    {vaga.titulo}
                  </h2>
                  <p className="text-gray-700 mb-3">{vaga.descricao}</p>
                  <ul className="text-sm text-gray-600 space-y-1">
                    <li className="mt-2">
                      <span>{vaga.tipoVaga} - </span>
                      <span>{vaga.modalidadeVaga}</span>
                    </li>
                    <li>
                      <span className="font-semibold">Empresa:</span> {vaga.empresaNome}
                    </li>
                    <li>
                      <span className="font-semibold">Remuneração:</span> R$ {vaga.remuneracao}
                    </li>
                    <li>
                      <span className="font-semibold">Fases da seleção:</span> {vaga.fasesSelecao.join(', ')}
                    </li>
                    <li className="text-xs">
                      <span className="font-semibold">Período de inscrição:</span>{' '}
                      {formatarDataHora(vaga.dataInicioInscricao)} - {formatarDataHora(vaga.dataFinalInscricao)}
                    </li>
                  </ul>
                </div>
                <button
                  onClick={() => handleInscricao(vaga.id)}
                  className="mt-4 bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 text-white font-medium py-2 px-4 rounded-lg shadow transition"
                >
                  Inscrever-se
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default ListarVagas;
