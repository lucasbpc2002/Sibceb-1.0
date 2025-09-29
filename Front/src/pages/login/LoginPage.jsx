import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { getUserRoles } from '../../services/apiConfig';

function LoginPage({ onLoginSuccess }) {
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [erro, setErro] = useState('');
  const [token, setToken] = useState('');

  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch('http://localhost:8080/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, senha }),
      });

      if (!response.ok) throw new Error('Login falhou');

      const token = await response.text();
      localStorage.setItem('token', token);
      setToken(token);
      setErro('');

      if (onLoginSuccess) onLoginSuccess();

      const roles = getUserRoles();
      if (roles.includes('CANDIDATO')) {
        navigate('/home-candidato');
      } else if (roles.includes('EMPRESA')) {
        navigate('/empresa/vagas');
      } else {
        navigate('/home');
      }

    } catch (error) {
      console.error('Erro ao logar:', error);
      setErro('E-mail ou senha inválidos.');
    }
  };

  return (
    <div
      className="relative min-h-screen flex items-center justify-center px-4"
      style={{ backgroundImage: "url('/images/fundogeral.png')", backgroundSize: 'cover', backgroundPosition: 'center' }}
    >
      {/* Overlay escuro */}
      <div className="absolute inset-0 bg-black opacity-60 z-0"></div>

      {/* Conteúdo do formulário */}
      <div className="relative z-10 bg-white w-full max-w-md p-8 rounded-xl shadow-lg">
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-6">
          Acesse sua conta
        </h2>

        <form onSubmit={handleLogin} className="space-y-5">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Email:</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full px-4 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Senha:</label>
            <input
              type="password"
              value={senha}
              onChange={(e) => setSenha(e.target.value)}
              required
              className="w-full px-4 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-green-600 hover:bg-green-700 text-white py-2 rounded-lg font-semibold transition duration-200 shadow"
          >
            Entrar
          </button>
        </form>

        {erro && (
          <p className="mt-4 text-sm text-red-600 text-center">{erro}</p>
        )}

        {token && (
          <p className="mt-4 text-sm text-green-600 text-center">Login bem-sucedido!</p>
        )}
      </div>
    </div>
  );
}

export default LoginPage;