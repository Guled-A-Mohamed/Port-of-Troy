//http://localhost:8081
import database from './routes/db.js'
import huizen from './routes/huizen.js'
import users from './routes/user.js'
import pages from './routes/pages.js'
import auth from './routes/auth.js'
import express from 'express'
import path from 'path'
import cors from 'cors'
import cookieParser from 'cookie-parser'

import reserveringen from './routes/reserveringen.js'

//console.log(__dirname)
const app = express()
app.set("view engine", "hbs")
app.set('views', path.join(import.meta.dirname, 'views'))
app.use(cors())
app.use(express.urlencoded({ extended: false }))
app.use(express.json())
app.use(cookieParser())

app.use(huizen)
app.use('/reserveringen', reserveringen)

app.use(users)
app.use(pages)
app.use("/auth", auth)

//app.use(pages)

app.listen(8081, () => {
    console.log("listening")
})