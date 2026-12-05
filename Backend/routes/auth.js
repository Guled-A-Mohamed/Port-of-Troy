import express from 'express'
import { register } from '../controllers/conAuth.js'
const router = express.Router()



router.post('/register', register)



export default router