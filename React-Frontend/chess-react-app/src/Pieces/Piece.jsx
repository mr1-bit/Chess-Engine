import { useAppContext } from '../context/context';
import { generateCandidateMoves } from '../reducer/actions/move';
import arbiter from '../arbiter/arbiter';

const Piece = ({ piece, file, rank }) => {
  const { appState, dispatch } = useAppContext();
  const { turn, position, lastMove, castleDirection } = appState;

  const currentPosition = position[position.length - 1];

  const onDragStart = (event) => {
    event.dataTransfer.setData('text/plain', `${piece}, ${file}, ${rank}`);
    event.dataTransfer.effectAllowed = 'move';

    setTimeout(() => {
      event.target.style.display = 'none';
    }, 0);

    if (turn === piece[0]) {
      const castling = castleDirection[turn];

      const candidateMoves = arbiter.getValidMoves({
        position: currentPosition,
        piece,
        castleDirection: castling,
        previousPosition: position[position.length - 2],
        file,
        rank,
        lastMove
      });

      dispatch(generateCandidateMoves({ candidateMoves, piece, file, rank }));
    }
  };

  const onDragEnd = (event) => {
    event.target.style.display = 'block';
  };

  return (
    <div
      className={`piece ${piece} p-${file}${rank}`}
      draggable={true}
      onDragStart={onDragStart}
      onDragEnd={onDragEnd}
    ></div>
  );
};

export default Piece;