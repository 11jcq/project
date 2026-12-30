// Primer carrusel de Instagram, 1080x1350. Uso: node marca/instagram.mjs  (crea marca/kit/instagram-01; necesita Playwright)
import { createRequire } from 'node:module';
import { mkdirSync, readFileSync, copyFileSync } from 'node:fs';
import { SERV } from '../src/datos.mjs';
import { LG, svg } from '../src/letras.mjs';
const { chromium } = createRequire('/')('playwright');
const AQUI = new URL('.', import.meta.url).pathname, K = AQUI + 'kit/instagram-01/';
mkdirSync(K, { recursive: true });
const f = n => 'data:font/woff2;base64,' + readFileSync(AQUI + `../estatico/fuentes/${n}.woff2`).toString('base64');
const logo = `<svg viewBox="0 0 ${LG.w} ${LG.h}"><path d="${LG.f}"/><path d="${LG.b}"/></svg>`;
const css = `@font-face{font-family:U;src:url(${f('unbounded')});font-weight:400 800}@font-face{font-family:O;src:url(${f('onest')});font-weight:400 700}*{box-sizing:border-box;margin:0}body{width:1080px;height:1350px;padding:84px;display:flex;flex-direction:column;background:var(--b);color:var(--i)}svg{display:block}.f{fill:currentColor}.s{fill:none;stroke:var(--b);stroke-width:12px;vector-effect:non-scaling-stroke}.r{display:flex;gap:14px;flex:none;height:740px}.r span{flex:1;min-width:0}.r .I{flex:.5}.r svg{width:100%;height:100%}h1{font:600 68px/1.1 U;letter-spacing:-.045em;margin-top:56px;text-wrap:balance}p{font:500 38px/1.35 O;margin-top:26px;max-width:860px;text-wrap:balance}.l{margin-top:auto}.l svg{height:56px;fill:currentColor}`;
const hojas = [
  [0, 'HOLA', 'Somos mmilo', 'Diseñamos y desarrollamos sitios web y productos digitales para empresas en Colombia.'],
  [1, 'SITIO', 'Que entiendan qué hace tu empresa', 'Sitios corporativos que tu equipo puede actualizar.'],
  [2, 'TIENDA', 'Que te compren en línea', 'Tiendas con catálogo, pagos y envíos.'],
  [0, 'LANDING', 'Que tu campaña traiga contactos', 'Landing pages para anuncios y lanzamientos.', 1],
  [3, 'PORTAL', 'Que tus clientes consulten solos', 'Plataformas a medida: portales, reservas y directorios.'],
  [4, 'REDISEÑO', 'Saber por qué tu web no funciona', 'Auditoría UX y rediseño de lo que haga falta.'],
  [5, 'UXUI', 'Que tu app sea fácil de usar', 'Diseño UX/UI de aplicaciones, dashboards y design systems.'],
  [1, 'HABLEMOS', '¿Qué necesita tu empresa?', 'Escríbenos por mensaje directo o entra a mmilostudio.com', 1]];
const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 1080, height: 1350 } });
for (const [n, [i, palabra, titulo, texto, inv]] of hojas.entries()) {
  const [fondo, tinta] = inv ? [SERV[i][4], SERV[i][3]] : [SERV[i][3], SERV[i][4]];
  await p.setContent(`<!DOCTYPE html><style>${css}body{--b:${fondo};--i:${tinta}}</style><div class="r">${[...palabra].map(c => `<span class="${c}">${svg(c)}</span>`).join('')}</div><h1>${titulo}</h1><p>${texto}</p><div class="l">${logo}</div>`);
  await p.evaluate(() => document.fonts.ready);
  if (await p.evaluate(() => document.documentElement.scrollHeight > 1350 || document.querySelector('.r').clientHeight < 500)) console.log('revisar', n + 1);
  await p.screenshot({ path: `${K}${n + 1}-${palabra.toLowerCase().replace('ñ', 'n')}.png` });
}
await b.close();
copyFileSync(AQUI + 'kit/foto-de-perfil/mmilo-perfil-rosa-vino.png', K + 'foto-de-perfil.png');
