

import { getCastleMoves, getRookMoves } from './getMoves';
import { getBishopMoves } from './getMoves';
import { getQueenMoves } from './getMoves';
import { getKingMoves } from './getMoves';
import { getKnightMoves } from './getMoves';
import { getPawnMoves } from './getMoves';
import { movePiece } from './move';

 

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

    getValidMoves : function({position, piece, rank, file, lastMove, previousPosition, castleDirection}) {
    let moves = this.getRegularMoves({position, piece, rank, file, lastMove, previousPosition, castleDirection });
    // Filter out moves that leave the king in check
    const legalMoves = [];
    moves.forEach(([x, y]) => {
        const newPosition = movePiece({position, piece, rank, file, x, y});
        if (!this.isPlayerInCheck({ position: newPosition, player: piece[0] })) {
            legalMoves.push([x, y]);
        }
    });
    return legalMoves;
},

    preformMove: function({position, piece, rank, file, castleDirection}) {
        return movePiece({position, piece, rank, file, castleDirection})
    },

isPlayerInCheck: function({ position, player }) {
    // Find the king's position
    let kingPos = null;
    for (let file = 0; file < 8; file++) {
        for (let rank = 0; rank < 8; rank++) {
            if (position[file][rank] === player + 'k') {
                kingPos = { file, rank };
                // console.log(`King found for ${player} at`, kingPos);
                break;
            }
        }
    }
    if (!kingPos) {
        // console.log(`No king found for ${player}`);
        return false;
    }

    // Check if any enemy piece (not king) attacks the king
    const enemy = player === 'w' ? 'b' : 'w';
    for (let file = 0; file < 8; file++) {
        for (let rank = 0; rank < 8; rank++) {
            const piece = position[file][rank];
            if (piece && piece[0] === enemy && piece[1] !== 'k') {
                const moves = this.getRegularMoves({
                    position,
                    piece,
                    file,
                    rank
                });
                // Log each enemy piece and its moves
                // console.log(`Enemy piece ${piece} at (${file},${rank}) can move to:`, moves);
                if (moves.some(([x, y]) => x === kingPos.file && y === kingPos.rank)) {
                    // console.log(`King at ${kingPos.file},${kingPos.rank} is attacked by ${piece} at ${file},${rank}`);
                    return true;
                }
            }
        }
    }
    // console.log(`King at ${kingPos.file},${kingPos.rank} is NOT in check`);
    return false;
},

hasInsufficientMaterial: function(position) {
    // Count all pieces except kings and check for pawns, queens, or rooks
    let nonKingCount = 0;
    let hasPawn = false;
    let hasQueenOrRook = false;
    for (let file = 0; file < 8; file++) {
        for (let rank = 0; rank < 8; rank++) {
            const piece = position[file][rank];
            if (piece && piece !== '' && piece[1].toLowerCase() !== 'k') {
                nonKingCount++;
                const type = piece[1].toLowerCase();
                if (type === 'p') hasPawn = true;
                if (type === 'q' || type === 'r') hasQueenOrRook = true;
            }
        }
    }
    // If less than 2 non-king pieces, and no pawns, queens, or rooks, it's a draw
    return nonKingCount < 2 && !hasPawn && !hasQueenOrRook;
},
getGameStatus: function({ position, player, lastMove, previousPosition, castleDirection }) {
    // Insufficient material check
    if (this.hasInsufficientMaterial(position)) {
        return { status : "draw"  };
    }

    // Find the king's position
    let kingPos = null;
    for (let file = 0; file < 8; file++) {
        for (let rank = 0; rank < 8; rank++) {
            if (position[file][rank] === player + 'k') {
                kingPos = { file, rank };
            }
        }
    }

    // Check if player is in check
    const inCheck = this.isPlayerInCheck({ position, player });

    // Check if player has any legal moves
    let hasLegalMove = false;
    for (let file = 0; file < 8; file++) {
        for (let rank = 0; rank < 8; rank++) {
            const piece = position[file][rank];
            if (piece && piece[0] === player) {
                const moves = this.getValidMoves({
                    position,
                    piece,
                    file,
                    rank,
                    lastMove,
                    previousPosition,
                    castleDirection
                });
                if (moves.length > 0) {
                    hasLegalMove = true;
                    break;
                }
            }
        }
        if (hasLegalMove) break;
    }

    if (inCheck && !hasLegalMove) {
        return { status: "mate", kingPos };
    }
    if (inCheck) {
        return { status: "check", inCheck : true };
    }
    return { status: "ok", kingPos: null };
},

}
export default arbiter;