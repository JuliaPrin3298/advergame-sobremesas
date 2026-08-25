import Instruction from "./Instruction";
import Sobremesa from "./Sobremesa";

function GameArea() {
  return (
    <section className="game-area">
      <Instruction />

      <Sobremesa
        x={50}
        velocidade={5}
      />
    </section>
  );
}

export default GameArea;