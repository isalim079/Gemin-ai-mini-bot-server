import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import { chatbotRoutes } from './modules/routes/chatbot.routes.js'

dotenv.config()
const app = express()

app.use(cors())
app.use(express.json())

app.use("/api", chatbotRoutes)

app.listen(process.env.PORT, () => {
    console.log(`Server is listening on port ${process.env.PORT}`);
})