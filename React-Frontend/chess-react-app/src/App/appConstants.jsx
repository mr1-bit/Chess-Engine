import { createPosition } from '../Board/Bits/helper/helper'
import MovesList from '../Control/Bits/MovesList'

export const status = {
  ongoing: 'Ongoing',
  check: 'Check',
  stalemate: 'Stalemate',
  draw: 'Draw',
  promotion: 'Promoting',
  black: 'Black',
  white: 'White',
  mate: 'Mate',
}

export const createInitialGameState = () => {
  const castleDirection = {
    w: 'both',
    b: 'both',
  }

  return {
    position: [createPosition()],
    turn: 'w',
    candidateMoves: [],
    movesList: [],
    statusPopup: status.ongoing,
    castleDirection,
    castleHistory: [
      {
        castleDirection: { ...castleDirection },
      },
    ],
    promotionSquare: null,
    inCheck: false,
    userColor: 'w',
    isHuman: true,
  }
}

export const initGameState = createInitialGameState()
