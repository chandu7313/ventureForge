export async function executePrompt(preferredProvider: 'groq' | 'deepseek' | 'gemini' | 'openrouter', prompt: string, attempt = 1, tried: string[] = []): Promise<any> {
  const geminiKey = process.env.GEMINI_API_KEY;
  const groqKey = process.env.GROQ_API_KEY;
  const deepseekKey = process.env.DEEPSEEK_API_KEY;
  const openrouterKey = process.env.OPEN_ROUTER_API || process.env.OPENROUTER_API_KEY;

  let chosenProvider = preferredProvider;
  
  if (tried.includes(chosenProvider) || (chosenProvider === 'groq' && !groqKey) || (chosenProvider === 'deepseek' && !deepseekKey) || (chosenProvider === 'gemini' && !geminiKey) || (chosenProvider === 'openrouter' && !openrouterKey)) {
      if (openrouterKey && !tried.includes('openrouter')) chosenProvider = 'openrouter';
      else if (groqKey && !tried.includes('groq')) chosenProvider = 'groq';
      else if (geminiKey && !tried.includes('gemini')) chosenProvider = 'gemini';
      else if (deepseekKey && !tried.includes('deepseek')) chosenProvider = 'deepseek';
      else throw new Error('All available cloud APIs failed or are missing keys.');
  }

  const fullPrompt = prompt + '\n\nCRITICAL: Return ONLY valid JSON matching the exact structure requested. Do not include markdown formatting (like ```json), just the raw JSON object.';
  let content = '';

  try {
    if (chosenProvider === 'gemini') {
      console.log(`[ai] Calling Gemini API for module...`);
      const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-flash-latest:generateContent?key=${geminiKey}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{ parts: [{ text: fullPrompt }] }],
          generationConfig: { temperature: 0.2, responseMimeType: "application/json" }
        }),
        signal: AbortSignal.timeout(60000)
      });
      if (!response.ok) {
         const errText = await response.text();
         throw new Error(`Gemini API error ${response.status}: ${errText}`);
      }
      const result = await response.json();
      content = result.candidates[0].content.parts[0].text;
    } else if (chosenProvider === 'groq') {
      console.log(`[ai] Calling Groq API for module...`);
      const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
        method: 'POST',
        headers: { 'Authorization': `Bearer ${groqKey}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({
          model: 'llama-3.3-70b-versatile',
          messages: [{ role: 'user', content: fullPrompt }],
          temperature: 0.2,
          response_format: { type: "json_object" }
        }),
        signal: AbortSignal.timeout(60000)
      });
      if (!response.ok) {
         const errText = await response.text();
         throw new Error(`Groq API error ${response.status}: ${errText}`);
      }
      const result = await response.json();
      content = result.choices[0].message.content;
    } else if (chosenProvider === 'deepseek') {
      console.log(`[ai] Calling DeepSeek API for module...`);
      const response = await fetch('https://api.deepseek.com/chat/completions', {
        method: 'POST',
        headers: { 'Authorization': `Bearer ${deepseekKey}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({
          model: 'deepseek-chat',
          messages: [{ role: 'user', content: fullPrompt }],
          temperature: 0.2,
          response_format: { type: "json_object" }
        }),
        signal: AbortSignal.timeout(60000)
      });
      if (!response.ok) {
         const errText = await response.text();
         throw new Error(`DeepSeek API error ${response.status}: ${errText}`);
      }
      const result = await response.json();
      content = result.choices[0].message.content;
    } else if (chosenProvider === 'openrouter') {
      console.log(`[ai] Calling OpenRouter API for module...`);
      const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
        method: 'POST',
        headers: { 
          'Authorization': `Bearer ${openrouterKey}`, 
          'Content-Type': 'application/json' 
        },
        body: JSON.stringify({
          model: 'openai/gpt-4o-mini',
          messages: [{ role: 'user', content: fullPrompt }],
          temperature: 0.2,
          response_format: { type: "json_object" }
        }),
        signal: AbortSignal.timeout(60000)
      });
      if (!response.ok) {
         const errText = await response.text();
         throw new Error(`OpenRouter API error ${response.status}: ${errText}`);
      }
      const result = await response.json();
      content = result.choices[0].message.content;
    }
  } catch (err: any) {
    console.error(`[ai] ${chosenProvider} failed:`, err.message);
    return executePrompt(preferredProvider, prompt, 1, [...tried, chosenProvider]);
  }

  content = content.replace(/```json/gi, '').replace(/```/gi, '');
  const jsonMatch = content.match(/\{[\s\S]*\}/);
  if (!jsonMatch) {
    if (attempt === 1) return executePrompt(preferredProvider, prompt, 2, tried);
    return executePrompt(preferredProvider, prompt, 1, [...tried, chosenProvider]);
  }

  try {
    return JSON.parse(jsonMatch[0]);
  } catch (err) {
    if (attempt === 1) return executePrompt(preferredProvider, prompt, 2, tried);
    return executePrompt(preferredProvider, prompt, 1, [...tried, chosenProvider]);
  }
}
