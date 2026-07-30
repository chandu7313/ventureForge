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

const geminiKey = env.GEMINI_API_KEY;
fetch(`https://generativelanguage.googleapis.com/v1beta/models?key=${geminiKey}`)
  .then(res => res.json())
  .then(data => console.log(data.models.map(m => m.name).join(', ')))
  .catch(err => console.error(err));
