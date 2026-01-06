import useTicTacToe from '../hooks/use-tic-tac-toe';

function TicTacToe({ boardSize = 3 }) {
  const { board, handleClick, resetGame, getStatusMessage } =
    useTicTacToe(boardSize);

  return (
    <div className="game" style={{ maxWidth: `${boardSize * 100}px` }}>
      <div className="status">
        {getStatusMessage()}
        <button className="reset-button" onClick={resetGame}>
          Reset Game
        </button>
      </div>

      <div
        className="board"
        style={{
          gridTemplateColumns: `repeat(${boardSize}, 1fr)`,
        }}
      >
        {board.map((cell, index) => (
          <button
            className="cell"
            key={index}
            onClick={() => handleClick(index)}
            disabled={cell !== null}
          >
            {cell}
          </button>
        ))}
      </div>
    </div>
  );
}

export default TicTacToe;
