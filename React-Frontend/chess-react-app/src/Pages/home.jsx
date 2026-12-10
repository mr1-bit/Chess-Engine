import Board from '../Board/Board.jsx'
import Control from '../Control/Control.jsx'
import MovesList from '../Control/Bits/MovesList.jsx'
import TakeBack from '../Control/Bits/TakeBack.jsx'
import SwapColorsButton from '../Control/color.jsx'
import { useEffect, useState } from 'react'
import { useAppContext } from '../Context/context.jsx'
import { actionTypes } from '../reducer/actions/actionTypes.jsx'
import '../index.css'
import './home.css'

function Home() {
  const { appState, dispatch } = useAppContext()
  const [gameStarted, setGameStarted] = useState(false)
  const [gameFinished, setGameFinished] = useState(false)
  const [difficulty, setDifficulty] = useState(8)
  const isTerminal = ['mate', 'Mate', 'draw', 'Draw'].includes(appState.statusPopup)

  useEffect(() => {
    if (isTerminal) setGameFinished(true)
  }, [isTerminal])

  const handlePlay = () => {
    if (gameFinished) {
      dispatch({ type: actionTypes.NEW_GAME })
      setGameFinished(false)
    }
    setGameStarted(true)
  }

  return (
    <div className="HomeContainer">
      <div className="BoardContainer">
        <Board gameStarted={gameStarted} difficulty={difficulty} />
      </div>
      <div className="MoveHistoryContainer">
        <Control>
          <section className="game-panel" aria-label="Game controls">
            <h1>Chess</h1>
            <p>{gameFinished ? 'Game over. Ready for another match?' : 'Set your level and start a match.'}</p>
            <div className="game-actions">
              <button
                className="play-button"
                type="button"
                onClick={handlePlay}
                disabled={gameStarted && !gameFinished}
              >
                {gameFinished ? 'Play again' : gameStarted ? 'Game in progress' : 'Play'}
              </button>
              <label className="difficulty-control">
                Difficulty
                <select
                  className="difficulty-select"
                  value={difficulty}
                  onChange={event => setDifficulty(Number(event.target.value))}
                  disabled={gameStarted && !gameFinished}
                  aria-label="AI difficulty"
                >
                  {Array.from({ length: 15 }, (_, index) => index + 1).map(level => (
                    <option key={level} value={level}>
                      {level}
                    </option>
                  ))}
                </select>
              </label>
            </div>
          </section>
          <h2 className="moves-heading">Moves</h2>
          <MovesList />
          <TakeBack />
          <SwapColorsButton />
        </Control>
      </div>
    </div>
  )
}

export default Home
