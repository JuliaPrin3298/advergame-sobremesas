import Instruction from "./Instruction";
import Sobremesa from "./Sobremesa";

function GameArea() {
  return (
    <section className="game-area">
      <Instruction />

       <Sobremesa />
    </section>
  );
}

export default GameArea;