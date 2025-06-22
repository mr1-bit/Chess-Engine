import actionTypes from "./actionTypes"

export const updateCastling = direction => {

    return{
        type: actionTypes.CAN_CASTLE,
        payload : direction
    }

}

export const setUserColor = (color) => ({
    type: "SET_USER_COLOR",
    payload: color,
});