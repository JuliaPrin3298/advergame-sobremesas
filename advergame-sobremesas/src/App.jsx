import { useState } from "react";
import GameHeader from "./components/GameHeader";
import GameArea from "./components/GameArea";
import "./App.css";


function App() {
  const [score, setScore] = useState(0);

  function aumentarPontuacao() {
    setScore((pontuacaoAtual) => pontuacaoAtual + 1);
  }

  return (
    <main className="game">
      <GameHeader score={score} />
      <GameArea aumentarPontuacao={aumentarPontuacao} />
    </main>
  );
}

export default App;