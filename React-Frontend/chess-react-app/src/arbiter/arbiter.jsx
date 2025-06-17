import { getRookMoves } from './getMoves';
import { getBishopMoves } from './getMoves';
import { getQueenMoves } from './getMoves';
import { getKingMoves } from './getMoves';
import { getKnightMoves } from './getMoves';
import { getPawnMoves } from './getMoves';


const arbiter = {
    getRegularMoves: function({position, piece, rank, file, lastMove, previousPosition}) {
        // Provide a default empty object if lastMove is undefined
        lastMove = lastMove || {};
        if(piece.endsWith('R') || piece.endsWith('r')) {
            return getRookMoves({position, piece, rank, file});
        } else if(piece.endsWith('B') || piece.endsWith('b')) {
            return getBishopMoves({position, piece, rank, file});
        } else if(piece.endsWith('Q') || piece.endsWith('q')) {
            return getQueenMoves({position, piece, rank, file});
        } else if(piece.endsWith('K') || piece.endsWith('k')) {
            return getKingMoves({position, piece, rank, file});
        } else if(piece.endsWith('N') || piece.endsWith('n')) {
            return getKnightMoves({position, piece, rank, file});
        } else if(piece.endsWith('p')) {
            return getPawnMoves({position, previousPosition, piece, rank, file, lastMove});
        }
    }
}

export default arbiter;