// finalizado
import { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { User, LogOut } from "lucide-react";
import { getUserNameFromToken, logout } from "../../services/apiConfig";

export default function Navbar() {
  const [userName, setUserName] = useState(null);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) {
      const nome = getUserNameFromToken();
      setUserName(nome);
    }
  }, []);

  const navItems = [
    { label: "SIBCEB", path: "/" },
    { label: "Portal do Candidato", path: "/portal-candidato" },
    { label: "Portal da Empresa", path: "/portal-empresa" },
    { label: "Vagas", path: "/vagas" },
  ];

  return (
    <nav className="bg-green-300 shadow-md px-8 py-4 flex justify-between items-center">
      {/* Navegação principal */}
      <ul className="flex items-center gap-8 text-base font-semibold text-gray-700">
        {navItems.map((item) => (
          <li
            key={item.path}
            onClick={() => navigate(item.path)}
            className={`cursor-pointer hover:text-green-800 transition-colors duration-200 ${
              location.pathname === item.path ? "text-green-900 underline" : ""
            }`}
          >
            {item.label}
          </li>
        ))}
      </ul>

      {/* Área do usuário */}
      <div className="flex items-center gap-4">
        {userName ? (
          <>
            <span className="flex items-center gap-2 text-green-900 font-medium">
              <User className="w-5 h-5" />
              {userName}
            </span>
            <button
              onClick={() => {
                logout();
                navigate("/login");
              }}
              className="flex items-center gap-2 px-4 py-2 bg-red-500 hover:bg-red-600 text-white rounded-xl transition"
            >
              <LogOut className="w-4 h-4" />
              Sair
            </button>
          </>
        ) : (
          <button
            onClick={() => navigate("/login")}
            className="px-5 py-2 bg-green-600 hover:bg-green-700 text-white rounded-xl text-sm font-semibold transition"
          >
            Login
          </button>
        )}
      </div>
    </nav>
  );
}
