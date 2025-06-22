import "./Pieces.css";
import Piece from "./Piece";
import { useState, useRef} from "react";
import { createPosition, copyPosition } from "../Board/Bits/helper/helper.jsx";
import { useAppContext } from "../context/context.jsx";
import { clearCandidateMoves, makeNewMove } from "../reducer/actions/move.jsx";
import { openPromotion } from "../reducer/actions/popup.jsx";
import { updateCastling } from "../reducer/actions/game.jsx";
import { getNewMoveNotation } from "../Board/Bits/helper/helper.jsx";
import { getCastleDirections } from "../arbiter/getMoves.jsx";
import MovesList from "../Control/Bits/MovesList";
import { getFEN,} from "./stockFishMove.jsx";
import { useEffect } from "react";
import { fetchAndDispatchStockfishMove } from "./stockfishApi.jsx";



const Pieces = () => {

    const toChessNotation = (rank, file) => {
        const files = "abcdefgh";
        return files[file] + (rank + 1);
    };

    const ref = useRef();

    const {appState, dispatch} = useAppContext()


    const isPlayerMove = appState.isHuman === "w" ? true  : false;

     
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

    const updateCastlingState = ((piece, rank, file, y, newPosition) => {
        const direction = getCastleDirections({
            castleDirection : appState.castleDirection,
            piece, rank, file
        })
    
        if(direction){

            // console.log(direction ,"direction piece")
            dispatch(updateCastling(direction))
            if(direction === "none"){

                const canMoveRight = true
                const canMoveLeft = true

                if(direction === 'right'){
                    canMoveLeft = false
            
                }
                if(direction === 'left'){
                    canMoveRight = false
                }
             
                console.log(appState.canDirections)
                

                if(piece.endsWith('k')&& appState.canCastle) {
                // console.log("castling");
                if(y === 2 && canMoveRight){
                    newPosition[0][file] = '';
                    newPosition[3][file] = piece.startsWith('w') ? 'wr' : 'br';
                  
                   
                }
                 if(y === 6 && canMoveRight){
                    newPosition[7][file] = '';
                    newPosition[5][file] = piece.startsWith('w') ? 'wr' : 'br';
                
                }

            }
               appState.canCastle = false
            }
         
        }
    }
    
    )


    const ondrop = (event) => {

        const newPosition = copyPosition(currentPosition);

        const {x, y} = calculatePos(event);

        const data = event.dataTransfer.getData('text');
     
        const [piece, rank, file] = data.split(', ');


        const openPromotionBox = (rank, file, x, y) => {
            dispatch(openPromotion({rank : Number(rank), file : Number(file), x : Number(x), y : Number(y)}))
        }


        if (appState.candidateMoves?.find(m => m[1] === x && m[0] === y)) {
            if(piece.endsWith('p') && !newPosition[y][x] && x !== file && y !== file) {
                newPosition[y][file] = ''
            }
            if(piece === 'wp' && x === 7 || piece === 'bp' && x === 0) {
                openPromotionBox(rank, file, x, y);
                return;

            }
            if(piece.endsWith("k") || piece.endsWith("r")){
                updateCastlingState(piece, rank, file, y, newPosition)
            }

            console.log(appState.canCastle)

            // if(piece.endsWith('k')&& appState.canCastle) {
            //     // console.log("castling");
            //     if(y === 2){
            //         newPosition[0][file] = '';
            //         newPosition[3][file] = piece.startsWith('w') ? 'wr' : 'br';
            //         // newPosition[1][rank] = piece;
            //           appState.canCastle = false
                   
            //     }
            //      if(y === 6){
            //         newPosition[7][file] = '';
            //         newPosition[5][file] = piece.startsWith('w') ? 'wr' : 'br';
            //         // newPosition[1][rank] = piece;
            //           appState.canCastle = false
            //     }

            // }
            if (
                piece.endsWith('k') &&
                Number(file) === 4 && // king starts on file 4 (e-file)
                (y === 2 || y === 6) &&
                Number(rank) === y    // king stays on the same rank
                ) {
                    // Queenside castling
                    if (y === 2) {
                        newPosition[0][x] = '';
                        newPosition[3][x] = piece.startsWith('w') ? 'wr' : 'br';
                    }
                    // Kingside castling
                    if (y === 6) {
                        newPosition[7][x] = '';
                        newPosition[5][x] = piece.startsWith('w') ? 'wr' : 'br';
                    }
                }

            newPosition[Number(rank)][Number(file)] = '';
       
            newPosition[y][x] = piece;

            const from = toChessNotation(Number(file), Number(rank));
            const to = toChessNotation(x, y);
            const move = `${from}-${to}`;
            const newMove = getNewMoveNotation({
                piece,rank: file, file: rank, x, y, position: currentPosition
            })
            console.log(newMove);
            dispatch(makeNewMove({newPosition,newMove})); 
        }

        dispatch(clearCandidateMoves());

       
        // console.log(piece, file, rank);
   
    };

    const onDragOver = (event) => event.preventDefault();
  


const fen = getFEN(currentPosition, appState.turn);
let depth = 15


useEffect(() => {
    // Only let Stockfish move for black
    if (fen && appState.turn !== appState.userColor && !appState.justUndid ) {
        fetchAndDispatchStockfishMove({
            currentPosition,
            turn: appState.turn,
            dispatch,
            isPlayerMove /// player (work in progress)
        });
    }
}, [fen, depth, dispatch, appState.turn, appState.justUndid, appState.userColor]);
  




   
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
