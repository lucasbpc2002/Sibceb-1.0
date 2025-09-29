import { useState } from "react";
import { cadastrarEntrevista } from "../../services/entrevistaService";
import { useParams, useNavigate } from "react-router-dom"; // importado aqui

export default function EntrevistaForm() {
  const { inscricaoId } = useParams();
  const navigate = useNavigate(); // inicializado aqui

  const [dataHora, setDataHora] = useState("");
  const [tipoEntrevista, setTipoEntrevista] = useState("");
  const [local, setLocal] = useState("");
  const [observacoes, setObservacoes] = useState("");
  const [mensagemSucesso, setMensagemSucesso] = useState(false);

  const formatDataHora = (dt) => {
    return dt.length === 16 ? dt + ":00" : dt;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!tipoEntrevista) {
      alert("Selecione o tipo de entrevista.");
      return;
    }

    const entrevista = {
      inscricaoId: Number(inscricaoId),
      dataHora: formatDataHora(dataHora),
      tipoEntrevista,
      local,
      observacoes,
    };

    try {
      await cadastrarEntrevista(entrevista);
      setMensagemSucesso(true);

      // Limpa os campos
      setDataHora("");
      setTipoEntrevista("");
      setLocal("");
      setObservacoes("");

      // Espera 3s e volta à página anterior
      setTimeout(() => {
        setMensagemSucesso(false);
        navigate(-1); // retorna uma página
      }, 3000);
    } catch (error) {
      console.error(error);
      alert("Erro ao cadastrar entrevista.");
    }
  };

  return (
    <div
      className="relative min-h-screen bg-cover bg-center py-12 px-4"
      style={{ backgroundImage: "url('/images/fundogeral.png')" }}
    >
      <div className="absolute inset-0 bg-black opacity-60 z-0"></div>

      <div className="relative z-10 max-w-xl mx-auto bg-white bg-opacity-90 p-8 rounded-2xl shadow-xl">
        <h1 className="text-2xl font-bold text-center text-gray-800 mb-4">
          📅 Agendar Entrevista
        </h1>

        <p className="text-sm text-gray-600 text-center mb-6">
          Campos com <span className="text-red-600 font-bold">*</span> são obrigatórios.
        </p>

        {mensagemSucesso && (
          <div className="mb-6 bg-green-100 border-l-4 border-green-500 text-green-700 p-6 rounded-md shadow-md text-center">
            <p className="text-lg font-medium">Entrevista cadastrada com sucesso!</p>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          <p className="text-sm text-gray-600 mb-2">
            <strong>Inscrição nº:</strong> {inscricaoId}
          </p>

          <div>
            <label htmlFor="dataHora" className="block text-sm font-medium text-gray-700">
              Data e Hora <span className="text-red-600">*</span>
            </label>
            <input
              type="datetime-local"
              id="dataHora"
              value={dataHora}
              onChange={(e) => setDataHora(e.target.value)}
              required
              className="mt-1 w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">
              Tipo de Entrevista <span className="text-red-600">*</span>
            </label>
            <div className="flex items-center space-x-6 mt-2">
              <label className="inline-flex items-center">
                <input
                  type="radio"
                  name="tipoEntrevista"
                  value="presencial"
                  checked={tipoEntrevista === "presencial"}
                  onChange={() => setTipoEntrevista("presencial")}
                  required
                  aria-required="true"
                  className="form-radio text-blue-600"
                />
                <span className="ml-2 text-gray-700">Presencial</span>
              </label>
              <label className="inline-flex items-center">
                <input
                  type="radio"
                  name="tipoEntrevista"
                  value="meet"
                  checked={tipoEntrevista === "meet"}
                  onChange={() => setTipoEntrevista("meet")}
                  required
                  aria-required="true"
                  className="form-radio text-blue-600"
                />
                <span className="ml-2 text-gray-700">Meet</span>
              </label>
            </div>
          </div>

          <div>
            <label htmlFor="local" className="block text-sm font-medium text-gray-700">
              Local ou Link <span className="text-red-600">*</span>
            </label>
            <input
              type="text"
              id="local"
              value={local}
              onChange={(e) => setLocal(e.target.value)}
              required
              className="mt-1 w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
            />
          </div>

          <div>
            <label htmlFor="observacoes" className="block text-sm font-medium text-gray-700">
              Observações
            </label>
            <textarea
              id="observacoes"
              value={observacoes}
              onChange={(e) => setObservacoes(e.target.value)}
              className="mt-1 w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
              rows={4}
            />
          </div>

          <button
            type="submit"
            className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-2 px-4 rounded-md transition duration-300"
          >
            Cadastrar Entrevista
          </button>
        </form>
      </div>
    </div>
  );
}
