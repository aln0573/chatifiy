import express from 'express'

const router = express.Router()

 router.get('/send-message', (req, res) => {
    res.send("Messages")
 })

export default router