import React, { useEffect, useState } from 'react';
import { fetchInscricoesDoUsuario, cancelarInscricao } from '../../services/inscricaoService';
import { listarEntrevistasPorInscricao } from '../../services/entrevistaService';
import { buscarFaseFinalPorVaga } from '../../services/faseFinalService';
import Modal from '../modal/Modal';

const statusClasses = {
  PENDENTE: 'bg-yellow-100 text-yellow-800',
  ENTREVISTA_AGENDADA: 'bg-blue-100 text-blue-800',
  FASE_FINAL: 'bg-purple-100 text-purple-800',
  CONTRATADO: 'bg-emerald-100 text-emerald-800',
  FIM_DO_CONTRATO: 'bg-gray-300 text-gray-800',
  REPROVADA: 'bg-red-100 text-red-800',
};

const InscricoesUsuario = () => {
  const [inscricoes, setInscricoes] = useState([]);
  const [entrevistasPorInscricao, setEntrevistasPorInscricao] = useState({});
  const [faseFinalPorVaga, setFaseFinalPorVaga] = useState({});
  const [loading, setLoading] = useState(true);
  const [inscricaoSelecionada, setInscricaoSelecionada] = useState(null);
  const [showModal, setShowModal] = useState(false);

  const carregarInscricoes = async () => {
    setLoading(true);
    try {
      const data = await fetchInscricoesDoUsuario();
      setInscricoes(data);

      const entrevistasMap = {};
      const fasesFinalMap = {};

      for (const inscricao of data) {
        const statusNormalized = (inscricao.status || '').toUpperCase().replace(/\s+/g, '_');

        if (statusNormalized === 'ENTREVISTA_AGENDADA') {
          const entrevistas = await listarEntrevistasPorInscricao(inscricao.id);
          entrevistasMap[inscricao.id] = entrevistas;
        }

        if (statusNormalized === 'FASE_FINAL') {
          try {
            const faseFinal = await buscarFaseFinalPorVaga(inscricao.vaga.id);
            fasesFinalMap[inscricao.vaga.id] = faseFinal;
          } catch (error) {
            console.warn(`Erro ao buscar fase final da vaga ${inscricao.vaga.id}:`, error);
          }
        }
      }

      setEntrevistasPorInscricao(entrevistasMap);
      setFaseFinalPorVaga(fasesFinalMap);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    carregarInscricoes();

    const handleFocus = () => {
      carregarInscricoes();
    };

    window.addEventListener('focus', handleFocus);

    return () => {
      window.removeEventListener('focus', handleFocus);
    };
  }, []);

  const handleCancelarClick = (inscricao) => {
    setInscricaoSelecionada(inscricao);
    setShowModal(true);
  };

  const confirmarCancelamento = async () => {
    if (!inscricaoSelecionada) return;
    try {
      await cancelarInscricao(inscricaoSelecionada.id);
      setShowModal(false);
      carregarInscricoes();
    } catch (err) {
      console.error(err);
    }
  };

  if (loading) {
    return <p className="text-center text-gray-500 mt-10">Carregando inscrições...</p>;
  }

  return (
    <div
      className="relative min-h-screen px-6 py-10"
      style={{
        backgroundImage: "url('/images/fundogeral.png')",
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      <div className="absolute inset-0 bg-black opacity-60 z-0"></div>
      <div className="relative z-10 max-w-7xl mx-auto">
        <h1 className="text-4xl font-bold text-white mb-10 ml-6">✍️ Minhas Inscrições</h1>

        {inscricoes.length === 0 ? (
          <div className="mt-10 bg-yellow-100 border-l-4 border-yellow-500 text-yellow-700 p-6 rounded-md shadow-md max-w-3xl mx-auto">
            <p className="text-lg font-medium">Nenhuma inscrição encontrada.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {inscricoes.map((inscricao) => {
              const statusNormalized = (inscricao.status || '').toUpperCase().replace(/\s+/g, '_');
              const statusClass = statusClasses[statusNormalized] || 'bg-gray-200 text-gray-800';
              const entrevistas = entrevistasPorInscricao[inscricao.id] || [];
              const faseFinal = faseFinalPorVaga[inscricao.vaga.id];

              const podeCancelar = !['CONTRATADO', 'REPROVADA', 'FIM_DO_CONTRATO'].includes(statusNormalized);

              return (
                <div
                  key={inscricao.id}
                  className="border border-gray-200 rounded-xl shadow-md p-5 bg-white flex flex-col justify-between break-words"
                >
                  {/* status da inscrição */}
                  <div className={`w-fit px-3 py-1 rounded-full text-sm font-semibold mb-3 ${statusClass}`}>
                    {inscricao.status}
                  </div>

                  <div className="text-gray-600 text-sm mb-2">
                    <strong>Data da Inscrição:</strong>{' '}
                    {new Date(inscricao.dataInscricao).toLocaleDateString()}
                  </div>

                  <div className="mb-4">
                    <h3 className="text-lg font-semibold text-gray-800 break-words">
                      {inscricao.vaga.titulo}
                    </h3>
                    <p className="text-gray-700 mt-1 text-sm break-words max-h-24 overflow-y-auto">
                      {inscricao.vaga.descricao}
                    </p>

                    <div className="flex flex-wrap gap-2 mt-3 text-sm text-gray-600">
                      <p className="italic mr-2 break-words">{inscricao.vaga.empresaNome}</p>
                      <span className="font-semibold">{inscricao.vaga.remuneracao} R$</span>
                    </div>

                    <div className="mt-3 flex gap-2 flex-wrap">
                      <span className="inline-block px-3 py-1 bg-gray-100 rounded-full text-xs font-medium text-gray-700 break-words">
                        {inscricao.vaga.tipoVaga}
                      </span>
                      <span className="inline-block px-3 py-1 bg-gray-100 rounded-full text-xs font-medium text-gray-700 break-words">
                        {inscricao.vaga.modalidadeVaga}
                      </span>
                    </div>

                    <div className="mt-4">
                      <strong className="text-sm">Fases da Seleção:</strong>
                      <ul className="list-disc pl-5 text-gray-600 text-sm mt-1 max-h-24 overflow-y-auto">
                        {inscricao.vaga.fasesSelecao.map((fase, index) => (
                          <li key={index} className="break-words">
                            {fase}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-3 text-sm text-gray-600">
                      <strong>Período de Inscrição:</strong>{' '}
                      {new Date(inscricao.vaga.dataInicioInscricao).toLocaleDateString()} à{' '}
                      {new Date(inscricao.vaga.dataFinalInscricao).toLocaleDateString()}
                    </div>

                    {/* detalhes extras dependendo do status */}
                    {statusNormalized === 'ENTREVISTA_AGENDADA' && entrevistas.length > 0 && (
                      <div className="mt-4 p-3 border rounded-md bg-blue-50 text-sm text-gray-700 max-h-40 overflow-y-auto">
                        <strong className="block text-blue-800 mb-1">Entrevista Agendada:</strong>
                        <p>
                          <strong>Data/Hora:</strong>{' '}
                          {new Date(entrevistas[0].dataHora).toLocaleString()}
                        </p>
                        <p>
                          <strong>Tipo:</strong> {entrevistas[0].tipoEntrevista}
                        </p>
                        <p>
                          <strong>Local:</strong> {entrevistas[0].local}
                        </p>
                        {entrevistas[0].observacoes && (
                          <p className="break-words">
                            <strong>Observações:</strong> {entrevistas[0].observacoes}
                          </p>
                        )}
                      </div>
                    )}

                    {statusNormalized === 'FASE_FINAL' && faseFinal && (
                      <div className="mt-4 p-3 border rounded-md bg-purple-50 text-sm text-gray-700 max-h-40 overflow-y-auto">
                        <strong className="block text-purple-800 mb-1">Fase Final:</strong>
                        <p>
                          <strong>Título:</strong> {faseFinal.titulo}
                        </p>
                        <p className="break-words">
                          <strong>Descrição:</strong> {faseFinal.descricao}
                        </p>
                        <p>
                          <strong>Data Início:</strong>{' '}
                          {new Date(faseFinal.dataInicio).toLocaleString()}
                        </p>
                        <p>
                          <strong>Data Fim:</strong>{' '}
                          {new Date(faseFinal.dataFim).toLocaleString()}
                        </p>
                        {faseFinal.local && (
                          <p>
                            <strong>Local:</strong> {faseFinal.local}
                          </p>
                        )}
                        {faseFinal.obs && (
                          <p className="break-words">
                            <strong>Observações:</strong> {faseFinal.obs}
                          </p>
                        )}
                      </div>
                    )}

                    {statusNormalized === 'CONTRATADO' && (
                      <div className="mt-4 p-3 border rounded-md bg-emerald-50 text-sm text-gray-700">
                        <strong className="block text-emerald-800 mb-1">Aviso:</strong>
                        <p>
                          Para ser contratado em outra vaga no sistema, é necessário que a empresa
                          finalize o contrato desta inscrição.
                        </p>
                      </div>
                    )}
                  </div>

                  {podeCancelar && (
                    <button
                      onClick={() => handleCancelarClick(inscricao)}
                      className="mt-auto bg-red-500 text-white px-4 py-2 rounded-md hover:bg-red-600 transition text-sm font-medium"
                    >
                      Cancelar Inscrição
                    </button>
                  )}
                </div>
              );
            })}
          </div>
        )}

        {showModal && (
          <Modal
            title="Cancelar inscrição"
            message="Você realmente deseja cancelar esta inscrição?"
            onConfirm={confirmarCancelamento}
            onCancel={() => setShowModal(false)}
          />
        )}
      </div>
    </div>
  );
};

export default InscricoesUsuario;

