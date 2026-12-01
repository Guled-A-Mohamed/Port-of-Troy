
import express from 'express'
import database from './db.js'

const router = express.Router()

router.get('/users', (req, res) => {
  const sql = "SELECT voornaam, achternaam, email FROM users"

 database.query(sql, (err, data) => {
    if (err) return res.json(err)
    return res.json(data)
  })
})


export default router