LaMeyer.net
/* Sitio Web */

## Bienvenido a Lameyer.net

Lameyer.net es el punto de encuentro entre quienes construyen software y los operadores de procesos. Somos una empresa global que trabaja con total transparencia, y queremos que cada desarrollador que llegue aquí se sienta acompañado por un socio de confianza: alguien que explica lo que hace, cómo lo hace y por qué.

Por eso documentamos cada versión: qué cambió, qué decisiones tomamos y qué queda pendiente, para que puedas ver cómo
hemos crecido a tu lado. No eres un visitante: formas parte
activa de este proyecto, y lo que construimos responde a lo que tú necesitas.

En Lameyer.net puedes:

- **Encontrar la mejor oferta en componentes.** La [tienda](https://lameyer.net/pages/components/) reúne componentes del PC, redes,
  equipo básico y herramientas, con precios en euros o pesos mexicanos según tu país, devolución de artículos sin uso en 30 días y garantía de 90 días.
- **Aprender a diseñar, programar, desplegar y mantener tu propio software.** La [academia](https://lameyer.net/blog/) se divide en dos
  categorías: Desarrollo, en ocho niveles, y Ciberseguridad, en tres niveles más cinco capas de defensa. Cada módulo tiene su artículo.
- **Construir con el respaldo de la infraestructura de Lameyer.** En [Desarrollo](https://lameyer.net/pages/development/) te contamos
  cómo podemos acompañar tu proyecto, y en [Comunidad](https://lameyer.net/pages/community/) encontrarás código abierto, talleres,
  nuestro [Stack](https://lameyer.net/pages/stack/) y los canales de Skool y GitHub.
- **Comprar con reglas claras.** Los [términos y condiciones](https://lameyer.net/pages/terminos/) se muestran según tu región,
  España o México.

Historial de versiones:

| Versión | Contenido |
|---------|-----------|
| 1.0.1 | Widget de chat de WhatsApp |
| 1.0.2 | Tienda de componentes y términos |
| 1.0.3 | Fotos de producto |
| 1.0.5 | Versión consolidada: blog, tienda, España y México, sitio en español, términos por región |
| 1.0.6 | Medidas de seguridad |
| 1.0.7 | Academia, revisión de traducción, alineación de palabras clave y análisis de flujo de datos |
| 1.0.8 | Acceso para clientes en Componentes, acceso opcional en Academia |
| 1.0.9 | Estructura SEO, botón de WhatsApp con encuesta previa, protección contra la página en blanco |
| 1.0.10 | Documentación de versiones pasa a uso interno |
| 1.1.0 | Cuentas de cliente con inicio de sesión real, página de ajustes de la cuenta |
| 1.1.1 | Catálogo agotado; entrega solo a domicilio: todo Madrid (España) o toda la República Mexicana (México) |
| 1.1.2 | Envío a domicilio a toda España con la bandera de España |
| 1.1.3 | «Registro» abre la ventana de Crear cuenta; encuesta de WhatsApp de una pregunta a la vez |
| 1.1.4 | Academia en dos categorías: Desarrollo (8 niveles) y Ciberseguridad (3 niveles + capas); 21 artículos nuevos con los instructivos en PDF que resumen |
| 1.1.5 | Marco legal por país en la cabecera (sin ESG); blog, tienda y Comunidad públicos y sin pop-ups; sin botones de Registro ni de acceso; Componentes solo en México; datos del vendedor (nombre comercial, RFC, domicilio y WhatsApp de México) |

Los documentos de cada versión están disponibles bajo petición en contacto@lameyer.net.

Estamos construyendo para ti. Si tienes una idea, una duda o quieres colaborar, escríbenos a contacto@lameyer.net.

---

## Notas técnicas

Sitio estático en GitHub Pages (dominio propio `lameyer.net`).
Sin paso de build: las páginas usan Tailwind, React y Babel desde CDNs.

## Estructura de carpetas

Cada página es una carpeta con un `index.html`, así las URLs quedan limpias (`/pages/stack/`, `/blog/ciberseguridad/seguridad-apis/limitacion-de-tasa/`)
y todas las páginas se añaden igual: copiar una carpeta y editarla.

```
lameyer.net/
├── CNAME                         dominio propio para GitHub Pages
├── .nojekyll                     vacío: GitHub Pages sirve el repositorio tal cual (sin él, Jekyll ocultaría _docs/)
├── .gitignore                    deja fuera _interno/ y .claude/
├── readme.md                     este archivo
├── index.html                    página de inicio (/)
├── 404.html                      página no encontrada; redirige las URLs antiguas del blog (/blog/ → /academia/)
│
├── css/
│   └── site.css                  UNA hoja de estilos para todo el sitio
│
├── js/
│   ├── layout.jsx                compartido por TODAS las páginas: cabecera, banderas (país y divisa), pie,
│   │                             formulario de contacto, PageHero, RegisterCTA, stack tecnológico, renderPage()
│   ├── acceso.jsx                compartido por TODAS las páginas, justo después de layout.jsx: pop-ups de acceso por sección
│   │                             (ACCESS_RULES: obligatorio en /pages/components/, opcional en /academia/)
│   ├── academia.jsx              solo academia: SERIES, ACADEMIA_TYPES, ACADEMIA_POSTS, panel, plantilla de artículo
│   └── tienda.jsx                solo tienda: SELLER, RETURN_ADDRESSES, CURRENCIES, capa de datos (db, useCatalog),
│                                 carrito, ProductCard, ProductPage, renderProduct()
│
├── public/
│   └── db/                       BASE DE DATOS SIMULADA (prelanzamiento, editada a mano) — ver public/db/README.md
│       ├── categorias.json       grupos de categorías + categorías
│       └── productos.json        productos: precio, stock, especificaciones, compatibilidad, imagen + crédito
│
├── img/
│   └── productos/                fotos de producto <id-producto>-400.webp / -800.webp
│
├── tools/
│   ├── generar-paginas-producto.py   crea pages/components/<slug>/ a partir de public/db/productos.json
│   ├── generar-blog.mjs              blog: SEO de Ciberseguridad + páginas de Desarrollo, /blog/ y /blog/desarrollo/
│   ├── generar-sitemap.py            sitemap.xml con cada página pública (robots.txt lo anuncia)
│   ├── generar-pdf.sh                HTML → PDF con Edge/Chrome headless (documentos de _docs/ y _interno/)
│   └── i18n/deepl-prefill.mjs        pre-traduce con DeepL las claves que faltan (PENDIENTE: aún no hay locales/)
│
├── _docs/                        Fuente HTML de las versiones v1.0.1–v1.0.8 (_docs/src/) y dos guías en PDF
│                                 Los PDF de versión se guardan en _interno/deployed/ (desde 1.0.10)
│
├── _interno/                     LOCAL, NO SE PUBLICA (.gitignore). propuestas/, deployed/ (PDF de versión),
│                                 seguridad/: ver _interno/README.md
│
├── pages/                        una carpeta por sección, servida en /pages/<nombre>/
│   ├── development/index.html    /pages/development/  (formulario de contacto -> Google Sheets)
│   ├── development/Workflows/timeline/   /pages/development/Workflows/timeline/  línea de tiempo animada del flujo principal
│   │                             del cliente (sin build; copia del motor de Games & Films/Web/timeline/, solo datos/flujo-principal.js)
│   ├── development/Workflows/canvas/     /pages/development/Workflows/canvas/  Business Model Canvas, sesión opcional
│   │                             (js/acceso.jsx, 'optional'; sin sesión no guarda notas); copia de Games & Films/Web/canvas/ en app.html, enlazada desde /cuenta/
│   ├── components/index.html     /pages/components/  tienda: filtros, búsqueda, carrito -> WhatsApp
│   ├── components/<slug>/        /pages/components/<slug>/  una página por producto (generada)
│   ├── terminos/index.html       /pages/terminos/    términos y condiciones por región, España / México (enlazados en el pie)
│   ├── community/index.html      /pages/community/   canales: Stack (interno), Skool y GitHub (externos)
│   └── stack/index.html          /pages/stack/       fuera del menú; se llega desde Comunidad y la portada
│
└── blog/                         2.0.0: el blog sustituye a /academia/ (las URLs antiguas redirigen desde 404.html)
    ├── index.html                /blog/  portada: dos categorías (generada por tools/generar-blog.mjs)
    ├── desarrollo/               Desarrollo por niveles: índice (?nivel=N), introduccion/ y nivel-1/ … nivel-6/,
    │                             un artículo por módulo de Meyer/Academy (GENERADO desde js/desarrollo-datos.js)
    └── ciberseguridad/
    ├── index.html                /blog/ciberseguridad/  «Todas las capas» primero; ?series=<capa> filtra una capa
    │
    ├── nucleo-modular/           Núcleo Modular
    │   ├── arquitectura-nucleo-modular/                  visión general
    │   ├── modulos-dominio-limites/
    │   ├── contratos-apis-tipadas/
    │   ├── paquetes-compartidos-espacios-trabajo/
    │   ├── propiedad-datos-migraciones/
    │   └── pruebas-contrato-versionado/
    ├── edge-serverless/          Edge Serverless
    │   ├── arquitectura-edge-serverless/                 visión general
    │   ├── funciones-edge-workers/
    │   ├── enrutado-cache-autenticacion-edge/
    │   ├── almacenamiento-edge-kv-d1-r2/
    │   ├── tareas-programadas-cron/
    │   ├── logs-trazas-costes/
    │   ├── tiempo-real-websockets-durable-objects/       paso 06 · Tiempo real
    │   ├── ia-en-el-edge-workers-ai/                     paso 07 · IA en el edge
    │   ├── imagenes-multimedia-edge/                     paso 08 · Multimedia
    │   ├── desplegar-probar-lanzar-workers/              paso 09 · Despliegue
    │   ├── funciones-x-paas-integracion/                 cruce
    │   ├── edge-x-iaas-hibrido/                          cruce
    │   └── medicion-x-saas-multiinquilino/               cruce
    ├── automatizacion-flujos/    Automatización de flujos
    │   └── automatizacion-serverless-flujos/
    ├── seguridad-apis/           Seguridad de APIs
    │   ├── capa-edge-ddos-dns/
    │   ├── capa-waf-bots-capa-7/
    │   ├── proteccion-endpoints-api/
    │   ├── limitacion-de-tasa/
    │   └── tunel-cloudflare/
    └── busqueda-visibilidad/     Búsqueda de código y visibilidad
        ├── busqueda-codigo-organizacion-repositorios/
        ├── busqueda-semantica-vectorial/
        ├── busqueda-como-codigo-sac/
        ├── curacion-benchmarks-reap-harvest/
        ├── ssr-generacion-estatica/
        ├── marcado-html-semantico/
        ├── core-web-vitals-velocidad-pagina/
        ├── rastreabilidad-indexacion/
        ├── datos-estructurados/
        ├── benchmarks-x-busqueda-como-codigo/            cruce
        ├── generacion-estatica-x-busqueda-vectorial/     cruce
        ├── datos-estructurados-x-repositorios/           cruce
        ├── core-web-vitals-x-busqueda-sitio/             cruce
        └── rastreabilidad-x-busqueda-facetas/            cruce
```

Reglas de nombres (mantienen todo localizable):

- Los nombres de carpeta son palabras en minúsculas unidas por `-`: sin espacios, `&`, `()` ni mayúsculas, así la URL es el nombre de la carpeta tal cual.
- El nombre de una carpeta de la academia es el `slug` de la entrada en `ACADEMIA_POSTS`. Buscar el slug encuentra tanto la carpeta como su registro.
- La carpeta de la serie (`nucleo-modular`, `edge-serverless`, `automatizacion-flujos`, `seguridad-apis`, `busqueda-visibilidad`) es el `id` de la serie en `SERIES`.
- Carpetas, series y slugs están en español, sin tildes (1.0.7). Las URLs antiguas `/blog/...` redirigen desde `404.html`.
- Términos de categorías, etiquetas y facetas: glosario de `_docs/src/v1.0.7.html` §4. Una faceta (`threats`) se escribe igual en todos los artículos que la comparten.

## Qué carga cada página

| Página                     | css/site.css | js/layout.jsx | js/academia.jsx | js/tienda.jsx | GSAP |
|----------------------------|:------------:|:-------------:|:-----------:|:-------------:|:----:|
| `index.html`               | ✓            | ✓             |             |               | ✓    |
| `404.html`                 | ✓            | ✓             |             |               |      |
| `pages/development/`       | ✓            | ✓             |             |               | ✓    |
| `pages/components/`        | ✓            | ✓             |             | ✓             |      |
| `pages/components/<slug>/` | ✓            | ✓             |             | ✓             |      |
| `pages/terminos/`          | ✓            | ✓             |             | ✓             |      |
| `pages/community/`         | ✓            | ✓             |             |               |      |
| `pages/stack/`             | ✓            | ✓             |             |               |      |
| `academia/`                | ✓            | ✓             | ✓           |               |      |
| `academia/<serie>/<slug>/` | ✓            | ✓             | ✓           |               |      |

Todas las páginas cargan además `js/acceso.jsx` justo después de `js/layout.jsx`.

El orden importa: `js/layout.jsx` siempre se carga primero, después `js/acceso.jsx`, `js/academia.jsx` (páginas de la academia) o `js/tienda.jsx` (páginas de la tienda)
y luego el script propio de la página, que termina con `renderPage(MiPagina)` (o `renderPost(...)` en las entradas de la academia).
No vuelvas a declarar en otro archivo nada de `layout.jsx`: la copia posterior lo sustituye sin avisar.

## Cambios habituales

- **Enlaces de la cabecera**: `NAV_LINKS` en `js/layout.jsx` (actualiza todas las páginas). `also` marca la entrada como activa en otras rutas
  (Comunidad sigue activa en `/pages/stack/`, que no está en el menú).
- **Canales de Comunidad**: `CHANNELS` en `pages/community/index.html`. Un `href` que empieza por `http` se abre en pestaña nueva.
  La URL de Skool es provisional (`https://www.skool.com/`).
- **Campos del formulario de contacto / URL de Google Apps Script**: `ContactForm` y `FORM_ENDPOINT` en `js/layout.jsx`.
- **Formularios por correo**: todos los formularios (contacto, novedades de Comunidad, cotización) abren el correo del visitante
  con un mensaje a `CONTACT_EMAIL` (contacto@lameyer.net) que detalla todas las respuestas, la página y la fecha, listo para enviar.
  Ayudantes en `js/layout.jsx`: `mailBody`, `mailtoHref`, `openMail` y el botón `SendMailButton` («Enviar correo» con avión de papel blanco).
  Los nombres de campo (`NOMBRE`, `ORGANIZACIÓN`, `TELÉFONO`, `EMAIL`, `TECNOLOGÍA`) deben coincidir con las columnas de la hoja de Google.
- **Dirección de email**: `CONTACT_EMAIL` en `js/layout.jsx`.
- **Banderas de la cabecera (país y divisa)**: `LOCALES` en `js/layout.jsx`. Solo España y México, ambas en español:
  España → EUR, México → MXN. Todo el sitio está escrito en español; ya no se usa Google Translate.
  Mientras el visitante no pulsa una bandera, se elige el país disponible más cercano: primero por la zona horaria del navegador
  (América y Pacífico → México, resto → España) y después se corrige con una consulta de geolocalización por IP
  (`GEO_URL`, GeoJS; si el país es ES o MX se usa tal cual, si no, el más cercano por distancia a Madrid / Ciudad de México).
  El resultado se guarda en `lm-geo`; la bandera pulsada se guarda en `lm-locale` y siempre manda. `useLocale()` devuelve el país actual
  y se actualiza al momento, sin recargar la página.
- **Widget de WhatsApp**: `NUMBER` y `STRINGS` en `index.html` (y `whatsapp-chat-snippet.html`). Solo España
  (+34 602 55 76 85), atención en español e inglés; sin selector de región.
- **Pop-up de acceso / registro**: `AuthModal` y `auth` en `js/layout.jsx`. Desde 1.1.5 los botones de acceso y «Registro»
  de la cabecera (y del menú móvil) no se muestran en lameyer.net: solo aparecen en el equipo de desarrollo, mientras se
  prepara el nuevo inicio de sesión y registro con Supabase (`useCuentasActivas` en `js/layout.jsx`). Textos del pop-up: `TXT`.
- **Pop-ups de acceso por sección**: `ACCESS_RULES` en `js/acceso.jsx`, una regla por prefijo de ruta; solo se aplican cuando las
  cuentas están activas. `required`: la página no se muestra hasta iniciar sesión y el pop-up no se puede cerrar.
  `optional`: se puede cerrar o seguir sin cuenta; no vuelve a salir en la misma sesión del navegador.
  El blog, la tienda (`/pages/components/`) y Comunidad son públicos: no tienen regla.
  Textos: `ACCESS_TXT`. No añadas nunca una regla a `/pages/terminos/`: los términos deben estar siempre accesibles.
- **Orden de los pop-ups**: aviso de cookies por encima de todo, después acceso / login; nunca dos pop-ups de acceso a la vez.
- **Pop-up de cookies**: `CookieConsent` en `js/layout.jsx`. Elección en `lm-cookies` / `window.LM_COOKIES`
  (`all` o `necessary`); carga analíticas solo cuando `hasCookieConsent()` sea true.
- **Stack tecnológico**: `TECH_STACK` en `js/layout.jsx` (página de inicio y `/pages/stack/`).
- **Estilos**: `css/site.css`. Todo lo demás son clases de Tailwind en el marcado.
  Paleta (tokens al principio de `css/site.css`): 1 blanco `#ffffff` fondo · 2 azul `#2563eb` botones, enlaces, acentos ·
  3 azul oscuro `#0a192f` encabezados, texto principal, banner superior, secciones oscuras, hover de botones · 4 gris `#64748b` pies de texto.
  El final de `css/site.css` asigna clases de Tailwind a estos colores (`text-gray-900` → azul oscuro, `text-gray-500` → gris,
  `bg-blue-600` → azul, `hover:bg-blue-700` → azul oscuro). Las clases no listadas conservan los colores claros de Tailwind.
- **Tarjetas de la academia en el inicio**: `ACADEMIA_HIGHLIGHTS` en `index.html` (una tarjeta por serie).
- **Catálogo de la tienda (productos, precios, stock, categorías)**: `public/db/productos.json` y `public/db/categorias.json`.
  Esquema y procedimiento en `public/db/README.md`. Los cambios de precio, stock o texto no necesitan ninguna otra edición.
- **Fotos de producto**: `img/productos/<id-producto>-400.webp` y `-800.webp` (cuadradas, fondo blanco, WebP calidad ~80),
  referenciadas desde el objeto `image` del producto en `productos.json` junto con su autor y licencia
  (las fotos de Wikimedia Commons los necesitan; se listan en «Créditos de imágenes»). `"image": null` muestra el icono de la categoría.
- **Datos del vendedor, direcciones de devolución, WhatsApp, divisas**: al principio de `js/tienda.jsx`. Los valores `[...]` sin rellenar se ven resaltados en la página de términos.
- **Términos por región**: `pages/terminos/index.html`. `SECTIONS` es el índice (`regions: ['ES']` limita una cláusula a una región;
  `title` puede ser `{ ES, MX }`) y `CLAUSES` asigna a cada id un componente común o uno por región (`{ ES: GarantiaES, MX: GarantiaMX }`).
  La pestaña activa es la bandera de la cabecera; pulsar una pestaña cambia la bandera y la divisa. Mantén los mismos ids en ambas
  regiones: las fichas y el carrito enlazan a `#devoluciones`, `#garantia`, `#envios` y `#precios`. Fecha: `TERMS_UPDATED` en `js/tienda.jsx`.

## Añadir una página

1. Copia `pages/stack/` en `pages/<nombre-nuevo>/` y edita su `index.html` (mantén `js/layout.jsx` y `js/acceso.jsx` en ese orden).
   Si la página necesita acceso, añade su ruta a `ACCESS_RULES` en `js/acceso.jsx`.
2. Si debe aparecer en el menú, añade `{ href: '/pages/<nombre-nuevo>/', label: '...' }` a `NAV_LINKS` en `js/layout.jsx`.
3. SEO (guía en `builds/seo/`): `<title>` de 50-60 caracteres, descripción de 150-160, URL canónica, etiquetas `og:*` y
   `twitter:card`, un `<noscript>` con el `<h1>` dentro de `<div id="root">` y un solo `<h1>` en la página renderizada.
   Después ejecuta `python tools/generar-sitemap.py`.

## Añadir un producto (entrada manual de prelanzamiento)

1. Añade un objeto a `public/db/productos.json` con un `id`, `slug` y `sku` nuevos (campos en `public/db/README.md`).
2. Añade `img/productos/<id>-400.webp` y `-800.webp`, o pon `"image": null`.
3. Ejecuta `python tools/generar-paginas-producto.py` para crear `pages/components/<slug>/index.html`
   (título ≤ 60 y descripción ≤ 160 caracteres, Open Graph y BreadcrumbList) y luego `python tools/generar-sitemap.py`.
4. Haz commit y push.

Para ocultar un producto pon `"active": false`; para mostrarlo agotado pon `"stock": 0`.
El script lista las carpetas de producto cuyo slug ya no está en la base de datos; bórralas a mano
y añade `'/pages/components/<slug-antiguo>/': '/pages/components/'` a la lista `moved` de `404.html`.

## Blog · Desarrollo: añadir un módulo

1. Añade un objeto a `DESARROLLO_POSTS` en `js/desarrollo-datos.js` (nivel, slug, módulo, qué es, por qué importa, qué sabrás hacer, regla, dónde encaja).
   Regla editorial: resumir el módulo de `Meyer/Academy/<Desarrollo|Ciberseguridad>/Nivel N/`, nunca el tutorial (sin pasos, comandos, valores ni clientes).
2. Ejecuta `node tools/generar-blog.mjs` y `python tools/generar-sitemap.py`. No edites a mano las páginas de `blog/desarrollo/`.

## Blog · Ciberseguridad: añadir una entrada

1. Copia la carpeta de una entrada dentro de su capa, p. ej. `blog/ciberseguridad/seguridad-apis/limitacion-de-tasa/` en `blog/ciberseguridad/seguridad-apis/mi-nueva-entrada/`.
2. En su `index.html` cambia `<title>`, la descripción, la URL canónica, `CONTROLS` y `Content`.
   La última línea sigue siendo `renderPost(CONTROLS, Content);`: la página encuentra su entrada a partir de su propia URL.
3. Añade a `ACADEMIA_POSTS` en `js/academia.jsx` un objeto con `slug: 'mi-nueva-entrada'` y un `type` de `ACADEMIA_TYPES`.
   Si se te olvida, la página te dice qué slug falta.
4. Ejecuta `node tools/generar-blog.mjs` (Open Graph, JSON-LD y `<noscript>`) y `python tools/generar-sitemap.py`.

## Añadir una capa a Ciberseguridad

1. Añade la serie a `SERIES` (con `capa`, `capaShort`, `capaRole`), sus pasos a `ACADEMIA_TYPES` y sus zonas a `ZONES` en `js/academia.jsx`.
2. Crea `blog/ciberseguridad/<id-serie>/` y añade entradas como se indica arriba.
3. Añade una tarjeta a `ACADEMIA_HIGHLIGHTS` en `index.html`.

## Renombrar o mover una entrada

Cambia el nombre de la carpeta y el `slug`, y después añade `'/ruta/antigua/': '/ruta/nueva/'` a la lista `moved` de `404.html`
para que los enlaces antiguos sigan funcionando.

Enlaza siempre con barra final (`/pages/stack/`, `/blog/ciberseguridad/seguridad-apis/limitacion-de-tasa/`).

## Pendiente: traducción y CMS headless

Detalle, código de ejemplo y comparativa en `_docs/src/v1.0.5.html`, §11–15. Ninguna opción está desplegada.

| Opción | Pila | Rutas | Estado |
|--------|------|-------|--------|
| A | Vite + react-i18next, un namespace por página (`locales/<idioma>/<página>.json`) cargado de forma diferida con `import()` | sin prefijo, como hoy | pendiente |
| B | Next.js + next-intl, generación estática (`output: 'export'`) | `/es/…` (`localePrefix: 'always'`), `hreflang`, redirecciones 301 desde las URLs actuales | pendiente · recomendada |

Común a ambas: TMS en plan gratuito (**Tolgee** o **Crowdin**, por decidir) con el español como idioma de origen, y DeepL para pre-rellenar:

```
node tools/i18n/deepl-prefill.mjs --target en --dry-run          # cuenta claves y caracteres
DEEPL_API_KEY=xxxx:fx node tools/i18n/deepl-prefill.mjs --target en
```

Solo rellena claves vacías o ausentes, protege `{{var}}`, `{var}` y los nombres de marca, y anota lo pre-traducido en
`locales/<idioma>/_prefill.json` para revisarlo en el TMS. Pasos pendientes: elegir A o B, elegir TMS, extraer cadenas a
`locales/es/` (empezar por `common` y `terminos`), guardar `DEEPL_API_KEY` como secreto de CI y, solo en B, las redirecciones a `/es/`.

## Versiones

### 1.1.5 — 2026-12-23 · Blog y tienda públicos, Componentes solo en México
- **Blog y tienda públicos y visibles:** se retira el pop-up de acceso del blog (`/blog/`) y de la tienda de componentes
  (`/pages/components/` y todas las fichas). Cualquier visitante ve el catálogo y los artículos sin cuenta.
- **Sin pop-ups en Componentes y Comunidad:** también se retira el aviso legal «Próximamente» de esas páginas.
- **Sin botón «Registro» ni de acceso** en la cabecera ni en el menú móvil. El inicio de sesión y el registro se están
  rehaciendo con Supabase y volverán cuando estén listos.
- **Componentes solo en México:** con la bandera de España, la tienda y las fichas muestran «Componentes no disponibles»
  y un botón para cambiar a México. Con la bandera de México todo sigue igual (precios en MXN, envío a toda la República).
- **«Solo productos en stock» marcado al cargar Componentes.** Si no hay ninguno en stock, la tienda lo dice y ofrece
  «Ver todo el catálogo», que desmarca el filtro.
- **Aviso legal por país** (`leyenda-legal.js`): con la bandera de México dice «Avisos legales actualizados · 23/12/2026 —
  Hemos actualizado nuestras políticas…» y enlaza a los términos; con la de España sigue «Próximamente». Cambia al pulsar la bandera.
- **Banda superior con el marco legal por país** (`LEGAL_BANNER` en `js/layout.jsx`), en lugar de «Sustentabilidad corporativa & ESG»
  y los ODS. Solo leyes obligatorias para desarrollo de software y venta en línea; el nombre completo aparece al pasar el ratón.
  México: LFPC, LFPDPPP, CCOM, NOM-151, CFDI 4.0. España: RGPD, LOPDGDD, LSSI-CE, TRLGDCU. Cambia con la bandera.
- **Sin referencias a sostenibilidad, ESG, ODS ni Agenda 2030** en el sitio (cabecera y Comunidad).
- **Política de cookies:** última actualización 23 de diciembre de 2026 (los términos ya tenían esa fecha).
- **Portada:** la sección «Software que escala realidades» pasa a «Ingeniería Ágil y Blindada en el Edge» (IA, Edge Serverless,
  Zero Trust y protección con Cloudflare: WAF, escaneo de malware y control de bots). Se quita el bloque «Stack Tecnológico»
  (logos y fondo azul); queda el enlace «Ver stack tecnológico» a `/pages/stack/`.
- **Formularios por correo a contacto@lameyer.net:** el formulario de contacto (portada, Desarrollo y Cotizar), el de novedades
  de Comunidad y la cotización abren un correo listo para enviar con todos los datos. Botón «Enviar correo» con avión de papel blanco.
- **Portada: componente destacado.** Entre el blog y el formulario, una sección muestra un componente de la tienda (foto, precio en
  la divisa de la bandera, stock y características) y lleva a la ficha y a la tienda. Se elige con `FEATURED_SLUG` en `index.html`.
  El título del blog en la portada pasa a «Construye con método, protege por capas».
- **Nuevo artículo: Raspberry Pi Pico 2** (`raspberry-pi-pico-2`, SKU LM-MCU-001, 6,90 €, última unidad en stock) en la nueva
  categoría «Microcontroladores». Es el componente destacado de la portada. Foto de dominio público (CC0) vía Wikimedia Commons.
- **Nuevo artículo: Pantalla Pico LCD 1,8"** (`pantalla-lcd-1-8-raspberry-pi-pico`, SKU LM-MCU-002, 9,90 €, última unidad en stock,
  disponible en México) en «Microcontroladores». Se acopla sobre la Raspberry Pi Pico / Pico 2.
- **Nueva categoría «Celulares y accesorios»** con tres artículos (1 unidad cada uno): Samsung Galaxy A57 5G 256 GB Telcel (MXN 8,250),
  protector transparente MOBO Edge para Moto G22 (MXN 199) y vidrio MOBO Glass Premium para Galaxy A57 5G (MXN 179).
  Precio fijo en pesos con el campo nuevo `price_mxn` de `productos.json`.
- **«Explorar Soluciones»** (portada) salta la animación del circuito y baja directo a «Ingeniería Ágil y Blindada en el Edge»
  (`#soluciones`, también como enlace compartible `lameyer.net/#soluciones`). Antes llevaba a `/pages/development/`.
- **Términos y condiciones:** el vendedor figura con **nombre comercial** Lameyer (en lugar de razón social), RFC
  MECA960726NF0, domicilio en Prosperidad, Escandón II, Ciudad de México, C.P. 11800, y WhatsApp de México
  +52 55 1929 0531 (también para los pedidos del carrito). La pestaña de España conserva el WhatsApp de España.

### 1.1.3 — 2026-11-08 · Registro y encuesta de WhatsApp
Detalle en `_interno/deployed/Lameyer-v1.1.3.pdf` (local).
- El botón «Registro» del menú (escritorio y móvil) abre la ventana de cuenta en «Crear cuenta», en lugar de llevar al formulario de contacto.
- Encuesta del chat de WhatsApp: primero «¿Qué sistema necesitas?», después empleados, presupuesto inicial y mensual. Cada pregunta respondida se pliega en una línea (se puede tocar para cambiarla) y solo queda abierta la siguiente, así el chat no necesita desplazarse.
- El mensaje de WhatsApp lista las respuestas en ese mismo orden.

### 1.1.2 — 2026-11-08 · Envío a domicilio a toda España
Detalle en `_interno/deployed/Lameyer-v1.1.2.pdf` (local).
- Con la bandera de España, el envío a domicilio cubre toda España (antes, solo Madrid). México sigue igual: toda la República Mexicana.
- Carrito, fichas, página de Componentes y Términos y condiciones actualizados. Sigue sin haber recogida en persona.

### 1.1.1 — 2026-11-08 · Catálogo agotado y entrega solo a domicilio
Detalle en `_interno/deployed/Lameyer-v1.1.1.pdf` (local).
- Todos los componentes figuran como agotados: no se pueden añadir al carrito; queda «Avísame por WhatsApp».
- El carrito solo ofrece envío a domicilio (sin recogida). Con la bandera de España: todo Madrid (códigos postales 28xxx); con la de México: toda la República Mexicana.
- Fichas de producto, página de Componentes y Términos y condiciones dicen lo mismo según la bandera.

### 1.1.0 — 2026-11-07 · Cuentas de cliente
Detalle en `_interno/deployed/Lameyer-v1.1.0.pdf` (local).
- Las cuentas dejan de guardarse en el navegador: alta, acceso y recuperación de contraseña pasan a Supabase Auth, con confirmación por email.
- Preparado el acceso con Google y Microsoft: los botones aparecen cuando se activa cada proveedor.
- Nueva página «Mi cuenta» (`/cuenta/`): nombre, email, contraseña, métodos de acceso, cerrar sesión en todos los dispositivos y eliminar la cuenta.
- Nueva carpeta `supabase/` (esquema de la base de datos con seguridad por fila y una función de servidor), desplegable desde GitHub.
- Las claves privadas no están en el repositorio; `.env.example` lista las variables sin valores.

### 1.0.10 — 2026-11-05 · Documentación de versiones interna
Detalle en `_interno/deployed/Lameyer-v1.0.10.pdf` (local).
- Los PDF de versión (1.0.1–1.0.8) salen de `_docs/` y del sitio; se guardan en `_interno/deployed/`, junto con 1.0.9 y 1.0.10.
- `_interno/` se organiza en `propuestas/` (cambios aún no desplegados), `deployed/` (versiones publicadas) y `seguridad/`.
- Este readme deja de enlazar los PDF: la tabla de versiones queda como historial y los documentos se envían bajo petición.
- Las fuentes HTML de 1.0.1–1.0.8 y las guías `Lameyer-Arquitectura-Etapa-2.pdf` y `Lameyer-Guia-de-Inicio-y-Privacidad.pdf` siguen en `_docs/`.

### 1.0.9 — 2026-10-16 → 2026-11-05 · Estructura SEO, WhatsApp con encuesta y página en blanco (rama `seo-estructura`)
Detalle en `_interno/deployed/Lameyer-v1.0.9.pdf` (local).
- Botón de WhatsApp azul con icono y etiqueta; encuesta previa (empleados, presupuesto inicial, presupuesto mensual, sistema) en ES/EN,
  cuyas respuestas se añaden al mensaje.
- Página en blanco: rutas relativas en la portada, GSAP solo si cargó, `PageErrorBoundary` en `renderPage()` y aviso con «Recargar»
  si `#root` queda vacío. La burbuja de WhatsApp espera a que la página se vea.
- `<header>` y menús como `<nav>` + `<ul>` en `js/layout.jsx`; encabezados de la portada en orden (H1 → H2 → H3).
- Open Graph, `twitter:card` y JSON-LD en todas las páginas públicas (Organization, WebSite, TechArticle, BreadcrumbList).
- `<noscript>` con `<h1>`, resumen y enlaces en las páginas React; títulos y descripciones ajustados a 60 / 160 caracteres.
- Nuevos `robots.txt`, `sitemap.xml`, `tools/generar-seo-academia.mjs` y `tools/generar-sitemap.py`.

### 1.0.8 — 2026-10-07 · Acceso para clientes y documentación pública / interna
Detalle en `_docs/src/v1.0.8.html` (PDF en `_interno/deployed/`).
- **Componentes:** pop-up de acceso **obligatorio** en `/pages/components/` y en todas las fichas: sin cuenta no se muestra la tienda
  y el pop-up no se puede cerrar (solo enlaces a Inicio y Términos).
- **Academia:** pop-up de acceso **opcional** en `/academia/`: se cierra o se sigue sin cuenta, y no vuelve a salir en esa sesión.
- **Nuevo `js/acceso.jsx`** (reglas y textos), cargado en todas las páginas y en la plantilla de `tools/generar-paginas-producto.py`.
  `AuthModal` admite `locked`, `notice` y `footer`. El aviso de cookies queda por encima de los demás pop-ups.
- **Documentación:** `_docs/` publica ediciones resumidas (1.0.6 reescrita); el detalle de seguridad pasa a `_interno/`, solo local.
  Nuevo `tools/generar-pdf.sh`.
- **Blog → Academia:** se elimina la carpeta `blog/` vacía que quedaba; `/blog/…` sigue redirigiendo desde `404.html`.

### 1.0.7 — 2026-10-06 · Academia, revisión de traducción y flujo de datos
Detalle en `_docs/src/v1.0.7.html` (PDF en `_interno/deployed/`).
- **Menú:** Stack sale de `NAV_LINKS` (Desarrollo, Componentes, Comunidad, Academia); en `/pages/stack/` se resalta Comunidad.
- **Comunidad · Canales:** tarjetas Stack (interna), Skool y GitHub (externas); se elimina la de correo. URL de Skool provisional.
- **Blog → Academia:** `blog/` → `academia/`, `js/blog.jsx` → `js/academia.jsx`, `css/blog.css` → `css/academia.css`, identificadores
  `BLOG_*` / `Blog*` → `ACADEMIA_*` / `Academia*`. Series y 39 slugs en español; `404.html` redirige las 67 rutas antiguas y traduce `?series=`.
- **Revisión de traducción:** glosario aplicado a series, tipos, títulos, etiquetas, facetas y artículos (Núcleo Modular, Edge Serverless,
  limitación de tasa, búsqueda como código, pruebas de contrato…), con concordancia de género corregida.
- **Alineación de palabras clave:** los 8 cruces comparten al menos una palabra clave con cada tipo que cruzan (antes 10 pares sin ninguna).
- **Análisis de flujo de datos:** dependencia de datos directa, dependencia de control y acoplamiento de datos del sitio (doc. §6).

### 1.0.6 — en preparación · Medidas de seguridad
- Edición pública resumida en `_docs/src/v1.0.6.html` (PDF en `_interno/deployed/`): alcance, enfoque y fases. El detalle se mantiene en documentación interna.
- Es la puerta previa al servicio de cuentas definitivo.

### 1.0.5 — 2026-10-03 → 2026-10-05 · Versión consolidada (todo lo posterior a 1.0.4)
Agrupa los cambios publicados antes como 1.0.5 a 1.0.11 (commits `b2af7c1` … `59a81ca`; 111 archivos, +7.419 / −2.930 líneas).
Se describe el estado final; los pasos intermedios que luego se retiraron (Google Translate, banderas de EE. UU. y Países Bajos,
divisas USD, GBP e ILS) ya no forman parte del sitio. Detalle en `_docs/src/v1.0.5.html` (PDF en `_interno/deployed/`).
- **Blog · Serverless Edge:** la serie pasa de 5 a 9 pasos (06 Tiempo real, 07 IA en el edge, 08 Imágenes y multimedia,
  09 Desplegar, probar y lanzar) más 3 cruces, con la zona nueva `platform` y enlaces «Siguiente paso» encadenados.
- **Cuentas y cookies:** pop-up de acceso / registro en todas las páginas (cuentas de staging)
  y pop-up de consentimiento de cookies (`lm-cookies`, «Aceptar todas» / «Solo necesarias»).
- **Diseño:** tema blanco con paleta de cuatro colores (blanco, azul, azul oscuro, gris) en `css/site.css`.
- **Tienda:** filtro en acordeón con 4 grupos y 13 categorías por tipo de pieza, opción «Solo productos en stock», tarjetas
  compactas (8 por página), lista «Edición especial» en filas de una línea con colores de stock (1 granate, 2 azul, agotado gris),
  cantidades del carrito limitadas al stock.
- **Banderas, país y divisa:** solo 🇪🇸 España (EUR) y 🇲🇽 México (MXN), ambas en español. País propuesto por zona horaria y
  geolocalización por IP (GeoJS, `lm-geo`), la bandera pulsada manda (`lm-locale`); el cambio es inmediato. `CURRENCIES` = EUR y MXN,
  `CurrencyBadge` sustituye al selector. Sin Google Translate.
- **Todo en español:** blog (panel, 38 artículos, series, facetas, etiquetas), navegación, botones, formulario, readme y
  `public/db/README.md`. Fechas en formato español; ids de encabezado sin tildes.
- **Términos por región:** pestañas España / México sincronizadas con la bandera. España: política estándar española de comercio
  electrónico para electrónica, con cláusula nueva de residuos electrónicos y pilas (RAEE). México: cláusulas de la LFPC y aviso de
  revocación. Mismos anclajes en ambas regiones. Pendiente de revisión legal; marcador nuevo `[Nº de registro RII-AEE]`.
- **WhatsApp:** solo el número de España, atención en español e inglés, sin selector de región.
- **i18n y CMS headless (pendiente):** opciones A (Vite + react-i18next) y B (Next.js + next-intl, `/es/`), TMS Tolgee o Crowdin y
  `tools/i18n/deepl-prefill.mjs` para pre-rellenar con DeepL. Ver «Pendiente: traducción y CMS headless».

### 1.0.4 — 2026-10-03 · Fichas de producto + base de datos simulada · STAGING (prelanzamiento)
- Estado: **staging / prueba de entrada manual de MVP prelanzamiento.** Los datos del catálogo, precios, stock y especificaciones son de ejemplo y deben
  revisarse a mano antes del lanzamiento; los datos del vendedor y las direcciones de devolución siguen como marcadores `[...]`.
- Nueva base de datos simulada `public/db/`: `categorias.json` y `productos.json` (id, slug, sku, categoría, compatibilidad,
  precio, calidad, stock, activo, descripción, especificaciones, imagen + crédito). Documentada en `public/db/README.md`.
- `js/tienda.jsx` incorpora la capa de datos (`db.catalog()`, `useCatalog()`): el único lugar que cambiar al pasar a una base de datos real.
  El carrito (`useCart`, sincronizado entre pestañas), `ProductCard`, `CartDrawer`, `CartButton` y `ProductPage` también pasan allí.
- 30 fichas de producto en `/pages/components/<slug>/` (generadas por `tools/generar-paginas-producto.py`): foto con crédito,
  precio en 5 divisas, estado del stock, cantidad, añadir al carrito / comprar ahora, especificaciones con SKU, modelos compatibles,
  productos relacionados, enlaces a los términos de devoluciones/garantía/envíos, datos schema.org `Product` y etiquetas Open Graph.
- La tienda lee de la base de datos (esqueleto de carga y estado de error), busca en modelos compatibles y SKU,
  enlaza cada tarjeta a su ficha y muestra «Agotado» con `stock: 0` (ejemplo: bisagras Dell Latitude).
- Se elimina `IMAGE_CREDITS` de la página de la tienda: los créditos viven ahora en el objeto `image` de cada producto.

### 1.0.3 — 2026-10-03 · Fotos de producto
- 29 fotos de producto en `img/productos/` (`<id-producto>-400.webp` / `-800.webp`): cuadradas, fondo blanco, ~8 KB / ~19 KB cada una.
- Las tarjetas las cargan de forma responsive (`srcset`, 400w/800w), diferida (la primera fila sin diferir) y con dimensiones fijas (sin saltos de diseño); el carrito muestra miniaturas.
- `IMAGE_CREDITS` en `pages/components/index.html` + lista «Créditos de imágenes» al final de la tienda (exigida por CC BY / CC BY-SA).
- Aviso «Las imágenes son ilustrativas» en la tienda y en los términos (Productos). Los productos sin foto mantienen el icono de su categoría.

### 1.0.2 — 2026-10-03 · Tienda de componentes + términos
- `/pages/components/` pasa a ser una tienda online de repuestos (sustituye a la biblioteca de componentes de UI):
  categorías Oficina, Estudiante, Dev, Redes, Gamer, Otros (`?cat=<id>`), búsqueda, orden, carrito y pedido por WhatsApp (+34 602 55 76 85).
- Precios en EUR (IVA incluido) con conversión orientativa a USD, MXN, GBP, ILS usando los tipos diarios del BCE (API Frankfurter, tipos de respaldo en el código).
- Nueva `/pages/terminos/`: términos y condiciones con política de devolución de 30 días (sujeta a revisión, devoluciones a una dirección en España o en Madrid),
  desistimiento legal de 14 días, garantía legal de 3 años, protección de datos y formulario de desistimiento. Enlazada desde cada producto, el carrito y el pie del sitio.
- Nuevo `js/tienda.jsx` compartido por las dos páginas de la tienda: `SELLER`, `RETURN_ADDRESSES`, `CURRENCIES`, `useCurrency()`.
- Pendiente antes de publicar: datos del vendedor y ambas direcciones de devolución (marcadores `[...]` en `js/tienda.jsx`) y precios reales del catálogo.

### 1.0.1 — 2026-10-03 · Widget de chat de WhatsApp
- Caja de chat flotante antes de `</body>` en `index.html` (copia independiente en `whatsapp-chat-snippet.html`); «Iniciar chat» abre un enlace `wa.me`
  en una pestaña nueva con `rel="noopener noreferrer"`.
- Números en formato internacional solo con dígitos: MX `525610074750`, ES `34602557685`. Los huecos de EE. UU. e IL existen pero siguen ocultos hasta que se configure un número.
- Región preseleccionada según la zona horaria del visitante; z-index 90 (por encima de la página, por debajo del menú móvil).
