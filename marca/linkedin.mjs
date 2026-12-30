// Material de LinkedIn. Uso: node marca/linkedin.mjs  (crea marca/kit/linkedin; necesita Playwright)
import { createRequire } from 'node:module';
import { mkdirSync, copyFileSync, readFileSync } from 'node:fs';
import { SERV } from '../src/datos.mjs';
import { LG, svg } from '../src/letras.mjs';
const { chromium } = createRequire('/')('playwright');
const AQUI = new URL('.', import.meta.url).pathname, K = AQUI + 'kit/linkedin/';
mkdirSync(K, { recursive: true });
const fuente = 'data:font/woff2;base64,' + readFileSync(AQUI + '../estatico/fuentes/unbounded.woff2').toString('base64');
const logo = `<svg viewBox="0 0 ${LG.w} ${LG.h}"><path d="${LG.f}"/><path d="${LG.b}"/></svg>`;
const base = `@font-face{font-family:U;src:url(${fuente});font-weight:400 800}*{box-sizing:border-box}body{margin:0;width:100vw;height:100vh;font-family:U;letter-spacing:-.04em}svg{display:block}.f{fill:currentColor}.s{fill:none;stroke:var(--b);stroke-width:var(--g);vector-effect:non-scaling-stroke}`;
const b = await chromium.launch(), p = await b.newPage();
const pinta = async (w, h, css, html, ruta) => { await p.setViewportSize({ width: w, height: h }); await p.setContent(`<!DOCTYPE html><style>${base}${css}</style>${html}`); await p.evaluate(() => document.fonts.ready); await p.screenshot({ path: K + ruta }); };
// Portada: la palabra DISEÑO, una letra por servicio. El logo de la página tapa la esquina inferior izquierda.
const portada = [...'DISEÑO'].map((c, i) => `<div style="--b:${SERV[i][3]};background:${SERV[i][3]};color:${SERV[i][4]};flex:${c === 'I' ? .5 : [1.5, 1, 1, 1.25, 1, 1.5][i]}">${svg(c)}</div>`).join('');
for (const [w, h] of [[4200, 700], [1512, 256]]) await pinta(w, h, `body{display:flex;--g:${w / 260}px}div{padding:${h * .1}px ${h * .1}px}svg{width:100%;height:100%}`, portada, `portada-${w}x${h}.png`);
// Publicaciones, 1200x1200
const post = (n, i, palabra, texto) => pinta(1200, 1200, `body{--b:${SERV[i][3]};--g:11px;background:${SERV[i][3]};color:${SERV[i][4]};padding:72px;display:flex;flex-direction:column;gap:56px}.r{display:flex;gap:14px;flex:1;min-height:0}.r span{flex:1}.r span.I{flex:.5}.r svg{width:100%;height:100%}p{margin:0;font-size:62px;line-height:1.12;font-weight:600}.l svg{height:58px;fill:currentColor}`,
  `<div class="r">${[...palabra].map(c => `<span class="${c}">${svg(c)}</span>`).join('')}</div><p>${texto}</p><div class="l">${logo}</div>`, `publicacion-${n}.png`);
await post(1, 0, 'HOLA', 'Somos mmilo. Diseñamos y desarrollamos sitios web y productos digitales.');
await post(2, 1, 'PRECIO', 'Cuatro cosas que cambian el precio de un sitio web.');
await post(3, 4, 'UX', 'Cuatro señales de que tu web necesita una auditoría.');
await b.close();
copyFileSync(AQUI + 'kit/foto-de-perfil/mmilo-perfil-rosa-vino.png', K + 'logo.png');
