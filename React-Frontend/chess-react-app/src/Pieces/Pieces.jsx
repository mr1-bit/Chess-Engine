import "./Pieces.css";
import Piece from "./Piece";
import { useState, useRef} from "react";
import { createPosition, copyPosition } from "../Board/Bits/helper/helper.jsx";

const Pieces = () => {

    const ref = useRef();

    const calculatePos = event => {
        console.log(ref.current.getBoundingClientRect());
        const {width, left, top} = ref.current.getBoundingClientRect(); // Fixed typo
        const size = width / 8;
        const y = Math.floor((event.clientX - left) / size);
        const x = 7 - Math.floor((event.clientY - top) / size);
        return {x, y};
    };

    const [state, setState] = useState(createPosition());
    const ondrop = (event) => {
        const newPosition = copyPosition(state);

        const {x, y} = calculatePos(event);

        const data = event.dataTransfer.getData('text');
        // if (!data) {
        //     console.error("No data found in drag event");
        //     return;
        // }

        const [piece, rank, file] = data.split(', ');
        
        console.log(piece, file, rank);
        newPosition[rank][file] = '';

        newPosition[y][x] = piece;
        setState(newPosition);
    };
    const onDragOver = (event) => event.preventDefault();
    
    // console.log(state);

    return <div className="pieces"
    ref={ref}
    onDrop={ondrop}
    onDragOver={onDragOver}>
 
      


        {state.map((r, rank) => 
            r.map((f, file) =>
                state[file][rank]
                    ? <Piece
                        key={`${rank}-${file}`}
                        rank={rank}
                        file={file}
                        piece={state[file][rank]}
                    />
                    : null
            )
        )}
    </div>

}

export default Pieces;


