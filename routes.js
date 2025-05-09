
const conn_db = require("./db_conn");  

const bodyParser = require('body-parser'); // body-parser is een middleware

const cors = require('cors');




module.exports = function (app) {
  
    app.use(bodyParser.json()) // voor POST-requests
    app.use(bodyParser.urlencoded({ extended: false }))
}




module.exports = function (app) {


    app.post('/bieren/create', function (req, res) {
        console.log("test1")
        console.log("req.body:", req.body)
        console.log("test2")
        console.log("req.body:", req.body.naam, req.body.brouwer)
        // b__bier: id, naam, brouwer, type, gisting, perc, inkoop_prijs, id_brouwer
    
        let sql =  `INSERT INTO bier (naam, brouwer) `;
            sql += `VALUES("${req.body.naam}", "${req.body.brouwer}")`
        //res.send(sql) // ter controle of het sql-statement klopt
    
        conn_db.query(sql, function (err, json) {
            if (err) {
                throw err;
            } else {
                console.log("json:", json)
                res.send("gelukt, zie console van server")
            }
        })
        // de gereturnde "json" bevat o.a. "insertId" 
        // (= lastInsertedId in DB) en "affectRows" (= 1 bij INSERT)
    });



    
    app.post('/bieren/update', function (req, res) {
  
        console.log("req.body:", req.body)
        console.log("req.body:", req.body.naam, req.body.brouwer)
        // bier: id, naam, brouwer, type, gisting, perc, inkoop_prijs, id_brouwer
    
        // let sql =  `UPDATE users SET naam = '${req.body.naam}', brouwer = '${req.body.brouwer}' WHERE id = ${req.body.id}`;
        //     sql += `VALUES("${req.body.naam}", "${req.body.brouwer}");`


        //res.send(sql) // ter controle of het sql-statement klopt
        let sql =  `UPDATE bier SET naam = '${req.body.naam}', brouwer = '${req.body.brouwer}' WHERE id = ${req.body.id}`;
         

       
    
        conn_db.query(sql, function (err, json) {
            if (err) {
                throw err;
            } else {
                console.log("json:", json)
                res.send("gelukt, zie console van server")
            }
        })
        
    });

    app.post('/bieren/delete', function (req, res) {

        console.log("req.body:", req.body);
        console.log("Deleting bier with id:", req.body.id);
    
        let sql = `DELETE FROM bier WHERE id = ${req.body.id}`;
    
        conn_db.query(sql, function (err, result) {
            if (err) {
                throw err;
            } else {
                console.log("Delete result:", result);
                res.send("Bier succesvol verwijderd, zie console van server");
            }
        });
    
    });
    


    // server/routes.js
  
    app.get('/', (req, res) => {
        res.send('Hello World!')
    });

    let aPersonen = [
        { "vnaam": "Piet", "tv": "", "anaam":"Hein" },
        { "vnaam": "Gerrit", "tv": "de", "anaam": "Zeur" },
        { "vnaam": "Jan", "tv": "", "anaam": "Tromp" }
    ]

    app.get('/names', (req, res) => {
        res.send("aPersonen");
    });

    app.get('/names/sorted', (req, res) => {
        aPersonen.sort((a, b) => a.vnaam.localeCompare(b.vnaam));
        res.send(aPersonen)
    })

    app.get('/bieren', function (req, res) {
        let sql = "SELECT * FROM bier ORDER BY naam";
        conn_db.query(sql, function (err, rows) {
            if (err) {
                throw err;
            } else {
                res.send(rows)
            }
        })
    });

    app.get('/bieren/last', function (req, res) {
        let sql = "SELECT * FROM bier ORDER BY id DESC";
        conn_db.query(sql, [req.params.id], function (err, rows) {
            if (err) {
                throw err;
            } else {
                res.send(rows)
                
            }
        })
    });
    app.get('/bieren/first', function (req, res) {
        let sql = "SELECT * FROM bier ORDER BY id";
        conn_db.query(sql, [req.params.id], function (err, rows) {
            if (err) {
                throw err;
            } else {
                res.send(rows)
                
            }
        })
    });

    app.get('/bieren/:id', function (req, res) {
        console.log("req.params:", req.params)
        let sql = `SELECT * FROM bier WHERE id=${req.params.id}`;
        //let sql = "SELECT * FROM bier WHERE id="+req.params.id;
        // `SELECT * FROM bier WHERE brouwer LIKE "${'%'+req.params.string+'%'}"`
        conn_db.query(sql, function (err, rows) {
            if (err) {
                throw err;
            } else {
                res.send(rows)
                
            }
        })
    });

    app.get('/bieren/brouwer/:string', function (req, res) {
        console.log("req.params:", req.params)
        let sql = `SELECT * FROM bier WHERE brouwer LIKE "${'%'+req.params.string+'%'}"`;
        //let sql = "SELECT * FROM bier WHERE id="+req.params.id;

        conn_db.query(sql, function (err, rows) {
            if (err) {
                throw err;
            } else {
                res.send(rows)
                
            }
        })
    });



    

}