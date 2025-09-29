import React, { useEffect, useState } from "react";
import { API_BASE_URL, getEmpresaIdFromToken, getHeaders } from "../../services/apiConfig";

// Modal de confirmação
const ModalConfirmacao = ({ visible, onConfirm, onCancel, candidatoNome }) => {
  if (!visible) return null;

  return (
    <div className="fixed inset-0 z-30 flex items-center justify-center">
      <div className="absolute inset-0 bg-black opacity-50"></div>
      <div className="relative z-40 bg-white p-6 rounded-lg shadow-xl max-w-sm w-full border border-gray-200">
        <h3 className="text-lg font-semibold mb-4">Confirmar finalização</h3>
        <p className="mb-6">
          Tem certeza que deseja <strong>finalizar o contrato de {candidatoNome}</strong>?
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

const ListarContratacoes = () => {
  const [contratacoes, setContratacoes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalVisivel, setModalVisivel] = useState(false);
  const [contratoSelecionado, setContratoSelecionado] = useState(null);
  const [mensagemSucesso, setMensagemSucesso] = useState(false);

  const fetchContratacoes = async () => {
    setLoading(true);
    try {
      const headers = await getHeaders();
      const empresaId = getEmpresaIdFromToken();
      const response = await fetch(`${API_BASE_URL}/contratacao/empresa/${empresaId}`, {
        method: "GET",
        headers,
      });

      if (!response.ok) throw new Error("Erro ao buscar contratações");

      const data = await response.json();
      setContratacoes(data);
    } catch (error) {
      console.error("Erro ao carregar contratações:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchContratacoes();
  }, []);

  const abrirModalFinalizar = (contrato) => {
    setContratoSelecionado(contrato);
    setModalVisivel(true);
  };

  const fecharModal = () => {
    setModalVisivel(false);
    setContratoSelecionado(null);
  };

  const confirmarFinalizacao = async () => {
    if (!contratoSelecionado) return;

    try {
      const headers = await getHeaders();
      const response = await fetch(`${API_BASE_URL}/contratacao/finalizar/${contratoSelecionado.contratacaoId}`, {
        method: "POST",
        headers,
      });

      if (!response.ok) throw new Error("Erro ao finalizar contrato");

      setMensagemSucesso(true);       // exibe a mensagem de sucesso
      fetchContratacoes();            // recarrega a lista

      // Oculta mensagem depois de 3 segundos
      setTimeout(() => setMensagemSucesso(false), 3000);

    } catch (error) {
      console.error("Erro ao finalizar contrato:", error);
      alert("Erro ao finalizar contrato.");
    } finally {
      fecharModal();
    }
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
        <div className="mb-10">
          <h1 className="text-3xl font-bold text-white">📄 Contratações Realizadas</h1>
        </div>

        {/* Mensagem de sucesso */}
        {mensagemSucesso && (
          <div className="mb-6 bg-green-100 border-l-4 border-green-500 text-green-700 p-6 rounded-md shadow-md max-w-3xl mx-auto text-center font-medium text-lg">
            Contrato finalizado com sucesso!
          </div>
        )}

        {loading ? (
          <p className="text-white text-lg">Carregando contratações...</p>
        ) : contratacoes.length === 0 ? (
          <div className="mt-10 bg-yellow-100 border-l-4 border-yellow-500 text-yellow-700 p-6 rounded-md shadow-md max-w-3xl mx-auto">
            <p className="text-lg font-medium">Nenhuma contratação encontrada.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {contratacoes.map((c) => (
              <div
                key={c.contratacaoId}
                className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-transform hover:scale-[1.01] flex flex-col"
              >
                <div className="bg-green-100 px-5 py-2 text-sm font-semibold text-green-700 uppercase tracking-wide">
                  {c.tituloVaga}
                </div>

                <div className="p-6 flex flex-col justify-between h-full">
                  <div>
                    <h2 className="text-xl font-bold text-green-800 mb-1">{c.nomeCandidato}</h2>
                    <p className="text-sm text-gray-700 mb-3">
                      Curso: {c.cursoCandidato} | Matrícula: {c.matriculaCandidato}
                    </p>
                    <ul className="text-sm text-gray-600 space-y-1 mb-4">
                      <li><strong>Modalidade:</strong> {c.modalidadeVaga}</li>
                      <li><strong>Tipo:</strong> {c.tipoVaga}</li>
                      <li><strong>Departamento:</strong> {c.departamentoVaga}</li>
                      <li><strong>Empresa:</strong> {c.nomeEmpresa}</li>
                      <li><strong>Data da contratação:</strong> {new Date(c.dataContratacao).toLocaleDateString()}</li>
                      <li><strong>Remuneração:</strong> R$ {c.remuneracao}</li>
                      <li><strong>Benefícios:</strong> R$ {c.beneficios}</li>
                    </ul>

                    <button
                      onClick={() => abrirModalFinalizar(c)}
                      className="bg-red-600 hover:bg-red-700 text-white py-2 px-4 rounded-xl shadow-md transition"
                    >
                      Finalizar Contrato
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Modal de confirmação */}
      <ModalConfirmacao
        visible={modalVisivel}
        candidatoNome={contratoSelecionado?.nomeCandidato}
        onConfirm={confirmarFinalizacao}
        onCancel={fecharModal}
      />
    </div>
  );
};

export default ListarContratacoes;
