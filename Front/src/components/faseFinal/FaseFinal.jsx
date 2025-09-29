import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getHeaders, API_BASE_URL } from "../../services/apiConfig";
import PageTitle from "../geral/titulos/PageTitle";

const ModalConfirmacao = ({ visible, onConfirm, onCancel, candidatoNome }) => {
  if (!visible) return null;

  return (
    <div className="fixed inset-0 z-30 flex items-center justify-center">
      <div className="absolute inset-0 bg-black opacity-50"></div>
      <div className="relative z-40 bg-white p-6 rounded-lg shadow-xl max-w-sm w-full border border-gray-200">
        <h3 className="text-lg font-semibold mb-4">Confirmar contratação</h3>
        <p className="mb-6 break-words">
          Tem certeza que deseja contratar <strong>{candidatoNome}</strong>?
        </p>
        <div className="flex justify-end gap-4">
          <button
            onClick={onCancel}
            className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-800"
          >
            Cancelar
          </button>
          <button
            onClick={onConfirm}
            className="bg-gray-300 text-gray-800 px-4 py-2 rounded hover:bg-gray-400"
          >
            Confirmar
          </button>
        </div>
      </div>
    </div>
  );
};

const ExibirFaseFinalVaga = () => {
  const { vagaId } = useParams();
  const navigate = useNavigate();
  const [candidatos, setCandidatos] = useState([]);
  const [faseFinal, setFaseFinal] = useState(null);
  const [carregando, setCarregando] = useState(true);
  const [modalVisivel, setModalVisivel] = useState(false);
  const [candidatoSelecionado, setCandidatoSelecionado] = useState(null);
  const [mensagemSucesso, setMensagemSucesso] = useState("");
  const [mensagemErro, setMensagemErro] = useState("");

  useEffect(() => {
    const fetchFaseFinal = async () => {
      try {
        const headers = await getHeaders();
        const res = await fetch(`${API_BASE_URL}/fase-final/vaga/${vagaId}`, { headers });
        if (res.ok) {
          const data = await res.json();
          setFaseFinal(data);
        } else {
          setFaseFinal(null);
        }
      } catch (err) {
        console.error(err);
        setFaseFinal(null);
      } finally {
        setCarregando(false);
      }
    };

    fetchFaseFinal();
  }, [vagaId]);

  useEffect(() => {
    const fetchCandidatos = async () => {
      if (!faseFinal?.id) return;
      try {
        const headers = await getHeaders();
        const res = await fetch(`${API_BASE_URL}/fase-final/${faseFinal.id}/candidatos`, { headers });
        if (res.ok) {
          const data = await res.json();
          setCandidatos(data);
        } else {
          setCandidatos([]);
        }
      } catch (err) {
        console.error(err);
        setCandidatos([]);
      }
    };

    fetchCandidatos();
  }, [faseFinal]);

  const abrirModal = (candidato) => {
    setCandidatoSelecionado(candidato);
    setModalVisivel(true);
  };

  const fecharModal = () => {
    setModalVisivel(false);
    setCandidatoSelecionado(null);
  };

  const exibirMensagemTemporaria = (tipo, texto) => {
    if (tipo === "sucesso") {
      setMensagemSucesso(texto);
      setTimeout(() => setMensagemSucesso(""), 5000);
    } else {
      setMensagemErro(texto);
      setTimeout(() => setMensagemErro(""), 5000);
    }
  };

  const confirmarContratacao = async () => {
    if (!candidatoSelecionado) return;

    try {
      const headers = await getHeaders();
      headers["Content-Type"] = "application/json";

      const body = JSON.stringify({
        faseFinalId: faseFinal.id,
        inscricaoId: candidatoSelecionado.inscricaoId,
        cargo: "Desenvolvedor Full Stack",
        salario: 5000.0,
        observacoes: "Contratado após desempenho excelente.",
      });

      const res = await fetch(`${API_BASE_URL}/contratacao`, {
        method: "POST",
        headers,
        body,
      });

      if (res.ok) {
        exibirMensagemTemporaria("sucesso", "✅ Candidato contratado com sucesso!");
        setCandidatos((prev) => prev.filter((c) => c.id !== candidatoSelecionado.id));
        fecharModal();
      } else {
        throw new Error("Erro ao contratar");
      }
    } catch (err) {
      console.error(err);
      exibirMensagemTemporaria("erro", "❌ Falha ao contratar candidato.");
      fecharModal();
    }
  };

  const finalizarContratacoes = async () => {
    try {
      const headers = await getHeaders();
      const res = await fetch(`${API_BASE_URL}/vagas/${vagaId}/encerrar`, {
        method: "PUT",
        headers,
      });

      if (res.ok) {
        exibirMensagemTemporaria("sucesso", "🚫 Vaga encerrada com sucesso.");
        setCandidatos([]);
        navigate(-1);
      } else {
        throw new Error("Erro ao encerrar a vaga");
      }
    } catch (err) {
      console.error(err);
      exibirMensagemTemporaria("erro", "❌ Falha ao encerrar a vaga");
    }
  };

  return (
    <div
      className="relative min-h-screen bg-cover bg-center px-4 py-10"
      style={{ backgroundImage: "url('/images/fundogeral.png')" }}
    >
      <div className="absolute inset-0 bg-black opacity-60 z-0" />
      <div className="relative z-10 max-w-3xl mx-auto">

        <div className="bg-white bg-opacity-90 p-8 rounded-2xl shadow-xl space-y-6 border border-gray-300">
          <h2 className="text-3xl font-bold mb-6 text-center text-gray-800 break-words">
            <PageTitle>📋 Fase Final da Vaga #{vagaId}</PageTitle>
          </h2>

          {mensagemSucesso && (
            <div className="mb-4 bg-green-100 border-l-4 border-green-500 text-green-700 p-4 rounded shadow text-center break-words">
              {mensagemSucesso}
            </div>
          )}
          {mensagemErro && (
            <div className="mb-4 bg-red-100 border-l-4 border-red-500 text-red-700 p-4 rounded shadow text-center break-words">
              {mensagemErro}
            </div>
          )}

          <div className="flex justify-between items-center">
            <button
              onClick={() => navigate(`/fase-final/vaga/${vagaId}/cadastrar`)}
              className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg text-sm font-medium"
            >
              ➕ Cadastrar Fase Final
            </button>
            <button
              onClick={finalizarContratacoes}
              className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg text-sm font-medium"
            >
              🚫 Encerrar Contratações para esta Vaga
            </button>
          </div>

          {carregando ? (
            <p className="text-center text-gray-600">🔄 Carregando fase final...</p>
          ) : faseFinal ? (
            <>
              <div className="space-y-2">
                <p className="break-words"><strong>ID:</strong> {faseFinal.id}</p>
                <p className="break-words"><strong>Título:</strong> {faseFinal.titulo}</p>
                <p
                  className="break-words max-h-32 overflow-y-auto whitespace-pre-line"
                >
                  <strong>Descrição:</strong> {faseFinal.descricao}
                </p>
                <p className="break-words"><strong>Início:</strong> {new Date(faseFinal.dataInicio).toLocaleString()}</p>
                <p className="break-words"><strong>Fim:</strong> {new Date(faseFinal.dataFim).toLocaleString()}</p>
              </div>

              <div>
                <h3 className="text-xl font-semibold mt-6 mb-2 break-words">👤 Candidatos Vinculados</h3>
                {candidatos.length > 0 ? (
                  <ul className="space-y-4">
                    {candidatos.map((candidato) => (
                      <li
                        key={candidato.id}
                        className="bg-white bg-opacity-80 p-4 rounded-xl border shadow break-words"
                      >
                        <p className="break-words"><strong>Nome:</strong> {candidato.nomePreferencia || candidato.nomeCompleto}</p>
                        <p className="break-words"><strong>Email:</strong> {candidato.email}</p>
                        <p className="break-words"><strong>Curso/Área:</strong> {candidato.cursoArea}</p>
                        <button
                          onClick={() => abrirModal(candidato)}
                          className="mt-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-1.5 rounded text-sm"
                        >
                          ✅ Contratar
                        </button>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-gray-600">Nenhum candidato vinculado a esta fase final.</p>
                )}
              </div>
            </>
          ) : (
            <p className="text-gray-600">❕ Ainda não há fase final cadastrada para esta vaga.</p>
          )}
        </div>
      </div>

      <ModalConfirmacao
        visible={modalVisivel}
        candidatoNome={candidatoSelecionado?.nomePreferencia || candidatoSelecionado?.nomeCompleto}
        onConfirm={confirmarContratacao}
        onCancel={fecharModal}
      />
    </div>
  );
};

export default ExibirFaseFinalVaga;
