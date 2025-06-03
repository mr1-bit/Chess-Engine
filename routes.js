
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
    app.use(bodyParser.json()) // voor POST-requests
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
        // Adjust column names if needed (e.g., games_won, games_lost)
        const sql = 'SELECT name, wins, losses FROM accounts WHERE id = ?';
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




    // app.post('/bieren/create', function (req, res) {
    //     console.log("test1")
    //     console.log("req.body:", req.body)
    //     console.log("test2")
    //     console.log("req.body:", req.body.naam, req.body.brouwer)
    //     // b__bier: id, naam, brouwer, type, gisting, perc, inkoop_prijs, id_brouwer
    
    //     let sql =  `INSERT INTO bier (naam, brouwer) `;
    //         sql += `VALUES("${req.body.naam}", "${req.body.brouwer}")`
    //     //res.send(sql) // ter controle of het sql-statement klopt
    
    //     conn_db.query(sql, function (err, json) {
    //         if (err) {
    //             throw err;
    //         } else {
    //             console.log("json:", json)
    //             res.send("gelukt, zie console van server")
    //         }
    //     })
    //     // de gereturnde "json" bevat o.a. "insertId" 
    //     // (= lastInsertedId in DB) en "affectRows" (= 1 bij INSERT)
    // });



    
    // app.post('/bieren/update', function (req, res) {
  
    //     console.log("req.body:", req.body)
    //     console.log("req.body:", req.body.naam, req.body.brouwer)
    //     // bier: id, naam, brouwer, type, gisting, perc, inkoop_prijs, id_brouwer
    
    //     // let sql =  `UPDATE users SET naam = '${req.body.naam}', brouwer = '${req.body.brouwer}' WHERE id = ${req.body.id}`;
    //     //     sql += `VALUES("${req.body.naam}", "${req.body.brouwer}");`


    //     //res.send(sql) // ter controle of het sql-statement klopt
    //     let sql =  `UPDATE bier SET naam = '${req.body.naam}', brouwer = '${req.body.brouwer}' WHERE id = ${req.body.id}`;
         

       
    
    //     conn_db.query(sql, function (err, json) {
    //         if (err) {
    //             throw err;
    //         } else {
    //             console.log("json:", json)
    //             res.send("gelukt, zie console van server")
    //         }
    //     })
        
    // });

    // app.post('/bieren/delete', function (req, res) {

    //     console.log("req.body:", req.body);
    //     console.log("Deleting bier with id:", req.body.id);
    
    //     let sql = `DELETE FROM bier WHERE id = ${req.body.id}`;
    
    //     conn_db.query(sql, function (err, result) {
    //         if (err) {
    //             throw err;
    //         } else {
    //             console.log("Delete result:", result);
    //             res.send("Bier succesvol verwijderd, zie console van server");
    //         }
    //     });
    
    // });
    


    // // server/routes.js
  
    // app.get('/', (req, res) => {
    //     res.send('Hello World!')
    // });

    // let aPersonen = [
    //     { "vnaam": "Piet", "tv": "", "anaam":"Hein" },
    //     { "vnaam": "Gerrit", "tv": "de", "anaam": "Zeur" },
    //     { "vnaam": "Jan", "tv": "", "anaam": "Tromp" }
    // ]

    // app.get('/names', (req, res) => {
    //     res.send("aPersonen");
    // });

    // app.get('/names/sorted', (req, res) => {
    //     aPersonen.sort((a, b) => a.vnaam.localeCompare(b.vnaam));
    //     res.send(aPersonen)
    // })

    // app.get('/bieren', function (req, res) {
    //     let sql = "SELECT * FROM bier ORDER BY naam";
    //     conn_db.query(sql, function (err, rows) {
    //         if (err) {
    //             throw err;
    //         } else {
    //             res.send(rows)
    //         }
    //     })
    // });

    // app.get('/bieren/last', function (req, res) {
    //     let sql = "SELECT * FROM bier ORDER BY id DESC";
    //     conn_db.query(sql, [req.params.id], function (err, rows) {
    //         if (err) {
    //             throw err;
    //         } else {
    //             res.send(rows)
                
    //         }
    //     })
    // });
    // app.get('/bieren/first', function (req, res) {
    //     let sql = "SELECT * FROM bier ORDER BY id";
    //     conn_db.query(sql, [req.params.id], function (err, rows) {
    //         if (err) {
    //             throw err;
    //         } else {
    //             res.send(rows)
                
    //         }
    //     })
    // });

    // app.get('/bieren/:id', function (req, res) {
    //     console.log("req.params:", req.params)
    //     let sql = `SELECT * FROM bier WHERE id=${req.params.id}`;
    //     //let sql = "SELECT * FROM bier WHERE id="+req.params.id;
    //     // `SELECT * FROM bier WHERE brouwer LIKE "${'%'+req.params.string+'%'}"`
    //     conn_db.query(sql, function (err, rows) {
    //         if (err) {
    //             throw err;
    //         } else {
    //             res.send(rows)
                
    //         }
    //     })
    // });

    // app.get('/bieren/brouwer/:string', function (req, res) {
    //     console.log("req.params:", req.params)
    //     let sql = `SELECT * FROM bier WHERE brouwer LIKE "${'%'+req.params.string+'%'}"`;
    //     //let sql = "SELECT * FROM bier WHERE id="+req.params.id;

    //     conn_db.query(sql, function (err, rows) {
    //         if (err) {
    //             throw err;
    //         } else {
    //             res.send(rows)
                
    //         }
    //     })
    // });



    

}