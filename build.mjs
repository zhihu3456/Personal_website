import { mkdir, copyFile, writeFile, readdir } from 'node:fs/promises';
import { renderPage, pages } from './render.mjs';
import { copy } from './data.mjs';
await mkdir('dist/assets', {recursive:true});
for(const name of ['style.css','app.js','render.mjs','data.mjs','engagement.mjs','favicon.svg']) await copyFile(name,`dist/${name}`);
for(const name of await readdir('assets')) await copyFile(`assets/${name}`,`dist/assets/${name}`);
for(const page of pages) {
 const base = page==='home'?'./':'../';
 const dest = page==='home'?'dist':`dist/${page}`;
 await mkdir(dest,{recursive:true});
 const title = page==='home'?'Zhihu Xu | Environmental Epidemiology':`${copy.en[page]} — Zhihu Xu`;
 const description = 'Zhihu Xu is a PhD candidate in Environmental Epidemiology at Monash University. Research on climate change, extreme heat, air pollution, landscape-fire smoke, and population health.';
 await writeFile(`${dest}/index.html`,`<!doctype html>\n<html lang="en"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="description" content="${description}"><meta name="theme-color" content="#283748"><meta property="og:title" content="${title}"><meta property="og:description" content="${description}"><meta property="og:type" content="website"><title>${title}</title><link rel="icon" href="${base}favicon.svg" type="image/svg+xml"><link rel="stylesheet" href="${base}style.css"><script type="module" src="${base}app.js"></script></head><body id="top" data-page="${page}"><div id="app">${renderPage(page,'en')}</div></body></html>\n`);
}
await writeFile('dist/404.html',`<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>Page not found — Zhihu Xu</title><style>body{font:18px system-ui;max-width:600px;margin:15vh auto;padding:24px;color:#283748}a{color:#26796d}</style><h1>Page not found</h1><p>The page may have moved. Please return to the academic homepage.</p><a href="/">Zhihu Xu · Home</a></html>`);
console.log(`Built ${pages.length} static pages in dist/.`);
