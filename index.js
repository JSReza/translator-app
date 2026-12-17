import { marked } from "marked"
import DOMPurify from "dompurify"

const sourceText = document.getElementById(`source-text`)
const targetLanguage = document.getElementById(`target-language`)
const translateButton = document.getElementById(`translate-button`)
const translationOutput = document.getElementById(`translation-output`)

async function translateInputRequest(e){
    e.preventDefault()
    
    const userPrompt = sourceText.value.trim()
    if(!userPrompt){translationOutput.value = `Enter valid text`}
}