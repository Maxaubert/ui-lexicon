// Builds index.html from src/: the site shell (shell.*, body.html) and the effect library (effects.*).
// Usage: node build.js
const fs = require('fs'), path = require('path');
const S = f => fs.readFileSync(path.join(__dirname, 'src', f), 'utf8');
const head = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>UI Lexicon</title>
<meta name="description" content="A live dictionary of named UI effects: what they are called, what they do, and the code.">
<link href="https://fonts.googleapis.com/css2?family=Schibsted+Grotesk:wght@400..700&family=JetBrains+Mono:wght@400;500;600&family=Bricolage+Grotesque:opsz,wght@12..96,400..800&display=swap" rel="stylesheet">
<style>
`;
const out = head + S('shell.css') + '\n' + S('effects.css') + '\n</style>\n</head>\n' + S('body.html') +
  "\n<script>\n(function () {\n'use strict';\n" + S('effects.js') + '\n' + S('shell.js') + '</script>\n</body>\n</html>\n';
const dashes = (out.match(/\u2014/g) || []).length;
if (dashes) throw new Error(dashes + ' em-dashes found');
fs.writeFileSync(path.join(__dirname, 'index.html'), out);
console.log('index.html', out.length, 'bytes');
