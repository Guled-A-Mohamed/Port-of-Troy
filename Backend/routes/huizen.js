
import express from 'express'
import database from './db.js'

const router = express.Router()

router.get('/huizen', (req, res) => {
  const sql = "SELECT image, naam, prijs,gasten,straat,huisnummer,plaats FROM huizen join park_locatie on location_id = locatie_id;"

  database.query(sql, (err, data) => {
    if (err) return res.json(err)
    return res.json(data)
  })
})


export default router