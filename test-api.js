const fs = require('fs');
const env = fs.readFileSync('.env', 'utf-8').split('\n').reduce((acc, line) => {
  if (line.includes('=')) {
    const [key, ...rest] = line.split('=');
    let val = rest.join('=');
    if (val.startsWith('"') && val.endsWith('"')) val = val.slice(1, -1);
    acc[key.trim()] = val.trim();
  }
  return acc;
}, {});

async function testGroq() {
  const groqKey = env.GROQ_API_KEY;
  if (!groqKey) return console.log('No GROQ_API_KEY');
  const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
    method: 'POST',
    headers: { 'Authorization': `Bearer ${groqKey}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      model: 'llama3-70b-8192',
      messages: [{ role: 'user', content: 'Say hello' }],
      temperature: 0.2
    })
  });
  console.log('Groq:', response.status, await response.text().catch(e=>e.message));
}

async function testGemini() {
  const geminiKey = env.GEMINI_API_KEY;
  if (!geminiKey) return console.log('No GEMINI_API_KEY');
  const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${geminiKey}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      contents: [{ parts: [{ text: 'Say hello' }] }]
    })
  });
  console.log('Gemini:', response.status, await response.text().catch(e=>e.message));
}

async function testDeepSeek() {
  const dsKey = env.DEEPSEEK_API_KEY;
  if (!dsKey) return console.log('No DEEPSEEK_API_KEY');
  const response = await fetch('https://api.deepseek.com/chat/completions', {
    method: 'POST',
    headers: { 'Authorization': `Bearer ${dsKey}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      model: 'deepseek-chat',
      messages: [{ role: 'user', content: 'Say hello' }],
      temperature: 0.2
    })
  });
  console.log('DeepSeek:', response.status, await response.text().catch(e=>e.message));
}

Promise.all([testGroq(), testGemini(), testDeepSeek()]);
