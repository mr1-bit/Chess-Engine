
function Board({ board, onClick }) {
  return( <>
    <h1>test</h1>
    <div className="board">
      {board.map((row, rowIndex) => (
        <div key={rowIndex} className="row">
          {row.map((cell, cellIndex) => (
            <div
              key={cellIndex}
              className={`cell ${cell.color}`}
              onClick={() => onClick(rowIndex, cellIndex)}
            >
              {cell.piece}
            </div>
          ))}
        </div>
      ))}
    </div>
    </>
  );
}
export default Board;