import database from '../routes/db.js'
import jwt from 'jsonwebtoken'
import bcrypt from 'bcryptjs'

export const register = (req, res) => {
    const { voornaam, achternaam, straat, huisnummer, stad, telefoonnummer, email, password, passwordConfirm } = req.body

    database.query("SELECT email FROM users WHERE email = ?", [email], async (error, results) => {
        if (error) {
            console.log(error)
            return res.render("register", { message: "Er ging iets mis, probeer het opnieuw" })
        }

        if (results.length > 0) {
            return res.render("register", { message: "Dit e-mailadres is al in gebruik" })
        }

        if (password !== passwordConfirm) {
            return res.render("register", { message: "Wachtwoorden komen niet overeen" })
        }

        const hashedPassword = await bcrypt.hash(password, 8)

        const nieuweGebruiker = {
            voornaam: voornaam,
            achternaam: achternaam,
            straat: straat,
            huisnummer: huisnummer,
            plaats: stad,
            telefoonnummer: telefoonnummer,
            email: email,
            wachtwoord: hashedPassword
        }

        database.query("INSERT INTO users SET ?", nieuweGebruiker, (error) => {
            if (error) {
                console.log(error)
                return res.render("register", { message: "Registreren mislukt" })
            }
            return res.render("register", { message: "Account aangemaakt! Je kunt nu inloggen." })
        })
    })
}