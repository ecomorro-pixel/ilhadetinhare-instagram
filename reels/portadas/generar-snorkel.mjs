// Portadas de los reels de mergulho y trilha (misma plantilla que generar.mjs).
import fs from 'node:fs';
let s = fs.readFileSync(new URL('./generar.mjs', import.meta.url), 'utf8');
const nuevas = `const portadas = [
  { id: 'snorkel-1', foto: 'fuentes/s1.jpg', foco: '50% 50%', label: 'What to do', title: 'Meet the *reef*', sub: 'Snorkel in small groups.' },
];`;
s = s.replace(/const portadas = \[[\s\S]*?\n\];/, nuevas).replace("import.meta.url", "import.meta.url");
fs.writeFileSync(new URL('./.tmp-gen-s.mjs', import.meta.url), s);
