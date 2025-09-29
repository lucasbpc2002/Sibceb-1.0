import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getHeaders, API_BASE_URL } from "../../services/apiConfig";
import PageTitle from "../geral/titulos/PageTitle";

const CadastrarFaseFinalVaga = () => {
  const { vagaId } = useParams();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    titulo: "",
    descricao: "",
    dataInicio: "",
    dataFim: "",
    local: "",
    obs: ""
  });

  const [loading, setLoading] = useState(false);
  const [mensagem, setMensagem] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMensagem("");
    setLoading(true);

    const payload = {
      titulo: form.titulo,
      descricao: form.descricao,
      dataInicio: form.dataInicio,
      dataFim: form.dataFim,
      local: form.local,
      obs: form.obs,
      vagaId: parseInt(vagaId)
    };

    try {
      const headers = await getHeaders();
      headers["Content-Type"] = "application/json";

      const response = await fetch(`${API_BASE_URL}/fase-final`, {
        method: "POST",
        headers,
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        const text = await response.text();
        console.error("Erro:", text);
        throw new Error("Erro ao cadastrar fase final");
      }

      setMensagem("✅ Fase final cadastrada com sucesso!");
      setTimeout(() => navigate(`/fase-final/vaga/${vagaId}`), 2000);
    } catch (error) {
      console.error(error);
      setMensagem("❌ Erro ao cadastrar fase final.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="relative min-h-screen bg-cover bg-center px-4 py-10"
      style={{ backgroundImage: "url('/images/fundogeral.png')" }}
    >
      <div className="absolute inset-0 bg-black opacity-60 z-0" />
      <div className="relative z-10 max-w-3xl mx-auto">

        <form
          onSubmit={handleSubmit}
          className="bg-white bg-opacity-90 p-8 rounded-2xl shadow-xl space-y-6 border border-gray-300"
        >
          <h2 className="text-3xl font-bold mb-2 text-center text-gray-800">
            <PageTitle>📝 Cadastrar Fase Final da Vaga #{vagaId}</PageTitle>
          </h2>

          <p className="text-sm text-center text-gray-600 mb-6">
            Campos com <span className="text-red-600 font-bold">*</span> são obrigatórios.
          </p>

          <div>
            <label className="block text-gray-800 font-semibold mb-1">
              Título da Fase <span className="text-red-600">*</span>
            </label>
            <input
              type="text"
              name="titulo"
              value={form.titulo}
              onChange={handleChange}
              required
              placeholder="Ex: Entrevista Técnica"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block text-gray-800 font-semibold mb-1">
              Descrição <span className="text-red-600">*</span>
            </label>
            <textarea
              name="descricao"
              value={form.descricao}
              onChange={handleChange}
              rows={4}
              required
              placeholder="Descreva o objetivo da fase final."
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-gray-800 font-semibold mb-1">
                Data de Início <span className="text-red-600">*</span>
              </label>
              <input
                type="datetime-local"
                name="dataInicio"
                value={form.dataInicio}
                onChange={handleChange}
                required
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div>
              <label className="block text-gray-800 font-semibold mb-1">
                Data de Fim <span className="text-red-600">*</span>
              </label>
              <input
                type="datetime-local"
                name="dataFim"
                value={form.dataFim}
                onChange={handleChange}
                required
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>

          <div>
            <label className="block text-gray-800 font-semibold mb-1">Local</label>
            <textarea
              name="local"
              value={form.local}
              onChange={handleChange}
              placeholder="Informe o local da fase final."
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block text-gray-800 font-semibold mb-1">Observações</label>
            <textarea
              name="obs"
              value={form.obs}
              onChange={handleChange}
              placeholder="Observações adicionais"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div className="flex justify-end gap-4 mt-6">
            <button
              type="button"
              onClick={() => navigate(-1)}
              className="bg-gray-200 hover:bg-gray-300 text-gray-800 px-6 py-2 rounded-lg font-medium transition"
            >
              Cancelar
            </button>
            <button
              type="submit"
              disabled={loading}
              className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-lg font-semibold transition"
            >
              {loading ? "Salvando..." : "Salvar Fase Final"}
            </button>
          </div>

          {mensagem && (
            <p className="mt-4 text-center font-semibold text-blue-600">{mensagem}</p>
          )}
        </form>
      </div>
    </div>
  );
};

export default CadastrarFaseFinalVaga;
