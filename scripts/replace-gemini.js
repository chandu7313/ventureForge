const fs = require('fs');
const path = require('path');

const agentsDir = path.join(__dirname, '../apps/api/src/modules/ai/agents');
const orchestratorPath = path.join(__dirname, '../apps/api/src/modules/ai/ai.orchestrator.ts');

const files = fs.readdirSync(agentsDir).filter(f => f.endsWith('.ts')).map(f => path.join(agentsDir, f));
files.push(orchestratorPath);

for (const file of files) {
  let content = fs.readFileSync(file, 'utf8');
  if (content.includes('GEMINI_PRO')) {
    content = content.replace(/GEMINI_PRO/g, 'GEMINI_FLASH');
    fs.writeFileSync(file, content);
    console.log(`Replaced GEMINI_PRO in ${file}`);
  }
}
