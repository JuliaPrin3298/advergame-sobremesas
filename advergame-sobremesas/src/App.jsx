import { useState } from "react";
import GameHeader from "./components/GameHeader";
import GameArea from "./components/GameArea";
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

  return (
    <main className="game">
      <GameHeader score={score} />
      <GameArea aumentarPontuacao={aumentarPontuacao}
      gameOver={gameOver}
      encerrarJogo={encerrarJogo} />
    </main>
  );
}

export default App;