

export const reducer = (state, action) => {
    console.log("reducer", state);
    // console.log("action", action);
    if(action){
       console.log("payload", action.payload.newPosition)
    switch (action.type) {
        
       case "NEW_MOVE": {
        return {
            ...state,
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