import { mkdir, cp, rm } from 'node:fs/promises';
import { resolve, dirname } from 'node:path';
const output = resolve('dist');
if (dirname(output) !== process.cwd()) throw new Error('Output must remain in the project directory');
await rm(output, { recursive: true, force: true });
await mkdir('dist', { recursive: true });
for (const file of ['index.html', 'styles.css', 'app.js', 'assets']) await cp(file, `dist/${file}`, { recursive: true });
console.log('Built static website in dist/');
