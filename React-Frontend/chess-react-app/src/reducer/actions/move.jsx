

export const makeNewMove = ({newPosition}) => {
    // console.log("makeNewMove", newPosition);
    return{
        type : "NEW_MOVE",
        payload : {newPosition},
        // position: {newPosition}
    }
}