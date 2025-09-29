import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getHeaders, getEmpresaIdFromToken, API_BASE_URL } from "../../services/apiConfig";
import PageTitle from "../geral/titulos/PageTitle";

const EntrevistasNaoConcluidas = () => {
  const [vagas, setVagas] = useState([]);
  const [entrevistas, setEntrevistas] = useState([]);
  const [loading, setLoading] = useState(true);
  const empresaId = getEmpresaIdFromToken();
  const navigate = useNavigate();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const headers = await getHeaders();

        const [vagasRes, entrevistasRes] = await Promise.all([
          fetch(`${API_BASE_URL}/vagas/empresa/${empresaId}`, { headers }),
          fetch(`${API_BASE_URL}/entrevista/nao-concluidas`, { headers }),
        ]);

        if (!vagasRes.ok || !entrevistasRes.ok) throw new Error("Erro ao carregar dados");

        const vagasData = await vagasRes.json();
        const entrevistasData = await entrevistasRes.json();

        setVagas(vagasData);
        setEntrevistas(entrevistasData);
      } catch (error) {
        console.error("Erro ao carregar entrevistas não concluídas:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [empresaId]);

  const getEntrevistasDaVaga = (vagaId) => {
    return entrevistas.filter((e) => e.vagaId === vagaId);
  };

  const temEntrevistasAssociadas = vagas.some((vaga) =>
    entrevistas.some((entrevista) => entrevista.vagaId === vaga.id)
  );

  return (
    <div
      className="relative min-h-screen bg-cover bg-center px-6 py-10"
      style={{ backgroundImage: "url('/images/fundogeral.png')" }}
    >
      <div className="absolute inset-0 bg-black opacity-60 z-0" />
      <div className="relative z-10 max-w-7xl mx-auto">
        <PageTitle>
          <h1 className="text-3xl font-bold text-white ml-5 break-words">
            🗓️ Entrevistas Agendadas Não Concluídas
          </h1>
        </PageTitle>

        {loading ? (
          <p className="text-white text-lg mt-8">Carregando entrevistas...</p>
        ) : !temEntrevistasAssociadas ? (
          <div className="mt-10 bg-yellow-100 border-l-4 border-yellow-500 text-yellow-700 p-6 rounded-md shadow-md max-w-3xl mx-auto">
            <p className="text-lg font-medium break-words">
              Nenhuma entrevista cadastrada no momento.
            </p>
          </div>
        ) : (
          vagas.map((vaga) => {
            const entrevistasDaVaga = getEntrevistasDaVaga(vaga.id);
            if (entrevistasDaVaga.length === 0) return null;

            return (
              <div
                key={vaga.id}
                className="mb-10 bg-white bg-opacity-90 rounded-2xl shadow-lg p-6 border border-gray-300"
              >
                <h2 className="text-2xl font-semibold text-gray-800 mb-6 border-b pb-2 break-words">
                  📌 {vaga.titulo}
                </h2>

                <div className="grid gap-4">
                  {entrevistasDaVaga.map((entrevista) => (
                    <div
                      key={entrevista.id}
                      className="bg-gray-100 rounded-xl p-4 shadow-inner border border-gray-200 break-words"
                    >
                      <p className="text-sm text-gray-700 break-words">
                        <span className="font-semibold">Candidato:</span>{" "}
                        {entrevista.candidatoNome}
                      </p>
                      <p className="text-sm text-gray-700 break-words">
                        <span className="font-semibold">Data/Hora:</span>{" "}
                        {new Date(entrevista.dataHora).toLocaleString()}
                      </p>
                      <p className="text-sm text-gray-700 break-words">
                        <span className="font-semibold">Tipo:</span>{" "}
                        {entrevista.tipoEntrevista}
                      </p>
                      <p className="text-sm text-gray-700 break-words">
                        <span className="font-semibold">Local:</span> {entrevista.local}
                      </p>
                      {entrevista.observacoes && (
                        <p className="text-sm text-gray-700 break-words max-h-32 overflow-y-auto">
                          <span className="font-semibold">Observações:</span>{" "}
                          {entrevista.observacoes}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};

export default EntrevistasNaoConcluidas;
