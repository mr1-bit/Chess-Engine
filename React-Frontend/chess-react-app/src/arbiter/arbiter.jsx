import { getCastleMoves, getRookMoves } from './getMoves';
import { getBishopMoves } from './getMoves';
import { getQueenMoves } from './getMoves';
import { getKingMoves } from './getMoves';
import { getKnightMoves } from './getMoves';
import { getPawnMoves } from './getMoves';


const arbiter = {
    getRegularMoves: function({position, piece, rank, file, lastMove, previousPosition, castleDirection}) {
        // Provide a default empty object if lastMove is undefined
        lastMove = lastMove || {};
        if(piece.endsWith('R') || piece.endsWith('r')) {
            return getRookMoves({position, piece, rank, file});
        } else if(piece.endsWith('B') || piece.endsWith('b')) {
            return getBishopMoves({position, piece, rank, file});
        } else if(piece.endsWith('Q') || piece.endsWith('q')) {
            return getQueenMoves({position, piece, rank, file});
        } else if(piece.endsWith('K') || piece.endsWith('k')) {
            return getKingMoves({position, piece, rank, file, castleDirection});
        } else if(piece.endsWith('N') || piece.endsWith('n')) {
            return getKnightMoves({position, piece, rank, file});
        } else if(piece.endsWith('p')) {
            return getPawnMoves({position, previousPosition, piece, rank, file, lastMove});
        }
    },


    // getValidMoves : function({position, piece, rank, file, lastMove, previousPosition}) {
    //     let moves = this.getRegularMoves({position, piece, rank, file, lastMove, previousPosition});
    //     if(piece.endsWith('p')) {
    //        moves = [
    //         ...moves,
    //         ...getPawnMoves({position, previousPosition, piece, rank, file, lastMove})
    //        ]
    //     }
    //     return moves;
    // }
}

export default arbiter;