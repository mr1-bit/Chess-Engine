import "./Board.css";

const Board = () => {
  
  const getClassName = (i, j) => {
    let className = "tile";
    if ((i + j) % 2 === 0) {
      className += " white";
    } else {
      className += " black";
    }

    return className;
    
  };
  const ranks = Array(8).fill().map((x, i) => 8 - i);
  const files = Array(8).fill().map((x, i) => String.fromCharCode(i + 97));

  return (
    <div className="board">

      <div className="tiles">
          {ranks.map((rank, i) => 
              files.map((file, j) =>
                  <div key={file+"-"+ rank} className={getClassName(i,j)}> {rank}{file}</div>
              )

          )
      }
      </div>

    </div>
   

  );
}
export default Board;