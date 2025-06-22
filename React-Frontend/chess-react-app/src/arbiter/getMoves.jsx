 export const getRookMoves = ({position, piece, rank, file}) => {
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

   
        if (x < 0 || x > 7 || y < 0 || y > 7) break;

        const target = position[x][y];

        if (!target) {
        
          moves.push([x, y]);
        } else if (target.startsWith(us)) {
    
          break;
        } else if (target.startsWith(enemy)) {
          moves.push([x, y]);
          break;
        }
      }
    });

    return moves;
  };


export const getBishopMoves = ({position, piece, rank, file}) => {
    const moves = [];
    const us = piece[0];
    const enemy = us === 'w' ? 'b' : 'w';

    const directions = [
      [-1, -1],
      [-1, 1],
      [1, -1],
      [1, 1],
    ];
    
    directions.forEach(([dx, dy]) => { 
      for (let i = 1; i < 8; i++) {
        const x = file + dx * i;
        const y = rank + dy * i;

        if (x < 0 || x > 7 || y < 0 || y > 7) break;

        const target = position[x][y];

        if (!target) {
          moves.push([x, y]);
        } else if (target.startsWith(us)) {
          break;
        } else if (target.startsWith(enemy)) {
          moves.push([x, y]);
          break;
        }
      }
    });

    return moves;
  };


export const getQueenMoves = ({position, piece, rank, file}) => {
    return [
      ...getRookMoves({position, piece, rank, file}),
      ...getBishopMoves({position, piece, rank, file}),
    ];
  };

export const getKingMoves = ({position, piece, rank, file, castleDirection}) => {
    const moves = [];
    const us = piece[0];
    const enemy = us === 'w' ? 'b' : 'w';

    // Find enemy king position
    let enemyKingPos = null;
    for (let x = 0; x < 8; x++) {
        for (let y = 0; y < 8; y++) {
            if (position[x][y] === enemy + 'k') {
                enemyKingPos = [x, y];
                break;
            }
        }
        if (enemyKingPos) break;
    }

    // Normal king moves, but do not allow moving next to enemy king
    for (let dx = -1; dx <= 1; dx++) {
        for (let dy = -1; dy <= 1; dy++) {
            if (dx === 0 && dy === 0) continue;
            const x = file + dx;
            const y = rank + dy;
            if (x < 0 || x > 7 || y < 0 || y > 7) continue;
            const target = position[x][y];

            // Prevent moving next to enemy king
            if (
                (!target || target.startsWith(enemy)) &&
                (!enemyKingPos || Math.abs(x - enemyKingPos[0]) > 1 || Math.abs(y - enemyKingPos[1]) > 1)
            ) {
                moves.push([x, y]);
            }
        }
    }

    // Castling logic (leave as is)
    if(file !== 4 || rank % 7 !== 0 || castleDirection === 'none') {
        return moves;
    }

    if(piece.startsWith('w')) {
        if(["left", "both"].includes(castleDirection)  &&
            !position[3][0] &&
            !position[2][0] && 
            !position[1][0] &&
            position[0][0] === 'wr') {
            moves.push([2, 0]);
        }
        if(["right", "both"].includes(castleDirection)  &&
            !position[5][0] &&
            !position[6][0] && 
            position[7][0] === 'wr') {
            moves.push([6, 0]);
        }
    }
    if(piece.startsWith('b')) {
        if(["left", "both"].includes(castleDirection)  &&
            !position[3][7] &&
            !position[2][7] && 
            !position[1][7] &&
            position[0][7] === 'br') {
            moves.push([2, 7]);
        }
        if(["right", "both"].includes(castleDirection)  &&
            !position[5][7] &&
            !position[6][7] && 
            position[7][7] === 'br') {
            moves.push([6, 7]);
        }
    }

    return moves;
};


export const getKnightMoves = ({position, piece, rank, file}) => {
    const moves = [];
    const us = piece[0];
    const enemy = us === 'w' ? 'b' : 'w';

    const knightMoves = [
      [-2, -1], [-2, 1],
      [-1, -2], [-1, 2],
      [1, -2], [1, 2],
      [2, -1], [2, 1],
    ];

    knightMoves.forEach(([dx, dy]) => {
      const x = file + dx;
      const y = rank + dy;

      if (x < 0 || x > 7 || y < 0 || y > 7) return;

      const target = position[x][y];

      if (!target || target.startsWith(enemy)) {
        moves.push([x, y]);
      }
    });

    return moves;
  };
// Helper for regular pawn captures
function getPawnCaptures({ position, piece, rank, file }) {
  const moves = [];
  const us = piece[0];
  const direction = piece === 'wp' ? 1 : -1;
  const nextRank = rank + direction;

  [-1, 1].forEach(dx => {
    const x = file + dx;
    if (x >= 0 && x <= 7 && nextRank >= 0 && nextRank <= 7) {
      const target = position[x][nextRank];
      if (target && target[0] !== us) {
        moves.push([x, nextRank]);
      }
    }
  });

  return moves;
}

export function getPawnMoves({ position, piece, rank, file, lastMove, previousPosition }) {
  const moves = [];
  const us = piece;
  const direction = us === 'wp' ? 1 : -1;
  const startRank = us === 'wp' ? 1 : 6;
  const nextRank = rank + direction;

  // Forward move
  if (
    nextRank >= 0 && nextRank <= 7 &&
    position[file][nextRank] === ''
  ) {
    moves.push([file, nextRank]);
    // Double move from starting position
    if (
      rank === startRank &&
      position[file][rank + direction] === '' &&
      position[file][rank + 2 * direction] === ''
    ) {
      moves.push([file, rank + 2 * direction]);
    }
  }

  // Add regular captures
  moves.push(...getPawnCaptures({ position, piece, rank, file }));

  // ze french move (en passant)
  const enemyPawn = direction === 1 ? 'bp' : 'wp';
  const adjFiles = [file-1, file+1];

  if (previousPosition) {
    if (
      (direction === 1 && rank === 4) || (direction === -1 && rank === 3)
    ) {
      adjFiles.forEach(f => {
        if (
          position?.[f]?.[rank] === enemyPawn &&
          position?.[f]?.[rank + direction +  direction] === '' &&
          previousPosition?.[f]?.[rank + direction] === '' &&
          previousPosition?.[f]?.[rank + direction +  direction] === enemyPawn
        ) {
          moves.push([f,  rank + direction]);
        }
      });
    }
  }

  return moves;
}


    // if (
    //   position?.[file - 1]?.[rank] === enemyPawn &&
    //   position?.[file - 1]?.[rank + 2 * direction] === '' &&
    //   previousPosition?.[file - 1]?.[rank + direction] === '' &&
    //   previousPosition?.[file - 1]?.[rank + 2 * direction] === enemyPawn
    // ) {
    //   moves.push([ rank + direction], f);
    //   console.log("moves", moves);
      // moves.push([file-1, nextRank]);
    // }
    // moves.push([file, nextRank]);

export const getCastleMoves = ({ position, piece, rank, file, castleDirection }) => {
  const moves = [];

  if(rank !== 4 || file % 7 !== 0 || castleDirection === 'none') {
    return moves;
  }
  if(piece.startsWith('w')) {
   

    if(["left", "both"].includes(castleDirection)  &&
      !position[3][0] &&
      !position[2][0] && 
      !position[1][0] &&
      position[0][0] === 'wr') {
        moves.push([2, 0]);
    }
  }
   if(["right", "both"].includes(castleDirection)  &&
      !position[5][0] &&
      !position[6][0] && 
      position[7][0] === 'wr') {
      moves.push([6, 0]);
    }

   if(piece.startsWith('b')) {
   

    if(["left", "both"].includes(castleDirection)  &&
      !position[3][7] &&
      !position[2][7] && 
      !position[1][7] &&
      position[0][7] === 'br') {
        moves.push([2, 7]);
    }
  }
   if(["right", "both"].includes(castleDirection)  &&
      !position[5][7] &&
      !position[6][7] && 
      position[7][7] === 'br') {
      moves.push([6, 7]);
    }


    
    
  return moves;
  }

export const getCastleDirections = ({castleDirection, rank, piece, file}) =>{
  rank = Number(rank)
  file = Number(file)

  const direction = castleDirection[piece[0]]
  console.log(direction)

  

  if(piece.endsWith('k'))
    return 'none'

  if (file === 0 && rank === 0){

    if(direction === 'both')return 'right'

    if(direction === 'left') return 'none'
  }

   if (rank === 7 && file === 0){
    
    if(direction === 'both')return 'left'

    if(direction === 'right') return 'none'
  }

  // black

  if (rank === 0 && file=== 7){

    if(direction === 'both')return 'right'

    if(direction === 'left') return 'none'
  }

   if (rank === 7 && file === 7){
    
    if(direction === 'both')return 'left'

    if(direction === 'right') return 'none'
  }

  

}


export const getKingPosition = ({position, player}) => {
    let kingPos ;



    position.forEach((file,x) => {
      rank.forEach((rank, y) => {
        if (position[x][y].startsWith(player) && position[x][y].endsWith('k')) {
          kingPos = [x, y]
          
          
        }

      })
    })
    return kingPos

}
