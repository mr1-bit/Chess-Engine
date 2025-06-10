
import { actionTypes } from "./actionTypes"
export const makeNewMove = ({newPosition}) => {
    // console.log("makeNewMove", newPosition);
    return{
        type : actionTypes.NEW_MOVE,
        payload : {newPosition},
        // position: {newPosition}
    }
}