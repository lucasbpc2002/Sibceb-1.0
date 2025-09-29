import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { listarEntrevistasPorVaga } from "../../services/entrevistaService";
import { eliminarCandidato } from "../../services/inscricaoService";
import { selecionarInscricoesParaFaseFinal } from "../../services/faseFinalService";
import { getHeaders, API_BASE_URL } from "../../services/apiConfig";
import PageTitle from "../geral/titulos/PageTitle";
import { buscarCandidatoPorInscricao } from "../../services/inscricaoService";

const ListarEntrevistasPorVaga = () => {
  const { vagaId } = useParams();
  const [entrevistas, setEntrevistas] = useState([]);
  const [faseFinalId, setFaseFinalId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [mensagem, setMensagem] = useState(null);

  useEffect(() => {
    const carregarDados = async () => {
      await carregarFaseFinal();
      await carregarEntrevistasComNomes();
    };
    carregarDados();
  }, [vagaId]);

  const carregarFaseFinal = async () => {
    try {
      const headers = await getHeaders();
      const response = await fetch(`${API_BASE_URL}/fase-final/vaga/${vagaId}`, { headers });
      const json = await response.json();
      setFaseFinalId(json.id);
    } catch (error) {
      console.error("Erro ao carregar fase final:", error);
      setMensagem({ tipo: "erro", texto: "Erro ao carregar fase final." });
      setTimeout(() => setMensagem(null), 5000);
    }
  };

  const carregarEntrevistasComNomes = async () => {
    try {
      const entrevistasData = await listarEntrevistasPorVaga(vagaId);

      const entrevistasComNome = await Promise.all(
        entrevistasData.map(async (entrevista) => {
          const candidato = await buscarCandidatoPorInscricao(entrevista.inscricaoId);
          return { ...entrevista, nomeCandidato: candidato.nomeCompleto };
        })
      );

      setEntrevistas(entrevistasComNome);
    } catch (error) {
      console.error("Erro ao carregar entrevistas:", error);
      setMensagem({ tipo: "erro", texto: "Erro ao carregar entrevistas." });
    } finally {
      setLoading(false);
    }
  };

  const handleSelecionar = async (inscricaoId) => {
    if (!faseFinalId) {
      setMensagem({ tipo: "erro", texto: "Fase final ainda não criada para essa vaga." });
      setTimeout(() => setMensagem(null), 5000);
      return;
    }

    try {
      await selecionarInscricoesParaFaseFinal(faseFinalId, [inscricaoId]);
      setMensagem({ tipo: "sucesso", texto: "Candidato selecionado para fase final." });
      setEntrevistas((prev) => prev.filter((e) => e.inscricaoId !== inscricaoId));
      setTimeout(() => setMensagem(null), 5000);
    } catch (error) {
      console.error("Erro ao selecionar candidato:", error);
      setMensagem({ tipo: "erro", texto: "Erro ao selecionar candidato." });
      setTimeout(() => setMensagem(null), 5000);
    }
  };

  const handleEliminar = async (inscricaoId) => {
    try {
      await eliminarCandidato(inscricaoId);
      setMensagem({ tipo: "sucesso", texto: "Candidato eliminado com sucesso." });
      setEntrevistas((prev) => prev.filter((e) => e.inscricaoId !== inscricaoId));
      setTimeout(() => setMensagem(null), 5000);
    } catch (error) {
      console.error("Erro ao eliminar candidato:", error);
      setMensagem({ tipo: "erro", texto: "Erro ao eliminar candidato." });
      setTimeout(() => setMensagem(null), 5000);
    }
  };

  return (
    <div
      className="relative min-h-screen bg-cover bg-center px-6 py-10"
      style={{ backgroundImage: "url('/images/fundogeral.png')" }}
    >
      <div className="absolute inset-0 bg-black opacity-60 z-0"></div>

      <div className="relative z-10 max-w-7xl mx-auto">
        <PageTitle>
          <h1 className="text-3xl font-bold text-white ml-4 break-words">
            📅 Entrevistas Agendadas da Vaga #{vagaId}
          </h1>
        </PageTitle>

        {mensagem && (
          <div
            className={`mb-4 mt-4 text-center px-4 py-2 rounded-lg font-medium ${
              mensagem.tipo === "sucesso"
                ? "bg-green-100 text-green-800 border border-green-300"
                : "bg-red-100 text-red-800 border border-red-300"
            }`}
          >
            {mensagem.texto}
          </div>
        )}

        {loading ? (
          <p className="text-white text-lg mt-8">Carregando entrevistas...</p>
        ) : entrevistas.length === 0 ? (
          <p className="text-white text-lg mt-8">Nenhuma entrevista agendada.</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
            {entrevistas.map((entrevista) => (
              <div
                key={entrevista.id}
                className="bg-white bg-opacity-95 border border-gray-300 rounded-2xl shadow-xl p-6 hover:shadow-2xl hover:scale-[1.01] transition-all break-words"
              >
                <h3 className="text-xl font-semibold text-gray-800 mb-3 break-words">
                  Entrevista #{entrevista.id}
                </h3>

                <ul className="text-sm text-gray-700 space-y-1 ml-4">
                  <li className="break-words">
                    <span className="font-semibold">Candidato:</span> {entrevista.nomeCandidato}
                  </li>
                  <li className="break-words">
                    <span className="font-semibold">Data/Hora:</span>{" "}
                    {new Date(entrevista.dataHora).toLocaleString()}
                  </li>
                  <li className="break-words">
                    <span className="font-semibold">Tipo:</span> {entrevista.tipoEntrevista}
                  </li>
                  <li className="break-words">
                    <span className="font-semibold">Local:</span> {entrevista.local}
                  </li>
                  <li className="break-words max-h-24 overflow-y-auto">
                    <span className="font-semibold">Observações:</span>{" "}
                    {entrevista.observacoes || "-"}
                  </li>
                </ul>

                <div className="flex gap-4 mt-6">
                  <button
                    onClick={() => handleSelecionar(entrevista.inscricaoId)}
                    className="flex-1 bg-green-600 hover:bg-green-700 text-white py-2 px-4 rounded-lg text-sm font-semibold transition-colors"
                  >
                    Enviar pra fase Final
                  </button>
                  <button
                    onClick={() => handleEliminar(entrevista.inscricaoId)}
                    className="flex-1 bg-red-600 hover:bg-red-700 text-white py-2 px-4 rounded-lg text-sm font-semibold transition-colors"
                  >
                    Eliminar
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default ListarEntrevistasPorVaga;
