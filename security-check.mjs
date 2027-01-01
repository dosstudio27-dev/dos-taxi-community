import {readFileSync} from 'node:fs';
const files=['classic.html','shift.mjs','fleet.mjs','shift.css','fleet.test.mjs','index.html','app.mjs','core.mjs','style.css','sw.js','manifest.webmanifest','server.mjs','tariff-lab.mjs','tariff-lab-cli.mjs','tariff-scenarios.example.json','README.md'];
const patterns=[/-----BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY-----/, /\bsk-[A-Za-z0-9_-]{20,}/, /\bgh[pousr]_[A-Za-z0-9]{20,}/, /\bAIza[A-Za-z0-9_-]{35}/];
for(const file of files){
 const text=readFileSync(new URL(file,import.meta.url),'utf8');
 if(patterns.some(pattern=>pattern.test(text))) throw new Error('Potential secret in '+file);
}
console.log('Basic secret-pattern check passed (not a comprehensive security audit).');

