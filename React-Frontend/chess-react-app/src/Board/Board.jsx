import "./Board.css";
import Ranks from "./bits/Ranks";
import Files from "./Bits/Files";
import {GetCharachter} from "./Bits/helper/helper";
import Pieces from "../Pieces/Pieces";
import { useAppContext } from "../context/context";
import Popup from "../Popup/popup";


const Board = () => {

  const ranks = Array(8).fill().map((x, i) => 8 - i);
  const files = Array(8).fill().map((x, i) => i + 1);

  const {appState} = useAppContext();

  console.log(appState)
  const position = appState.position[appState.position.length - 1];

  const getEnemyKingSquare = (position, turn) => {
  const enemy = turn
  for (let file = 0; file < 8; file++) {
    for (let rank = 0; rank < 8; rank++) {
      if (position[file][rank] === enemy + 'k') {
        console.log(rank, file)
        return { rank, file };
      }
    }
  }
  return null;
};
  // console.log(ranks);
  // console.log(files);

 const getClassName = (i, j) => {
  let className = "tile";
  className += (i + j) % 2 === 0 ? "--dark" : "--light";

  // Highlight enemy king
  const enemyKing = getEnemyKingSquare(position, appState.turn);
  if (enemyKing && enemyKing.file === j && enemyKing.rank === i && appState.inCheck) {
    className += " enemy-king-highlight";
  }

  return className;
};

  return (
    <div className="board">

      <Ranks ranks={ranks}/>
    

      <div className="tiles">
          {ranks.map((rank, i) => 
              files.map((file, j) =>
                  <div key={file+"-"+ rank} className={getClassName(7-i, j)}></div>
              )

          )
      }
      </div>
      
      <Pieces/>
      <Popup />

      <Files files={files}/>  

    </div>
   

  );
}
export default Board;