export async function generateWithOllama(prompt: string, attempt = 1): Promise<any> {
  console.log(`[ai] Calling Ollama (Attempt ${attempt})...`)
  
  const ollamaUrl = process.env.OLLAMA_URL || 'http://localhost:11434'
  const ollamaModel = process.env.OLLAMA_MODEL || 'qwen3:4b'
  
  const fullPrompt = prompt + (attempt > 1 ? '\n\nCRITICAL: Return ONLY valid JSON. No conversational text.' : '')

  const response = await fetch(`${ollamaUrl}/api/generate`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      model: ollamaModel,
      prompt: fullPrompt,
      stream: false,
      options: { temperature: 0.2 }
    }),
    signal: AbortSignal.timeout(600000) // 10 minutes
  })

  if (!response.ok) {
    throw new Error(`Ollama API error: ${response.statusText}`)
  }

  const result = await response.json()
  let content = result.response

  console.log('[ai] Got response, parsing...')

  // Clean response
  content = content.replace(/<think>[\s\S]*?<\/think>/gi, '') // Remove think tags
  content = content.replace(/```json/gi, '').replace(/```/gi, '') // Remove markdown
  
  // Extract JSON
  const jsonMatch = content.match(/\{[\s\S]*\}/)
  if (!jsonMatch) {
    if (attempt === 1) {
      console.log('[ai] No JSON found, retrying...')
      return generateWithOllama(prompt, 2)
    }
    throw new Error('Failed to extract JSON from model output.')
  }

  try {
    const data = JSON.parse(jsonMatch[0])
    return data
  } catch (error) {
    if (attempt === 1) {
      console.log('[ai] JSON parse error, retrying...')
      return generateWithOllama(prompt, 2)
    }
    throw new Error('Failed to parse model output as valid JSON.')
  }
}
