# mmilo

Sitio web de servicios de mmilo. Genera páginas estáticas, sin dependencias.

    npm run build   # crea dist/, lo que se publica
    npm run vista   # crea vista/, para abrir las páginas sin servidor

## Dónde se cambia cada cosa

| Qué | Archivo |
|---|---|
| Correo, WhatsApp, claves del formulario y de Google | `sitio.config.mjs` |
| Textos de servicios, preguntas, procesos y proyectos | `src/datos.mjs` |
| Página de Cali | `CIUDAD`, al final de `src/datos.mjs` |
| Títulos y descripciones para buscadores | final de `src/datos.mjs` |
| Textos del inicio y política de privacidad | `construir.mjs` |
| Diseño | `src/estilo.css` |
| Animaciones y formulario | `src/web.js` |
| Letras gigantes y logo | `src/letras.mjs` |
| Imágenes, fuentes e iconos | `estatico/` |

Cada proyecto necesita dos imágenes en `estatico/img`: `nombre-720.webp` y `nombre-1440.webp`.
Al cambiar contenidos, actualiza la fecha `actualizado` en `sitio.config.mjs`.

## Publicar en Cloudflare Pages

Workers & Pages > Create > Pages > conectar este repositorio, con:

- Build command: `npm run build`
- Build output directory: `dist`

Luego, en Custom domains, agregar `mmilostudio.com` y `www.mmilostudio.com`, y redirigir `www` al dominio principal.
Cada cambio que se suba a la rama de producción se publica solo.

## Medición

Con `gtmId`, Tag Manager carga solo si la persona acepta las cookies. Eventos disponibles:
`generate_lead` (con `metodo` y `servicio`), `clic_whatsapp` y `clic_correo` (con `pagina`).

Las fuentes Unbounded y Onest usan la licencia SIL Open Font License, incluida en `estatico/fuentes`.

## Seguridad

- El sitio es estático: no hay servidor, base de datos ni panel que atacar, ni dependencias de terceros.
- `construir.mjs` genera en `_headers` una política (CSP) que bloquea cualquier script que no sea del sitio. Al agregar un servicio externo hay que sumarlo ahí; no uses etiquetas de "HTML personalizado" en Tag Manager, porque quedan bloqueadas.
- `sitio.config.mjs` se valida al construir. No guardes contraseñas en este repositorio: la clave de Web3Forms y el código de Tag Manager son públicos por diseño.
