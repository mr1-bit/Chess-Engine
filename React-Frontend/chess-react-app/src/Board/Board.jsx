import "./Board.css";
import Ranks from "./bits/Ranks";
import Files from "./Bits/Files";
import {GetCharachter} from "./Bits/helper/helper";
import Pieces from "../Pieces/Pieces";
import { useAppContext } from "../context/context";
import Popup from "../Popup/popup";


const Board = () => {
const getClassName = (i, j) => {
  let className = "tile";
  className += (i + j) % 2 === 0 ? "--dark" : "--light";

  if (appState.candidateMoves?.find(m => m[1] === i && m[0] === j)) {
    const piece = position[j][i];
    // if (piece) 
    //   className += " attacking";
    //  else 
    //   className += " highlight";
    
    // Do nothing if it's your own piece
  }

  return className;
};
  const ranks = Array(8).fill().map((x, i) => 8 - i);
  const files = Array(8).fill().map((x, i) => i + 1);

  const {appState} = useAppContext();
  console.log(appState)
  const position = appState.position[appState.position.length - 1];
  // console.log(ranks);
  // console.log(files);

  return (
    <div className="board">

      <Ranks ranks={ranks}/>
    

      <div className="tiles">
          {ranks.map((rank, i) => 
              files.map((file, j) =>
                  <div key={file+"-"+ rank} className={getClassName(7-i,j)}></div>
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