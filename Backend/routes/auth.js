import express from 'express'
import { register, login, logout, isLoggedIn, me, profiel } from '../controllers/conAuth.js'

const router = express.Router()

router.post('/register', register)
router.post('/login', login)
router.post('/logout', logout)
router.get('/me', isLoggedIn, me)
router.get('/profiel', isLoggedIn, profiel)

export default router
