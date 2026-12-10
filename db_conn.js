let mysql = require('mysql')

let connection = mysql.createConnection({
  host: process.env.DB_HOST || 'localhost',
  port: Number(process.env.DB_PORT || 3306),
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'chess_engine',
})

connection.connect(function (err) {
  if (err) throw err
  console.log('Database connected!')
})

module.exports = connection
