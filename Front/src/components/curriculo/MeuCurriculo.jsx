import React, { useEffect, useState } from "react";
import { curriculoService } from "../../services/curriculoService";
import { API_BASE_URL } from "../../services/apiConfig";

const Curriculo = () => {
  const [curriculoUrl, setCurriculoUrl] = useState(null);
  const [arquivo, setArquivo] = useState(null);
  const [uploadStatus, setUploadStatus] = useState("");
  const [loading, setLoading] = useState(false);
  const [erro, setErro] = useState("");

  useEffect(() => {
    (async () => {
      try {
        const perfil = await curriculoService.buscarCurriculo();
        if (perfil.curriculo) {
          setCurriculoUrl(`${API_BASE_URL}${perfil.curriculo}`);
        }
      } catch (err) {
        console.error("Erro ao buscar currículo:", err);
        setErro("Erro ao buscar currículo.");
      }
    })();
  }, []);

  const handleFileChange = (e) => {
    setArquivo(e.target.files[0]);
    setUploadStatus("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!arquivo) {
      setUploadStatus("Selecione um PDF antes de enviar.");
      return;
    }
    setLoading(true);
    try {
      await curriculoService.atualizarCurriculo(arquivo);
      setUploadStatus("Currículo enviado com sucesso!");
      const perfil = await curriculoService.buscarCurriculo();
      setCurriculoUrl(`${API_BASE_URL}${perfil.curriculo}`);
      setArquivo(null);
    } catch {
      setUploadStatus("Erro ao enviar o currículo.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="relative min-h-screen flex items-center justify-center px-4"
      style={{
        backgroundImage: "url('/images/fundogeral.png')",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* Overlay escuro */}
      <div className="absolute inset-0 bg-black opacity-60 z-0"></div>

      {/* Conteúdo do currículo */}
      <div className="relative z-10 max-w-3xl mx-auto mt-12 p-8 bg-white rounded-xl shadow-lg border border-gray-200 w-full">
        <h1 className="text-3xl font-extrabold text-gray-900 mb-6 text-center">
        📑Meu Currículo (PDF)
        </h1>

        {curriculoUrl && (
          <a
            href={curriculoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="block w-full text-center mb-8 px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg shadow-md hover:bg-blue-700 transition duration-300"
          >
            Abrir Currículo Atual
          </a>
        )}

        <form
          onSubmit={handleSubmit}
          className="flex flex-col md:flex-row items-center gap-4"
        >
          <label
            htmlFor="fileInput"
            className="cursor-pointer flex items-center justify-center px-6 py-3 border-2 border-dashed border-gray-300 rounded-lg text-gray-600 hover:border-blue-500 hover:text-blue-600 transition duration-300 w-full md:w-129"
          >
            {arquivo ? arquivo.name : "Escolha o arquivo PDF"}
            <input
              id="fileInput"
              type="file"
              accept="application/pdf"
              onChange={handleFileChange}
              className="hidden"
            />
          </label>

          <button
            type="submit"
            disabled={loading}
            className={`w-full md:w-auto px-6 py-3 rounded-lg text-white font-semibold shadow-md transition duration-300 ${
              loading
                ? "bg-gray-400 cursor-not-allowed"
                : "bg-green-600 hover:bg-green-700"
            }`}
          >
            {loading ? "Enviando..." : "Enviar Novo PDF"}
          </button>
        </form>

        {uploadStatus && (
          <p
            className={`mt-6 text-center font-medium ${
              uploadStatus.includes("Erro")
                ? "text-red-600"
                : "text-green-600"
            }`}
          >
            {uploadStatus}
          </p>
        )}

        {erro && (
          <p className="mt-4 text-center text-red-600 font-semibold">{erro}</p>
        )}
      </div>
    </div>
  );
};

export default Curriculo;
