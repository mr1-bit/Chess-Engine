import { createPosition } from "../Board/Bits/helper/helper";
import MovesList from "../Control/Bits/MovesList";




export const status = {
    'ongoing': "Ongoing",
    'check': "Check",
    'stalemate': "Stalemate",
    'draw': "Draw",
    'promotion': "Promoting",
    'black': "Black",
    'white': "White",
    'mate': 'Mate'
    
}

export const initGameState = {
    position : [createPosition()],
    turn : 'w',
      candidateMoves : [],
    movesList: [],
    statusPopup : status.ongoing,
    castleDirection: {
        w: "both",
        b: "both"
    },
    promotionSquare: null,
    inCheck : false,
    canCastle : true,
    userColor: 'w',
    isHuman : true,


}
// export const initialGameState = {
//   position: Array(8).fill(null).map(() => Array(8).fill('')),
//   turn: 'w'
// };
