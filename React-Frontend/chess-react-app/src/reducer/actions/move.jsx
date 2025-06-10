
import { actionTypes } from "./actionTypes"
export const makeNewMove = ({newPosition, move, piece}) => {
    // console.log("makeNewMove", newPosition);
    return{
        type : actionTypes.NEW_MOVE,
        payload : {newPosition, move, piece},
        // position: {newPosition}
    }
}