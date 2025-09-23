import axios from "axios";
import { useEffect, useState } from "react";
import './Guns.css'

const Weapons = () => {
  const [weapons, setWeapons] = useState([]);
  const [carregando, setCarregando] = useState(true);

  const buscaArmas = async () => {
    setCarregando(true);
    try {
      const resposta = await axios.get("https://valorant-api.com/v1/weapons");
      // A API retorna um objeto com data que contém um array de armas
      setWeapons(resposta.data.data);
    } catch (erro) {
      console.error("Erro ao buscar armas:", erro);
    } finally {
      setCarregando(false);
    }
  };

  useEffect(() => {
    buscaArmas();
  }, []);

  return (
    <div>
      <h2>Armas Valorant</h2>

      {carregando ? (
        <p>⏳ Carregando armas...</p>
      ) : (
        <div className="cards-container">
          {weapons.map((arma) => (
            <div key={arma.uuid} className="card">
              <img
                src={arma.displayIcon}
                alt={arma.displayName}
                className="weapon-icon"
              />
              <h3>{arma.displayName}</h3>
              {/* Algumas armas têm category ou type, pode exibir se quiser */}
              <p>{arma.shopData?.category ?? arma.weaponStats?.fireRate ?? "Categoria não disponível"}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Weapons;
