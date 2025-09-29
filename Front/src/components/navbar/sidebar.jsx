import { Link, useLocation } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { getUserRoles } from '../../services/apiConfig';
import userPlaceholder from "../../assets/images/user.png";

const MenuIcon = () => (
  <svg width="24" height="24" fill="none" stroke="black" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
  </svg>
);

const CloseIcon = () => (
  <svg width="24" height="24" fill="none" stroke="black" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
  </svg>
);

const Sidebar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [perfil, setPerfil] = useState(null);
  const location = useLocation();

  const roles = getUserRoles();
  const homePath = roles.includes("EMPRESA") ? "/home-empresa" : "/home-candidato";

  const menuItems = [
    { path: "/meu-perfil", name: "Meu Perfil" },
  ];

  if (roles.includes("EMPRESA")) {
    menuItems.push({ path: "/empresa/vagas", name: "Minhas Vagas" });
    menuItems.push({ path: "/entrevistas", name: "Entrevistas" });
    menuItems.push({ path: "/contratacoes", name: "Contratações" });
  }

  if (roles.includes("CANDIDATO")) {
    menuItems.push({ path: "/home-candidato", name: "Vagas disponíveis" });
    menuItems.push({ path: "/vagas-disponiveis", name: "Vagas por área" });
    menuItems.push({ path: "/curriculo", name: "Currículo" });
    menuItems.push({ path: "/minhas-inscricoes", name: "Inscrições" });
  }

  const toggleSidebar = () => setIsOpen(!isOpen);

  const handleLogout = () => {
    localStorage.removeItem('token');
    window.location.href = '/';
  };

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) return;

    fetch("http://localhost:8080/perfil", {
      method: "GET",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
    })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => setPerfil(data))
      .catch(() => {});
  }, []);

  return (
    <>
      <button
        onClick={toggleSidebar}
        style={{
          position: "fixed",
          top: 16,
          left: 16,
          padding: 8,
          border: "none",
          background: "#ddd",
          borderRadius: 4,
          zIndex: 30,
          display: "inline-block",
        }}
      >
        {isOpen ? <CloseIcon /> : <MenuIcon />}
      </button>

      {isOpen && (
        <div
          onClick={toggleSidebar}
          style={{
            position: "fixed",
            inset: 0,
            backgroundColor: "rgba(0, 0, 0, 0.5)",
            zIndex: 20,
          }}
        />
      )}

      <div
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          height: "100vh",
          width: 250,
          backgroundColor: "#f7f7f7",
          color: "#333",
          borderRight: "1px solid #ccc",
          paddingTop: 20,
          transform: isOpen ? "translateX(0)" : "translateX(-100%)",
          transition: "transform 0.3s ease-in-out",
          zIndex: 25,
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
        }}
      >
        {/* Foto e nome centralizados */}
        <div
          style={{
            padding: "0 20px",
            marginBottom: 24,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            borderBottom: "1px solid #eee",
          }}
        >
          <img
            src={
              perfil?.foto || perfil?.logo
                ? `http://localhost:8080${perfil.foto || perfil.logo}`
                : userPlaceholder
            }
            alt="Foto do usuário"
            onError={(e) => {
              e.target.onerror = null;
              e.target.src = userPlaceholder;
            }}
            style={{
              width: 80,
              height: 80,
              borderRadius: "50%",
              objectFit: "cover",
              border: "3px solid #4CAF50",
              marginBottom: 12,
              boxShadow: "0 0 8px rgba(76, 175, 80, 0.4)",
            }}
          />
          <h1
            style={{
              fontSize: 18,
              fontWeight: "700",
              overflow: "hidden",
              textOverflow: "ellipsis",
              whiteSpace: "nowrap",
              color: "#222",
              maxWidth: '210px', // largura máxima para caber na sidebar
              textAlign: 'center',
            }}
            title={perfil?.nomeCompleto || perfil?.fantasia || "Usuário"}
          >
            {perfil?.nomeCompleto || perfil?.fantasia || "Usuário"}
          </h1>
        </div>

        {/* Menu de navegação */}
        <nav style={{ padding: "0 8px", flex: 1 }}>
          <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
            {menuItems.map((item) => (
              <li key={item.path}>
                <Link
                  to={item.path}
                  onClick={() => setIsOpen(false)}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    padding: "10px 12px",
                    borderRadius: 4,
                    marginBottom: 4,
                    backgroundColor: location.pathname === item.path ? "#e0e0e0" : "transparent",
                    color: location.pathname === item.path ? "#000" : "#444",
                    textDecoration: "none",
                    fontWeight: location.pathname === item.path ? "bold" : "normal",
                  }}
                >
                  <span>{item.name}</span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* Botão de logout */}
        <div
          style={{
            padding: "12px 16px",
            borderTop: "1px solid #ccc",
            backgroundColor: "#f1f1f1",
          }}
        >
          <button
            onClick={handleLogout}
            style={{
              width: "100%",
              padding: "10px",
              backgroundColor:"red",
              color: "white",
              border: "none",
              borderRadius: 4,
              cursor: "pointer",
              fontWeight: "bold",
            }}
          >
            Sair
          </button>
        </div>
      </div>

      {/* Placeholder para md+ */}
      <div style={{ width: 250, display: "none" }} className="md:block" />
    </>
  );
};

export default Sidebar;
