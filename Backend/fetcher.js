//http://localhost:8081
import database from './db.js'
import huizen from './huizen.js'
import users from './user.js'
import testPage from './testPage.js'
import express from  'express'
 
import cors from 'cors'
const app = express()
app.use(cors())
app.use(express.json())

app.get('/',(req,res) =>{
    return res.json("db_mode")
})

app.use(huizen)
app.use(users)
app.use(testPage)

app.listen(8081,() =>{
    console.log("listening")
})