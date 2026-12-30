/* Ilustraciones de los servicios, en el orden de SERV. Caja de 160x120.
   a: bloque de tinta, c: ranura del color de fondo. Las demás clases son las partes que se mueven. */
const caja = d => `<svg viewBox="0 0 160 120" aria-hidden="true">${d}</svg>`;
const r = (k, x, y, w, h, e = 0) => `<rect class="${k}" x="${x}" y="${y}" width="${w}" height="${h}" rx="${e}"/>`;
const o = (k, x, y, e) => `<circle class="${k}" cx="${x}" cy="${y}" r="${e}"/>`;

// Landing: una página, un botón y el cursor que lo pulsa
const landing = r('a', 34, 4, 80, 112, 9) + r('c', 45, 16, 58, 36, 4) + r('c', 45, 60, 58, 6) + r('c', 45, 71, 36, 6) + `<g class="pulsa">${r('c', 45, 86, 58, 19, 9.5)}</g><path class="puntero a borde" d="M88 80V113L97 105L103 118L111 114L105 102H117Z"/>`;
// Sitio corporativo: un edificio con la barra de un navegador
const ventanas = (x, y, n, m) => Array.from({ length: n * m }, (_, k) => r('c', x + (k % n) * 19, y + Math.floor(k / n) * 19, 11, 11)).join('');
const sitio = `<g class="piso">${r('a', 8, 62, 32, 54, 5)}${ventanas(18.5, 74, 1, 2)}</g><g class="piso">${r('a', 46, 4, 68, 112, 8)}${o('c', 58, 15, 3.2)}${o('c', 68, 15, 3.2)}${o('c', 78, 15, 3.2)}${r('c', 46, 24, 68, 4)}${ventanas(55.5, 36, 3, 3)}${r('c', 71, 96, 18, 20)}</g><g class="piso">${r('a', 120, 42, 32, 74, 5)}${ventanas(130.5, 54, 1, 3)}</g>`;
// Tienda: local con toldo
const tienda = r('a', 24, 40, 112, 76, 6) + r('c', 37, 68, 26, 48) + r('c', 75, 68, 48, 28, 3) + [0, 1, 2, 3, 4].map(k => `<path class="toldo ${k % 2 ? 'c' : 'a borde'}" d="M${15 + k * 26} 12H${41 + k * 26}V44a13 13 0 0 1 -26 0Z"/>`).join('') + r('a', 15, 4, 130, 9, 3);
// Plataforma: dos módulos que encajan
const plataforma = `<g class="encaja">${r('a', 83, 24, 66, 72, 7)}${o('c', 84, 60, 17)}${r('c', 110, 58, 7, 24)}${r('c', 122, 46, 7, 36)}${r('c', 134, 37, 7, 45)}</g>${r('a', 11, 24, 66, 72, 7)}${o('a', 83, 60, 12)}${r('c', 23, 37, 17, 17, 3)}${r('c', 46, 37, 17, 17, 3)}${r('c', 23, 61, 17, 17, 3)}${r('c', 46, 61, 17, 17, 3)}`;
// Rediseño y auditoría: una lupa revisa la página
const auditoria = r('a', 16, 4, 82, 112, 9) + r('c', 28, 17, 58, 9) + r('c', 28, 35, 40, 7) + r('c', 28, 50, 58, 7) + r('c', 28, 65, 30, 7) + r('c', 28, 88, 58, 14, 7) + `<g class="lupa"><path class="mango fondo" d="M124 90L143 109"/><circle class="aro fondo" cx="102" cy="66" r="29"/><path class="mango" d="M124 90L143 109"/><circle class="aro" cx="102" cy="66" r="29"/><path class="visto" pathLength="1" d="M89 67L98 76L115 56"/></g>`;
// UX/UI: una pantalla y los componentes que la forman
const uxui = `<g class="izq">${o('a', 24, 30, 15)}${r('a', 6, 56, 36, 16, 8)}${r('a', 6, 82, 36, 28, 5)}</g><g class="der">${r('a', 118, 12, 36, 28, 5)}${r('a', 118, 50, 36, 16, 8)}${o('a', 136, 92, 15)}</g>` + r('a', 48, 2, 64, 116, 12) + r('c', 70, 9, 20, 4, 2) + r('c', 58, 22, 44, 26, 4) + r('c', 58, 57, 44, 19, 9.5) + `<g class="perilla">${o('a', 68, 66.5, 6.5)}</g>` + r('c', 58, 86, 19, 19, 3) + r('c', 83, 86, 19, 19, 3);

export const ICONOS = [landing, sitio, tienda, plataforma, auditoria, uxui].map(caja);
