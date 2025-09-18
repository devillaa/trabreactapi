import axios from "axios";
import { useEffect, useState } from "react";

const Quote = () => {
  const [quote, setQuote] = useState(null);
  const [carregando, setCarregando] = useState(true);

  const buscaDados = async () => {
    setCarregando(true);
    try {
      const resposta = await axios.get("https://api.breakingbadquotes.xyz/v1/quotes");
      setQuote(resposta.data[0]); 
    } catch (erro) {
      console.log(erro);
    } finally {
      setCarregando(false);
    }
  };

  useEffect(() => {
    buscaDados();
  }, []);

  return (
    <div>
      <h2>Quotes</h2>

      {carregando ? ( <p>⏳ Carregando...</p> ) : (
        <ul>
          <li>"{quote.quote}" — {quote.author}</li>
        </ul>
      )}

      <button onClick={buscaDados}>
        Nova Quote
      </button>
    </div>
  );
};

export default Quote;
