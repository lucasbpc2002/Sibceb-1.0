import { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css';

import CadastroCandidato from './components/candidato/CadastroCandidato';
import CadastroEmpresa from './components/empresa/CadastroEmpresa';
import CadastroVaga from './components/vaga/CadastroVaga';
import ListarVagas from './components/vaga/ListarVagas';
import MinhasVagas from './components/vaga/MinhasVagas';
import MinhasInscricoes from './components/candidato/MinhasInscricoes';
import LoginPage from './pages/login/LoginPage';
import NotFoundPage from './pages/NotFoundPage';
import IndexPage from './pages/index/Index';
import PortalEmpresa from './pages/index/IndexEmpresa';
import PortalCandidato from './pages/index/IndexCandidato';
import VagasAleatorias from './components/vaga/VagasAleatorias';
import PerfilPage from './pages/Perfil';
import CandidatosPorVaga from './components/vaga/ListaCandidatosVaga';
import MeuCurriculo from './components/curriculo/MeuCurriculo';
import ProtectedRoute from './security/ProtectedRoute';
import Navbar from './components/navbar/navbar';
import Sidebar from './components/navbar/sidebar';
import CadastrarEntrevista from './components/entrevista/CadastrarEntrevista';
import ListarEntrevistas from './components/entrevista/ListarEntrevistas';
import HomeCandidato from './components/candidato/HomeCandidato';

import { isTokenExpired } from './services/apiConfig';
import CurriculoCompleto from './components/curriculo/CurriculoCandidato';
import CadastrarFaseFinalVaga from './components/faseFinal/CadastrarFaseFinal';
import ExibirFaseFinalVaga from './components/faseFinal/FaseFinal';
import EntrevistasNaoConcluidas from './components/entrevista/ListarProximasEntrevistas';
import ListarContratacoes from './components/contratacoes/ListarContratacoes';

// Nova importação
import DetalheVaga from './components/vaga/DetalheVaga';

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem('token');
    setIsAuthenticated(!!token && !isTokenExpired());
  }, []);

  const updateAuthentication = (status) => setIsAuthenticated(status);

  return (
    <div className="bg-gray-100 min-h-screen">
      <Router>
        {isAuthenticated ? (
          <div className="flex">
            <Sidebar />
            <main className="flex-1">
              <Routes>
                <Route
                  path="/home"
                  element={
                    <ProtectedRoute allowedRoles={['CANDIDATO', 'EMPRESA']}>
                      <IndexPage />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/vaga/cadastrar"
                  element={
                    <ProtectedRoute allowedRoles={['EMPRESA']}>
                      <CadastroVaga />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/vagas-disponiveis"
                  element={
                    <ProtectedRoute allowedRoles={['CANDIDATO']}>
                      <ListarVagas />
                    </ProtectedRoute>
                  }
                />
                <Route
                path='/home-candidato'
                element={
                  <ProtectedRoute allowedRoles={['CANDIDATO']}>
                    <HomeCandidato />
                  </ProtectedRoute>
                }
                />
                <Route
                  path="/meu-perfil"
                  element={
                    <ProtectedRoute allowedRoles={['CANDIDATO', 'EMPRESA']}>
                      <PerfilPage />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/minhas-inscricoes"
                  element={
                    <ProtectedRoute allowedRoles={['CANDIDATO']}>
                      <MinhasInscricoes />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/empresa/vagas"
                  element={
                    <ProtectedRoute allowedRoles={['EMPRESA']}>
                      <MinhasVagas />
                    </ProtectedRoute>
                  }
                />
                <Route path="/vaga/:vagaId/candidatos" element={<CandidatosPorVaga />} />
                <Route
                  path="/curriculo"
                  element={
                    <ProtectedRoute allowedRoles={['EMPRESA', 'CANDIDATO']}>
                      <MeuCurriculo />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/curriculo/:candidatoId"
                  element={
                    <ProtectedRoute allowedRoles={['EMPRESA']}>
                      <CurriculoCompleto />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/entrevista/cadastrar/:inscricaoId"
                  element={
                    <ProtectedRoute allowedRoles={['EMPRESA']}>
                      <CadastrarEntrevista />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/entrevista/vaga/:vagaId"
                  element={
                    <ProtectedRoute allowedRoles={['EMPRESA']}>
                      <ListarEntrevistas />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/fase-final/vaga/:vagaId/cadastrar"
                  element={
                    <ProtectedRoute allowedRoles={['EMPRESA']}>
                      <CadastrarFaseFinalVaga />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/fase-final/vaga/:vagaId"
                  element={
                    <ProtectedRoute allowedRoles={['EMPRESA']}>
                      <ExibirFaseFinalVaga />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/entrevistas"
                  element={
                    <ProtectedRoute allowedRoles={['EMPRESA']}>
                      <EntrevistasNaoConcluidas />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/contratacoes"
                  element={
                    <ProtectedRoute allowedRoles={['EMPRESA']}>
                      <ListarContratacoes />
                    </ProtectedRoute>
                  }
                />

                {/* ROTA DE DETALHE DA VAGA ADICIONADA AQUI */}
                <Route path="/vaga/:vagaId" element={<DetalheVaga />} />

                <Route path="*" element={<NotFoundPage />} />
              </Routes>
            </main>
          </div>
        ) : (
          <>
            <Navbar />
            <main>
              <Routes>
                <Route path="/" element={<IndexPage />} />
                <Route path="/portal-candidato" element={<PortalCandidato />} />
                <Route path="/portal-empresa" element={<PortalEmpresa />} />
                <Route
                  path="/login"
                  element={<LoginPage onLoginSuccess={() => updateAuthentication(true)} />}
                />
                <Route path="/candidato/cadastre-se" element={<CadastroCandidato />} />
                <Route path="/empresa/cadastre-se" element={<CadastroEmpresa />} />
                <Route path="/vagas" element={<VagasAleatorias />} />

                {/* ROTA PÚBLICA PARA DETALHES DA VAGA */}
                <Route path="/vaga/:vagaId" element={<DetalheVaga />} />

                <Route path="*" element={<NotFoundPage />} />
              </Routes>
            </main>
          </>
        )}
      </Router>
    </div>
  );
}

export default App;
