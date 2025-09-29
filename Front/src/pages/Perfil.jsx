import React, { useEffect, useState } from "react";
import { PerfilService } from "../services/perfilService";
import userPlaceholder from "../assets/images/user.png";

const Perfil = () => {
  const [perfil, setPerfil] = useState(null);
  const [formData, setFormData] = useState({});
  const [erro, setErro] = useState(null);
  const [arquivo, setArquivo] = useState(null);
  const [uploadStatus, setUploadStatus] = useState(null);
  const [editMode, setEditMode] = useState(false);
  const [modalSenhaAberto, setModalSenhaAberto] = useState(false);
  const [senhaAtual, setSenhaAtual] = useState("");
  const [novaSenha, setNovaSenha] = useState("");
  const [confirmarNovaSenha, setConfirmarNovaSenha] = useState("");
  const [erroSenha, setErroSenha] = useState(null);

  const fetchPerfil = async () => {
    try {
      const data = await PerfilService.buscarPerfil();
      setPerfil(data);
      setFormData(data);
    } catch (error) {
      setErro(error.message);
    }
  };

  useEffect(() => {
    fetchPerfil();
  }, []);

  const maskCPF = (value) => {
    return value
      .replace(/\D/g, "")
      .replace(/(\d{3})(\d)/, "$1.$2")
      .replace(/(\d{3})(\d)/, "$1.$2")
      .replace(/(\d{3})(\d{1,2})$/, "$1-$2")
      .slice(0, 14);
  };

  const maskTelefone = (value) => {
    return value
      .replace(/\D/g, "")
      .replace(/(\d{2})(\d)/, "($1) $2")
      .replace(/(\d{5})(\d)/, "$1-$2")
      .replace(/(-\d{4})\d+?$/, "$1")
      .slice(0, 15);
  };

  const maskCEP = (value) => {
    return value
      .replace(/\D/g, "")
      .replace(/(\d{5})(\d)/, "$1-$2")
      .replace(/(-\d{3})\d+?$/, "$1")
      .slice(0, 9);
  };

  const maskCNPJ = (value) => {
    return value
      .replace(/\D/g, "")
      .replace(/^(\d{2})(\d)/, "$1.$2")
      .replace(/^(\d{2})\.(\d{3})(\d)/, "$1.$2.$3")
      .replace(/\.(\d{3})(\d)/, ".$1/$2")
      .replace(/(\d{4})(\d)/, "$1-$2")
      .slice(0, 18);
  };

  const handleUpload = async () => {
    if (!arquivo) return;
    try {
      await PerfilService.atualizarFoto(arquivo);
      setUploadStatus("Foto enviada com sucesso!");
      setArquivo(null);
      fetchPerfil();
    } catch (error) {
      setUploadStatus("Erro ao enviar a foto.");
    }
  };

  const handleAtualizarSenha = async () => {
    if (novaSenha !== confirmarNovaSenha) {
      setErroSenha("As novas senhas não coincidem.");
      return;
    }
    try {
      await PerfilService.atualizarSenha(senhaAtual, novaSenha);
      alert("Senha atualizada com sucesso!");
      setModalSenhaAberto(false);
      setSenhaAtual("");
      setNovaSenha("");
      setConfirmarNovaSenha("");
      setErroSenha(null);
    } catch (error) {
      setErroSenha(error.message);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    let masked = value;

    if (name.toLowerCase().includes("cpf")) masked = maskCPF(value);
    else if (name.toLowerCase().includes("telefone")) masked = maskTelefone(value);
    else if (name.toLowerCase().includes("cep")) masked = maskCEP(value);
    else if (name.toLowerCase().includes("cnpj")) masked = maskCNPJ(value);

    setFormData((prev) => ({
      ...prev,
      [name]: masked,
    }));
  };

  const handleSave = async () => {
    try {
      await PerfilService.atualizarPerfil(formData);
      alert("Perfil atualizado com sucesso!");
      setEditMode(false);
      fetchPerfil();
    } catch (error) {
      alert(error.message);
    }
  };

  if (erro)
    return <div className="text-red-600 text-center mt-6">{erro}</div>;
  if (!perfil)
    return <div className="text-center mt-6 text-gray-700">Carregando perfil...</div>;

  return (
    <div
      className="relative min-h-screen flex items-center justify-center px-4"
      style={{
        backgroundImage: "url('/images/fundogeral.png')",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="absolute inset-0 bg-black opacity-60 z-0"></div>

      {!modalSenhaAberto && (
        <div className="relative z-10 max-w-5xl mx-auto p-6 bg-white rounded-lg shadow-md mt-8 w-full">
          <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center">👤Meu Perfil</h2>

          <div className="flex flex-col items-center mb-8">
            <img
              src={
                arquivo
                  ? URL.createObjectURL(arquivo)
                  : perfil.foto || perfil.logo
                  ? `http://localhost:8080${perfil.foto || perfil.logo}`
                  : userPlaceholder
              }
              onError={(e) => {
                e.target.onerror = null;
                e.target.src = userPlaceholder;
              }}
              alt="Foto de perfil"
              className="w-32 h-32 rounded-full object-cover shadow-lg border-4 border-green-500"
            />

            <label className="block text-gray-700 font-medium my-2">Trocar foto:</label>

            <label
              htmlFor="fileInput"
              className="cursor-pointer bg-blue-600 text-white px-5 py-2 rounded hover:bg-blue-700 transition mb-3 inline-block"
            >
              Escolher arquivo
            </label>
            <input
              id="fileInput"
              type="file"
              accept="image/*"
              onChange={(e) => setArquivo(e.target.files[0])}
              className="hidden"
            />

            <button
              onClick={handleUpload}
              disabled={!arquivo}
              className={`px-5 py-2 rounded font-semibold text-white transition-colors duration-300 ${
                arquivo ? "bg-blue-600 hover:bg-blue-700" : "bg-green-600 cursor-not-allowed"
              }`}
            >
              {uploadStatus ? uploadStatus : "Enviar nova foto"}
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {Object.entries(formData)
              .filter(([key]) => !key.toLowerCase().includes("id"))
              .map(([key, value]) => (
                <div key={key} className="flex flex-col">
                  <label className="text-sm text-gray-400 uppercase tracking-wider mb-1">
                    {key.replace(/([A-Z])/g, " $1")}
                  </label>
                  {editMode ? (
                    <input
                      type="text"
                      name={key}
                      value={value || ""}
                      onChange={handleChange}
                      className="border border-gray-600 bg-gray-800 text-white rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  ) : (
                    <span className="text-md font-semibold text-gray-900">
                      {value ? value : "—"}
                    </span>
                  )}
                </div>
              ))}
          </div>

          <div className="flex justify-end gap-4 mt-10">
            {editMode ? (
              <>
                <button
                  onClick={handleSave}
                  className="bg-green-600 text-white px-6 py-2 rounded shadow hover:bg-green-700 transition"
                >
                  Salvar
                </button>
                <button
                  onClick={() => {
                    setEditMode(false);
                    setFormData(perfil);
                  }}
                  className="bg-gray-400 text-white px-6 py-2 rounded shadow hover:bg-gray-500 transition"
                >
                  Cancelar
                </button>
              </>
            ) : (
              <>
                <button
                  onClick={() => setEditMode(true)}
                  className="bg-yellow-600 text-white px-6 py-2 rounded shadow hover:bg-yellow-700 transition"
                >
                  Editar Perfil
                </button>
                <button
                  onClick={() => setModalSenhaAberto(true)}
                  className="px-6 py-2 rounded border border-blue-600 text-blue-600 hover:bg-blue-100 transition"
                >
                  Alterar Senha
                </button>
              </>
            )}
          </div>
        </div>
      )}

      {modalSenhaAberto && (
        <div className="relative z-10 max-w-md w-full bg-white rounded-lg shadow-lg p-6">
          <h3 className="text-xl font-bold mb-6 text-center text-gray-800">
            Alterar Senha
          </h3>

          <input
            type="password"
            placeholder="Senha atual"
            value={senhaAtual}
            onChange={(e) => setSenhaAtual(e.target.value)}
            className="w-full mb-4 px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
          />

          <input
            type="password"
            placeholder="Nova senha"
            value={novaSenha}
            onChange={(e) => setNovaSenha(e.target.value)}
            className="w-full mb-4 px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
          />

          <input
            type="password"
            placeholder="Confirmar nova senha"
            value={confirmarNovaSenha}
            onChange={(e) => setConfirmarNovaSenha(e.target.value)}
            className="w-full mb-4 px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
          />

          {erroSenha && (
            <p className="text-red-600 mb-4 text-center">{erroSenha}</p>
          )}

          <div className="flex justify-between">
            <button
              onClick={handleAtualizarSenha}
              className="bg-green-600 text-white px-5 py-2 rounded hover:bg-green-700 transition"
            >
              Atualizar
            </button>
            <button
              onClick={() => {
                setModalSenhaAberto(false);
                setSenhaAtual("");
                setNovaSenha("");
                setConfirmarNovaSenha("");
                setErroSenha(null);
              }}
              className="bg-red-500 text-white px-5 py-2 rounded hover:bg-red-600 transition"
            >
              Cancelar
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Perfil;
