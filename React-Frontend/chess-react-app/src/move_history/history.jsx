// import React, { useEffect } from "react";
// import { useAppContext } from "../context/context";
// import "../move_history/history.css";

// function MoveHistory() {
//     const { appState } = useAppContext();
//     const moves = appState.moveHistory || [];

//     useEffect(() => {
//         console.log("Move history:", moves);
//     }, [moves]);

//     const getPieceName = (piece) => {
//         if (!piece) return "";
//         const map = {
//             'p': 'Pawn',
//             'n': 'Knight',
//             'b': 'Bishop',
//             'r': 'Rook',
//             'q': 'Queen',
//             'k': 'King'
//         };
//         return (piece[0] === 'w' ? 'White ' : 'Black ') + (map[piece[1]] || piece[1]);
//     };

//     // Group moves into pairs: [[whiteMove, blackMove], ...]
//     const movePairs = [];
//     for (let i = 0; i < moves.length; i += 2) {
//         movePairs.push([moves[i], moves[i + 1]]);
	   
//     }
// // style={{ width: "260px", background: "#fff", padding: "10px", borderRadius: "8px", marginLeft: "20px" 
//     return (
//         <div className="move-history" >
//             {/* <h4>Move History</h4> */}
//             <div className="move-history-table-wrapper">
//             <table style={{ width: "100%" }}>
//                 <thead>
//                     <tr>
// 					<th></th>
//                     	<th style={{ textAlign: "left" }}>White</th>
//                     	<th style={{ textAlign: "left" }}>Black</th>
//                     </tr>
//                 </thead>
//                 <tbody>
//                     {movePairs.map((pair, idx) => (
//                         <tr key={idx}>  
// 					<td>
// 					{idx+1}
// 					</td>
//                             <td>
//                                 {pair[0]
//                                     ? `${pair[0].move} ${pair[0].piece ? `${getPieceName(pair[0].piece)}` : ""}`
//                                     : ""}
//                             </td>
//                             <td>
//                                 {pair[1]
//                                     ? `${pair[1].move} ${pair[1].piece ? `${getPieceName(pair[1].piece)}` : ""}`
//                                     : ""}
//                             </td>
//                         </tr>
//                     ))}
//                 </tbody>
//             </table>
//             </div>
//             <div className="move-history-controls">
//                 <button onMouseUp={e => e.currentTarget.blur()}> 
//                     <i className="bi bi-arrow-left"></i>
//                 </button>
//                 <button onMouseUp={e => e.currentTarget.blur()}> 
//                     <i className="bi bi-arrow-right"></i>
//                 </button>
//             </div>
//         </div>
//     );
// }

// export default MoveHistory;