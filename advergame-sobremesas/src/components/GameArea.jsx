import Instruction from "./Instruction";
import Sobremesa from "./Sobremesa";
import Spawner from "./Spawner";

function GameArea({ aumentarPontuacao }) {
  return (
    <section className="game-area">
      <Instruction />

      <Spawner aumentarPontuacao={aumentarPontuacao} />

     {/*  <Sobremesa
        x={50}
        velocidade={5}
      />*/}
    </section>
  );
}

export default GameArea;