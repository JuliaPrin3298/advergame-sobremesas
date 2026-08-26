import GameHeader from "./GameHeader";
import GameArea from "./GameArea";
import GameOver from "./GameOver";

function GameScreen({
  score,
  aumentarPontuacao,
  gameOver,
  encerrarJogo,
  reiniciarJogo,
}) {

  return (
    <>
      <GameHeader
        score={score}
      />

      <GameArea
        aumentarPontuacao={aumentarPontuacao}
        gameOver={gameOver}
        encerrarJogo={encerrarJogo}
      />


      {gameOver && (
        <GameOver reiniciarJogo={reiniciarJogo} />
      )}
    </>
  );
}

export default GameScreen;