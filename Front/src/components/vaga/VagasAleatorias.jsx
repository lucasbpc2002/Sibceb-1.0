import { useEffect, useState } from "react";
import { GraduationCap } from "lucide-react";
import { listarVagasAleatorias } from "../../services/vagaService";
import { Link } from "react-router-dom"; // <-- mantém esse import

export default function VagasAleatorias() {
  const [vagas, setVagas] = useState([]);

  useEffect(() => {
    const carregarVagas = async () => {
      try {
        const vagasComLocal = await listarVagasAleatorias();
        setVagas(vagasComLocal);
      } catch (err) {
        console.error("Erro ao buscar vagas:", err);
      }
    };

    carregarVagas();
  }, []);

  return (
    <section
      className="relative min-h-screen flex flex-col justify-center items-center px-4 py-20"
      style={{ backgroundImage: "url('/images/fundogeral.png')", backgroundSize: 'cover', backgroundPosition: 'center' }}
    >
      <div className="absolute inset-0 bg-black opacity-60 z-0"></div>

      <div className="relative z-10 w-full max-w-7xl">
        <h2 className="text-4xl font-bold mb-8 text-center text-white">
          Vagas para Estágios em todo Brasil
          <p className="text-white mb-8 text-lg drop-shadow-md">
          saiba mais!!! cadastre-se agora no SIBCEB
        </p>
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {vagas.map((vaga, idx) => (
            <div key={idx} className="bg-white text-gray-700 rounded-2xl p-6 shadow-lg">
              <div className="flex justify-center mb-4">
                <GraduationCap className="w-10 h-10 text-green-600" />
              </div>
              <h3 className="font-bold text-lg uppercase mb-2">{vaga.titulo}</h3>
              <p><strong>BOLSA:</strong> R$ {vaga.remuneracao.toFixed(2)}</p>
              <p><strong>TIPO DE VAGA</strong> {vaga.tipoVaga || "Não informado"}</p>
              <p><strong>LOCAL:</strong> {vaga.local || "Não informado"}</p>
            </div>
          ))}
        </div>

        <div className="mt-12 flex justify-center">
          <Link
            to="/login"
            className="bg-green-600 hover:bg-green-700 text-white font-bold py-2 px-10 rounded-full text-lg"
          >
            Entre no site para mais informações
          </Link>
        </div>
      </div>
    </section>
  );
}
