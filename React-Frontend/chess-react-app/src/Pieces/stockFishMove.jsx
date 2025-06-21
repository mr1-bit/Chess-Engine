// Convert FEN to [file][rank] board (file: 0-7, rank: 0-7)
export function fenToBoard(fen) {
  const piecePlacement = fen.split(" ")[0];
  const rows = piecePlacement.split("/");
  // FEN: rank 8 at rows[0], rank 1 at rows[7]
  // We want board[file][rank]
  const board = Array.from({ length: 8 }, () => Array(8).fill(""));
  rows.forEach((row, rankIdx) => {
    let file = 0;
    for (const char of row) {
      if (/\d/.test(char)) {
        file += Number(char);
      } else {
        const color = char === char.toUpperCase() ? "w" : "b";
        const piece = char.toLowerCase();
        board[file][7 - rankIdx] = color + piece; // rank 8 is rankIdx=0, so 7-0=7 (top)
        file++;
      }
    }
  });
  return board;
}

// Convert [file][rank] board to FEN
export function boardToFEN(board) {
  let fen = "";
  for (let rank = 7; rank >= 0; rank--) {
    let empty = 0;
    for (let file = 0; file < 8; file++) {
      const cell = board[file][rank];
      if (!cell) {
        empty++;
      } else {
        if (empty > 0) {
          fen += empty;
          empty = 0;
        }
        const [color, piece] = [cell[0], cell[1]];
        fen += color === "w" ? piece.toUpperCase() : piece;
      }
    }
    if (empty > 0) fen += empty;
    if (rank > 0) fen += "/";
  }
  return fen;
}

// Build full FEN string
export function getFEN(
  board,
  turn = "w",
  castling = "KQkq",
  enPassant = "-",
  halfmove = 0,
  fullmove = 1
) {
  const piecePlacement = boardToFEN(board);
  return `${piecePlacement} ${turn} ${castling} ${enPassant} ${halfmove} ${fullmove}`;
}

// UCI algebraic to [file, rank] (file: 0-7, rank: 0-7)
function algebraicToIndices(square) {
  const file = square.charCodeAt(0) - "a".charCodeAt(0);
  const rank = parseInt(square[1], 10) - 1;
  return [file, rank];
}

// Apply UCI move to [file][rank] board
export function applyUCIMove(board, move) {
  if (!move || move.length < 4) return board.map(col => col.slice());
  const [from, to] = [move.slice(0, 2), move.slice(2, 4)];
  const [fromFile, fromRank] = algebraicToIndices(from);
  const [toFile, toRank] = algebraicToIndices(to);
  const piece = board[fromFile][fromRank];
  const newBoard = board.map(col => col.slice());

  // Handle castling for king moves
  if (piece && piece[1] === "k" && Math.abs(toFile - fromFile) === 2 && fromRank === toRank) {
    // Kingside castling
    if (toFile === 6) {
      newBoard[7][fromRank] = "";
      newBoard[5][fromRank] = piece[0] + "r";
    }
    // Queenside castling
    if (toFile === 2) {
      newBoard[0][fromRank] = "";
      newBoard[3][fromRank] = piece[0] + "r";
    }
  }

  // Handle promotion move like e7e8q in fen
  let promotedPiece = piece;
  if (move.length === 5 && piece && piece[1] === "p") {
    promotedPiece = piece[0] + move[4].toLowerCase();
  }

  newBoard[fromFile][fromRank] = "";
  newBoard[toFile][toRank] = promotedPiece;
  return newBoard;
}