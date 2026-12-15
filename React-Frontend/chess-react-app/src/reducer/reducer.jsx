import { actionTypes } from "./actions/actionTypes";
import { createInitialGameState, status } from "../App/appConstants";
import arbiter from "../arbiter/arbiter";

export const reducer = (state, action) => {
  if (action) {
    switch (action.type) {
      case actionTypes.NEW_MOVE: {
        let { turn, position, movesList, castleDirection } = state;
        movesList = [...movesList, action.payload.newMove];
        turn = turn === "w" ? "b" : "w";

        const { newPosition, move, piece } = action.payload;
        const castleHistory = [
          ...state.castleHistory,
          {
            castleDirection: { ...castleDirection },
          },
        ];

        const statusResult = arbiter.getGameStatus({
          position: newPosition,
          player: turn,
          lastMove: state.lastMove,
          previousPosition: position[position.length - 1],
          castleDirection,
        });

        // Support both string and object return from arbiter.getGameStatus
        let statusPopup, checkedKingSquare, inCheck;
        if (typeof statusResult === "object") {
          statusPopup = statusResult.status;
          checkedKingSquare = statusResult.kingPos;
          inCheck = statusResult.status === "check";
        } else {
          statusPopup = statusResult;
          inCheck = statusResult === "check";
          checkedKingSquare = null;
          if (inCheck) {
            for (let file = 0; file < 8; file++) {
              for (let rank = 0; rank < 8; rank++) {
                if (newPosition[file][rank] === turn + "k") {
                  checkedKingSquare = { file, rank };
                }
              }
            }
          }
        }

        return {
          ...state,
          turn,
          movesList,
          position: [...state.position, newPosition],
          castleHistory,

          lastMove: {
            piece: action.payload.piece,
            from: action.payload.from,
            to: action.payload.to,
          },
          statusPopup,
          checkedKingSquare,
          inCheck, // <-- set inCheck in appState
          justUndid: false,
        };
      }

      case actionTypes.SET_USER_COLOR: {
        return {
          ...state,
          userColor: action.payload,
        };
      }

      case actionTypes.GENERATE_CANDIDATE_MOVES: {
        return {
          ...state,
          candidateMoves: action.payload.candidateMoves,
        };
      }

      case actionTypes.CLEAR_CANDIDATE_MOVES: {
        return {
          ...state,
          candidateMoves: [],
        };
      }

      case actionTypes.TAKE_BACK: {
        let { position, movesList, turn } = state;
        if (position.length > 1) {
          const movesPerTurn = turn === state.userColor ? 2 : 1;
          const movesToUndo = Math.min(movesPerTurn, position.length - 1);
          position = position.slice(0, -movesToUndo);
          movesList = movesList.slice(0, -movesToUndo);
          for (let i = 0; i < movesToUndo; i++) {
            turn = turn === "w" ? "b" : "w";
          }
          const castleHistory = state.castleHistory.slice(0, -movesToUndo);
          const previousCastleState = castleHistory[castleHistory.length - 1];

          return {
            ...state,
            position,
            movesList,
            turn,
            castleHistory,
            castleDirection: {
              ...previousCastleState.castleDirection,
            },
            justUndid: true,
          };
        }
      }
      default:
        return state;

      case actionTypes.PROMOTION_OPEN: {
        return {
          ...state,
          statusPopup: status.promotion,
          promotionSquare: { ...action.payload },
        };
      }

      case actionTypes.PROMOTION_CLOSE: {
        return {
          ...state,
          statusPopup: status.ongoing,
          promotionSquare: null,
        };
      }
      case actionTypes.NEW_GAME: {
        return createInitialGameState();
      }

      case actionTypes.CAN_CASTLE: {
        const { turn, castleDirection } = state;

        return {
          ...state,
          castleDirection: {
            ...castleDirection,
            [turn]: action.payload,
          },
        };
      }

      case actionTypes.MATE_OPEN: {
        return {
          ...state,
          statusPopup: status.mate,
          promotionSquare: { ...action.payload },
        };
      }

      case actionTypes.MATE_CLOSE: {
        return {
          ...state,
          statusPopup: status.ongoing,
          promotionSquare: null,
        };
      }
    }
    // When making a move:
  } else {
    return state;
  }
};
