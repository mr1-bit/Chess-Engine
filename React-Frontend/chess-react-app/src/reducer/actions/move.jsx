
import { actionTypes } from "./actionTypes"
export const makeNewMove = ({newPosition,newMove, from, to}) => {
    return{
        type : actionTypes.NEW_MOVE,
        payload : {newPosition, newMove, from, to},
    }
}

export const generateCandidateMoves = ({candidateMoves, piece, rank, file}) => {   
    return {
        type: actionTypes.GENERATE_CANDIDATE_MOVES,
        payload: {candidateMoves, piece, rank, file}
    }
}


export const clearCandidateMoves = () => {
    return {
        type: actionTypes.CLEAR_CANDIDATE_MOVES
    }
}


export const takeBack = () => {
    return {
        type: actionTypes.TAKE_BACK
    }
}
