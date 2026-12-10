import './profile.css'
import React, { useEffect, useState } from 'react'
import api from '../api/axiosInstance'

function Profile() {
  const [profile, setProfile] = useState(null)
  const [gameResults, setGameResults] = useState([])
  const [message, setMessage] = useState('')

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const token = localStorage.getItem('token')
        const headers = { Authorization: `Bearer ${token}` }
        const [profileResponse, resultsResponse] = await Promise.all([
          api.get('http://localhost:3001/profile', { headers }),
          api.get('http://localhost:3001/game-results', { headers }),
        ])
        if (profileResponse.data.success && resultsResponse.data.success) {
          setProfile(profileResponse.data.profile)
          setGameResults(resultsResponse.data.gameResults)
        } else {
          setMessage('Kon profiel niet ophalen.')
        }
      } catch (error) {
        console.error('Unable to load profile and game results:', error)
        setMessage('Profile or game history could not be loaded.')
      }
    }
    fetchProfile()
  }, [])

  if (message) return <div>{message}</div>
  if (!profile) return <div>Loading...</div>

  return (
    <div className="addUser" id="profile-container">
      <section className="profile-summary" aria-labelledby="profile-heading">
        <h3 id="profile-heading">Profile</h3>
        <p>
          <b>Name:</b> {profile.name}
        </p>
        <p>
          <b>Wins:</b> {profile.wins}
        </p>
        <p>
          <b>Losses:</b> {profile.losses}
        </p>
        <p>
          <b>Games Played:</b> {profile.wins + profile.losses}
        </p>
        <p>
          <b>Win Rate:</b>{' '}
          {profile.wins + profile.losses > 0
            ? ((profile.wins / (profile.wins + profile.losses)) * 100).toFixed(2) + '%'
            : 'N/A'}
        </p>
      </section>
      <section className="game-history" aria-labelledby="game-history-heading">
        <h3 id="game-history-heading">Recent games</h3>
        {gameResults.length > 0 ? (
          <ul className="game-history-list" aria-label="Recent game results" tabIndex={0}>
            {gameResults.map(game => (
              <li className="game-history-item" key={game.id}>
                <span className={`game-result game-result-${game.result}`}>{game.result}</span>
                <span>Bot difficulty: {game.difficulty}</span>
                <time dateTime={game.created_at}>{new Date(game.created_at).toLocaleString()}</time>
              </li>
            ))}
          </ul>
        ) : (
          <p className="game-history-empty">No games recorded yet.</p>
        )}
      </section>
    </div>
  )
}

export default Profile
