import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { listarCandidatosPorVaga } from "../../services/vagaService";
import { cancelarEntrevista } from "../../services/entrevistaService";
import { eliminarCandidato } from "../../services/inscricaoService";
import PageTitle from "../geral/titulos/PageTitle";

const CandidatosPorVaga = () => {
  const { vagaId } = useParams();
  const navigate = useNavigate();
  const [vaga, setVaga] = useState(null);
  const [candidatos, setCandidatos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [mensagemSucesso, setMensagemSucesso] = useState("");

  const handleCancelarEntrevista = async (entrevistaId) => {
    try {
      await cancelarEntrevista(entrevistaId);
      window.location.reload();
    } catch (error) {
      console.error(error);
      alert("Erro ao cancelar entrevista.");
    }
  };

  const handleEliminar = async (inscricaoId) => {
    try {
      await eliminarCandidato(inscricaoId);
      setMensagemSucesso("✅ Candidato reprovado com sucesso.");
      setTimeout(() => setMensagemSucesso(""), 5000);

      setCandidatos((prev) => prev.filter((c) => c.id !== inscricaoId));
    } catch (error) {
      console.error("Erro ao eliminar candidato:", error);
      alert("Erro ao eliminar candidato.");
    }
  };

  useEffect(() => {
    const carregarCandidatos = async () => {
      try {
        const data = await listarCandidatosPorVaga(vagaId);
        if (data.length > 0) setVaga(data[0].vaga);
        setCandidatos(
          data.map((c) => ({
            id: c.id,
            idCandidato: c.candidato.id,
            nomeCompleto: c.candidato.nomeCompleto,
            email: c.candidato.email,
            cursoArea: c.candidato.cursoArea,
            status: c.status,
            dataInscricao: c.dataInscricao,
            telefone: c.candidato.telefone,
            entrevistaIds: c.entrevistaIds || [],
          }))
        );
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    carregarCandidatos();
  }, [vagaId]);

  return (
    <div
      className="relative min-h-screen bg-cover bg-center py-10 px-4"
      style={{ backgroundImage: "url('/images/fundogeral.png')" }}
    >
      <div className="absolute inset-0 bg-black opacity-60 z-0"></div>

      <div className="relative z-10 max-w-6xl mx-auto">
        {vaga && (
          <PageTitle>
            <h1 className="text-4xl font-bold text-white mb-10">
              🧑🏻‍💼 Candidatos Inscritos na Vaga: {vaga.titulo}
            </h1>
          </PageTitle>
        )}

        {mensagemSucesso && (
          <div className="mb-6 bg-green-100 border-l-4 border-green-500 text-green-700 p-4 rounded shadow text-center">
            {mensagemSucesso}
          </div>
        )}

        {loading ? (
          <div className="text-center text-white font-medium mt-10">
            Carregando candidatos...
          </div>
        ) : candidatos.length === 0 ? (
          <div className="text-center text-white font-medium mt-10">
            Nenhum candidato inscrito nesta vaga.
          </div>
        ) : (
          <div className="space-y-8 mt-10">
            {candidatos.map((candidato, index) => (
              <div
                key={index}
                className="bg-white bg-opacity-90 rounded-2xl shadow-xl overflow-hidden border border-gray-200"
              >
                <div
                  className={`text-center text-white font-bold text-sm py-2 ${
                    candidato.status === "PENDENTE"
                      ? "bg-yellow-500"
                      : candidato.status === "ENTREVISTA AGENDADA"
                      ? "bg-blue-500"
                      : candidato.status === "FASE FINAL"
                      ? "bg-purple-600"
                      : candidato.status === "REPROVADA"
                      ? "bg-red-600"
                      : candidato.status === "CONTRATADO"
                      ? "bg-emerald-600"
                      : "bg-gray-400"
                  }`}
                >
                  {candidato.status}
                </div>

                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-800 mb-2">
                    {candidato.nomeCompleto}
                  </h3>
                  <p className="text-gray-700">
                    <strong>Email:</strong> {candidato.email}
                  </p>
                  <p className="text-gray-700">
                    <strong>Telefone:</strong> {candidato.telefone}
                  </p>
                  <p className="text-gray-700">
                    <strong>Data de Inscrição:</strong>{" "}
                    {new Date(candidato.dataInscricao).toLocaleString()}
                  </p>

                  <div className="mt-6 flex flex-wrap gap-4">
                    <button
                      onClick={() =>
                        navigate(`/curriculo/${candidato.idCandidato}`)
                      }
                      className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md transition-colors"
                    >
                      Visualizar Currículo
                    </button>

                    {candidato.status === "PENDENTE" && (
                      <button
                        onClick={() =>
                          navigate(`/entrevista/cadastrar/${candidato.id}`)
                        }
                        className="bg-indigo-600 hover:bg-indigo-800 text-white px-4 py-2 rounded-md transition"
                      >
                        Agendar Entrevista
                      </button>
                    )}

                    {candidato.status === "ENTREVISTA AGENDADA" &&
                      candidato.entrevistaIds.map((entrevistaId) => (
                        <button
                          key={entrevistaId}
                          onClick={() => handleCancelarEntrevista(entrevistaId)}
                          className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-md"
                        >
                          Cancelar Entrevista
                        </button>
                      ))}

                    <a
                      href={`https://wa.me/${candidato.telefone?.replace(
                        /\D/g,
                        ""
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-md text-center"
                    >
                      Entrar em Contato
                    </a>

                    {candidato.status !== "REPROVADA" &&
                      candidato.status !== "ENTREVISTA AGENDADA" && (
                        <button
                          onClick={() => handleEliminar(candidato.id)}
                          className="bg-red-600 hover:bg-red-800 text-white px-4 py-2 rounded-md"
                        >
                          Recusar Inscrição
                        </button>
                      )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default CandidatosPorVaga;
