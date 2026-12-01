
import path from 'path'
import express from 'express'

const router = express.Router()
const publicDirectory = path.join(import.meta.dirname,'./public')
router.use(express.static(publicDirectory))

router.use(express.json())



router.get('/',(req,res) =>{
    return res.render("index")
})

router.get('/register',(req,res) =>{
    return   res.sendFile(path.join(publicDirectory, 'register.html'))
})


export default router