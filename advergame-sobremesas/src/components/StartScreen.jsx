import { useState } from "react";
import About from "./About";

function StartScreen({ iniciarJogo }) {
  const [sobreAberto, setSobreAberto] = useState(false);

  function abrirSobre() {
    setSobreAberto(true);
  }

  function fecharSobre() {
    setSobreAberto(false);
  }

  return (
    <>
      <section className="start-screen">
        <h1>Candy Fall</h1>

        <p>
          Clique nas sobremesas antes que elas escapem!
        </p>

        <button onClick={iniciarJogo}>
          Jogar
        </button>

        <button onClick={abrirSobre}>
          Créditos
        </button>
      </section>

      {sobreAberto && (
        <About fecharCreditos={fecharSobre} />
      )}
    </>
  );
}

export default StartScreen;