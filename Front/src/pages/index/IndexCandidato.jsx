import React from 'react';

const PortalCandidato = () => {
  return (
    <div
      className="relative min-h-screen bg-cover bg-center flex justify-center items-center"
      style={{ backgroundImage: "url('/images/fundogeral.png')" }}
    >
      {/* Overlay escuro */}
      <div className="absolute inset-0 bg-black opacity-60 z-0"></div>

      {/* Conteúdo acima do overlay */}
      <div className="relative z-10 text-center mb-30 px-4">
        <h1 className="text-4xl font-bold text-white mb-4 drop-shadow-lg">
          Agarre essa oportunidade!!!
        </h1>
        <p className="text-white mb-6 text-lg drop-shadow-md">
          Não perca tempo e concorra a diversas vagas de estágio e bolsas de estudo
        </p>

        <a
          href="/candidato/cadastre-se"
          className="bg-green-600 hover:bg-green-700 text-white py-3 px-6 rounded-full font-bold transition"
        >
          Quero me tornar um estagiário
        </a>
      </div>
    </div>
  );
};

export default PortalCandidato;
