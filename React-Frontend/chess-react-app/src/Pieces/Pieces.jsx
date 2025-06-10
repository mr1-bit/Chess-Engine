import "./Pieces.css";
import Piece from "./Piece";
import { useState, useRef} from "react";
import { createPosition, copyPosition } from "../Board/Bits/helper/helper.jsx";
import { useAppContext } from "../context/context.jsx";
import { makeNewMove } from "../reducer/actions/move.jsx";

const Pieces = () => {

    const toChessNotation = (rank, file) => {
        const files = "abcdefgh";
        return files[file] + (rank + 1);
    };

    const ref = useRef();

    const {appState, dispatch} = useAppContext()
     
    // console.log("state", appState)
  
   const currentPosition = appState.position[appState.position.length -1];
    // console.log("current pos2", currentPosition)

    const calculatePos = event => {
        // console.log(ref.current.getBoundingClientRect());
        const {width, left, top} = ref.current.getBoundingClientRect();
        const size = width / 8;
        const y = Math.floor((event.clientX - left) / size);
        const x = 7 - Math.floor((event.clientY - top) / size);
        return {x, y};
    };

    const ondrop = (event) => {

        const newPosition = copyPosition(currentPosition);

        const {x, y} = calculatePos(event);

        const data = event.dataTransfer.getData('text');
     
        const [piece, rank, file] = data.split(', ');
        
        console.log(piece, file, rank);
        
        newPosition[rank][file] = '';

        newPosition[y][x] = piece;

        // console.log("newpos", newPosition)

        const from = toChessNotation(Number(file), Number(rank));
        const to = toChessNotation(x, y);
        const move = `${from}-${to}`;

       dispatch(makeNewMove({newPosition, move, piece})); 
   
    };
    const onDragOver = (event) => event.preventDefault();
    // console.log("current pos", currentPosition)
   
 return <div className="pieces"
    ref={ref}
    onDrop={ondrop}
    onDragOver={onDragOver}>

        {currentPosition.map((r, rank) => 
            r.map((f, file) =>
                currentPosition[file][rank]
                    ? <Piece
                        key={`${rank}-${file}`}
                        rank={rank}
                        file={file}
                        piece={currentPosition[file][rank]}
                    />
                    : null
            )
        )}
    </div>
}
export default Pieces;
