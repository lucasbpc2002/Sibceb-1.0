import React from 'react';

const PortalEmpresa = () => {
  return (
    <div
      className="relative min-h-screen bg-cover bg-center flex justify-center items-center"
      style={{ backgroundImage: "url('/images/fundogeral.png')" }}
    >
      {/* Overlay escuro */}
      <div className="absolute inset-0 bg-black opacity-60 z-0"></div>

      {/* Conteúdo */}
      <div className="relative z-10 text-center mb-30 px-4">
        <h1 className="text-4xl font-bold text-white mb-4 drop-shadow-lg">
          Conecte sua empresa aos melhores talentos
        </h1>
        <p className="text-white mb-6 text-lg drop-shadow-md">
          Cadastre sua empresa e comece a divulgar suas vagas agora mesmo.
        </p>
        <a
          href="/empresa/cadastre-se"
          className="bg-green-600 hover:bg-green-700 text-white py-3 mb-10 px-6 rounded-full font-bold transition"
        >
          Quero me tornar uma empresa parceira
        </a>
      </div>
    </div>
  );
};

export default PortalEmpresa;
