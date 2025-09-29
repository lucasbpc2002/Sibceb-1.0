import React from 'react';

const Index = () => {
  const buttons = [
    {
      title: 'EMPRESA',
      href: '/empresa/cadastre-se',
      label: 'Contrate aqui seu estagiário',
    },
    {
      title: 'ESTUDANTE',
      href: '/candidato/cadastre-se',
      label: 'Cadastre seu currículo agora',
    },
    {
      title: 'VAGAS',
      href: '/vagas',
      label: 'As melhores vagas de estágio',
    },
  ];

  return (
    <div className="flex h-screen">
      {/* Lado da Imagem */}
      <div className="w-1/2">
        <img
          src="/images/fundoindex.png"
          alt="Fundo"
          className="object-cover w-full h-full"
        />
      </div>

      {/* Lado dos Botões */}
      <div className="w-1/2 flex flex-col justify-center items-center bg-white px-8">
        <h1 className="text-4xl font-bold mb-8 text-center text-gray-800">
          FAÇA JÁ O SEU <span className="text-green-600 font-extrabold">CADASTRO</span>
        </h1>

        <div className="flex flex-wrap justify-center gap-6">
          {buttons.map(({ title, href, label }) => (
            <button
              key={title}
              onClick={() => (window.location.href = href)}
              title={title}
              aria-label={label}
              className="px-8 py-6 border border-gray-300 rounded-2xl hover:bg-blue-100 transition"
            >
              <div className="text-xl font-semibold">{title}</div>
              <small className="text-gray-600">{label}</small>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Index;
