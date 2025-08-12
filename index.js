require('dotenv').config()
const express = require('express')
const app = express()

const port = 3000

app.get('/', (req, res) => {
  res.send('Hello World!')
})
app.get('/twitter', (req,res)=>{
    res.send('Ujjwal-kumar-12')
})
app.get('/login', (req, res) => {
    res.send('<h1>please login at <a href="https://twitter.com/Ujjwal-kumar-12">Ujjwal-kumar-12</a></h1>')
    
})
    app.get('/github', (rq, res) =>
    {
        res.send('ujjwal=kumar-12')
    })
app.listen(process.env.PORT, () => {
  console.log(`Example app listening on port ${port}`)
})

