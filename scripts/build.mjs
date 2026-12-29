// Assembles index.html from src/ and data/library. Use --check to verify it is up to date.
import {execFileSync} from 'node:child_process';
import {readFileSync, writeFileSync, rmSync} from 'node:fs';
import {fileURLToPath} from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const read = path => readFileSync(root + path, 'utf8');
rmSync(root + '.build', {recursive: true, force: true});
execFileSync(process.execPath, [root + 'node_modules/typescript/bin/tsc', '-p', root + 'tsconfig.json'], {stdio: 'inherit'});

const domain = name => `// BEGIN ${name.toUpperCase()} POLICIES\n${read(`.build/${name}.js`)}// END ${name.toUpperCase()} POLICIES`;
const manifest = JSON.parse(read('data/library/manifest.json'));
const words = manifest.lessons.flatMap(l => JSON.parse(read('data/library/' + l.path)));
const fill = (text, token, value) => {
  if (!text.includes(token)) throw Error('Missing placeholder ' + token);
  return text.replace(token, () => value);
};
let app = read('src/app.js');
for (const name of ['review', 'answer', 'today']) app = fill(app, `/*@domain:${name}*/`, domain(name));
app = fill(app, '__READY_WORDS__', JSON.stringify(words).replaceAll('</', '<\\/'));
let html = read('src/template.html');
html = fill(html, '/*@styles*/', read('src/styles.css'));
html = fill(html, '/*@vendor*/', read('src/vendor/ts-fsrs.umd.js'));
html = fill(html, '/*@app*/', app);

if (process.argv.includes('--check')) {
  if (html !== read('index.html')) { console.error('index.html is out of date: run npm run build'); process.exit(1); }
  console.log('index.html matches the sources');
} else writeFileSync(root + 'index.html', html);
