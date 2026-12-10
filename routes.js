const conn_db = require('./db_conn')

const bodyParser = require('body-parser') // body-parser is een middleware

const cors = require('cors')

const jwt = require('jsonwebtoken')
require('dotenv').config()
const JWT_SECRET = process.env.JWT_SECRET || 'your_secret_key'

conn_db.query(
  `CREATE TABLE IF NOT EXISTS game_results (
    id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
    account_id INT NOT NULL,
    player_name VARCHAR(255) NOT NULL,
    result ENUM('win', 'loss', 'draw') NOT NULL,
    difficulty TINYINT UNSIGNED NOT NULL,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    KEY idx_game_results_account_id (account_id)
  ) ENGINE=InnoDB`,
  err => {
    if (err) console.error('Could not initialize game_results table:', err)
  }
)

module.exports = function (app) {
  const bcrypt = require('bcrypt')
  const saltRounds = 10
  app.use(cors())
  app.use(bodyParser.json())
  app.use(bodyParser.urlencoded({ extended: false }))

  function authenticateToken(req, res, next) {
    const authHeader = req.headers['authorization']
    const token = authHeader && authHeader.split(' ')[1]
    if (!token) return res.status(401).send({ success: false, message: 'Geen token' })

    jwt.verify(token, JWT_SECRET, (err, user) => {
      if (err) return res.status(403).send({ success: false, message: 'Ongeldige token' })
      req.user = user
      next()
    })
  }

  function requireAdmin(req, res, next) {
    const userId = req.user.id
    const sql = 'SELECT is_admin FROM accounts WHERE id = ?'
    conn_db.query(sql, [userId], (err, results) => {
      if (err || results.length === 0) {
        return res.status(403).send({ success: false, message: 'Geen toegang' })
      }
      if (!results[0].is_admin) {
        return res.status(403).send({ success: false, message: 'Geen admin rechten' })
      }
      next()
    })
  }

  app.post('/login', function (req, res) {
    const { name, password } = req.body

    const sql = `SELECT * FROM accounts WHERE name = ?`

    conn_db.query(sql, [name], async function (err, results) {
      if (err) {
        console.error(err)
        return res.status(500).send({ success: false, message: 'Serverfout' })
      }

      if (results.length === 0) {
        return res.status(401).send({ success: false, message: 'Naam of wachtwoord fout' })
      }

      const user = results[0]

      const passwordMatch = await bcrypt.compare(password, user.password)

      if (!passwordMatch) {
        return res.status(401).send({ success: false, message: 'Naam of wachtwoord fout' })
      }

      const token = jwt.sign({ id: user.id, name: user.name }, JWT_SECRET, { expiresIn: '1h' })
      res.send({
        success: true,
        message: 'Ingelogd',
        user: { id: user.id, name: user.name },
        token,
      })
    })
  })

  app.post('/register', async function (req, res) {
    const { name, password } = req.body

    try {
      const hashedPassword = await bcrypt.hash(password, saltRounds)
      const sql = `INSERT INTO accounts (name, password) VALUES (?, ?)`

      conn_db.query(sql, [name, hashedPassword], function (err, result) {
        if (err) {
          console.error('DB fout bij register:', err)
          return res.status(500).send({ success: false, message: 'DB fout' })
        }
        res.send({ success: true, message: 'Account aangemaakt' })
      })
    } catch (err) {
      console.error('Server fout:', err)
      res.status(500).send({ success: false, message: 'Server fout' })
    }
  })

  app.get('/protected', authenticateToken, (req, res) => {
    res.send({ message: 'Toegang toegestaan', user: req.user })
  })

  app.get('/profile', authenticateToken, (req, res) => {
    const userId = req.user.id

    const sql = 'SELECT name, rating, wins, losses, is_admin FROM accounts WHERE id = ?'
    conn_db.query(sql, [userId], (err, results) => {
      if (err) {
        return res.status(500).send({ success: false, message: 'Serverfout' })
      }
      if (results.length === 0) {
        return res.status(404).send({ success: false, message: 'Gebruiker niet gevonden' })
      }
      res.send({ success: true, profile: results[0] })
    })
  })

  app.get('/game-results', authenticateToken, (req, res) => {
    const sql =
      'SELECT id, result, difficulty, created_at FROM game_results WHERE account_id = ? ORDER BY created_at DESC, id DESC LIMIT 100'
    conn_db.query(sql, [req.user.id], (err, results) => {
      if (err) {
        console.error('Could not load game results:', err)
        return res.status(500).send({ success: false, message: 'Could not load game results' })
      }
      res.send({ success: true, gameResults: results })
    })
  })

  app.post('/admin/add-user-stats', authenticateToken, requireAdmin, (req, res) => {
    const { name, rating, wins, losses } = req.body
    const sql = 'UPDATE accounts SET  rating = rating + ?, wins = wins + ?, losses = losses + ? WHERE name = ?'
    conn_db.query(
      sql,
      [parseInt(rating, 10) || 0, parseInt(wins, 10) || 0, parseInt(losses, 10) || 0, name],
      (err, result) => {
        if (err) {
          return res.status(500).send({ success: false, message: 'DB fout' })
        }
        res.send({ success: true, message: 'Gebruiker bijgewerkt' })
      }
    )
  })

  app.post('/admin/update-user', authenticateToken, requireAdmin, (req, res) => {
    const { name, rating, wins, losses } = req.body
    const sql = 'UPDATE accounts SET rating = ?, wins = ?, losses = ? WHERE name = ?'
    conn_db.query(
      sql,
      [parseInt(rating, 10) || 0, parseInt(wins, 10) || 0, parseInt(losses, 10) || 0, name],
      (err, result) => {
        if (err) {
          return res.status(500).send({ success: false, message: 'DB fout' })
        }
        res.send({ success: true, message: 'Gebruiker bijgewerkt' })
      }
    )
  })

  app.post('/update-stats', authenticateToken, (req, res) => {
    const userId = req.user.id
    const { result: outcome, difficulty } = req.body
    const level = Number(difficulty)
    if (!['win', 'loss', 'draw'].includes(outcome) || !Number.isInteger(level) || level < 1 || level > 15) {
      return res.status(400).send({ success: false, message: 'Invalid game result or difficulty' })
    }

    conn_db.query('SELECT name FROM accounts WHERE id = ?', [userId], (err, accounts) => {
      if (err) {
        console.error('Could not load account for game result:', err)
        return res.status(500).send({ success: false, message: 'Could not save game result' })
      }
      if (accounts.length === 0) {
        return res.status(404).send({ success: false, message: 'Account not found' })
      }

      const saveGameResult = () => {
        conn_db.query(
          'INSERT INTO game_results (account_id, player_name, result, difficulty) VALUES (?, ?, ?, ?)',
          [userId, accounts[0].name, outcome, level],
          insertError => {
            if (insertError) {
              console.error('Could not record game result:', insertError)
              return res.status(500).send({ success: false, message: 'Could not save game result' })
            }
            res.send({ success: true, message: 'Game result saved' })
          }
        )
      }

      if (outcome === 'draw') {
        return saveGameResult()
      }

      const sql =
        outcome === 'win'
          ? 'UPDATE accounts SET wins = wins + 1 WHERE id = ?'
          : 'UPDATE accounts SET losses = losses + 1 WHERE id = ?'
      conn_db.query(sql, [userId], (updateError, updateResult) => {
        if (updateError) {
          console.error('Could not update account game stats:', updateError)
          return res.status(500).send({ success: false, message: 'Could not update game stats' })
        }
        if (updateResult.affectedRows === 0) {
          return res.status(404).send({ success: false, message: 'Account not found' })
        }
        saveGameResult()
      })
    })
  })
}
