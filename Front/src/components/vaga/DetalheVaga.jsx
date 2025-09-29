import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";

const departamentosMap = {
  TECNOLOGIADAINFORMACAO: "Tecnologia da Informação (TI)",
  ENGENHARIAS: "Engenharias",
  CIENCIASDASAUDE: "Ciências da Saúde",
  ADMINISTRACAOENEGOCIOS: "Administração e Negócios",
  DIREITO: "Direito",
  COMUNICACAOEMARKETING: "Comunicação e Marketing",
  EDUCACAO: "Educação",
  ARQUITETURAEURBANISMO: "Arquitetura e Urbanismo",
  DESIGNEARTESVISUAIS: "Design e Artes Visuais",
  CONTABILIDADEEFINANCAS: "Contabilidade e Finanças",
  LOGISTICAEPRODUCAO: "Logística e Produção",
  RECURSOSHUMANOS: "Recursos Humanos",
  PSICOLOGIA: "Psicologia",
  MEIOAMBIENTEESUSTENTABILIDADE: "Meio Ambiente e Sustentabilidade",
  AGRONEGOCIOECIENCIASAGRARIAS: "Agronegócio e Ciências Agrárias",
};

const formatarDepartamento = (codigo) => {
  return departamentosMap[codigo] || "Departamento não informado";
};

const DetalheVaga = () => {
  const { vagaId } = useParams();
  const [vaga, setVaga] = useState(null);
  const [erro, setErro] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      setErro("Você não está autenticado. Por favor, faça login.");
      setLoading(false);
      return;
    }

    axios
      .get(`http://localhost:8080/vagas/${vagaId}`, {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((response) => {
        setVaga(response.data);
        setLoading(false);
      })
      .catch((error) => {
        if (error.response) {
          if (error.response.status === 401) {
            setErro("Não autorizado. Token inválido ou expirado.");
          } else {
            setErro("Erro ao carregar a vaga. Tente novamente mais tarde.");
          }
        } else if (error.request) {
          setErro("Servidor não respondeu. Tente novamente mais tarde.");
        } else {
          setErro("Erro na requisição. Tente novamente.");
        }
        setLoading(false);
      });
  }, [vagaId]);

  if (loading)
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-100">
        <div className="text-gray-600 text-xl font-medium animate-pulse">
          Carregando vaga...
        </div>
      </div>
    );

  if (erro)
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-100 px-4">
        <div className="bg-red-100 border border-red-400 text-red-700 px-6 py-4 rounded-md max-w-md text-center shadow-md">
          <svg
            className="mx-auto mb-2 h-8 w-8 text-red-600"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
            />
          </svg>
          {erro}
        </div>
      </div>
    );

  return (
    <div
      className="relative min-h-screen flex items-center justify-center px-4 py-12 bg-gray-50"
      style={{
        backgroundImage: "url('/images/fundogeral.png')",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="absolute inset-0 bg-black opacity-40 z-0"></div>

      <div className="relative z-10 max-w-4xl w-full bg-white bg-opacity-90 p-10 rounded-xl shadow-xl flex flex-col gap-10">
        <h1 className="text-4xl font-extrabold text-gray-900 text-center">
          {vaga.titulo}
        </h1>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 text-gray-800 text-lg leading-relaxed">
          <div className="space-y-4">
            <div>
              <h3 className="font-semibold text-green-600">Departamento:</h3>
              <p className="break-words">{formatarDepartamento(vaga.departamento)}</p>
            </div>
            <div>
              <h3 className="font-semibold text-green-600">Tipo:</h3>
              <p className="break-words">{vaga.tipoVaga}</p>
            </div>
            <div>
              <h3 className="font-semibold text-green-600">Remuneração:</h3>
              <p>R$ {vaga.remuneracao.toFixed(2)}</p>
            </div>
            <div>
              <h3 className="font-semibold text-green-600">Local:</h3>
              <p className="break-words">{vaga.local || "Não informado"}</p>
            </div>
            <div>
              <h3 className="font-semibold text-green-600">Fases de Seleção:</h3>
              {vaga.fasesSelecao && vaga.fasesSelecao.length > 0 ? (
                <ul className="list-disc list-inside text-gray-700 space-y-1 max-h-40 overflow-y-auto break-words">
                  {vaga.fasesSelecao.map((fase, idx) => (
                    <li key={idx}>{fase}</li>
                  ))}
                </ul>
              ) : (
                <p>Não informadas</p>
              )}
            </div>
          </div>

          <div className="space-y-4">
            <div>
              <h3 className="font-semibold text-green-600">Modalidade:</h3>
              <p className="break-words">{vaga.modalidadeVaga}</p>
            </div>
            <div>
              <h3 className="font-semibold text-green-600">Status:</h3>
              <p className="break-words">{vaga.status}</p>
            </div>
            <div>
              <h3 className="font-semibold text-green-600">Período de Inscrição:</h3>
              <p>
                {new Date(vaga.dataInicioInscricao).toLocaleDateString()}{" "}
                {new Date(vaga.dataInicioInscricao).toLocaleTimeString([], {
                  hour: "2-digit",
                  minute: "2-digit",
                })}{" "}
                até{" "}
                {new Date(vaga.dataFinalInscricao).toLocaleDateString()}{" "}
                {new Date(vaga.dataFinalInscricao).toLocaleTimeString([], {
                  hour: "2-digit",
                  minute: "2-digit",
                })}
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-green-600">Empresa:</h3>
              <p className="break-words">{vaga.empresaNome || "Empresa não informada"}</p>
            </div>

            <div>
              <h3 className="font-semibold text-green-600">Benefícios:</h3>
              {vaga.beneficios && vaga.beneficios.trim() !== "" ? (
                <ul className="list-disc list-inside text-gray-700 space-y-1 max-h-40 overflow-y-auto break-words">
                  {vaga.beneficios
                    .split(",")
                    .map((beneficio) => beneficio.trim())
                    .filter((b) => b.length > 0)
                    .map((beneficio, idx) => (
                      <li key={idx}>{beneficio}</li>
                    ))}
                </ul>
              ) : (
                <p>Não informados</p>
              )}
            </div>
          </div>
        </div>

        <div className="pt-6 border-t border-gray-300 text-gray-800">
          <h2 className="font-semibold text-2xl text-green-700 mb-2">Descrição da Vaga</h2>
          <p className="text-lg leading-relaxed break-words max-h-48 overflow-y-auto">
            {vaga.descricao}
          </p>
        </div>
      </div>
    </div>
  );
};

export default DetalheVaga;
