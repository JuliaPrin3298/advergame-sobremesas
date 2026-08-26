import { useState } from "react";
import StartScreen from "./components/StartScreen";
import GameScreen from "./components/GameScreen";
import GameOver from "./components/GameOver";
import "./App.css";

function App() {
  const [score, setScore] = useState(0);
  const [gameOver, setGameOver] = useState(false);
  const [jogoIniciado, setJogoIniciado] = useState(false);

  function aumentarPontuacao() {
    setScore((pontuacaoAtual) => pontuacaoAtual + 1);
  }

  function ativarGameOver() {
    setGameOver(true);
  }

  function iniciarJogo() {
    setJogoIniciado(true);
  }

  function reiniciarJogo() {
    setScore(0);
    setGameOver(false);
    setJogoIniciado(true);
  }

  return (
    <main className="game">
      {!jogoIniciado && (
        <StartScreen iniciarJogo={iniciarJogo} />
      )}

      {jogoIniciado && (
        <GameScreen
          score={score}
          aumentarPontuacao={aumentarPontuacao}
          gameOver={gameOver}
          ativarGameOver={ativarGameOver}
        />
      )}

      {gameOver && (
        <GameOver reiniciarJogo={reiniciarJogo} />
      )}
    </main>
  );
}

export default App;