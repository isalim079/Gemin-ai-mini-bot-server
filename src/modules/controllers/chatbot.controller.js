import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";
dotenv.config();

const ai = new GoogleGenAI(process.env.GEMINI_API_KEY);

export const askGemini = async (req, res) => {
  try {
    const { message } = req.body;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: `${message}`,
    });

    res.json({
        reply: response.text
    })
    console.log(response.text);
  } catch (error) {
    console.log(error);
  }
};
