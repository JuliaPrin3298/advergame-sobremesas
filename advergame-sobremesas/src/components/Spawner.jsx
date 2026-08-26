import { useEffect, useState } from "react";
import Sobremesa from "./Sobremesa";

function Spawner({ aumentarPontuacao }) {
  const [sobremesas, setSobremesas] = useState([]);

  useEffect(() => {
    let intervalo;

    const criarSobremesa = () => {
      const novaSobremesa = {
        id: Date.now(),
        x: Math.random() * 90,
        velocidade: 4 + Math.random() * 4,
      };

      setSobremesas((sobremesasAtuais) => [
        ...sobremesasAtuais,
        novaSobremesa,
      ]);

      const proximoTempo = 500 + Math.random() * 1500;

      intervalo = setTimeout(criarSobremesa, proximoTempo);
    };

    criarSobremesa();

    return () => {
      clearTimeout(intervalo);
    };
  }, []);

  function removerSobremesa(id) {
    setSobremesas((sobremesasAtuais) =>
      sobremesasAtuais.filter((sobremesa) => sobremesa.id !== id)
    );
    aumentarPontuacao();
  }

  return (
    <>
      {sobremesas.map((sobremesa) => (
        <Sobremesa
          key={sobremesa.id}
          x={sobremesa.x}
          velocidade={sobremesa.velocidade}
          aoClicar={() => removerSobremesa(sobremesa.id)}
        />
      ))}
    </>
  );
}

export default Spawner;