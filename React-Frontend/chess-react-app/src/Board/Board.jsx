import "./Board.css";
import Ranks from "./bits/Ranks";
import Files from "./Bits/Files";

const Board = () => {
  
  const getClassName = (i, j) => {

    let className= "tile";

    className += (i+j) % 2 === 0 ? " white" : " black";

    return className;
    
  };
  const ranks = Array(8).fill().map((x, i) => 8 - i);
  const files = Array(8).fill().map((x, i) => String.fromCharCode(i + 97));
  console.log(ranks);
  console.log(files);

  return (
    <div className="board">

      <Ranks ranks={ranks}/>
    

      <div className="tiles">
          {ranks.map((rank, i) => 
              files.map((file, j) =>
                  <div key={file+"-"+ rank} className={getClassName(i,j)}></div>
              )

          )
      }
      </div>
      
      <Files files={files}/>

     

    </div>
   

  );
}
export default Board;