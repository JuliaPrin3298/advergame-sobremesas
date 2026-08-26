import { useState } from "react";
import GameHeader from "./components/GameHeader";
import GameArea from "./components/GameArea";
import GameOver from "./components/GameOver";
import "./App.css";


function App() {
  const [score, setScore] = useState(0);
  const [gameOver, setGameOver] = useState(false);

  function aumentarPontuacao() {
    setScore((pontuacaoAtual) => pontuacaoAtual + 1);
  }

  function encerrarJogo() {
    setGameOver(true);
  }

  function reiniciarJogo() {
  setScore(0);
  setGameOver(false);
}

  return (
    <main className="game">
      <GameHeader score={score} />
      <GameArea aumentarPontuacao={aumentarPontuacao}
      gameOver={gameOver}
      encerrarJogo={encerrarJogo} />

      {gameOver && <GameOver reiniciarJogo={reiniciarJogo} />}

    </main>
  );
}

export default App;