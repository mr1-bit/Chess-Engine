import { createPosition } from "../Board/Bits/helper/helper";



export const initGameState = {
    position : [createPosition()],
    turn : 'w',
   moveHistory: []
}
// export const initialGameState = {
//   position: Array(8).fill(null).map(() => Array(8).fill('')),
//   turn: 'w'
// };
