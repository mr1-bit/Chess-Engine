import { actionTypes } from "./actions/actionTypes";

export const reducer = (state, action) => {
    console.log("reducer", state);
    // console.log("action", action);
    if(action){
    //    console.log("payload", action.payload.newPosition)
    switch (action.type) {
        
       case actionTypes.NEW_MOVE: {
           let {turn, position} = state

           turn = turn === 'w' ? 'B' : "w"
        return {
    
            ...state,
            turn,
            position: [...state.position, action.payload.newPosition]
        };
}
        default:
            return state;
    }}
    else{
        return state;
    }
};