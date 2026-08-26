import { useEffect, useState } from "react";
import Sobremesa from "./Sobremesa";
import { doces } from "../data/doces";

function Spawner({ aumentarPontuacao, gameOver, encerrarJogo }) {
  const [sobremesas, setSobremesas] = useState([]);

  useEffect(() => {
    if (gameOver) {
      return;
    }

    setSobremesas([]);

    let intervalo;

    const criarSobremesa = () => {
      const doceAleatorio =
        doces[Math.floor(Math.random() * doces.length)];

      console.log("Imagem sorteada:", doceAleatorio);

      const novaSobremesa = {
        id: Date.now(),
        x: Math.random() * 90,
        velocidade: 4 + Math.random() * 4,
        imagem: doceAleatorio,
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
  }, [gameOver]);

  function removerSobremesa(id) {
    setSobremesas((sobremesasAtuais) =>
      sobremesasAtuais.filter(
        (sobremesa) => sobremesa.id !== id
      )
    );

    aumentarPontuacao();
  }

  function sobremesaEscapou(id) {
    setSobremesas((sobremesasAtuais) =>
      sobremesasAtuais.filter(
        (sobremesa) => sobremesa.id !== id
      )
    );

    encerrarJogo();
  }

  return (
    <>
      {sobremesas.map((sobremesa) => (
        <Sobremesa
          key={sobremesa.id}
          x={sobremesa.x}
          velocidade={sobremesa.velocidade}
          imagem={sobremesa.imagem}
          aoClicar={() => removerSobremesa(sobremesa.id)}
          aoTerminar={() => sobremesaEscapou(sobremesa.id)}
        />
      ))}
    </>
  );
}

export default Spawner;