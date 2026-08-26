function GameOver({ reiniciarJogo }) {
  return (
    <div className="game-over">
      <h2>GAME OVER</h2>
      <p>Você deixou uma sobremesa escapar!</p>

      <button onClick={reiniciarJogo}>
        Jogar Novamente
      </button>
    </div>
  );
}

export default GameOver;