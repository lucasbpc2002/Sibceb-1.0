<p align="center">
  <img src="https://github.com/anacamilly/TalentUpFront/blob/master/src/assets/images/talentup2.png" alt="TalentUp Logo">
</p>

---

# 🌐 SIBCEBFront

![React](https://img.shields.io/badge/react-19.0.0-blue.svg)
![Vite](https://img.shields.io/badge/vite-6.2.0-purple.svg)
![TailwindCSS](https://img.shields.io/badge/tailwind-4.1.3-38bdf8.svg)
![License](https://img.shields.io/badge/license-MIT-green.svg)

Interface web do sistema **SIBCEB** — uma plataforma de gerenciamento de estágios com módulos para candidatos, empresas, vagas e inscrições. Este front-end conecta-se diretamente à API RESTful do [SIBCEBBack](https://github.com/lucasbpc2002/Sibceb-1.0/tree/main/Back).

---

## 🚀 Stack Tecnológica

- **React 19**
- **Vite 6.2**
- **React Router DOM 7.4**
- **TailwindCSS 4.1**
- **Lucide React** (ícones)
- **JWT Decode** (autenticação)
- **ESLint 9.21**
- **SWC Compiler**

---

## 🧩 Módulos Principais

### 👤 Candidato
- Registro, login e logout
- Edição de perfil pessoal e acadêmico
- Visualização de histórico de inscrições
- UI/UX responsivo

### 🏢 Empresa
- Autenticação via token JWT
- CRUD de vagas
- Gestão das inscrições recebidas

### 📌 Vaga
- Listagem
- Filtros
- Detalhamento e visualização estendida

### 📝 Inscrição
- Inscrição direta em vagas
- Visualização do status (pendente, aceita, recusada)

---

## 🔐 Autenticação

- JWT armazenado no `localStorage`
- Decodificação com `jwt-decode`
- Rotas protegidas com guardas condicionais (`PrivateRoutes`)

---

## ⚙️ Configuração e Execução

### Pré-requisitos

- **Node.js 18+**
- **NPM ou Yarn**
- API rodando em: `http://localhost:8080`

### Instalação

```bash
npm install
