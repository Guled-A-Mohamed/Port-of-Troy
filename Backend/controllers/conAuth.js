import database from '../routes/db.js'
import jwt from 'jsonwebtoken'
import bcrypt from 'bcryptjs'

export const register = (req, res) => {
    const { voornaam, achternaam, straat, huisnummer, stad, telefoonnummer, email, password, passwordConfirm } = req.body

    if (!email || !password) {
        return res.status(400).json({ message: "Vul minimaal je e-mail en wachtwoord in" })
    }

    database.query("SELECT email FROM users WHERE email = ?", [email], async (error, results) => {
        if (error) {
            console.log(error)
            return res.status(500).json({ message: "Er ging iets mis, probeer het opnieuw" })
        }
        if (results.length > 0) {
            return res.status(400).json({ message: "Dit e-mailadres is al in gebruik" })
        }
        if (password !== passwordConfirm) {
            return res.status(400).json({ message: "Wachtwoorden komen niet overeen" })
        }

        const hashedPassword = await bcrypt.hash(password, 8)

        const nieuweGebruiker = {
            voornaam, achternaam, straat, huisnummer,
            plaats: stad,
            telefoonnummer, email,
            wachtwoord: hashedPassword
        }

        database.query("INSERT INTO users SET ?", nieuweGebruiker, (error) => {
            if (error) {
                console.log(error)
                return res.status(500).json({ message: "Registreren mislukt" })
            }
            return res.status(201).json({ message: "Account aangemaakt! Je kunt nu inloggen." })
        })
    })
}

export const login = (req, res) => {
    const { email, password } = req.body

    if (!email || !password) {
        return res.status(400).json({ message: "Vul je e-mail en wachtwoord in" })
    }

    database.query("SELECT * FROM users WHERE email = ?", [email], async (error, results) => {
        if (error) {
            console.log(error)
            return res.status(500).json({ message: "Er ging iets mis, probeer het opnieuw" })
        }
        if (results.length === 0 || !(await bcrypt.compare(password, results[0].wachtwoord))) {
            return res.status(401).json({ message: "Onjuist e-mailadres of wachtwoord" })
        }

        const user = results[0]
        const token = jwt.sign({ id: user.id }, process.env.JWT_SECRET, {
            expiresIn: process.env.JWT_EXPIRES_IN
        })

        res.cookie("jwt", token, {
            httpOnly: true,
            maxAge: 24 * 60 * 60 * 1000
        })

        return res.json({ user: { id: user.id, voornaam: user.voornaam, email: user.email } })
    })
}

export const isLoggedIn = (req, res, next) => {
    const token = req.cookies.jwt
    if (!token) return next()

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
    return res.json({ message: "Uitgelogd" })
}

export const me = (req, res) => {
    if (!req.user) return res.status(401).json({ user: null })
    return res.json({ user: req.user })
}