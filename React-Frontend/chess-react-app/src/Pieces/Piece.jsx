import { useEffect } from 'react';
import { useAppContext } from '../context/context';
import { generateCandidateMoves, makeNewMove } from '../reducer/actions/move';
import { createPosition } from '../Board/Bits/helper/helper';
// import { generateCandidateMoves } from '../reducer/actions/actionTypes';
import arbiter from '../arbiter/arbiter';


const Piece = ({ piece, file, rank }) => {
  const { appState, dispatch } = useAppContext();
  const {turn, position, lastMove, castleDirection} = appState

  const currentPosition = position[position.length-1]

  // console.log("test pos", currentPosition)
 


const onDragStart = (event) => {
  event.dataTransfer.setData('text/plain', `${piece}, ${file}, ${rank}`);
  event.dataTransfer.effectAllowed = 'move';

  setTimeout(() => {
    event.target.style.display = 'none';
  }, 0);

  if (turn === piece[0]) {
    const castling = castleDirection[turn];

    const candidateMoves = arbiter.getRegularMoves({
      position: currentPosition,
      piece,
      castleDirection: castling,
      previousPosition: position[position.length - 2], // last position in the position array
      file,   // file first
      rank,   // rank second
      lastMove
    });

    console.log(appState)
    // console.log("candidateMoves", candidateMoves);
    
    // console.log("candidateMoves ", candidateMoves);
    // console.log(position[position.length - 2]);
    // console.log(position)

    dispatch(generateCandidateMoves({candidateMoves, piece, file, rank}));
  }
};


  const onDragEnd = (event) => {
    event.target.style.display = 'block';
 
    
  };


  return (
    <div
      className={`piece ${piece} p-${file}${rank}`}
      draggable={true}
      onDragStart={onDragStart}
      onDragEnd={onDragEnd}
    ></div>
  );
};

export default Piece;
