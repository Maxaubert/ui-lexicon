// Builds index.html from src/: the site shell (shell.*, body.html) and the effect library (effects.*).
// Usage: node build.js
const fs = require('fs'), path = require('path');
const S = f => fs.readFileSync(path.join(__dirname, 'src', f), 'utf8');
/* favicon: the sidebar brand mark (a conic rainbow ring in a dark rounded square), drawn as SVG wedges */
function favicon() {
  const stops = ['#c8ff2e', '#3de0ff', '#9a7bff', '#ff4fa3', '#ff7a3d', '#c8ff2e'];
  const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
  const mix = (t) => { const f = t * 5, i = Math.min(4, Math.floor(f)), u = f - i, a = hex(stops[i]), b = hex(stops[i + 1]);
    return '#' + a.map((v, k) => Math.round(v + (b[k] - v) * u).toString(16).padStart(2, '0')).join(''); };
  const N = 72, start = 210 - 90; let w = '';
  for (let i = 0; i < N; i++) {
    const a0 = (start + (i * 360) / N) * Math.PI / 180, a1 = (start + ((i + 1.15) * 360) / N) * Math.PI / 180;
    const p = (a) => (16 + 30 * Math.cos(a)).toFixed(2) + ' ' + (16 + 30 * Math.sin(a)).toFixed(2);
    w += `<path d='M16 16L${p(a0)}L${p(a1)}Z' fill='${mix(i / N)}'/>`;
  }
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'><clipPath id='r'><rect width='32' height='32' rx='10'/></clipPath><g clip-path='url(#r)'>${w}</g><rect x='6' y='6' width='20' height='20' rx='5' fill='#0d0d12'/></svg>`;
  return 'data:image/svg+xml,' + encodeURIComponent(svg);
}
const head = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>UI Lexicon</title>
<link rel="icon" type="image/svg+xml" href="${favicon()}">
<meta name="theme-color" content="#0a0a0e">
<meta name="description" content="A live dictionary of named UI effects: what they are called, what they do, and the code.">
<link href="https://fonts.googleapis.com/css2?family=Schibsted+Grotesk:wght@400..700&family=JetBrains+Mono:wght@400;500;600&family=Bricolage+Grotesque:opsz,wght@12..96,400..800&display=swap" rel="stylesheet">
<style>
`;
const out = head + S('shell.css') + '\n' + S('effects.css') + '\n</style>\n</head>\n' + S('body.html').replace('<i class="mark" aria-hidden="true"></i>', `<img class="mark" src="${favicon()}" alt="" aria-hidden="true">`) +
  "\n<script>\n(function () {\n'use strict';\n" + S('effects.js') + '\n' + S('how.js') + '\n' + S('shell.js') + '</script>\n</body>\n</html>\n';
const dashes = (out.match(/\u2014/g) || []).length;
if (dashes) throw new Error(dashes + ' em-dashes found');
fs.writeFileSync(path.join(__dirname, 'index.html'), out);
console.log('index.html', out.length, 'bytes');
