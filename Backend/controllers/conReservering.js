import database from '../routes/db.js'

function vandaag() {
    const d = new Date()
    const jaar = d.getFullYear()
    const maand = String(d.getMonth() + 1).padStart(2, "0")
    const dag = String(d.getDate()).padStart(2, "0")
    return `${jaar}-${maand}-${dag}`
}

export const boek = (req, res) => {

    if (!req.user) {
        return res.status(401).json({ message: "Log eerst in om te boeken" })
    }

    const { huis_id, van, tot } = req.body
    const user_id = req.user.id

    if (!huis_id || !van || !tot) {
        return res.status(400).json({ message: "Kies een huis en een aankomst- en vertrekdatum" })
    }


    if (van < vandaag()) {
        return res.status(400).json({ message: "De aankomstdatum ligt in het verleden" })
    }
    if (tot <= van) {
        return res.status(400).json({ message: "De vertrekdatum moet na de aankomstdatum liggen" })
    }

   
    const overlapSql = `SELECT id FROM reservering
                        WHERE huis_id = ?
                          AND vanaf < ?
                          AND tot > ?`

    database.query(overlapSql, [huis_id, tot, van], (error, results) => {
        if (error) {
            console.log(error)
            return res.status(500).json({ message: "Er ging iets mis, probeer het opnieuw" })
        }

        if (results.length > 0) {
            return res.status(409).json({ message: "Dit huis is in die periode al geboekt" })
        }

      
        const insertSql = `INSERT INTO reservering (huis_id, User_id, vanaf, tot) VALUES (?, ?, ?, ?)`

        database.query(insertSql, [huis_id, user_id, van, tot], (error) => {
            if (error) {
                console.log(error)
                return res.status(500).json({ message: "Boeken mislukt" })
            }
            return res.status(201).json({ message: "Geboekt! Je vindt je reservering op je profiel." })
        })
    })
}

export const annuleer = (req, res) => {
    // 1. Ingelogd?
    if (!req.user) {
        return res.status(401).json({ message: "Log eerst in" })
    }

    const reservering_id = req.params.id
    const user_id = req.user.id


    const sql = `DELETE FROM reservering
                 WHERE id = ?
                   AND User_id = ?
                   AND vanaf > CURDATE() + INTERVAL 3 DAY`   ///< annuleren limiet

    database.query(sql, [reservering_id, user_id], (error, result) => {
        if (error) {
            console.log(error)
            return res.status(500).json({ message: "Annuleren mislukt" })
        }

        // affectedRows = 0: bestaat niet, is niet van jou, of aankomst is binnen 7 dagen
        if (result.affectedRows === 0) {
            return res.status(400).json({ message: "Annuleren kan tot 7 dagen voor aankomst" })
        }

        return res.json({ message: "Reservering geannuleerd" })
    })
}