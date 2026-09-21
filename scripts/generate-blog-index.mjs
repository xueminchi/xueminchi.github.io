import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const posts = JSON.parse(fs.readFileSync(path.join(root, 'client/src/data/articles.json'), 'utf8'));
const esc = text => text.replace(/[&<>"']/g, c => ({'&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'}[c]));
const sections = [...new Set(posts.map(post => post.group))].map(group => `<section><h2>${esc(group)}</h2>${posts.filter(post => post.group === group).map(post => `<article><h3><a href="${esc(post.link)}">${esc(post.title)}</a></h3><p>${esc(post.excerpt)}</p></article>`).join('\n')}</section>`).join('\n');
// A real directory index lets GitHub Pages serve direct links without a SPA 404 redirect.
const html = `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Blog &amp; Research Notes | Xuemin Chi</title><meta name="description" content="Experimental evidence and implementation notes on world–action models, robot policies, and the systems behind them.">
<meta name="robots" content="index,follow"><link rel="canonical" href="https://xueminchi.github.io/blog/">
<style>
*{box-sizing:border-box}body{margin:0;background:#f5f5f5;color:#1c1f23;font:16px/1.7 Arial,sans-serif}a{color:#245c8a;text-underline-offset:4px}a:focus-visible{outline:3px solid #245c8a;outline-offset:4px}.nav{border-bottom:1px solid #d5d8dd}.nav-inner{max-width:1160px;margin:auto;padding:14px 28px;display:flex;justify-content:space-between;align-items:center;gap:18px;min-height:64px}.brand{color:#1c1f23;text-decoration:none}.links{display:flex;gap:8px}.links a{font-size:14px;line-height:1.5;padding:4px 10px;border:1px solid #1c1f23;border-radius:2px;text-decoration:none;color:#1c1f23}.links [aria-current]{background:#1c1f23;color:white}main{max-width:1000px;margin:auto;padding:60px 28px}header{max-width:800px;margin-bottom:48px}h1{font-size:32px;font-weight:400;line-height:1.3;margin:0 0 16px}header p{color:#58616c}section{max-width:800px;margin-bottom:48px}h2{font-size:14px;text-transform:uppercase;letter-spacing:.07em;color:#245c8a;font-weight:500;margin:0 0 24px}article{border-bottom:1px solid #d5d8dd;padding-bottom:24px;margin-bottom:24px}h3{font-size:21px;line-height:1.4;font-weight:400;margin:0 0 10px}h3 a{color:#1c1f23;text-decoration:none}h3 a:hover{color:#245c8a;text-decoration:underline}article p{font-size:15px;color:#58616c;margin:0}footer{max-width:944px;margin:auto;padding:24px 0 40px;border-top:1px solid #d5d8dd;font-size:14px;color:#58616c}.skip{position:absolute;left:10px;top:-100px;background:white;padding:8px}.skip:focus{top:10px}@media(max-width:620px){main{padding:36px 20px}.nav-inner{padding:14px 18px}.links{gap:6px}.links a{padding:4px 7px}footer{margin:0 20px}h1{font-size:28px}}
</style></head><body><a class="skip" href="#content">Skip to articles</a>
<nav class="nav" aria-label="Main navigation"><div class="nav-inner"><a class="brand" href="/">Xuemin Chi</a><div class="links"><a href="/">Home</a><a href="/research">Research</a><a href="/blog/" aria-current="page">Blog</a></div></div></nav>
<main id="content"><header><h1>Blog &amp; research notes</h1><p>Experimental evidence and implementation notes on world–action models, robot policies, and the systems behind them.</p></header>${sections}</main>
<footer>Xuemin Chi · Robotics &amp; AI</footer></body></html>\n`;
fs.mkdirSync(path.join(root, 'client/public/blog'), { recursive: true });
fs.writeFileSync(path.join(root, 'client/public/blog/index.html'), html);
console.log(`Generated public blog index: ${posts.length} articles.`);
