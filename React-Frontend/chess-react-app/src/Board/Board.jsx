import './Board.css'
import Ranks from './Bits/Ranks'
import Files from './Bits/Files'
import Pieces from '../Pieces/Pieces'
import { useAppContext } from '../Context/context'
import Popup from '../Popup/popup'
import api from '../api/axiosInstance.jsx'
import { useEffect } from 'react'

const GameStatusWatcher = ({ gameStarted, difficulty }) => {
  const { appState } = useAppContext()

  useEffect(() => {
    const isMate = ['mate', 'Mate'].includes(appState.statusPopup)
    const isDraw = ['draw', 'Draw'].includes(appState.statusPopup)
    if (!gameStarted || (!isMate && !isDraw) || !localStorage.getItem('token')) return

    const winner = appState.turn === 'w' ? 'b' : 'w'
    const result = isDraw ? 'draw' : appState.userColor === winner ? 'win' : 'loss'

    api
      .post('http://localhost:3001/update-stats', { result, difficulty })
      .catch(error => console.error('Unable to save game result:', error))
  }, [appState.statusPopup, appState.turn, appState.userColor, difficulty, gameStarted])

  return null
}

const Board = ({ gameStarted, difficulty }) => {
  const ranks = Array(8)
    .fill()
    .map((x, i) => 8 - i)
  const files = Array(8)
    .fill()
    .map((x, i) => i + 1)

  const { appState } = useAppContext()

  const position = appState.position[appState.position.length - 1]

  const getEnemyKingSquare = (position, turn) => {
    const enemy = turn
    for (let file = 0; file < 8; file++) {
      for (let rank = 0; rank < 8; rank++) {
        if (position[file][rank] === enemy + 'k') {
          return { rank, file }
        }
      }
    }

    return null
  }

  const getClassName = (i, j) => {
    let className = 'tile'
    className += (i + j) % 2 === 0 ? '--dark' : '--light'

    // Highlight enemy king
    const enemyKing = getEnemyKingSquare(position, appState.turn)
    if (enemyKing && enemyKing.file === j && enemyKing.rank === i && appState.inCheck) {
      className += ' enemy-king-highlight'
    }

    return className
  }

  return (
    <div className="board">
      <GameStatusWatcher gameStarted={gameStarted} difficulty={difficulty} />
      <Ranks ranks={ranks} />

      <div className="tiles">
        {ranks.map((rank, i) =>
          files.map((file, j) => <div key={file + '-' + rank} className={getClassName(7 - i, j)}></div>)
        )}
      </div>

      <Pieces gameStarted={gameStarted && !['mate', 'Mate', 'draw', 'Draw'].includes(appState.statusPopup)} difficulty={difficulty} />
      <Popup />

      <Files files={files} />
    </div>
  )
}
export default Board
