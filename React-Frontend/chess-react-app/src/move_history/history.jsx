import React, { useEffect } from "react";
import { useAppContext } from "../context/context";

function MoveHistory() {
    const { appState } = useAppContext();
    const moves = appState.moveHistory || [];

    useEffect(() => {
        console.log("Move history:", moves);
    }, [moves]);

    // Helper to show piece as a letter (optional)
    const getPieceName = (piece) => {
        if (!piece) return "";
        const map = {
            'p': 'Pawn',
            'n': 'Knight',
            'b': 'Bishop',
            'r': 'Rook',
            'q': 'Queen',
            'k': 'King'
        };
        
        return (piece[0] === 'w' ? 'White ' : 'Black ') + (map[piece[1]] || piece[1]);
    };

    return (
        <div className="move-history" style={{ width: "200px", background: "#fff", padding: "10px", borderRadius: "8px", marginLeft: "20px" }}>
            <h4>Move History</h4>
            <ol>
                {moves.map((entry, idx) => (
                    <li key={idx}>
                         {entry.piece ? `${getPieceName(entry.piece)}` : ""} {entry.move}
                    </li>
                ))}
            </ol>
        </div>
    );
}

export default MoveHistory;