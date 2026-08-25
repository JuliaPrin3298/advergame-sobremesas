import Score from "./Score";

function GameHeader() {
  return (
    <header className="game-header">
      <h1>Candy Fall</h1>

      <Score />
    </header>
  );
}

export default GameHeader;