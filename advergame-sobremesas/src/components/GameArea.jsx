import Instruction from "./Instruction";
import Sobremesa from "./Sobremesa";
import Spawner from "./Spawner";

function GameArea() {
  return (
    <section className="game-area">
      <Instruction />

      <Spawner />

     {/*  <Sobremesa
        x={50}
        velocidade={5}
      />*/}
    </section>
  );
}

export default GameArea;