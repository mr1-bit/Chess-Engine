// const express = require('express')
// const app = express()
// const port = 3001


// app.get('/', (req, res) => {
//     res.send('Hello World!')
// })

// app.get('/abc', (req, res) => {
//     res.send('Hello World! abc')
// })

// app.listen(port, () => {
//     console.log(`Example app listening on port ${port}`)
// })

const express = require('express')
const app = express()
const cors = require('cors');
const port = 3001

app.use(express.json());
app.use(cors());
require('./routes.js')(app);




app.listen(port, () => {
    console.log(`Example app listening on port http://localhost:${port}`)
})