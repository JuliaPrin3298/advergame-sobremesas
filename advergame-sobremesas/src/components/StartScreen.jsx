function StartScreen({ iniciarJogo }) {
  return (
    <section className="start-screen">
      <h1>Candy Fall</h1>

      <p>
        Clique nas sobremesas antes que elas escapem!
      </p>

      <button onClick={iniciarJogo}>
        Jogar
      </button>
    </section>
  );
}

export default StartScreen;