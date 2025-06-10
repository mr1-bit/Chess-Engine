import { actionTypes } from "./actions/actionTypes";

export const reducer = (state, action) => {
    console.log("reducer", state);
    // console.log("action", action);
    if(action){
    //    console.log("payload", action.payload.newPosition)
    switch (action.type) {
        
       case actionTypes.NEW_MOVE: {
           let {turn, position, moveHistory} = state

           turn = turn === 'w' ? 'B' : "w"

           const { newPosition, move, piece } = action.payload;
        return {
    
            ...state,
            turn,
            position: [...state.position, action.payload.newPosition],
            moveHistory: [...(moveHistory || []), {move, piece}]
        };
}
        default:
            return state;
    }}
    else{
        return state;
    }
};