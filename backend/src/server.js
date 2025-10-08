import express from 'express'
import 'dotenv/config.js'
import authRouter from '../src/routes/auth.route.js'
import messageRouter from '../src/routes/message.route.js'

const PORT = process.env.PORT 

const app = express()

app.use('/api/auth', authRouter)
app.use('/api/messages', messageRouter)

app.listen(PORT, () => {
    console.log(`Server is running at http://localhost:${PORT}`);
})