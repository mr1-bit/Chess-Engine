import { makeNewMove } from "../reducer/actions/move.jsx";
import { getFEN, fenToBoard, applyUCIMove } from "./stockFishMove.jsx";

// Fetch best move from Stockfish API
export async function getStockfishBestMove(fen, depth = 14) {
    const url = "https://stockfish.online/api/s/v2.php";
    const params = new URLSearchParams({ fen, depth });
    const response = await fetch(`${url}?${params.toString()}`);
    if (!response.ok) throw new Error("Stockfish API error");
    return await response.json();
}

export async function fetchAndDispatchStockfishMove({ currentPosition, turn, dispatch }) {
    const fen = getFEN(currentPosition, turn);
    // Random depth between 11 and 16 // 16 is max
    const depth = Math.floor(Math.random() * 6) + 10;
    try {
        const data = await getStockfishBestMove(fen, depth);
        if (data && data.success) {
            const move = data.bestmove?.split(" ")[1];
            const board = fenToBoard(fen);
            const newPosition = applyUCIMove(board, move);
            dispatch(makeNewMove({ newPosition }));
        } else if (data && (data.data || data.error)) {
            console.error("Stockfish API error:", data.data || data.error);
        } else {
            console.error("Stockfish API error: Unexpected response", data);
        }
    } catch (e) {
        console.error("Error fetching best move:", e);
    }
}