import { actionTypes } from './actionTypes'

export const openPromotion = ({ rank, file, x, y }) => {
  return {
    type: actionTypes.PROMOTION_OPEN,
    payload: {
      rank,
      file,
      x,
      y,
    },
  }
}

export const closePopup = () => {
  return {
    type: actionTypes.NEW_GAME,
  }
}

export const closePopupMate = () => {
  return {
    type: actionTypes.NEW_GAME,
  }
}
export const closePopupDraw = () => {
  return {
    type: actionTypes.NEW_GAME,
  }
}
