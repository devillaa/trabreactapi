import axios from "axios";
import { useEffect, useState } from "react";
import "./Agents.css"

const Agent = () => {
  const [agents, setAgents] = useState([]);
  const [carregando, setCarregando] = useState(true);

  const buscaDados = async () => {
    setCarregando(true);
    try {
      const resposta = await axios.get("https://valorant-api.com/v1/agents");
      setAgents(resposta.data.data); 
    } catch (erro) {
      console.error("Erro ao buscar agentes:", erro);
    } finally {
      setCarregando(false);
    }
  };

  useEffect(() => {
    buscaDados();
  }, []);

  return (
    <div>
      <h2>Agentes Valorant</h2>

      {carregando ? (
        <p>⏳ Carregando...</p>
      ) : (
        <div className="cards-container">
          {agents.map((agente) => (
            <div key={agente.uuid} className="card">
              <img src={agente.displayIcon} alt={agente.displayName} />
              <h3>{agente.displayName}</h3>
              <p>{agente.role?.displayName ?? "Sem função"}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Agent;
