
const conn_db = require("./db_conn");  

const bodyParser = require('body-parser'); // body-parser is een middleware

const cors = require('cors');

const jwt = require('jsonwebtoken');
require('dotenv').config();
const JWT_SECRET = 'your_secret_key'; 


module.exports = function (app) {

    const bcrypt = require('bcrypt');
    const saltRounds = 10;
    app.use(cors());
    app.use(bodyParser.json());
    app.use(bodyParser.urlencoded({ extended: false }))


function authenticateToken(req, res, next) {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];
    if (!token) return res.status(401).send({ success: false, message: "Geen token" });

    jwt.verify(token, JWT_SECRET, (err, user) => {
        if (err) return res.status(403).send({ success: false, message: "Ongeldige token" });
        req.user = user;
        next();
    });
}

function requireAdmin(req, res, next) {
    const userId = req.user.id;
    const sql = 'SELECT is_admin FROM accounts WHERE id = ?';
    conn_db.query(sql, [userId], (err, results) => {
        if (err || results.length === 0) {
            return res.status(403).send({ success: false, message: "Geen toegang" });
        }
        if (!results[0].is_admin) {
            return res.status(403).send({ success: false, message: "Geen admin rechten" });
        }
        next();
    });
}


    app.post('/login', function (req, res) {
        const { name, password } = req.body;

        const sql = `SELECT * FROM accounts WHERE name = ?`;

        conn_db.query(sql, [name], async function (err, results) {
            if (err) {
                console.error(err);
                return res.status(500).send({ success: false, message: "Serverfout" });
            }

            if (results.length === 0) {
                return res.status(401).send({ success: false, message: "Naam of wachtwoord fout" });
            }

            const user = results[0];

            const passwordMatch = await bcrypt.compare(password, user.password);

            if (!passwordMatch) {
                return res.status(401).send({ success: false, message: "Naam of wachtwoord fout" });
            }

            
            const token = jwt.sign(
                { id: user.id, name: user.name },
                JWT_SECRET,
                { expiresIn: '1h' }
            );
            res.send({
                success: true,
                message: "Ingelogd",
                user: { id: user.id, name: user.name },
                token
            });
        });
    });


    
    app.post('/register', async function (req, res) {
        const { name, password } = req.body;

        try {
            const hashedPassword = await bcrypt.hash(password, saltRounds);
            const sql = `INSERT INTO accounts (name, password) VALUES (?, ?)`;

            conn_db.query(sql, [name, hashedPassword], function (err, result) {
                if (err) {
                    console.error("DB fout bij register:", err);
                    return res.status(500).send({ success: false, message: "DB fout" });
                }
                res.send({ success: true, message: "Account aangemaakt" });
            });
        } catch (err) {
            console.error("Server fout:", err);
            res.status(500).send({ success: false, message: "Server fout" });
        }
    });

     app.get('/protected', authenticateToken, (req, res) => {
        res.send({ message: "Toegang toegestaan", user: req.user });
    });




    app.get('/profile', authenticateToken, (req, res) => {
        const userId = req.user.id;
        
        const sql = 'SELECT name, rating, wins, losses, is_admin FROM accounts WHERE id = ?';
        conn_db.query(sql, [userId], (err, results) => {
            if (err) {
                return res.status(500).send({ success: false, message: "Serverfout" });
            }
            if (results.length === 0) {
                return res.status(404).send({ success: false, message: "Gebruiker niet gevonden" });
            }
            res.send({ success: true, profile: results[0] });
        });
    });


    app.post('/admin/add-user-stats', authenticateToken, requireAdmin, (req, res) => {
        const { name, rating, wins, losses } = req.body;
        const sql = 'UPDATE accounts SET  rating = rating + ?, wins = wins + ?, losses = losses + ? WHERE name = ?';
        conn_db.query(
            sql, 
            [
                parseInt(rating, 10)|| 0,
                parseInt(wins, 10) || 0,
                parseInt(losses, 10)||0,
                name
            ], 
            (err, result) => {
            if (err) {
                return res.status(500).send({ success: false, message: "DB fout" });
            }
            res.send({ success: true, message: "Gebruiker bijgewerkt" });
        });
    });


app.post('/admin/update-user', authenticateToken, requireAdmin, (req, res) => {
    const { name, rating, wins, losses } = req.body;
    const sql = 'UPDATE accounts SET rating = ?, wins = ?, losses = ? WHERE name = ?';
    conn_db.query(
        sql, 
        [
            parseInt(rating, 10)|| 0,
            parseInt(wins, 10) || 0,
            parseInt(losses, 10)||0,
            name
        ], 
        (err, result) => {
        if (err) {
            return res.status(500).send({ success: false, message: "DB fout" });
        }
        res.send({ success: true, message: "Gebruiker bijgewerkt" });
    });
});


app.post('/update-stats', authenticateToken, (req, res) => {
    const userId = req.user.id;
    const { result } = req.body; // "win" or "loss"
    let sql;
    if (result === "win") {
        sql = 'UPDATE accounts SET wins = wins + 1 WHERE id = ?';
    } else if (result === "loss") {
        sql = 'UPDATE accounts SET losses = losses + 1 WHERE id = ?';
    } else {
        return res.status(400).send({ success: false, message: "Invalid result" });
    }
    conn_db.query(sql, [userId], (err, result) => {
        if (err) {
            return res.status(500).send({ success: false, message: "DB fout" });
        }
        res.send({ success: true, message: "Stats updated" });
    });
});

    

}