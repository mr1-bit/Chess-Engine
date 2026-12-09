import { useAppContext } from '../context/context'
import { generateCandidateMoves } from '../reducer/actions/move'
import arbiter from '../arbiter/arbiter'

const Piece = ({ piece, file, rank, draggable }) => {
  const { appState, dispatch } = useAppContext()
  const { turn, position, lastMove, castleDirection } = appState

  const currentPosition = position[position.length - 1]

  const onDragStart = event => {
    if (!draggable) {
      event.preventDefault()
      return
    }
    event.dataTransfer.setData('text/plain', `${piece}, ${file}, ${rank}`)
    event.dataTransfer.effectAllowed = 'move'
    const pieceBounds = event.currentTarget.getBoundingClientRect()
    event.dataTransfer.setDragImage(event.currentTarget, pieceBounds.width / 2, pieceBounds.height / 2)
    event.currentTarget.classList.add('piece--dragging')

    if (turn === piece[0]) {
      const castling = castleDirection[turn]

      const candidateMoves = arbiter.getValidMoves({
        position: currentPosition,
        piece,
        castleDirection: castling,
        previousPosition: position[position.length - 2],
        file,
        rank,
        lastMove,
      })

      dispatch(generateCandidateMoves({ candidateMoves, piece, file, rank }))
    }
  }

  const onDragEnd = event => {
    event.currentTarget.classList.remove('piece--dragging')
  }

  return (
    <div
      className={`piece ${piece} p-${file}${rank}`}
      draggable={draggable}
      onDragStart={onDragStart}
      onDragEnd={onDragEnd}
    ></div>
  )
}

export default Piece
