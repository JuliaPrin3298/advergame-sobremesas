import Instruction from "./Instruction";
import Sobremesa from "./Sobremesa";
import Spawner from "./Spawner";

function GameArea({ aumentarPontuacao, gameOver, encerrarJogo }) {
  return (
    <section className="game-area">
      <Instruction />

      <Spawner aumentarPontuacao={aumentarPontuacao} 
      gameOver={gameOver} 
      encerrarJogo={encerrarJogo}
      />

     {/*  <Sobremesa
        x={50}
        velocidade={5}
      />*/}
    </section>
  );
}

export default GameArea;