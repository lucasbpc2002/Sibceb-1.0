import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { getCandidatoById } from '../../services/candidatoService';
import { API_BASE_URL } from '../../services/apiConfig';
import PageTitle from '../geral/titulos/PageTitle';
import userPlaceholder from "../../assets/images/user.png";

const CurriculoCompleto = () => {
  const { candidatoId } = useParams();
  const [candidato, setCandidato] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const carregarCandidato = async () => {
      try {
        const data = await getCandidatoById(candidatoId);
        setCandidato(data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    carregarCandidato();
  }, [candidatoId]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-black text-white">
        Carregando currículo...
      </div>
    );
  }

  if (!candidato) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-black text-red-500">
        Candidato não encontrado.
      </div>
    );
  }

  return (
    <div
      className="relative min-h-screen bg-cover bg-center py-10 px-4"
      style={{ backgroundImage: "url('/images/fundogeral.png')" }}
    >
      <div className="absolute inset-0 bg-black opacity-60 z-0"></div>

      <div className="relative z-10 max-w-4xl mx-auto bg-white bg-opacity-90 p-8 rounded-2xl shadow-2xl">
        <PageTitle>📄 Currículo Completo de {candidato.nomeCompleto}</PageTitle>

        <div className="flex flex-col items-center mt-6">
          <img
            src={
              candidato?.foto
                ? `http://localhost:8080${candidato.foto || candidato.logo}`
                : userPlaceholder
            }
            onError={(e) => {
              e.target.onerror = null;
              e.target.src = userPlaceholder;
            }}
            alt="Foto do usuário"
            className="w-32 h-32 rounded-full object-cover border-4 border-green-500 shadow-lg mb-4"
          />

          <div className="text-gray-800 space-y-2 text-center">
            <p><strong>Nome:</strong> {candidato.nomeCompleto}</p>
            <p><strong>Email:</strong> {candidato.email}</p>
            <p><strong>Telefone:</strong> {candidato.telefone}</p>
            <p><strong>Curso:</strong> {candidato.cursoArea} - {candidato.instituicao}</p>
            <p><strong>Endereço:</strong> {candidato.rua}, {candidato.numero}, {candidato.bairro} - {candidato.cidade}/{candidato.estado}</p>
          </div>

          <div className="mt-6">
            <a
              href={`${API_BASE_URL}${candidato.curriculo}`}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-md transition-all"
            >
              Visualizar PDF do Currículo
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CurriculoCompleto;
