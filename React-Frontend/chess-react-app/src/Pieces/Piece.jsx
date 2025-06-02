import { useEffect } from 'react';
import { useAppContext } from '../context/context';
import { makeNewMove } from '../reducer/actions/move';
import { createPosition } from '../Board/Bits/helper/helper';


const Piece = ({ piece, file, rank }) => {
  const { appState, dispatch } = useAppContext();

  const currentPosition = appState.position[appState.position.length-1]
 

  const getMoves = () => {
    const moves = [];
    const us = piece[0];
    const enemy = us === 'w' ? 'b' : 'w';

    const directions = [
      [-1, 0],
      [1, 0],
      [0, -1],
      [0, 1],
    ];

    directions.forEach(([dx, dy]) => {
      for (let i = 1; i < 8; i++) {
        const x = file + dx * i;
        const y = rank + dy * i;

        if (!currentPosition?.[x]?.[y]) break;

        const target = currentPosition[x][y];
        if (target.startsWith(us)) break;

        moves.push([x, y]);

        if (target.startsWith(enemy)) break;
      }
    });

    return moves;
  };

  const onDragStart = (event) => {
    event.dataTransfer.setData('text/plain', `${piece}, ${file}, ${rank}`);
    event.dataTransfer.effectAllowed = 'move';

    setTimeout(() => {
      event.target.style.display = 'none';
    }, 0);

    if (appState.turn === piece[0]) {
      const candidateMoves = getMoves();
      console.log(candidateMoves);
    }
  };
  const onSomeUserAction = () => {
    // console.log("newPos ", newPosition)
    // dispatch(makeNewMove({newPosition}))

};

  const onDragEnd = (event) => {
    event.target.style.display = 'block';
 
    
  };
  
  
  // useEffect(() => {

  //   dispatch(makeNewMove({ currentPosition }));
  // }, [dispatch, currentPosition]);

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
