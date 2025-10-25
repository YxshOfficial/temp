require('dotenv').config()
const express = require('express')
const app = express()
const port = 5000

app.get('/', (req, res) => {
    res.send('Hello World!')
})
app.get('/instagram', (req , res) => {
    res.send('error._yash')
})
app.get('/login', (req , res)=> {
    res.send('<h1> Please login first !!</h1>')
})
app.get('/Youtube', (req , res) => {
    res.send('<h2>Welcome to Youtube </h2>')
}) 

app.listen(process.env.port, () => {
    console.log(`Example app listening on port ${port}`)
})