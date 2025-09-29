import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getHeaders, getEmpresaIdFromToken, API_BASE_URL } from "../../services/apiConfig";
import PageTitle from "../geral/titulos/PageTitle";

const VagasEmpresa = () => {
  const [vagas, setVagas] = useState([]);
  const [loading, setLoading] = useState(true);
  const empresaId = getEmpresaIdFromToken();
  const navigate = useNavigate();

  useEffect(() => {
    const fetchVagas = async () => {
      try {
        const headers = await getHeaders();
        const response = await fetch(`${API_BASE_URL}/vagas/empresa/${empresaId}`, {
          method: "GET",
          headers,
        });

        if (!response.ok) throw new Error("Erro ao buscar vagas");

        const data = await response.json();
        setVagas(data);
      } catch (error) {
        console.error("Erro ao carregar vagas da empresa:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchVagas();
  }, [empresaId]);

  // Função para formatar data + hora
  const formatarDataHora = (dataString) => {
    const data = new Date(dataString);
    const dataFormatada = data.toLocaleDateString();
    const horaFormatada = data.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    return `${dataFormatada} ${horaFormatada}`;
  };

  return (
    <div
      className="relative min-h-screen py-16 px-6"
      style={{
        backgroundImage: "url('/images/fundogeral.png')",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* Overlay escuro */}
      <div className="absolute inset-0 bg-black opacity-60 z-0"></div>

      {/* Conteúdo */}
      <div className="relative z-10 max-w-6xl mx-auto">
        <div className="flex justify-between items-center mb-10">
          <h1 className="text-3xl font-bold text-white">🏢 Vagas da Sua Empresa</h1>
          <a
            href="/vaga/cadastrar"
            className="bg-green-600 hover:bg-green-700 text-white font-semibold py-2 px-6 rounded-full transition"
          >
            + Cadastrar Vaga
          </a>
        </div>

        {loading ? (
          <p className="text-white text-lg">Carregando vagas...</p>
        ) : vagas.length === 0 ? (
          <div className="mt-10 bg-yellow-100 border-l-4 border-yellow-500 text-yellow-700 p-6 rounded-md shadow-md max-w-3xl mx-auto">
            <p className="text-lg font-medium">Nenhuma vaga cadastrada.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {vagas.map((vaga) => {
              const isEncerrada = vaga.status?.toLowerCase() === "encerrada";

              return (
                <div
                  key={vaga.id}
                  className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-transform hover:scale-[1.01] flex flex-col"
                >
                  <div
                    className={`px-5 py-2 text-sm font-semibold uppercase tracking-wide ${
                      isEncerrada
                        ? "bg-red-100 text-red-700"
                        : "bg-green-100 text-green-700"
                    }`}
                  >
                    {vaga.status}
                  </div>

                  <div className="p-6 flex flex-col justify-between h-full">
                    <div>
                      <h2
                        onClick={() => navigate(`/vaga/${vaga.id}`)}
                        className={`text-xl font-semibold text-green-600 mb-1 cursor-pointer hover:underline ${
                          isEncerrada ? "text-red-600" : "text-gray-800"
                        }`}
                        title="Clique para ver detalhes"
                      >
                        {vaga.titulo}
                      </h2>
                      <p className="text-gray-700 mb-4">{vaga.descricao}</p>
                      <ul className="text-sm text-gray-600 space-y-1">
                        <li><strong>Tipo:</strong> {vaga.tipoVaga}</li>
                        <li><strong>Modalidade:</strong> {vaga.modalidadeVaga}</li>
                        <li><strong>Remuneração:</strong> R$ {vaga.remuneracao}</li>
                        <li><strong>Fases da seleção:</strong> {vaga.fasesSelecao.join(', ')}</li>
                        <li className="text-xs text-gray-500">
                          <strong>Inscrição:</strong>{" "}
                          {formatarDataHora(vaga.dataInicioInscricao)} -{" "}
                          {formatarDataHora(vaga.dataFinalInscricao)}
                        </li>
                      </ul>
                    </div>

                    {!isEncerrada && (
                      <div className="mt-6 flex flex-wrap gap-3">
                        <button
                          onClick={() => navigate(`/vaga/${vaga.id}/candidatos`)}
                          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded transition"
                        >
                          Ver Inscritos
                        </button>
                        <button
                          onClick={() => navigate(`/entrevista/vaga/${vaga.id}`)}
                          className="bg-yellow-600 hover:bg-yellow-700 text-white px-4 py-2 rounded transition"
                        >
                          Entrevistas
                        </button>
                        <button
                          onClick={() => navigate(`/fase-final/vaga/${vaga.id}`)}
                          className="bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded transition"
                        >
                          Fase Final
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default VagasEmpresa;
