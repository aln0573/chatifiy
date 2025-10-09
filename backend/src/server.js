import express from 'express'
import 'dotenv/config.js'
import path from 'path'
import authRouter from '../src/routes/auth.route.js'
import messageRouter from '../src/routes/message.route.js'
import { connectDB } from './lib/db.js'


const PORT = process.env.PORT 

const app = express()
const __dirname = path.resolve()

app.use(express.json())

app.use('/api/auth', authRouter)
app.use('/api/messages', messageRouter)

if(process.env.NODE_ENV === "production"){
    app.use(express.static(path.join(__dirname, "../frotend/dist")))

    app.get("*", (req, res) => {
        res.sendFile(path.join(__dirname, "..frontend", "dist", "index.html"))
    })
}

app.listen(PORT, () => {
    console.log(`Server is running at http://localhost:${PORT}`);
    connectDB()
})