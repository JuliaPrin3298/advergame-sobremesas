import GameHeader from "./GameHeader";
import GameArea from "./GameArea";

function GameScreen({
  score,
  aumentarPontuacao,
  gameOver,
  ativarGameOver,
}) {
  return (
    <>
      <GameHeader score={score} />

      <GameArea
        aumentarPontuacao={aumentarPontuacao}
        gameOver={gameOver}
        ativarGameOver={ativarGameOver}
      />
    </>
  );
}

export default GameScreen;