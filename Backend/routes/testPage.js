

import express from 'express'


const router = express.Router()

router.get('/testPage',(req,res) =>{
    return res.send("<h1>hello world<h1>")
})

export default router