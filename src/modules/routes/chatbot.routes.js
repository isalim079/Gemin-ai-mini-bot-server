import express from 'express'
import { askGemini } from '../controllers/chatbot.controller.js'
const router = express.Router()

router.post("/chatbot", askGemini)

export const chatbotRoutes = router