import Score from "./Score";

function GameHeader({ score }) {
  return (
    <header className="game-header">
      <h1>Candy Fall</h1>

      <Score score={score} />

    </header>
  );
}

export default GameHeader;