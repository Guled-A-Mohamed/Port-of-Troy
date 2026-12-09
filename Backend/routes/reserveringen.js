import express from 'express'
import { isLoggedIn } from '../controllers/conAuth.js'
import { boek, annuleer } from '../controllers/conReservering.js'

const router = express.Router()

router.post('/', isLoggedIn, boek)
router.delete('/:id', isLoggedIn, annuleer)

export default router