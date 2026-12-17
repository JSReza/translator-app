import express from 'express'
import OpenAI from 'openai'

const app = express()
app.use(express.json())

const openai = new OpenAI({
    apiKey: process.env.API_KEY,
    baseURL: process.env.API_URL
})

const messages = [

]