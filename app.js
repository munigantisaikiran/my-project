const express = require('express')
const cors = require('cors')
const app = express()

app.use(cors())
app.use(express.json())

const PORT = process.env.PORT || 5000

app.get('/home',(req,res)=>{
    res.send('working');
})

app.listen(PORT,()=>{
    console.log('server is running.');
    
})