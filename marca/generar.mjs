// Manual de marca de mmilo. Uso: node marca/generar.mjs  (crea la carpeta marca/web)
// Los colores, las letras y el logo salen de src/, los mismos archivos que usa el sitio.
import { writeFileSync, mkdirSync, copyFileSync } from 'node:fs';
import { SERV, SEO } from '../src/datos.mjs';
import { L, svg, LG } from '../src/letras.mjs';

const AQUI = new URL('.', import.meta.url).pathname, WEB = AQUI + 'web/', EST = AQUI + '../estatico/';
for (const d of ['', 'fuentes', 'img']) mkdirSync(WEB + d, { recursive: true });
for (const f of ['fuentes/unbounded.woff2', 'fuentes/onest.woff2', 'img/lgb-1440.webp', 'img/baldimar-1440.webp']) copyFileSync(EST + f, WEB + f);

/* ---------- Piezas ---------- */
const PARES = SERV.map((s, i) => ({ nombre: ['Rosa y vino', 'Amarillo y azul', 'Naranja y ciruela', 'Azul y celeste', 'Menta y bosque', 'Mora y durazno'][i], serv: s[1], f: s[3], t: s[4] }));
const partes = LG.f.match(/M[^M]+/g);
const logo = (x = '') => `<svg class="lg" viewBox="0 0 ${LG.w} ${LG.h}" role="img" aria-label="mmilo" ${x}><path d="${LG.f}"/><path d="${LG.b}"/></svg>`;
const mm = partes.slice(0, 5).join('');
const simbolo = p => `<svg viewBox="0 0 1000 1000" role="img" aria-label="Símbolo mm" style="display:block;width:100%"><rect width="1000" height="1000" rx="230" fill="${p.f}"/><path fill="${p.t}" transform="translate(85 280) scale(.4061)" d="${mm}"/></svg>`;
const palabra = (w, anchos = []) => `<div class="pal" role="img" aria-label="${w}">${[...w].map((c, i) => `<span style="flex-grow:${anchos[i] ?? (c === 'I' ? .5 : 1)}">${svg(c)}</span>`).join('')}</div>`;
const col = (p, inv) => inv ? `--b:${p.t};--i:${p.f}` : `--b:${p.f};--i:${p.t}`;
const rgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
const cmyk = h => { const c = rgb(h).map(v => 1 - v / 255), k = Math.min(...c); return [...c.map(v => (v - k) / (1 - k)), k].map(v => Math.round(v * 100)).join(' '); };
const lum = h => rgb(h).map(v => v / 255).map(v => v <= .03928 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4).reduce((a, v, i) => a + v * [.2126, .7152, .0722][i], 0);
const contraste = p => { const [a, b] = [lum(p.f), lum(p.t)].sort((x, y) => y - x); return ((a + .05) / (b + .05)).toFixed(1).replace('.', ','); };
const codigo = h => `<button type="button" class="hex" data-c="${h}">${h.toUpperCase()}</button>`;

const hojas = [];
const hoja = (id, titulo, par, inv, html, clase = '') => hojas.push({ id, titulo, html: `<section class="hoja ${clase}" id="${id}" style="${col(PARES[par], inv)}">${html}<span class="num" aria-hidden="true">${hojas.length + 1}</span></section>` });
const T = t => `<h2>${t}</h2>`;
const dl = xs => `<dl>${xs.map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl>`;

/* ---------- Hojas ---------- */
hoja('portada', 'Portada', 0, 0, `<div class="top">${logo()}</div>${palabra('MARCA', [1.5, 1, 1.2, .75, 1.05])}<div class="pie"><h1>Manual de marca de mmilo</h1><p>Versión 1, diciembre de 2026</p></div>`, 'portada');

hoja('contenido', 'Contenido', 0, 1, `${T('Contenido')}<!--INDICE-->`);

hoja('marca', 'La marca', 1, 0, `${T('Una sola dirección, de la estrategia al lanzamiento')}<div class="tres base">
<div><h3>Qué hace</h3><p>Diseña y desarrolla landing pages, sitios corporativos, tiendas en línea, plataformas a medida y productos UX/UI. También audita y rediseña sitios que no dan resultados.</p></div>
<div><h3>Para quién</h3><p>Empresas de cualquier sector en Colombia, desde negocios pequeños hasta grandes marcas.</p></div>
<div><h3>Cómo trabaja</h3><p>La misma persona se encarga de la estrategia, el diseño y el desarrollo. Lo que se define al inicio es lo que se publica al final.</p></div></div>`);

hoja('idea', 'La idea', 5, 0, `${T('Cada proyecto toma su propia forma')}<div class="tresp">${palabra('SITIO', [1, .5, 1, .5, 2.6])}${palabra('SITIO', [2.6, .5, 1, .5, 1])}${palabra('SITIO', [1, .35, 2.8, .35, 1])}</div><p class="lead">Las letras son siempre las mismas y cambian de proporción según el espacio. Así trabaja mmilo: un método constante que se ajusta a lo que necesita cada empresa.</p>`);

const guia = (x, y1, y2, t, abajo) => `<line x1="${x}" x2="${x}" y1="${y1}" y2="${y2}" class="ln"/><circle cx="${x}" cy="${y1}" r="17" class="pto"/><text x="${x}" y="${abajo ? y2 + 100 : y2 - 40}" text-anchor="middle">${t}</text>`;
hoja('logo', 'El logo', 2, 0, `${T('El logo')}<svg class="anat" viewBox="0 -330 ${LG.w} 1560" role="img" aria-label="Logo con sus tres rasgos señalados"><path d="${LG.f}"/><path d="${LG.b}"/>${guia(1041, 700, 1010, 'Las dos m comparten un palo', 1)}${guia(2221, 90, -170, 'El punto es una pieza suelta')}${guia(3265, 750, 1010, 'La o se estira', 1)}</svg>
<p class="lead">Está dibujado a partir de Unbounded y se usa siempre desde los archivos originales. Nunca se escribe con la fuente.</p>`);

const m = 261;
hoja('proteccion', 'Espacio y tamaño', 4, 0, `${T('Espacio libre y tamaño mínimo')}<div class="dos ancha"><div><svg class="zona" viewBox="${-m - 6} ${-m - 6} ${LG.w + 2 * m + 12} ${LG.h + 2 * m + 12}" role="img" aria-label="Logo con su zona de protección"><rect x="${-m}" y="${-m}" width="${LG.w + 2 * m}" height="${LG.h + 2 * m}" class="disc"/><rect x="0" y="0" width="${LG.w}" height="${LG.h}" class="disc"/><path d="${LG.f}"/><path d="${LG.b}"/>${[[-m, -m], [LG.w, -m], [-m, LG.h], [LG.w, LG.h]].map(([x, y]) => `<path class="gh" transform="translate(${x - 2091} ${y + 23})" d="${partes[6]}"/>`).join('')}</svg></div>
<div><h3>Espacio libre</h3><p>Deja alrededor un margen igual al ancho del punto de la i. Ningún texto, borde o imagen entra en esa zona.</p><h3 class="sep">Tamaño mínimo</h3><div class="min"><div>${logo('style="width:96px"')}<p>Logo: 96 px en pantalla, 25 mm impreso</p></div><div><span style="width:24px;display:block">${simbolo(PARES[0])}</span><p>Símbolo: 24 px en pantalla, 8 mm impreso</p></div></div><p>El ícono de la pestaña del navegador es la única excepción, porque su tamaño lo fija el navegador.</p></div></div>`);

const NB = [{ f: '#ffffff', t: '#000000', nombre: 'Negro, para sellos y documentos' }, { f: '#000000', t: '#ffffff', nombre: 'Blanco, sobre fotos oscuras' }];
hoja('versiones', 'Versiones', 4, 1, `${T('Versiones de color')}<div class="vers">${[...PARES, ...NB].map(p => `<figure style="background:${p.f};color:${p.t}">${logo()}<figcaption>${p.nombre}</figcaption></figure>`).join('')}</div><p class="lead">Las versiones en color van primero. Cada par también se puede invertir. Negro y blanco quedan para piezas a una sola tinta.</p>`);

hoja('simbolo', 'El símbolo', 0, 1, `${T('El símbolo')}<div class="simb">${[0, 1, 2, 3, 4, 5].map(i => `<div>${simbolo(PARES[i])}</div>`).join('')}</div><div class="dos"><p class="lead">Es la doble m del logo dentro de un cuadrado redondeado. Sirve donde el nombre ya aparece al lado: foto de perfil, ícono de la app o pestaña del navegador.</p><p class="lead">El de uso principal es rosa y vino. En la pestaña del navegador va en negro sobre blanco. En redes que recortan en círculo, usa la versión sin esquinas redondeadas.</p></div>`);

const P0 = PARES[0], P3 = PARES[3];
const mal = [
  ['No lo deformes', `<div style="transform:scale(1,1.9)">${logo()}</div>`, ''],
  ['No lo inclines', `<div style="transform:rotate(-12deg)">${logo()}</div>`, ''],
  ['No mezcles dos pares', logo(), `background:${P3.f};color:${PARES[2].f}`],
  ['No uses solo el contorno', logo('style="fill:none;stroke:currentColor;stroke-width:34;overflow:visible"'), ''],
  ['No agregues sombras ni degradados', logo('style="filter:drop-shadow(0 10px 8px #0007)"'), `background:linear-gradient(120deg,${P0.f},${PARES[1].f})`],
  ['No lo escribas con otra letra', `<b style="font:700 calc(var(--u)*84)/1 Arial,Helvetica,sans-serif;letter-spacing:0">Mmilo</b>`, '']];
hoja('errores', 'Usos incorrectos', 1, 1, `${T('Lo que no se hace con el logo')}<div class="mal">${mal.map(([t, h, s]) => `<figure><div style="background:#fff;color:${P0.t};${s}">${h}</div><figcaption>${t}</figcaption></figure>`).join('')}</div>`);

hoja('color', 'Color', 0, 0, `<h2 class="oculto">Color</h2><div class="cort">${PARES.map(p => `<div style="background:${p.f};color:${p.t}"><h3>${p.nombre}</h3><p class="sv">${p.serv}</p>${[p.f, p.t].map((h, k) => `<div class="cod ${k ? 'inv' : ''}" ${k ? `style="background:${p.t};color:${p.f}"` : ''}><span>${k ? 'Tinta' : 'Fondo'}</span>${codigo(h)}<small>RGB ${rgb(h).join(' ')}</small><small>CMYK ${cmyk(h)}</small></div>`).join('')}</div>`).join('')}</div>`, 'sang');

hoja('uso-color', 'Cómo usar el color', 4, 1, `${T('Dos colores por pieza')}<div class="dos ancha"><div class="contr">${PARES.map(p => `<div style="background:${p.f};color:${p.t}"><b>Aa</b><span>${p.nombre}</span><em>${contraste(p)} a 1</em></div>`).join('')}</div>
<div><h3>Un par, un mensaje</h3><p>Cada servicio tiene su par. El fondo cubre toda la pieza y la tinta se reserva para letras, botones y logo.</p><h3 class="sep">Combinar pares</h3><p>Los pares se suceden en franjas completas, una debajo de otra. Dentro de una franja no se mezclan.</p><h3 class="sep">Lectura</h3><p>Los seis pares superan el contraste de 4,5 a 1 que piden las normas de accesibilidad para textos pequeños. El blanco se usa solo en campos de formulario y capturas.</p><p class="nota">Los valores CMYK son una conversión de referencia. El naranja, el rosa y el azul pierden brillo en papel: pide una prueba de color antes de imprimir.</p></div></div>`);

hoja('tipografia', 'Tipografía', 2, 1, `${T('Tipografía')}<div class="dos"><div class="tipo"><p class="gra" style="font-family:Unbounded;font-weight:600;letter-spacing:-.045em">Unbounded</p><p class="abc" style="font-family:Unbounded;font-weight:600;letter-spacing:-.03em">abcdefghijklmnñopqrstuvwxyz 0123456789 áéíóú ¿? ¡!</p><p>Para títulos, nombres y cifras destacadas. Peso 600, espacio entre letras de −4,5 % e interlineado de 1,02.</p></div>
<div class="tipo"><p class="gra" style="font-weight:500;letter-spacing:-.03em">Onest</p><p class="abc">abcdefghijklmnñopqrstuvwxyz 0123456789 áéíóú ¿? ¡!</p><p>Para párrafos, botones, formularios y datos. Peso 400 en texto y 600 en botones, con interlineado de 1,5.</p></div></div><p class="lead">Las dos son gratuitas, permiten uso comercial y están en Google Fonts. No se usan letras con serifa.</p>`);

hoja('jerarquia', 'Jerarquía', 1, 0, `${T('Jerarquía de textos')}<div class="jer">${[
  ['Título de página', 'Unbounded 600', '30 a 78 px', 'Sitios claros desde la primera visita', 'font:600 calc(var(--u)*62)/1.02 Unbounded;letter-spacing:-.045em'],
  ['Subtítulo', 'Unbounded 600', '20 a 31 px', 'Arquitectura de contenidos', 'font:600 calc(var(--u)*34)/1.1 Unbounded;letter-spacing:-.045em'],
  ['Introducción', 'Onest 400', '20 a 27 px', 'Un sitio que explica qué haces, a quién atiendes y qué te respalda.', 'font:400 calc(var(--u)*29)/1.4 Onest'],
  ['Texto', 'Onest 400', '17 a 18 px', 'Páginas y menús organizados según lo que busca cada público.', 'font:400 calc(var(--u)*22)/1.5 Onest'],
  ['Botón', 'Onest 600', '18 px', 'Solicitar cotización', 'font:600 calc(var(--u)*22)/1.2 Onest']
].map(([a, b, c, d, e]) => `<div><p><b>${a}</b><br>${b}, ${c}</p><p class="ej" style="${e}">${d}</p></div>`).join('')}</div>`);

const letras = Object.keys(L).filter(c => !/[Á1-4Ó]/.test(c)).sort((a, b) => a.localeCompare(b, 'es'));
hoja('letras', 'Letras elásticas', 3, 1, `${T('Letras elásticas')}<div class="alf">${letras.map(c => `<span>${svg(c)}</span>`).join('')}</div><div class="tres"><div><h3>Una palabra</h3><p>Resume la pieza con una sola palabra de hasta ocho letras. En vertical, repártela en dos o tres filas.</p></div><div><h3>Todo el ancho</h3><p>La palabra llena el espacio de margen a margen. Una letra crece y las demás ceden, sin cambiar la separación.</p></div><div><h3>Solo para impactar</h3><p>No sirven para frases ni reemplazan al logo. Faltan F, K, Q y V: hay que dibujarlas antes de usarlas.</p></div></div>`);

hoja('componentes', 'Componentes', 0, 0, `${T('Componentes de la interfaz')}<div class="comp"><div><h3>Botón</h3><div class="fila"><span class="btn">Solicitar cotización</span><span class="btn on">Solicitar cotización</span></div><p>Lleno, con esquinas de 14 px. Al pasar el cursor se ensancha y se redondea.</p></div>
<div><h3>Flecha</h3><div class="fila"><span class="ar"></span><span class="ar on"></span></div><p>Un círculo que se estira, igual que las letras. Solo para avanzar o retroceder.</p></div>
<div><h3>Campo</h3><div class="fila"><span class="in">Nombre</span><span class="in foco">Ana Ruiz</span></div><p>Siempre blanco, para que se distinga del botón. El campo activo lleva un borde de tinta.</p></div>
<div><h3>Retícula</h3><div class="ret">${'<i></i>'.repeat(12)}</div><p>Doce columnas. El título ocupa el lado izquierdo y el texto se alinea a la derecha.</p></div></div>`);

const saltos = [[461, 139], [904, 139], [1349, 139], [1792, 139], [2221.6, 107.6]];
const rastro = []; let ant = [-150, -40];
saltos.forEach(([x, y], n) => { const h = n === 4 ? 330 : n ? 250 : 60; for (let k = 1; k <= 5; k++) { const t = k / 5; rastro.push([ant[0] + (x - ant[0]) * t, ant[1] + (y - ant[1]) * t - 4 * h * t * (1 - t)]); } ant = [x, y]; });
hoja('movimiento', 'Movimiento', 4, 0, `${T('Movimiento')}<svg class="bote" viewBox="-330 -330 ${LG.w + 340} ${LG.h + 340}" role="img" aria-label="Recorrido del punto de la i, que rebota sobre las letras hasta su lugar"><path d="${partes.filter((_, i) => i !== 6).join('')}"/><path d="${LG.b}"/>${rastro.map(([x, y], i) => `<path d="${partes[6]}" transform="translate(${(x - 2221.6).toFixed(0)} ${(y - 107.6).toFixed(0)})" opacity="${i === rastro.length - 1 ? 1 : (.07 + i * .012).toFixed(2)}"/>`).join('')}</svg>
<div class="tres"><div><h3>Estirar</h3><p>Las letras ceden ante el cursor y vuelven con un rebote corto.</p></div><div><h3>Rebotar</h3><p>El punto de la i salta sobre las letras, que se hunden al recibirlo, y cae en su lugar.</p></div><div><h3>Cubrir</h3><p>Entre páginas, seis franjas con los colores de la marca tapan y descubren la pantalla en menos de un segundo.</p></div></div>
<p class="nota">Curva de rebote: cubic-bezier(.3, 1.5, .5, 1), entre 0,45 y 0,8 s. Quien pide menos movimiento en su equipo ve todo quieto.</p>`);

hoja('voz', 'La voz', 5, 1, `${T('Clara, directa y profesional')}<div class="dos"><div class="lista"><h3>Así hablamos</h3><p>Landing pages con un objetivo y cero distracciones.</p><p>Primero se define el alcance. Con ese documento, la propuesta separa etapas y costos.</p><p>Depende de si tu sistema permite integraciones. Se revisa en el diagnóstico.</p><p>Solicitar cotización</p></div>
<div class="lista no"><h3>Así no</h3><p>¡Llevamos tu negocio al siguiente nivel!</p><p>Soluciones digitales integrales 360°.</p><p>Resultados garantizados desde el primer día.</p><p>Haz clic aquí</p></div></div>
${dl([['Trato', 'De tú, sin confianzas excesivas ni tecnicismos sin explicar.'], ['Promesas', 'Solo lo que se puede cumplir y mostrar.'], ['Alcance', 'No resumas la marca en un solo servicio.']])}`);

hoja('nombre', 'El nombre', 2, 0, `${T('Cómo se escribe el nombre')}<div class="dos"><div class="nom"><p>mmilo</p><p>mmilostudio.com</p><p>info@mmilostudio.com</p></div><div class="nom no"><p>Mmilo</p><p>MMILO</p><p>mmilo studio</p><p>milo</p></div></div><p class="lead">Va en minúsculas, con doble m, incluso al comenzar una frase. “Studio” aparece solo en la dirección web y en el correo.</p>`);

hoja('imagenes', 'Imágenes de proyectos', 4, 1, `${T('Los proyectos se muestran completos')}<div class="dos"><figure class="cap"><img src="img/lgb-1440.webp" alt="Captura completa del sitio de Comercializadora LGB"><figcaption>Sí: captura completa en proporción 16:10, con esquinas de 14 px y sin marcos de computador ni de celular.</figcaption></figure><figure class="cap mala"><div><img src="img/baldimar-1440.webp" alt="Captura recortada, ejemplo de uso incorrecto"></div><figcaption>No: recortada, inclinada o cubierta con un filtro de color cuando es la imagen principal.</figcaption></figure></div>`);

const D = { tel: '+57 315 749 7665', mail: 'info@mmilostudio.com', web: 'mmilostudio.com' };
hoja('aplicaciones', 'Aplicaciones', 1, 0, `${T('La marca en uso')}<div class="apl">
<figure class="a1"><div class="tj" style="${col(PARES[0])}">${logo()}</div><div class="tj dat" style="${col(PARES[0], 1)}"><b>Juan Camilo Quintero</b><span>${D.tel}<br>${D.mail}<br>${D.web}</span></div><figcaption>Tarjeta, 85 × 55 mm</figcaption></figure>
<figure class="a2"><div class="post" style="${col(PARES[2])}"><div class="vert">${palabra('TIEN', [1, .5, 1.6, 1])}${palabra('DA', [1, 1.5])}</div><p>Del catálogo al pedido sin tropiezos</p>${logo()}</div><figcaption>Publicación, 1080 × 1350 px</figcaption></figure>
<figure class="a3"><div class="prop" style="${col(PARES[3])}">${logo()}${palabra('PORTAL', [1, 1, 1.7, 1, 1, .8])}<p>Propuesta de diseño y desarrollo</p></div><figcaption>Portada de propuesta, 16:9</figcaption></figure>
<figure class="a4"><div class="firma"><span>${simbolo(PARES[0])}</span><p><b>Juan Camilo Quintero</b><br>${D.tel}<br>${D.web}</p></div><figcaption>Firma de correo</figcaption></figure></div>`);

hoja('archivos', 'Archivos', 0, 0, `${T('Qué archivo usar')}${dl([['Web y pantallas', 'SVG. Se ve nítido en cualquier tamaño.'], ['Documentos y redes', 'PNG con fondo transparente, en el color de tinta del par.'], ['Imprenta', 'PDF vectorial del logo, junto con esta guía y una prueba de color.'], ['Foto de perfil', 'Símbolo de fondo completo, 1024 × 1024 px.'], ['Desarrollo', 'colores.css, con los doce colores y las medidas de la interfaz.']])}<div class="fin">${logo()}</div>`, 'cierre');

/* ---------- Página ---------- */
const indice = `<ol class="ind">${hojas.slice(2).map((h, i) => `<li><a href="#${h.id}"><span>${h.titulo}</span><span>${i + 3}</span></a></li>`).join('')}</ol>`;
// En el CSS, "Nu" es N/1600 del ancho de la hoja
const css = `
@font-face{font-family:Unbounded;src:url(fuentes/unbounded.woff2) format("woff2");font-weight:400 800}
@font-face{font-family:Onest;src:url(fuentes/onest.woff2) format("woff2");font-weight:400 700}
@page{size:1600px 900px;margin:0}
:root{--u:calc(100vw/1600);--sp:cubic-bezier(.3,1.5,.5,1)}
*{box-sizing:border-box;min-width:0}html{scroll-behavior:smooth;-webkit-print-color-adjust:exact;print-color-adjust:exact}
body{margin:0;color-scheme:light;font:400 23u/1.5 Onest,sans-serif;background:#ffb7cf;color:#a3123a;overflow-x:clip}
p,figure,dl,dd,ol{margin:0;padding:0}li{list-style:none}a{color:inherit}
h1,h2,h3{font-family:Unbounded,sans-serif;font-weight:600;letter-spacing:-.045em;line-height:1.04;margin:0;text-wrap:balance}
h2{font-size:60u;max-width:1180u}h3{font-size:27u;line-height:1.15;margin-bottom:14u}h3.sep{margin-top:38u}
.lead{font-size:27u;line-height:1.4;max-width:980u}.nota{font-size:19u}
.hoja{position:relative;background:var(--b);color:var(--i);min-height:900u;padding:72u 80u;display:flex;flex-direction:column;justify-content:space-between;gap:36u;overflow:hidden;break-after:page;break-inside:avoid}
.hoja:last-of-type{break-after:auto}
.num{position:absolute;right:80u;top:78u;font-size:20u;font-weight:500}
.lg{display:block;width:100%;height:auto;fill:currentColor}
.f{fill:currentColor}.s{fill:none;stroke:var(--b);stroke-width:7u;vector-effect:non-scaling-stroke}
.pal{display:flex;gap:9u;height:100%;min-height:0}.pal span{flex:1 1 0;transition:flex-grow .6s var(--sp)}.pal svg{display:block;width:100%;height:100%}
.dos,.tres{display:grid;grid-template-columns:1fr 1fr;gap:80u}.tres{grid-template-columns:repeat(3,1fr);gap:56u}.dos.ancha{grid-template-columns:1.35fr 1fr;align-items:center;flex:1}
.portada .top{width:230u}.portada .pal{height:520u;flex:none}.portada .num{display:none}.pie{display:flex;justify-content:space-between;align-items:baseline;gap:30u}h1{font-size:40u}
.ind{columns:2;column-gap:80u;margin-top:auto}.ind a{display:flex;justify-content:space-between;text-decoration:none;font:600 29u/1 Unbounded;letter-spacing:-.045em;padding:15u 0}.ind a:hover{text-decoration:underline;text-underline-offset:6u}
#marca h2{font-size:92u;max-width:1300u}.base{margin-top:auto}
.tresp{display:grid;grid-template-columns:repeat(3,1fr);gap:44u;height:400u}
.anat{width:1280u;align-self:center;overflow:visible;fill:currentColor}.ln{stroke:var(--b);stroke-width:9}.anat .ln{stroke:currentColor}.pto{fill:var(--b);stroke:currentColor;stroke-width:9}.anat text{font:500 72px Onest}
.zona{width:100%;fill:currentColor}.disc{fill:none;stroke:currentColor;stroke-width:7;stroke-dasharray:26 22}.gh{opacity:.32}
.min{display:grid;gap:22u;margin:6u 0 26u}.min p{margin-top:8u}
.vers{display:grid;grid-template-columns:repeat(4,1fr);gap:16u}.vers figure{border-radius:14u;padding:54u 44u 22u;display:flex;flex-direction:column;gap:46u;justify-content:space-between}.vers figcaption{font-size:18u;font-weight:500;line-height:1.3}
.simb{display:grid;grid-template-columns:repeat(6,1fr);gap:28u}
.mal{display:grid;grid-template-columns:repeat(3,1fr);gap:26u 28u}.mal figure>div{height:230u;border-radius:14u;display:grid;place-items:center;overflow:hidden}.mal figure>div>*{width:250u}.mal b{text-align:center}.mal figcaption{margin-top:12u;font-weight:500;font-size:22u}
.sang{padding:0;gap:0}.sang .num{display:none}.oculto{position:absolute;opacity:0;pointer-events:none}.cort{display:grid;grid-template-columns:repeat(6,1fr);flex:1}.cort>div{padding:72u 26u 34u;display:flex;flex-direction:column}.cort h3{font-size:31u;margin-bottom:8u}.cort .sv{font-size:19u;margin-bottom:auto;line-height:1.35}
.cod{display:grid;gap:4u;padding:20u 0}.cod.inv{padding:20u;margin:0 -10u;border-radius:14u}.cod span{font-size:18u;font-weight:500}.cod small{font-size:17u}
.hex{all:unset;cursor:pointer;font:600 25u/1.2 Unbounded;letter-spacing:-.03em}.hex:hover{text-decoration:underline}.hex:focus-visible,a:focus-visible{outline:3px solid;outline-offset:3px}
.contr{display:grid;gap:12u}.contr>div{display:flex;align-items:center;gap:26u;border-radius:14u;padding:15u 28u}.contr b{font:600 46u/1 Unbounded;letter-spacing:-.05em}.contr em{font-style:normal;font-weight:600;margin-left:auto}#uso-color .dos{gap:70u}#uso-color h3{margin-bottom:8u}#uso-color h3.sep{margin-top:26u}#uso-color .nota{margin-top:26u}#uso-color .dos p{font-size:21u;line-height:1.45}
.tipo{display:flex;flex-direction:column;gap:26u}.gra{font-size:96u;line-height:1}.abc{font-size:33u;line-height:1.35;overflow-wrap:anywhere}
.jer>div{display:grid;grid-template-columns:360u 1fr;gap:40u;align-items:center;padding:20u 0}.jer>div>p:first-child{font-size:20u;line-height:1.4}
.alf{display:grid;grid-template-columns:repeat(12,1fr);gap:12u}.alf span{height:150u}.alf svg{display:block;width:100%;height:100%}
.comp{display:grid;grid-template-columns:1fr 1fr;gap:44u 80u}.fila{display:flex;gap:22u;align-items:center;margin:8u 0 20u;flex-wrap:wrap}
.btn{background:var(--i);color:var(--b);font-weight:600;font-size:22u;line-height:1;padding:25u 36u;border-radius:14u}.btn.on{border-radius:44u;padding:25u 48u}
.ar{width:78u;height:78u;border-radius:44u;background:var(--i);color:var(--b);display:flex;align-items:center;padding:0 23u}.ar.on{width:134u}.ar::before{content:"";flex:1;height:3.5u;background:currentColor;margin-right:-15u}.ar::after{content:"";width:15u;height:15u;border:solid currentColor;border-width:3.5u 3.5u 0 0;transform:rotate(45deg);margin-right:3u}
.in{background:#fff;color:#4b0f3f;border-radius:14u;padding:20u 24u;width:270u;opacity:1}.in:first-child{color:#75506d}.in.foco{box-shadow:0 0 0 3u var(--b),0 0 0 7u var(--i)}
.ret{display:grid;grid-template-columns:repeat(12,1fr);gap:9u;height:80u;margin:8u 0 20u}.ret i{background:var(--i);border-radius:4u}
.bote{width:1290u;align-self:center;fill:currentColor;overflow:visible}
.lista{display:grid;gap:18u;align-content:start}.lista p{font-size:28u;line-height:1.35}.lista h3{margin-bottom:8u}.no p{text-decoration:line-through;text-decoration-thickness:2.5u}
dl{display:grid;grid-template-columns:repeat(3,1fr);gap:56u}dt{font:600 24u/1.2 Unbounded;letter-spacing:-.04em;margin-bottom:8u}
.cierre dl{grid-template-columns:repeat(5,1fr);gap:36u}.cierre dd{font-size:20u}.cierre dt{font-size:22u}.fin{margin-top:auto}
.nom p{font:600 50u/1.4 Unbounded;letter-spacing:-.045em}.nom.no{padding-left:60u}
.cap img{display:block;width:100%;aspect-ratio:16/10;object-fit:cover;object-position:top;border-radius:14u}.cap figcaption{margin-top:20u;max-width:640u}.mala>div{aspect-ratio:16/10;border-radius:14u;overflow:hidden;background:#bfe3c422;display:grid;place-items:center}.mala>div img{width:46%;height:80%;aspect-ratio:auto;object-position:50% 0;transform:rotate(-7deg);filter:sepia(1) hue-rotate(70deg) saturate(2.4)}
.apl{display:grid;grid-template-columns:440u 412u 1fr;grid-template-rows:auto auto;gap:26u 56u}.apl figcaption{font-size:19u;font-weight:500;margin-top:12u}.apl .tj,.post,.prop,.firma{background:var(--b);color:var(--i)}
.a1{grid-row:1/3;display:grid;gap:18u;align-content:start}.a1 figcaption{margin:0}.tj{aspect-ratio:85/55;border-radius:10u;padding:44u;display:flex;align-items:center}.tj .lg{width:290u;margin:auto}.tj.dat{flex-direction:column;align-items:flex-start;justify-content:space-between}.tj b{font:600 27u/1.15 Unbounded;letter-spacing:-.045em}.tj span{font-size:20u;line-height:1.5}
.a2{grid-row:1/3}.post{aspect-ratio:4/5;padding:34u;display:flex;flex-direction:column;gap:22u;border-radius:10u}.vert{flex:1;display:grid;grid-template-rows:1fr 1fr;gap:9u;min-height:0}.post p{font:600 23u/1.15 Unbounded;letter-spacing:-.045em}.post .lg{width:120u}
.prop{aspect-ratio:16/9;padding:28u;display:flex;flex-direction:column;gap:18u;border-radius:10u}.prop .lg{width:100u}.prop .pal{flex:1;gap:6u}.prop .s{stroke-width:4.5u}.prop p{font-weight:500;font-size:18u}
.firma{background:#fff;color:#a3123a;border-radius:10u;padding:22u 26u;display:flex;gap:22u;align-items:center}.firma span{width:84u;flex:none}.firma p{font-size:19u;line-height:1.45}
#aviso{position:fixed;left:50%;bottom:24px;translate:-50% 0;background:#4b0f3f;color:#fff;font:500 16px Onest;padding:12px 20px;border-radius:14px;opacity:0;transition:opacity .2s;pointer-events:none}#aviso.ve{opacity:1}
@media screen and (hover:hover){.pal span:hover,.pal span:active{flex-grow:2.4!important}}
@media screen and (min-width:901px) and (max-width:1200px){body,.nota,.cod small,.cod span,.apl figcaption,.vers figcaption,.cort .sv,.cierre dd,#uso-color .dos p,.jer>div>p:first-child{font-size:max(13px,20u)}}
@media screen and (max-width:900px){:root{--u:.62px}body,.nota,.cierre dd,#uso-color .dos p,.jer>div>p:first-child,.mal figcaption{font-size:16px}.lead,.lista p{font-size:19px}
.hoja{min-height:0;padding:56px 20px;gap:34px}.sang{padding:0}.portada{min-height:92svh}.num{display:none}h2,#marca h2{font-size:clamp(30px,8.6vw,54px)}h1{font-size:23px}h3{font-size:20px;margin-bottom:8px}.portada .pal{height:auto;flex:1}.portada .top{width:130px}.pie{flex-direction:column}
.dos,.tres,.dos.ancha,dl,.cierre dl,.comp,.jer>div,.apl{grid-template-columns:minmax(0,1fr);gap:30px}.jer>div{gap:8px;padding:12px 0}.ind{columns:1}.ind a{font-size:18px;padding:13px 0}dt{font-size:18px;margin-bottom:4px}
.tresp{grid-template-columns:1fr;height:480px;gap:22px}.anat,.bote{width:100%}.anat text{font-size:160px}.mal b{font-size:36px!important}.vers{grid-template-columns:1fr 1fr}.vers figure{padding:30px 18px 14px;gap:28px}.vers figcaption{font-size:14px}.simb{grid-template-columns:repeat(3,1fr);gap:14px}.mal{grid-template-columns:1fr 1fr;gap:20px 12px}.mal figure>div{height:130px}.mal figure>div>*{width:74%}
.cort{grid-template-columns:1fr}.cort>div{padding:34px 20px;display:grid;grid-template-columns:1fr 1fr;gap:6px 12px}.cort h3,.cort .sv{grid-column:1/-1;margin:0}.cort h3{font-size:24px}.cort .sv{font-size:16px;margin-bottom:10px}.cod,.cod.inv{padding:14px;margin:0;border-radius:12px}.cod:not(.inv){padding-left:0}.cod span,.cod small{font-size:14px}.hex{font-size:18px;min-height:32px}
.contr b{font-size:28px}.gra{font-size:clamp(44px,13vw,80px)}.abc{font-size:21px}.jer .ej{font-size:revert-layer}.jer>div:nth-child(1) .ej{font-size:32px!important}.jer>div:nth-child(2) .ej{font-size:21px!important}.jer>div:nth-child(3) .ej{font-size:20px!important}.jer>div:nth-child(n+4) .ej{font-size:17px!important}
.alf{grid-template-columns:repeat(6,1fr);gap:7px}.alf span{height:84px}.btn,.in{font-size:16px}.in{width:150px}.nom p{font-size:clamp(20px,6.2vw,40px)}.nom.no{padding:0}.no p{text-decoration-thickness:2px}
.a1,.a2{grid-row:auto}.tj{padding:28px}.tj .lg{width:56%}.tj b{font-size:19px}.tj span,.firma p{font-size:15px}.post{padding:22px}.post p{font-size:18px}.post .lg{width:90px}.prop{padding:18px}.prop .lg{width:70px}.prop p{font-size:14px}.apl figcaption{font-size:14px;margin-top:8px}.firma span{width:64px}}
@media(prefers-reduced-motion:reduce){*{transition:none!important;scroll-behavior:auto!important}}
@media print{:root{--u:1px}.hoja{box-shadow:0 3px 0 var(--b)}#aviso{display:none}.hoja{height:900px}}
`.replace(/(?<![\w.#])(-?\d*\.?\d+)u\b/g, 'calc(var(--u)*$1)');

writeFileSync(WEB + 'index.html', `<!DOCTYPE html>
<html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Manual de marca de mmilo</title>
<meta name="claude:search" content="Manual de marca (brandbook) de mmilo, estudio de diseño y desarrollo web. Reúne logo, símbolo, espacio y tamaños mínimos, usos incorrectos, seis pares de colores con códigos HEX, RGB y CMYK, tipografía, letras elásticas, componentes, movimiento, voz, imágenes y aplicaciones. Hojas de color a pantalla completa con letras gigantes; al tocar un código de color se copia.">
<style>${css}</style></head><body>
${hojas.map(h => h.html).join('\n').replace('<!--INDICE-->', indice)}
<div id="aviso" role="status"></div>
<script>
{
  const aviso = document.querySelector('#aviso'); let t;
  document.addEventListener('click', async e => {
    const b = e.target.closest('.hex'); if (!b) return;
    let m; try { await navigator.clipboard.writeText(b.dataset.c); m = 'Copiado: ' + b.textContent; } catch { m = 'No se pudo copiar. El código es ' + b.textContent; }
    aviso.textContent = m; aviso.classList.add('ve'); clearTimeout(t); t = setTimeout(() => aviso.classList.remove('ve'), 1800);
  });
}
</script></body></html>`);
console.log(hojas.length + ' hojas en marca/web');
