import { actionTypes } from "./actions/actionTypes";
import { status } from "../App/appConstants";

export const reducer = (state, action) => {
    if(action){
  
    switch (action.type) {
        
     case actionTypes.NEW_MOVE: {
    let {turn, position, moveHistory} = state;
    turn = turn === 'w' ? 'b' : 'w';

           const { newPosition, move, piece } = action.payload;
    return {
        ...state,
        turn,
        position: [...state.position, action.payload.newPosition],
            moveHistory: [...(moveHistory || []), {move, piece}],
        lastMove: {
            piece: action.payload.piece, 
            from: action.payload.from,   
            to: action.payload.to        
        }
    };
}
        case actionTypes.GENERATE_CANDIDATE_MOVES: {
            return {
                ...state,
                candidateMoves: action.payload.candidateMoves,
            };
        }


        case actionTypes.CLEAR_CANDIDATE_MOVES: {
            return {
                ...state,
                candidateMoves: [],
            };
        }

        case actionTypes.PROMOTION_OPEN: {
            return {
                ...state,
                statusPopup: status.promotion,
                promotionSquare: {...action.payload}
            };
        }

        case actionTypes.PROMOTION_CLOSE: {
            return {
                ...state,
                statusPopup: status.ongoing,
                promotionSquare: null
            };
        }


        case actionTypes.CAN_CASTLE: {

            let {turn, castleDirection} = state

            castleDirection[turn] = action.payload

            return{
                ...state, 
                castleDirection: {
                    ...castleDirection,
                    [turn] : action.payload
                }
               
            }
        }


        default:
            return state;
    }

    // When making a move:

    } else {
        return state;
    }
};