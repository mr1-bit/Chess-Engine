import { createPosition } from "../Board/Bits/helper/helper";



export const initGameState = {
    position : [createPosition()],
    turn : 'w',
      candidateMoves : [],
    castling: {
        wks: true, // white king-side
        wqs: true, // white queen-side
        bks: true, // black king-side
        bqs: true  // black queen-side
    },
    moveHistory: []
}
// export const initialGameState = {
//   position: Array(8).fill(null).map(() => Array(8).fill('')),
//   turn: 'w'
// };
