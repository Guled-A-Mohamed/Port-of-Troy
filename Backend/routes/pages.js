import path from 'path'
import express from 'express'
import { isLoggedIn } from '../controllers/conAuth.js'

const router = express.Router()
const publicDirectory = path.join(import.meta.dirname, '..', 'public')

router.use(express.static(publicDirectory))




router.get('/', isLoggedIn, (req, res) => {
    res.render("index", { user: req.user })
})


router.get('/register', (req, res) => {
    res.render("register")
})

router.get('/login', (req, res) => {
    res.render("login")
})

export default router