import { copyPosition } from '../Board/Bits/helper/helper'

export const movePiece = ({ position, piece, rank, file, x, y }) => {
  const newPosition = copyPosition(position)
  newPosition[file][rank] = ''
  newPosition[x][y] = piece

  if (piece.endsWith('k') && rank === y && Math.abs(file - x) === 2) {
    const rookFromFile = x > file ? 7 : 0
    const rookToFile = x > file ? 5 : 3
    newPosition[rookFromFile][rank] = ''
    newPosition[rookToFile][rank] = piece[0] + 'r'
  }

  return newPosition
}
