import express from 'express'
import { register } from '../controllers/conAuth.js'
const router = express.Router()


const name = register.name;
const email = register.email;

router.post('/register', register)



export default router