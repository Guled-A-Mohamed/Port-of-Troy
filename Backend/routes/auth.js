import express from 'express'
import { register, login, logout, isLoggedIn, me } from '../controllers/conAuth.js'

const router = express.Router()

router.post('/register', register)
router.post('/login', login)
router.post('/logout', logout)
router.get('/me', isLoggedIn, me)

export default router