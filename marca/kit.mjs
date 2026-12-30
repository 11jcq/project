// Archivos de la marca. Uso: node marca/kit.mjs  (crea marca/kit; necesita Playwright para PNG y PDF)
import { createRequire } from 'node:module';
import { writeFileSync, mkdirSync, copyFileSync, existsSync } from 'node:fs';
import { SERV } from '../src/datos.mjs';
import { LG } from '../src/letras.mjs';
const { chromium } = createRequire('/')('playwright');
const AQUI = new URL('.', import.meta.url).pathname, K = AQUI + 'kit/';
for (const d of ['logo-svg', 'logo-png', 'logo-pdf', 'simbolo', 'foto-de-perfil']) mkdirSync(K + d, { recursive: true });
const N = [['rosa', 'vino'], ['amarillo', 'azul'], ['naranja', 'ciruela'], ['azul-electrico', 'celeste'], ['menta', 'bosque'], ['mora', 'durazno']];
const colores = { negro: '#000000', blanco: '#ffffff' };
SERV.forEach((s, i) => { colores[N[i][0]] = s[3]; colores[N[i][1]] = s[4]; });
const logo = c => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${LG.w} ${LG.h}" role="img" aria-label="mmilo"><path fill="${c}" d="${LG.f}"/><path fill="${c}" d="${LG.b}"/></svg>`;
const mm = LG.f.match(/M[^M]+/g).slice(0, 5).join('');
const simbolo = (f, t, r) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 1000" role="img" aria-label="mmilo"><rect width="1000" height="1000" rx="${r}" fill="${f}"/><path fill="${t}" transform="translate(${r ? '85 280) scale(.4061' : '170 316.9) scale(.3383'})" d="${mm}"/></svg>`;
const b = await chromium.launch(), p = await b.newPage();
const pinta = async (svg, ancho, alto, ruta) => { await p.setViewportSize({ width: ancho, height: alto }); await p.setContent(`<!DOCTYPE html><style>body{margin:0}svg{display:block;width:100vw}</style>${svg}`); await p.screenshot({ path: ruta, omitBackground: true }); };
const alto = Math.ceil(2400 * LG.h / LG.w);
for (const [n, c] of Object.entries(colores)) {
  writeFileSync(`${K}logo-svg/mmilo-logo-${n}.svg`, logo(c));
  await pinta(logo(c), 2400, alto, `${K}logo-png/mmilo-logo-${n}.png`);
  await p.setContent(`<!DOCTYPE html><style>@page{margin:0}body{margin:0}svg{display:block;width:800px}</style>${logo(c)}`);
  await p.pdf({ path: `${K}logo-pdf/mmilo-logo-${n}.pdf`, width: '800px', height: Math.ceil(800 * LG.h / LG.w) + 1 + 'px', printBackground: true, pageRanges: '1' });
}
for (const [i, [a, t]] of N.entries()) {
  const [f, c] = [SERV[i][3], SERV[i][4]], n = `mmilo-simbolo-${a}-${t}`;
  writeFileSync(`${K}simbolo/${n}.svg`, simbolo(f, c, 230));
  await pinta(simbolo(f, c, 230), 1024, 1024, `${K}simbolo/${n}.png`);
  await pinta(simbolo(f, c, 0), 1024, 1024, `${K}foto-de-perfil/mmilo-perfil-${a}-${t}.png`);
}
await b.close();
writeFileSync(K + 'colores.css', `/* mmilo: colores y medidas. Usa siempre un par completo (fondo + tinta). */\n:root {\n${N.map(([a, t], i) => `  --${a}: ${SERV[i][3]};\n  --${t}: ${SERV[i][4]};`).join('\n')}\n\n  --letra-titulos: Unbounded, sans-serif; /* peso 600, letter-spacing -.045em */\n  --letra-textos: Onest, sans-serif;\n  --radio: 14px;\n  --rebote: cubic-bezier(.3, 1.5, .5, 1);\n}\n`);
writeFileSync(K + 'LEEME.txt', `mmilo, archivos de marca

logo-svg         Web y pantallas. Se ve nitido en cualquier tamano.
logo-png         Documentos y redes. 2400 px de ancho, fondo transparente.
logo-pdf         Imprenta. Es vectorial y esta en RGB: pide la conversion a CMYK y una prueba de color.
simbolo          La doble m con esquinas redondeadas.
foto-de-perfil   La doble m con fondo completo, para redes que recortan en circulo.
colores.css      Los doce colores y las medidas de la interfaz.

El nombre de cada archivo indica el color. Pares: ${N.map(x => x.join(' + ')).join(', ')}.

Fuentes gratuitas, con licencia abierta:
https://fonts.google.com/specimen/Unbounded
https://fonts.google.com/specimen/Onest
`);
const pdf = AQUI + 'mmilo-manual-de-marca.pdf';
if (existsSync(pdf)) copyFileSync(pdf, K + 'mmilo-manual-de-marca.pdf');
console.log('Listo: marca/kit');
