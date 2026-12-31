// Genera el sitio en dist/. Uso: node construir.mjs
// Con --vista crea vista/, con enlaces relativos y sin indexar, para revisarlo sin servidor.
import { cpSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { ICONOS } from './src/iconos.mjs';
import { SERV, DETALLE, PROY, PASOS, SEO, INICIO, CIUDAD } from './src/datos.mjs';
import { svg, LG } from './src/letras.mjs';
import C from './sitio.config.mjs';

const VISTA = process.argv.includes('--vista');
const OUT = new URL(VISTA ? './vista/' : './dist/', import.meta.url);
const leer = f => readFileSync(new URL(f, import.meta.url), 'utf8');
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');

/* ---------- Direcciones ---------- */
for (const [campo, forma] of Object.entries({ dominio: /^https:\/\/[a-z0-9.-]+$/, marca: /^[\p{L}\d ]+$/u, correo: /^[\w.+-]+@[a-z0-9.-]+$/i, whatsapp: /^\d{8,15}$/, telefonoVisible: /^[+\d ]+$/, web3formsKey: /^[\w-]*$/, gtmId: /^(GTM-[A-Z0-9]+)?$/, searchConsole: /^[\w-]*$/, actualizado: /^\d{4}-\d\d-\d\d$/ }))
  if (!forma.test(C[campo])) throw new Error(`sitio.config.mjs: revisa "${campo}"`);
const url = (ruta = '', ancla = '') => (VISTA ? (ruta || 'index') + '.html' : '/' + ruta) + ancla;
const abs = (ruta = '') => C.dominio + '/' + ruta;
const archivo = f => (VISTA ? '' : '/') + f;
const wa = texto => `https://wa.me/${C.whatsapp}?text=${encodeURIComponent(texto)}`;

/* ---------- Colores: [fondo, tinta] de cada servicio ---------- */
const pal = i => `--b:${SERV[i][3]};--i:${SERV[i][4]}`;
const inv = i => `--b:${SERV[i][4]};--i:${SERV[i][3]}`;
const oscuro = i => ([3, 5].includes(i) ? SERV[i][3] : SERV[i][4]);
const verServicio = i => 'Ver ' + SERV[i][1].toLowerCase().replace('ux/ui', 'UX/UI').replace(' ux', ' UX');

/* ---------- Piezas ---------- */
const T = (texto, t = 'h2') => `<${t} class="h2 rv">${texto.split(' ').map((w, i) => `<span class="w" style="--n:${i}">${esc(w)}</span>`).join(' ')}</${t}>`;
const flecha = (d, l) => `<button type="button" class="ar ${d < 0 ? 'l' : 'r'}" aria-label="${esc(l)}"></button>`;
const logo = `<svg viewBox="0 0 ${LG.w} ${LG.h}" aria-hidden="true"><path d="${LG.f}"/><path d="${LG.b}"/></svg>`;
// En el pie, cada arco, la i, la l y la o son piezas sueltas; el punto de la i es una pelota
const trazos = LG.f.match(/M[^M]+/g);
const logoPie = `<svg viewBox="0 0 ${LG.w} ${LG.h}" aria-hidden="true">${[trazos[0] + trazos[1], trazos[2], trazos[3], trazos[4], trazos[5], trazos[7], LG.b].map(d => `<path class="lt" d="${d}"/>`).join('')}<path class="pt" d="${trazos[6]}"/></svg>`;
const externo = 'target="_blank" rel="noopener"';

const contacto = (i, titulo, colores, mensaje, tono = i < 0 ? 1 : i) => {
  const opciones = [['Todavía no lo tengo claro', '#e9e3ee', '#1d1220'], ...SERV.map(s => [s[1], s[3], s[4]])];
  const elegido = i < 0 ? 0 : i + 1;
  return `<section class="sec ct g" id="cotizar" style="${colores};--d:${oscuro(tono)}"><div class="side">${T(titulo)}<p class="lead">Describe lo que necesitas en pocas líneas. Con eso preparamos una propuesta con alcance, etapas y costo. Trabajamos desde ${C.ciudad}, de forma remota, con empresas de toda Colombia.</p>
<ul class="vias"><li><a href="${esc(wa(mensaje))}" ${externo}>WhatsApp ${C.telefonoVisible}</a></li><li><a href="mailto:${C.correo}">${C.correo}</a></li></ul></div>
<form id="qf"${C.web3formsKey ? ' action="https://api.web3forms.com/submit"' : ''} method="post" novalidate data-clave="${C.web3formsKey ? 1 : ''}" data-wa="${C.whatsapp}" data-servicio="${elegido}">
${C.web3formsKey ? `<input type="hidden" name="access_key" value="${esc(C.web3formsKey)}"><input type="hidden" name="subject" value="Nueva solicitud desde ${esc(C.dominio.replace('https://', ''))}"><input type="hidden" name="from_name" value="${C.marca}">` : ''}<input type="checkbox" name="botcheck" class="trampa" tabindex="-1" autocomplete="off" aria-hidden="true">
<div class="fd"><label for="q-nombre">Nombre</label><input class="in1" id="q-nombre" name="nombre" autocomplete="name" maxlength="100" required><p class="er" id="e-nombre"></p></div><div class="fd"><label for="q-contacto">Correo o teléfono</label><input class="in1" id="q-contacto" name="contacto" autocomplete="email" maxlength="150" required><p class="er" id="e-contacto"></p></div>
<div class="fd w2"><span class="lb" id="sl">Servicio</span><div class="sel" id="sel"><button type="button" class="in1" id="sb" role="combobox" aria-haspopup="listbox" aria-expanded="false" aria-controls="so" aria-labelledby="sl sv"><span id="sv">${esc(opciones[elegido][0])}</span></button><input type="hidden" id="q-servicio" name="servicio" value="${esc(opciones[elegido][0])}"><ul id="so" role="listbox" aria-labelledby="sl" hidden>${opciones.map((s, k) => `<li role="option" id="o${k}" aria-selected="${k === elegido}" style="--c:${s[1]};--ci:${s[2]}"><span class="sw"></span>${esc(s[0])}</li>`).join('')}</ul></div></div>
<div class="fd w2"><label for="q-proyecto">Sobre el proyecto</label><textarea class="in1" id="q-proyecto" name="proyecto" maxlength="3000" placeholder="Qué hace tu empresa y qué quieres lograr"></textarea></div>
<p class="nota">Al enviar autorizas el uso de tus datos según la <a href="${url('politica-de-privacidad')}">política de privacidad</a>.</p><button class="btn">${C.web3formsKey ? 'Solicitar cotización' : 'Enviar por WhatsApp'}</button><p id="ok" role="status"></p></form></section>`;
};

// Misma galería en el inicio y en cada servicio; solo cambian los colores de la franja
const proyectos = colores => `<section class="sec" id="proyectos" style="${colores}">${T('Proyectos publicados')}<div class="nav2 pw">${flecha(-1, 'Proyecto anterior')}<div class="pro">${PROY.map((p, i) => `<button type="button" class="p${i ? '' : ' on'}" data-nombre="${esc(p[1])}" data-tipo="${esc(p[2])}"><img src="${archivo(`img/${p[0]}-1440.webp`)}" srcset="${archivo(`img/${p[0]}-720.webp`)} 720w, ${archivo(`img/${p[0]}-1440.webp`)} 1440w" sizes="(max-width:860px) 94vw, 62vw" width="1440" height="900" loading="lazy" decoding="async" alt="Sitio web de ${esc(p[1])}: ${esc(p[2].toLowerCase())}"></button>`).join('')}</div>${flecha(1, 'Proyecto siguiente')}</div><div class="cap" id="cap" aria-live="polite"><h3 class="h3">${PROY[0][1]}</h3><p>${PROY[0][2]}</p></div></section>`;

const necesidades = (antes, clase = '') => `<div class="needs${clase}">${SERV.map((s, i) => `<a class="need${i ? '' : ' on'}" href="${url(s[0])}" style="${pal(i)}"><h3 class="h3">${s[5]}</h3><p><b>${s[1]}</b>${antes(i)}${s[6]}</p><span class="ar"></span><span class="il" hidden>${ICONOS[i]}</span></a>`).join('')}</div>`;
const inicio = () => `<section class="hero" id="inicio"><div class="hw nav2">${flecha(-1, 'Servicio anterior')}<div class="stage" id="hs" data-palabra="${SERV[0][2]}" aria-hidden="true"></div>${flecha(1, 'Servicio siguiente')}</div><div class="tabs">${SERV.map((s, i) => `<button type="button" aria-pressed="${!i}">${esc(s[1])}</button>`).join('')}</div><div class="hf g"><h1 id="ht">Diseño y desarrollo web a la medida de tu empresa</h1><p id="hp">${SERV[0][6]}</p><a class="btn" id="hb" href="${url(SERV[0][0])}">${verServicio(0)}</a></div></section>
<section class="sec intro g" style="${pal(5)}">${T('Una sola dirección, de la estrategia al lanzamiento')}<p class="lead">Estrategia, diseño y desarrollo a cargo de la misma persona. Lo que se define al inicio es lo que se publica al final, para empresas de toda Colombia.</p></section>
<section id="servicios"><div class="sec g" style="${pal(4)};padding-bottom:clamp(44px,5vw,84px)"><div style="grid-column:1/10">${T('¿Qué necesita resolver tu empresa?')}</div></div>${necesidades(() => '')}</section>
${proyectos(inv(4))}
${contacto(-1, 'Cuéntanos qué necesita tu empresa', inv(1), INICIO[2])}`;

const fichas = l => `<ul>${l.map(x => `<li><h3 class="h3">${x[0]}</h3><p>${x[1]}</p></li>`).join('')}</ul>`;
const ciudad = () => {
  const c = CIUDAD, i = c.color;
  return `<section class="sv"><div class="hw"><div class="stage" id="hs" data-palabra="${c.palabra}" aria-hidden="true"></div></div></section>
<section class="sec sin g">${T(c.h1, 'h1')}<div><p class="lead">${c.intro}</p><a class="btn" href="#cotizar">Solicitar cotización</a></div></section>
<section id="servicios"><div class="sec g" style="${inv(i)};padding-bottom:clamp(44px,5vw,84px)"><div style="grid-column:1/10">${T(c.servicios)}</div></div>${necesidades(k => `Desde ${esc(C.precios[k])} COP. `, ' ver')}</section>
<section class="sec inc g" style="${inv(i)}">${T(c.h2)}${fichas(c.negocios)}<div class="cuando">${T(c.cuando)}<div><ul>${c.casos.map(x => `<li>${x}</li>`).join('')}</ul><p>${c.enlace[0]} <a href="${url(SERV[c.enlace[1]][0])}">${c.enlace[2]}</a>.</p></div></div></section>
${proyectos(pal(i))}
<section class="sec fq g" style="${inv(i)}">${T(c.fq)}<div>${c.preguntas(C.precios).map(q => `<details><summary><h3 class="h3">${q[0]}</h3></summary><p>${q[1]}</p></details>`).join('')}</div></section>
${contacto(-1, 'Cuéntanos qué necesita tu negocio', pal(i), c.seo[2], i)}`;
};
const servicio = i => {
  const s = SERV[i], d = DETALLE[i], n = (i + 1) % 6, a = (i + 5) % 6;
  return `<section class="sv"><div class="hw nav2">${flecha(-1, 'Servicio anterior: ' + SERV[a][1])}<div class="stage" id="hs" data-palabra="${s[2]}" data-antes="${url(SERV[a][0])}" data-despues="${url(SERV[n][0])}" aria-hidden="true"></div>${flecha(1, 'Servicio siguiente: ' + SERV[n][1])}</div></section>
<section class="sec sin g">${T(s[7], 'h1')}<div><p class="lead">${d.intro}</p><a class="btn" href="#cotizar">Solicitar cotización</a></div></section>
<section class="sec inc g" style="${inv(i)}">${T(d.h2)}${fichas(s[9])}<div class="cuando">${T(d.cuando)}<div><ul>${d.casos.map(x => `<li>${x}</li>`).join('')}</ul><p>${d.enlace[0]} <a href="${url(SERV[d.enlace[1]][0])}">${d.enlace[2]}</a>.</p></div></div></section>
<section class="proc" id="proceso"><div class="pin">${T('Cómo avanza ' + ['tu landing', 'tu sitio', 'tu tienda', 'tu plataforma', 'el rediseño', 'el diseño'][i])}<div class="steps">${PASOS[i].map((p, k) => `<div class="step${k ? '' : ' on'}"><div class="no">${svg(k + 1)}</div><div class="tx"><h3 class="h3">${p[0]}</h3><p>${p[1]}</p><p>Recibes: ${p[2].toLowerCase()}</p></div></div>`).join('')}</div></div></section>
<section class="sec inc g" id="precio" style="${inv(i)}"><div class="pre">${T(d.precio)}${C.precios[i] ? `<p class="h3">Desde ${esc(C.precios[i])} COP</p>` : ''}<p>El valor depende del alcance. Estos son los puntos que más lo cambian; la propuesta los separa por etapas y costos.</p><a class="btn" href="#cotizar">Solicitar cotización</a></div>${fichas(d.factores)}</section>
${proyectos(pal(i))}
<section class="sec fq g" style="${inv(i)}">${T(d.fq)}<div>${[...s[10], ...d.mas].map(q => `<details><summary><h3 class="h3">${q[0]}</h3></summary><p>${q[1]}</p></details>`).join('')}</div></section>
${contacto(i, 'Hablemos de tu proyecto', pal(i), SEO[i][2])}
<a class="next" href="${url(SERV[n][0])}" style="${pal(n)}"><p>Siguiente servicio: ${SERV[n][1]}</p><div class="stage" id="nx" data-palabra="${SERV[n][2]}" aria-hidden="true"></div></a>`;
};

const privacidad = () => `<section class="doc g">${T('Política de privacidad', 'h1')}<div>
<p>Esta política explica qué datos recibe ${C.marca} a través de ${C.dominio.replace('https://', '')}, para qué los usa y cómo puedes pedir que se corrijan o eliminen.</p>
<h2>Quién responde por tus datos</h2><p>${esc(C.responsable)}, que presta sus servicios con el nombre comercial ${C.marca}, en Colombia. Correo: <a href="mailto:${C.correo}">${C.correo}</a>. Teléfono: ${C.telefonoVisible}.</p>
<h2>Qué datos recibimos</h2><p>Los que escribes en el formulario o nos envías por correo o WhatsApp: nombre, correo o teléfono, el servicio que te interesa y lo que cuentas sobre tu proyecto.</p><p>También recibimos estadísticas de las visitas: página vista, sitio de procedencia, país, tipo de navegador y dispositivo, y tiempo de carga. No las usamos para identificarte.</p>
<h2>Para qué los usamos</h2><ul><li>Responder tu solicitud.</li><li>Preparar una propuesta con alcance, etapas y costo.</li><li>Dar seguimiento al proyecto si decides contratarlo.</li><li>Saber qué páginas se visitan y mejorar el sitio.</li></ul><p>No vendemos tus datos ni los usamos para enviarte publicidad que no pediste.</p>
<h2>Servicios que intervienen</h2><ul><li>Cloudflare aloja el sitio y procesa datos técnicos de cada visita, como la dirección IP. Su servicio Web Analytics mide las visitas sin usar cookies.</li>${C.web3formsKey ? '<li>Web3Forms recibe el formulario y lo envía a nuestro correo.</li>' : ''}<li>WhatsApp, si eliges escribirnos por ese medio, bajo sus propias condiciones.</li>${C.gtmId ? '<li>Google Tag Manager y las herramientas de medición y anuncios que se activan con él, solo si aceptas las cookies.</li>' : ''}</ul><p>Estas empresas pueden procesar datos fuera de Colombia.</p>
<h2>Cookies</h2><p>${C.gtmId ? 'Las cookies de medición y anuncios se activan solo si las aceptas. Puedes cambiar tu decisión en el enlace "Cookies" del pie de página.' : 'Este sitio no usa cookies de medición ni de publicidad.'}</p>
<h2>Cuánto tiempo los conservamos</h2><p>Mientras atendemos tu solicitud o el proyecto, y después solo durante el tiempo que exijan las obligaciones legales o contables.</p>
<h2>Tus derechos</h2><p>Según la Ley 1581 de 2012, puedes conocer, actualizar, corregir o eliminar tus datos, pedir prueba de la autorización que diste o retirarla en cualquier momento. Escribe a <a href="mailto:${C.correo}">${C.correo}</a>. Respondemos las consultas en un máximo de 10 días hábiles y los reclamos en un máximo de 15. Si no quedas conforme, puedes acudir a la Superintendencia de Industria y Comercio.</p>
<p>Última actualización: ${new Date(C.actualizado + 'T12:00:00Z').toLocaleDateString('es', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })}.</p></div></section>`;

const perdida = () => `<section class="sv"><div class="hw"><div class="stage" id="hs" data-palabra="PERDIDO" aria-hidden="true"></div></div></section>
<section class="sec sin g">${T('Esta página no existe', 'h1')}<div><p class="lead">Puede que la dirección haya cambiado o tenga un error de escritura.</p><a class="btn" href="${url()}">Ir al inicio</a></div></section>`;

/* ---------- Datos estructurados ---------- */
const negocio = { '@type': 'Organization', '@id': abs('#negocio'), name: C.marca, url: abs(), logo: abs('icono-512.png'), ...(C.linkedin && { sameAs: [C.linkedin] }), description: INICIO[1], email: C.correo, telephone: '+' + C.whatsapp, address: { '@type': 'PostalAddress', addressLocality: C.ciudad, addressRegion: C.departamento, addressCountry: 'CO' }, areaServed: { '@type': 'Country', name: 'Colombia' }, contactPoint: { '@type': 'ContactPoint', contactType: 'sales', telephone: '+' + C.whatsapp, email: C.correo, availableLanguage: 'es' } };
const datosInicio = () => [negocio, { '@type': 'WebSite', '@id': abs('#sitio'), name: C.marca, url: abs(), inLanguage: 'es-CO', publisher: { '@id': abs('#negocio') } }];
const datosServicio = i => [negocio,
  { '@type': 'Service', name: SERV[i][1], serviceType: SEO[i][0], description: SEO[i][1], url: abs(SERV[i][0]), areaServed: { '@type': 'Country', name: 'Colombia' }, provider: { '@id': abs('#negocio') } },
  { '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Inicio', item: abs() }, { '@type': 'ListItem', position: 2, name: SERV[i][1], item: abs(SERV[i][0]) }] },
  { '@type': 'FAQPage', mainEntity: [...SERV[i][10], ...DETALLE[i].mas].map(q => ({ '@type': 'Question', name: q[0], acceptedAnswer: { '@type': 'Answer', text: q[1] } })) }];

const datosCiudad = () => { const c = CIUDAD, u = abs(c.ruta); return [negocio,
  { '@type': 'Service', name: 'Diseño web en ' + C.ciudad, serviceType: 'Diseño y desarrollo web', description: c.seo[1], url: u, areaServed: { '@type': 'City', name: C.ciudad, containedInPlace: { '@type': 'AdministrativeArea', name: C.departamento } }, provider: { '@id': abs('#negocio') } },
  { '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Inicio', item: abs() }, { '@type': 'ListItem', position: 2, name: 'Diseño web en ' + C.ciudad, item: u }] },
  { '@type': 'FAQPage', mainEntity: c.preguntas(C.precios).map(q => ({ '@type': 'Question', name: q[0], acceptedAnswer: { '@type': 'Answer', text: q[1] } })) }]; };

// Único script dentro del HTML. La política de seguridad solo permite este texto exacto.
const ARRANQUE = `{const h=document.documentElement;h.className='js';try{if(sessionStorage.getItem('cubre')){h.classList.add('cubre');sessionStorage.removeItem('cubre')}}catch{}}`;

/* ---------- Página completa ---------- */
const pagina = ({ ruta, tipo, i = 0, titulo, descripcion, cuerpo, datos, indexar = true }) => {
  const esInicio = tipo === 'inicio', imagen = abs(`compartir/${tipo === 'servicio' || tipo === 'ciudad' ? ruta : 'inicio'}.png`);
  const cot = tipo !== 'texto' ? '#cotizar' : url('', '#cotizar');
  const ancla = a => (esInicio ? a : url('', a));
  const completo = `${titulo} | ${C.marca}`;
  return `<!DOCTYPE html>
<html lang="es-CO"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(completo)}</title>
<meta name="description" content="${esc(descripcion)}">
${indexar && !VISTA ? `<link rel="canonical" href="${abs(ruta)}">` : '<meta name="robots" content="noindex">'}
<meta property="og:type" content="website"><meta property="og:locale" content="es_CO"><meta property="og:site_name" content="${C.marca}"><meta property="og:title" content="${esc(completo)}"><meta property="og:description" content="${esc(descripcion)}"><meta property="og:url" content="${abs(ruta)}"><meta property="og:image" content="${imagen}"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:image:alt" content="${esc(completo)}"><meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="${SERV[i][3]}">${C.searchConsole ? `<meta name="google-site-verification" content="${esc(C.searchConsole)}">` : ''}
<link rel="icon" href="${archivo('favicon.svg')}" type="image/svg+xml"><link rel="icon" href="${archivo('icono-48.png')}" sizes="48x48" type="image/png"><link rel="apple-touch-icon" href="${archivo('icono-180.png')}">
<link rel="preload" href="${archivo('fuentes/unbounded.woff2')}" as="font" type="font/woff2" crossorigin><link rel="preload" href="${archivo('fuentes/onest.woff2')}" as="font" type="font/woff2" crossorigin>
<script>${ARRANQUE}</script>
<link rel="stylesheet" href="${archivo(CSS)}">
${datos ? `<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@graph': datos }).replace(/</g, '\\u003c')}</script>` : ''}</head>
<body data-pagina="${tipo}" style="${pal(i)}">
<a class="salto" href="#app">Ir al contenido</a>
<header id="top"><div class="barra"><a href="${url()}" class="logo" aria-label="${C.marca}, inicio">${logo}</a><nav aria-label="Principal"><a href="${ancla('#servicios')}">Servicios</a><a href="${ancla('#proyectos')}">Proyectos</a><a href="${cot}" class="btn sm">Solicitar cotización</a></nav><button type="button" id="mb" class="btn sm" aria-expanded="false" aria-controls="menu">Menú</button></div></header>
<div id="menu" hidden>${SERV.map((s, k) => `<a href="${url(s[0])}" style="${pal(k)};animation-delay:${k * 45}ms">${s[1]}</a>`).join('')}<a href="${cot}" style="--b:#fff;--i:#4b0f3f;animation-delay:.27s">Solicitar cotización</a></div>
<main id="app" tabindex="-1" style="outline:0">${cuerpo}</main>
<footer class="foot"><nav class="fs" aria-label="Servicios">${SERV.map(s => `<a href="${url(s[0])}">${s[1]}</a>`).join('')}</nav><div class="flogo" id="fw" role="img" aria-label="${C.marca}">${logoPie}</div><div class="fb"><p>© ${C.actualizado.slice(0, 4)} ${C.marca}</p><a href="${esc(wa(INICIO[2]))}" ${externo}>WhatsApp</a>${C.linkedin ? `<a href="${esc(C.linkedin)}" ${externo}>LinkedIn</a>` : ''}<a href="${url(CIUDAD.ruta)}">Diseño web en ${C.ciudad}</a><a href="mailto:${C.correo}">${C.correo}</a><a href="${url('politica-de-privacidad')}">Política de privacidad</a>${C.gtmId ? '<button type="button" id="ck-ver">Cookies</button>' : ''}</div></footer>
${C.gtmId ? `<div id="ck" role="region" aria-label="Aviso de cookies" data-gtm="${esc(C.gtmId)}" hidden><p>Usamos cookies para medir visitas y anuncios. Solo se activan si las aceptas. <a href="${url('politica-de-privacidad')}">Más información</a></p><div><button type="button" id="ck-no">Rechazar</button><button type="button" id="ck-si">Aceptar</button></div></div>` : ''}
<div id="wipe" aria-hidden="true">${SERV.map((s, k) => `<i style="background:${s[3]};--n:${k}"></i>`).join('')}</div><div id="cur" aria-hidden="true"><i></i><b>Ver</b><span></span></div>
<script src="${archivo(JS)}" defer></script></body></html>
`;
};

/* ---------- Salida ---------- */
rmSync(OUT, { recursive: true, force: true });
mkdirSync(OUT, { recursive: true });
cpSync(new URL('./estatico/', import.meta.url), OUT, { recursive: true });
const guardar = (f, t) => writeFileSync(new URL(f, OUT), t);
const conHuella = (nombre, ext, t) => { const f = `${nombre}.${createHash('sha256').update(t).digest('hex').slice(0, 8)}.${ext}`; guardar(f, t); return f; };

const css = leer('./src/estilo.css');
const CSS = conHuella('estilo', 'css', VISTA ? css.replaceAll('url(/', 'url(') : css);
const paraNavegador = SERV.map((s, i) => ({ u: url(s[0]), v: verServicio(i), p: s[2], b: s[3], i: s[4], r: s[6], t: s[7] }));
const JS = conHuella('web', 'js', `{\n${leer('./src/letras.mjs').replace(/^export /gm, '')}const SERV=${JSON.stringify(paraNavegador)};\n${leer('./src/web.js')}}\n`);

const paginas = [
  { ruta: '', tipo: 'inicio', titulo: INICIO[0], descripcion: INICIO[1], cuerpo: inicio(), datos: datosInicio() },
  ...SERV.map((s, i) => ({ ruta: s[0], tipo: 'servicio', i, titulo: SEO[i][0], descripcion: SEO[i][1], cuerpo: servicio(i), datos: datosServicio(i) })),
  { ruta: CIUDAD.ruta, tipo: 'ciudad', i: CIUDAD.color, titulo: CIUDAD.seo[0], descripcion: CIUDAD.seo[1], cuerpo: ciudad(), datos: datosCiudad() },
  { ruta: 'politica-de-privacidad', tipo: 'texto', i: 4, titulo: 'Política de privacidad', descripcion: `Qué datos recibe ${C.marca}, para qué los usa y cómo pedir que se corrijan o eliminen.`, cuerpo: privacidad() },
];
for (const p of paginas) guardar((p.ruta || 'index') + '.html', pagina(p));
guardar('404.html', pagina({ ruta: '404', tipo: 'texto', i: 2, titulo: 'Página no encontrada', descripcion: 'Esta página no existe.', cuerpo: perdida(), indexar: false }));

if (!VISTA) {
  guardar('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${paginas.map(p => `<url><loc>${abs(p.ruta)}</loc><lastmod>${C.actualizado}</lastmod></url>`).join('\n')}\n</urlset>\n`);
  guardar('robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${abs('sitemap.xml')}\n`);
  const largo = '  Cache-Control: public, max-age=31536000, immutable';
  // Política de seguridad: el navegador solo ejecuta y contacta lo que está en esta lista
  const huella = createHash('sha256').update(ARRANQUE).digest('base64');
  const g = lista => (C.gtmId ? ' ' + lista : ''), medir = 'https://*.googletagmanager.com https://*.google-analytics.com https://*.analytics.google.com https://*.g.doubleclick.net https://www.google.com https://www.google.com.co https://www.googleadservices.com';
  const w3 = C.web3formsKey ? ' https://api.web3forms.com' : '';
  const csp = ["default-src 'none'", `script-src 'self' 'sha256-${huella}' https://static.cloudflareinsights.com` + g('https://*.googletagmanager.com https://www.googleadservices.com https://googleads.g.doubleclick.net'), "style-src 'self'", "style-src-attr 'unsafe-inline'", "font-src 'self'", "img-src 'self' data:" + g(medir), "connect-src 'self' https://cloudflareinsights.com" + w3 + g(medir), 'frame-src ' + (C.gtmId ? 'https://td.doubleclick.net https://www.googletagmanager.com' : "'none'"), "form-action 'self'" + w3, "manifest-src 'self'", "base-uri 'none'", "object-src 'none'", "frame-ancestors 'none'", 'upgrade-insecure-requests'].join('; ');
  guardar('_headers', `/*
  Content-Security-Policy: ${csp}
  Strict-Transport-Security: max-age=31536000
  X-Content-Type-Options: nosniff
  X-Frame-Options: DENY
  Referrer-Policy: strict-origin-when-cross-origin
  Cross-Origin-Opener-Policy: same-origin
  Permissions-Policy: camera=(), microphone=(), geolocation=(), payment=(), usb=()

/${CSS}
${largo}

/${JS}
${largo}

/fuentes/*
${largo}

# La dirección provisional de Cloudflare no debe aparecer en buscadores
https://:proyecto.pages.dev/*
  X-Robots-Tag: noindex
`);
}
if (!C.web3formsKey) console.warn('Aviso: falta web3formsKey; el formulario enviará por WhatsApp.');
console.log(`${paginas.length + 1} páginas en ${VISTA ? 'vista/' : 'dist/'}`);
