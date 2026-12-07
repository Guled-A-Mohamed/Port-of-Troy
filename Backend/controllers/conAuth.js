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

export const login = (req, res) => {
    const { email, password } = req.body

    if (!email || !password) {
        return res.render("login", { message: "Vul je e-mail en wachtwoord in" })
    }

    database.query("SELECT * FROM users WHERE email = ?", [email], async (error, results) => {
        if (error) {
            console.log(error)
            return res.render("login", { message: "Er ging iets mis, probeer het opnieuw" })
        }

        if (results.length === 0 || !(await bcrypt.compare(password, results[0].wachtwoord))) {
            return res.render("login", { message: "Onjuist e-mailadres of wachtwoord" })
        }

        const user = results[0]
        const token = jwt.sign({ id: user.id }, process.env.JWT_SECRET, {
            expiresIn: process.env.JWT_EXPIRES_IN
        })

        res.cookie("jwt", token, {
            httpOnly: true,
            maxAge: 24 * 60 * 60 * 1000
        })

        return res.redirect("/")
    })
}
export const isLoggedIn = (req, res, next) => {
    const token = req.cookies.jwt
    if (!token) {
        return next()
    }

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET)

        database.query("SELECT id, voornaam, email FROM users WHERE id = ?", [decoded.id], (error, results) => {
            if (!error && results.length > 0) {
                req.user = results[0]
            }
            return next()
        })
    } catch (err) {
        return next()
    }
}

export const logout = (req, res) => {
    res.clearCookie("jwt")
    return res.redirect("/")
}