import express from 'express'
import database from './db.js'

const router = express.Router()

router.get('/huizen', (req, res) => {
    const sql = `SELECT huizen.id, naam, prijs, gasten, straat, huisnummer, plaats
                 FROM huizen
                 JOIN park_locatie ON location_id = locatie_id`

    database.query(sql, (err, data) => {
        if (err) {
            console.log(err)
            return res.status(500).json({ message: "Kon huizen niet laden" })
        }
        return res.json(data)
    })
})

export default router