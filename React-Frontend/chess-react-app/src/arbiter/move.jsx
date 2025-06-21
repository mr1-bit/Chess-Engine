import { copyPosition } from "../Board/Bits/helper/helper"

export const movePiece =  ({position, piece, rank, file,  x, y}) => {
    const newPosition = copyPosition(position)
    newPosition[file][rank] = '';
    newPosition[x][y] = piece
    

    return newPosition


}