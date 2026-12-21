import {readFileSync,writeFileSync} from 'node:fs';
const image = readFileSync('frontend/art.jpg').toString('base64');
const html = readFileSync('frontend/index.html','utf8').replace('HERO_ASSET','data:image/jpeg;base64,'+image);
const template = readFileSync('worker/template.js','utf8');
writeFileSync('worker/index.js',template.replace('HTML_DATA',()=>JSON.stringify(html)));
const snapshot = html.replace("if(location.protocol!=='file:')","if(false)")
  .replace('<footer><a href="#admin">', '<footer hidden><a href="#admin">')
  .replace("if(route==='admin'){editor();return}", "if(route==='admin'){location.hash='home';return}");
writeFileSync('docs/index.html',snapshot);
