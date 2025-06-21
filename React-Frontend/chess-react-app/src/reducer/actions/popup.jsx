import { createPosition } from "../../Board/Bits/helper/helper";
import { actionTypes } from "./actionTypes";

export const openPromotion = ({ rank, file, x, y }) => {
    return {
        type: actionTypes.PROMOTION_OPEN,
        payload: {
            rank,
            file,
            x,
            y
        }
    };
}

export const closePopup = () => {
    return {
        type: actionTypes.PROMOTION_CLOSE,
        type : actionTypes.MATE_CLOSE
    };
    
};


export const closePopupMate = () => {
    return {
        type : actionTypes.MATE_CLOSE,
        type : actionTypes.NEW_GAME
    }
}
export const closePopupDraw = () => {
    return {
        type : actionTypes.MATE_CLOSE,
        type : actionTypes.NEW_GAME
    }
}