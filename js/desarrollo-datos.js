// Blog · Desarrollo: datos (JavaScript plano, sin JSX). Lo leen el navegador (js/blog.jsx) y tools/generar-blog.mjs.
//
// Fuente: Meyer/Academy/Desarrollo/Nivel 1-8/<módulo>/, Meyer/Academy/Ciberseguridad/Nivel 1-3/<módulo>/ y la Guía Introductoria (Academy/letters). Un artículo por módulo.
// Dos categorías (13 Dic 2026): Desarrollo (NIVELES · DESARROLLO_POSTS) y Ciberseguridad (CIBER_NIVELES · CIBER_POSTS).
// Los niveles del blog son las mismas carpetas de Academy; `pdfs` nombra los instructivos (ACADEMIA_PDFS) que resume cada artículo.
// Regla editorial: cada artículo explica QUÉ es el módulo, POR QUÉ importa y QUÉ podrás hacer al terminarlo.
// Nunca revela el tutorial: sin pasos, comandos, valores de configuración, nombres de clientes ni rutas internas.
//
// AÑADIR UN MÓDULO
//   1. Añade un objeto a DESARROLLO_POSTS con su `nivel` y un `slug` nuevo.
//   2. Ejecuta  node tools/generar-blog.mjs  (crea /blog/desarrollo/nivel-N/<slug>/index.html y su SEO)
//      y  python tools/generar-sitemap.py.
//
// estado: 'guia' = instructivo escrito · 'video' = grabación disponible · 'proximamente' = módulo planificado.

var NIVELES = [
    {
        n: 1, id: 'nivel-1', nombre: 'Lanzamiento', corto: 'Lanzar',
        objetivo: 'Publicar un sitio en el dominio propio del cliente, con correo profesional, y cobrar el primer pago.',
        resultado: 'Publicas un sitio estático con HTTPS en un dominio raíz, das al cliente una dirección de correo propia y compartes un enlace de pago que funciona.',
    },
    {
        n: 2, id: 'nivel-2', nombre: 'Visibilidad', corto: 'Ser encontrado',
        objetivo: 'Que el sitio se encuentre en Google y que cada visita y cada venta se puedan medir.',
        resultado: 'Verificas un sitio en Search Console, mides visitas y conversiones, y escribes títulos y contenido que se indexan bien.',
    },
    {
        n: 3, id: 'nivel-3', nombre: 'Operaciones', corto: 'Operar',
        objetivo: 'Llevar la trastienda de una pyme con Odoo: catálogo, inventario, códigos de barras, punto de venta y contabilidad.',
        resultado: 'Configuras las aplicaciones de Odoo para un pequeño negocio y te mueves con soltura por la terminal Linux.',
    },
    {
        n: 4, id: 'nivel-4', nombre: 'Nube y datos', corto: 'Integrar',
        objetivo: 'Operar servidores desde la terminal, ser dueño de los datos de usuarios y conectar sistemas entre sí.',
        resultado: 'Accedes a máquinas en la nube con seguridad, diseñas una base de usuarios con reglas de acceso y automatizas integraciones.',
    },
    {
        n: 5, id: 'nivel-5', nombre: 'Publicidad y contenidos', corto: 'Atraer',
        objetivo: 'Atraer tráfico pagado en Meta, Google y TikTok, monetizar las visitas, planificar el contenido y saber con números si cada campaña es rentable.',
        resultado: 'Montas la estructura publicitaria de un negocio y lees CPC, CPA y CAC para decidir dónde invertir.',
    },
    {
        n: 6, id: 'nivel-6', nombre: 'Agentes e IA', corto: 'Automatizar',
        objetivo: 'Un agente que opera el negocio dentro de reglas claras, con mantenimiento planificado e IA que funciona sin conexión.',
        resultado: 'Conectas un agente a los sistemas del negocio con seguridad, lo mantienes sano y ejecutas modelos de IA en tu propia máquina.',
    },
    {
        n: 7, id: 'nivel-7', nombre: 'Equipo y entrega', corto: 'Entregar',
        objetivo: 'Trabajar con otras personas y agentes en el mismo repositorio, y compilar, probar y publicar con un proceso que no depende de la memoria de nadie.',
        resultado: 'Entregas cambios pequeños y revisables, escribes tickets que se pueden probar y montas una cadena de integración y despliegue continuo.',
    },
    {
        n: 8, id: 'nivel-8', nombre: 'Medios avanzados', corto: 'Crear',
        objetivo: 'Construir personajes y escenas en Unreal Engine que combinan muchas animaciones, y probarlos con grabaciones automáticas.',
        resultado: 'Añades movimientos a un personaje sin romper los demás, diseñas interacciones entre personajes y grabas cada prueba como evidencia.',
    },
];
NIVELES.forEach(function (x) { x.cat = 'desarrollo'; });

// Ciberseguridad · niveles de la Academia (los módulos con PDF); las capas de /js/academia.jsx siguen aparte.
var CIBER_NIVELES = [
    {
        n: 1, id: 'nivel-1', cat: 'ciberseguridad', nombre: 'Infraestructura y continuidad', corto: 'Resistir',
        objetivo: 'Diagnosticar una red caída por capas y proteger los datos del equipo con copias que se han probado de verdad.',
        resultado: 'Encuentras la capa que falló en una incidencia de red y mantienes un equipo con copias 3-2-1 y una limpieza que no rompe nada.',
    },
    {
        n: 2, id: 'nivel-2', cat: 'ciberseguridad', nombre: 'Identidad y acceso', corto: 'Autenticar',
        objetivo: 'Que cada persona entre solo por los métodos permitidos, que cada enlace por correo sea seguro y que cada fila de datos tenga dueño.',
        resultado: 'Configuras el inicio de sesión, los correos de confirmación y las reglas de acceso por fila sin abrir puertas traseras.',
    },
    {
        n: 3, id: 'nivel-3', cat: 'ciberseguridad', nombre: 'Secretos y agentes seguros', corto: 'Contener',
        objetivo: 'Guardar cada llave en un solo lugar seguro y poner frenos a los agentes de IA: presupuesto, límites de tasa y aprobación humana.',
        resultado: 'Separas lo público de lo secreto, sabes qué hacer ante una filtración y ejecutas agentes que no gastan ni actúan sin control.',
    },
];


// Artículo de entrada: la parte introductoria del curso (Guía Introductoria de la Academia).
var DESARROLLO_INTRO = {
    nivel: 0,
    slug: 'como-funciona-la-academia',
    modulo: 'Guía Introductoria',
    title: 'Cómo funciona la Academia Lameyer: de junior a desarrollador de confianza',
    summary: 'El mapa del curso antes de empezar: qué es un módulo, cómo avanza un proyecto, las tres rutas de aprendizaje, los seis niveles y cómo son los primeros 30 días.',
    tags: ['Módulos', 'Rutas de aprendizaje', 'Niveles', 'Primeros 30 días', 'Freelance B2B'],
    readTime: 6,
    published: '2026-11-15',
    estado: 'guia',
    secciones: [
        {
            h: 'Por qué existe la Academia',
            p: [
                'Lameyer diseña, construye y opera plataformas digitales para pequeñas y medianas empresas: sitios de marca, tiendas, reservas, pagos, contabilidad y las integraciones que los conectan. Cada proyecto se divide en módulos pequeños y presupuestados.',
                'Eso es una buena noticia para quien aprende: un módulo es una pieza de trabajo que puedes estudiar, hacer tuya y entregar. La Academia enseña exactamente esas piezas, en el orden en que aparecen en un proyecto real.',
            ],
        },
        {
            h: 'El módulo: la unidad de todo',
            p: [
                'Un módulo es una capacidad concreta y con nombre: «Stripe», «cabeceras de seguridad», «SEO local». Se aprende, se estima, se construye, se prueba y se entrega con una nota de traspaso que el cliente puede usar.',
            ],
            ul: [
                'Presupuesto: se cotiza por módulo y nada empieza sin anticipo.',
                'Variante: se elige la estructura del sitio después del wireframe.',
                'Módulos: cada etapa activa o desactiva los suyos.',
                'Cronograma: fechas y dependencias por etapa.',
                'Construcción y despliegue: código versionado y publicado en el dominio del cliente.',
                'Progreso: una línea de tiempo muestra el avance de cada módulo.',
            ],
        },
        {
            h: 'Un tronco común y fases opcionales',
            p: [
                'Todos los clientes comparten un tronco: primero un sitio estático rápido con SEO y su identidad de marca; después pagos seguros con las protecciones que los acompañan. Sobre ese tronco se deciden fases opcionales: contabilidad, reservas, inventario, inicio de sesión o integraciones, solo cuando el negocio las pide.',
                'Los sitios siguen cinco variantes, de la más sencilla a la más completa: sitio de marca, portafolio editorial, tienda en React, tienda con reservas y plataforma completa.',
            ],
        },
        {
            h: 'Tres rutas que se aprenden juntas',
            ul: [
                'Web: publicar sitios rápidos y fáciles de encontrar (HTML semántico, dominios, HTTPS, SEO técnico, medición).',
                'React: construir tiendas y plataformas (componentes, catálogos, pagos, base de datos y lógica serverless).',
                'Freelance B2B: convertir habilidades en módulos entregados y aceptados (alcance, reuniones útiles, estimación, hitos y traspaso).',
            ],
            p: ['No son cursos separados: cada nivel añade un poco de las tres.'],
        },
        {
            h: 'Seis niveles, en orden',
            p: [
                'Lanzamiento, Visibilidad, Operaciones, Nube y datos, Publicidad y métricas, y Agentes e IA. Cada nivel termina con algo que ya sabes hacer por tu cuenta, y se recomienda terminar uno antes de empezar el siguiente. En este blog encontrarás un artículo por cada módulo de cada nivel.',
            ],
        },
        {
            h: 'Los primeros 30 días',
            ul: [
                'Semana 1 · Preparar: leer la guía, crear las cuentas de trabajo, instalar las herramientas y completar el Nivel 1 con un sitio de práctica propio.',
                'Semana 2 · Observar: completar el Nivel 2, revisar un proyecto real de principio a fin y asistir como oyente a una reunión con cliente.',
                'Semana 3 · En pareja: construir un módulo real junto a un senior y empezar el Nivel 3.',
                'Semana 4 · Entregar: estimar, construir, probar y presentar tu primer módulo propio.',
            ],
        },
        {
            h: 'Hábitos que generan confianza',
            ul: [
                'Un módulo, una rama, una revisión.',
                'Los secretos nunca entran en el repositorio.',
                'Probar en un teléfono antes de decir «terminado».',
                'Hablar con el cliente en resultados de negocio, no en jerga.',
                'Pedir ayuda pronto: media hora atascado es la señal.',
            ],
        },
    ],
    regla: 'Primero el mapa, después el territorio: lee la guía completa una vez y vuelve a ella mientras avanzas por los niveles.',
};

var DESARROLLO_POSTS = [
    // --- NIVEL 1 · LANZAMIENTO ---
    {
        nivel: 1, slug: 'lenguajes-de-programacion', modulo: 'Programming Languages',
        title: 'Lenguajes de programación: qué hace cada uno dentro de un proyecto web',
        summary: 'YAML, HTML, CSS, Python y JavaScript no compiten entre sí: cada uno tiene un trabajo. Saber cuál toca evita la mitad de los errores de un principiante.',
        tags: ['HTML', 'CSS', 'JavaScript', 'Python', 'YAML'], readTime: 4, estado: 'guia',
        que: 'Un recorrido por los cinco lenguajes que aparecen en cualquier proyecto de Lameyer y por la frontera entre ellos: qué describe la estructura, qué da estilo, qué añade comportamiento, qué automatiza y qué configura.',
        porque: 'Muchos fallos de quien empieza vienen de pedirle a un lenguaje un trabajo que no es suyo. Un mapa claro de responsabilidades hace que el código sea más fácil de leer, de depurar y de entregar.',
        aprendes: ['Reconocer qué lenguaje usar para cada tarea.', 'Leer un archivo y saber qué papel cumple en el sitio.', 'Entender cómo se conectan entre sí al publicar una página.', 'Elegir la herramienta más sencilla que resuelve el problema.'],
        regla: 'Cada lenguaje hace su trabajo y solo su trabajo.',
        encaja: 'Es la base del Nivel 1: todos los demás módulos dan por hecho este vocabulario.',
    },
    {
        nivel: 1, slug: 'depuracion-html', modulo: 'HTML debugging',
        title: 'Depuración web: la página en blanco, la página sin estilos y el cambio que no llega',
        summary: 'Tres síntomas, tres familias de causas. Un módulo para diagnosticar por síntoma y no por costumbre, y arreglar la causa en lugar del efecto.',
        tags: ['Depuración', 'DevTools', 'Despliegue', 'CSS'], readTime: 4, estado: 'guia',
        que: 'Un kit de diagnóstico para los tres incidentes más comunes de un sitio estático: la pantalla en blanco, la página que carga sin estilos y el cambio publicado que no aparece en el sitio real.',
        porque: 'Un visitante que ve una página rota se va y no vuelve. Saber distinguir en un minuto si el problema está en el HTML, en los estilos o en la cadena de despliegue ahorra horas y evita «arreglos» que esconden el fallo.',
        aprendes: ['Distinguir una página vacía de una página tapada.', 'Saber si el problema es de estructura, de estilos o de despliegue.', 'Usar las herramientas del navegador con método.', 'Diseñar páginas que nunca fallen en silencio.'],
        regla: 'Nunca fallar en silencio, y «terminado» significa que el sitio real ya lo sirve.',
        encaja: 'Se apoya en Lenguajes de programación y se usa en todos los módulos posteriores.',
    },
    {
        nivel: 1, slug: 'registros-dns-apex', modulo: 'Apex DNS records',
        title: 'Registros DNS del dominio raíz: llevar el dominio del cliente a su sitio con HTTPS',
        summary: 'Qué son el dominio raíz y el www, qué registros conviene conservar y por qué tocar la zona DNS sin leerla antes puede dejar a un negocio sin correo.',
        tags: ['DNS', 'Dominio raíz', 'HTTPS', 'SSL'], readTime: 4, estado: 'guia',
        que: 'Los fundamentos para que un dominio propio apunte a un sitio publicado: la diferencia entre el dominio raíz y el subdominio www, el certificado HTTPS y los registros que sostienen otros servicios del dominio, como el correo.',
        porque: 'El dominio es la identidad del negocio. Un cambio descuidado puede dejarlo sin web, sin certificado o sin correo, y esos fallos los nota primero el cliente.',
        aprendes: ['Leer una zona DNS y entender qué sostiene cada registro.', 'Saber qué registros nunca deben borrarse.', 'Comprobar que dominio y certificado responden bien.', 'Conocer los límites de compartir repositorios entre dominios.'],
        regla: 'Lee la zona antes de tocarla y copia cada registro primero.',
        encaja: 'Prepara Cloudflare Pages y Correo SMTP, que trabajan sobre el mismo dominio.',
    },
    {
        nivel: 1, slug: 'despliegue-cloudflare-pages', modulo: 'Cloudflare Page Deployment',
        title: 'Cloudflare Pages: un mismo repositorio, dos despliegues y un dominio canónico',
        summary: 'Por qué publicar una copia del sitio en Cloudflare, qué cambia respecto a GitHub Pages y cómo evitar que el clon compita con el original en Google.',
        tags: ['Cloudflare Pages', 'GitHub Pages', 'Despliegue', 'Canónico'], readTime: 4, estado: 'guia',
        que: 'Cómo un sitio que vive en un repositorio puede desplegarse también en Cloudflare Pages, las diferencias entre ambas plataformas y los límites del plan gratuito.',
        porque: 'Un segundo despliegue aporta velocidad, previsualizaciones y resiliencia, pero mal planteado crea contenido duplicado y un segundo lugar donde «se editan» archivos.',
        aprendes: ['Entender cuándo conviene un segundo despliegue.', 'Saber qué se comporta distinto entre plataformas.', 'Mantener un único dominio canónico ante buscadores.', 'Reconocer los límites del plan gratuito antes de chocar con ellos.'],
        regla: 'El código solo se edita en el repositorio; la plataforma de despliegue nunca es un segundo lugar de trabajo.',
        encaja: 'Usa el dominio de Registros DNS y prepara el terreno de la seguridad en el edge.',
    },
    {
        nivel: 1, slug: 'correo-smtp-envio-recepcion', modulo: 'SMTP sending and receiving',
        title: 'Correo profesional sin buzón de pago: recibir y enviar desde el dominio del cliente',
        summary: 'Recibir y enviar son dos sistemas distintos. Cómo una pequeña empresa puede tener una dirección con su dominio y qué comprobaciones protegen su entrega.',
        tags: ['SMTP', 'MX', 'SPF', 'DMARC', 'Correo'], readTime: 4, estado: 'guia',
        que: 'Cómo dar a un cliente una dirección de correo con su propio dominio usando reenvío para recibir y un servidor SMTP para responder desde la misma dirección, sin contratar un buzón. Dos rutas: el reenvío del registrador del dominio, o Cloudflare Email Routing cuando los DNS ya están en Cloudflare, con un archivo de cada mensaje en almacenamiento propio y un backend que envía y lee correo con la biblioteca estándar.',
        porque: 'Un correo con dominio propio genera confianza, y uno mal configurado acaba en spam o, peor, corta el buzón que el cliente ya tenía. Entender las dos direcciones del correo evita ambos problemas.',
        aprendes: ['Distinguir la recepción (DNS) del envío (SMTP).', 'Elegir la ruta según dónde estén los DNS del dominio.', 'Saber cuándo esta solución no es adecuada para un cliente.', 'Entender qué aportan SPF, DKIM y DMARC, y qué no pueden prometer.', 'Probar que el correo funciona en ambas direcciones.'],
        regla: 'Un cambio en la zona y luego una prueba; nunca varios cambios a ciegas.',
        encaja: 'Se apoya en Registros DNS del dominio raíz y completa la identidad digital del Nivel 1.',
    },
    {
        nivel: 1, slug: 'pagos-stripe', modulo: 'Payment links Stripe',
        title: 'Cobrar con Stripe: enlaces de pago y las cuatro formas de integrar un cobro',
        summary: 'Del enlace de pago creado a mano a la integración completa por API: cuándo basta un enlace, cuándo hace falta algo más y dónde debe vivir cada precio.',
        tags: ['Stripe', 'Enlaces de pago', 'Checkout', 'Elements', 'Página de gracias'], readTime: 5, estado: 'guia',
        que: 'El primer cobro de un negocio en línea: productos, precios y enlaces de pago, la página de agradecimiento, y una comparación de las cuatro formas de integrar Stripe según el tamaño del catálogo.',
        porque: 'Cobrar es el momento en que un sitio se convierte en negocio. Elegir el método adecuado evita sobrediseñar una tienda pequeña o quedarse corto en una grande, y un precio escrito en dos sitios termina, tarde o temprano, siendo dos precios distintos.',
        aprendes: ['Elegir entre enlace de pago, Checkout, Elements o API completa.', 'Conectar el cobro con el sitio y su página de agradecimiento.', 'Distinguir el modo de prueba del modo real.', 'Mantener un único origen para cada precio.'],
        regla: 'Un precio se escribe una sola vez, en un solo lugar.',
        encaja: 'Cierra el Nivel 1 y conecta con el seguimiento de ventas del Nivel 2 y el catálogo de Odoo del Nivel 3.',
    },

    // --- NIVEL 2 · VISIBILIDAD ---
    {
        nivel: 2, slug: 'search-console-sitemaps', modulo: 'Google Search Console SEO',
        title: 'Google Search Console y sitemaps: decirle a Google qué páginas importan',
        summary: 'Un sitemap no es una lista de todo: es la lista de lo que quieres en Google. Verificación, indexación y cómo influir en los enlaces de sitio.',
        tags: ['Search Console', 'sitemap.xml', 'Indexación', 'Sitelinks'], readTime: 4, estado: 'guia',
        que: 'Cómo verificar un dominio en Search Console, escribir un sitemap limpio y pedir a Google que indexe las páginas correctas para que aparezcan con los títulos y enlaces de sitio adecuados.',
        porque: 'Una página que Google no conoce no existe para quien busca. Un sitemap descuidado, con redirecciones o páginas privadas, confunde al buscador y retrasa lo que sí importa.',
        aprendes: ['Entender qué debe y qué no debe ir en un sitemap.', 'Verificar la propiedad de un dominio.', 'Leer los informes de cobertura e indexación.', 'Saber qué influye en los enlaces de sitio.'],
        regla: 'El sitemap solo lista páginas canónicas que quieres ver en Google.',
        encaja: 'Primer paso del Nivel 2; los módulos de títulos y Markdown SEO trabajan el contenido que aquí se indexa.',
    },
    {
        nivel: 2, slug: 'titulos-e-indexacion', modulo: 'Title Indexing SEO',
        title: 'Títulos e indexación: la primera línea que lee el buscador',
        summary: 'El título de una página decide si se hace clic en ella. Qué hace a un buen título, cómo se relaciona con la indexación y los errores que lo sabotean.',
        tags: ['SEO', 'Etiqueta title', 'Meta descripción', 'Indexación'], readTime: 3, estado: 'proximamente',
        que: 'El papel del título y la descripción de cada página en los resultados de búsqueda, y cómo se coordinan con las señales de indexación del sitio.',
        porque: 'Un buen título es el anuncio gratuito de cada página. Títulos duplicados, genéricos o reescritos por el buscador hacen perder clics aunque la página esté bien posicionada.',
        aprendes: ['Escribir títulos únicos y descriptivos.', 'Entender cuándo el buscador reescribe un título y por qué.', 'Evitar duplicados entre páginas parecidas.', 'Relacionar título, contenido y URL canónica.'],
        regla: 'Una página, un tema, un título que lo diga.',
        encaja: 'Se apoya en Search Console y alimenta el trabajo de contenido de Markdown SEO.',
    },
    {
        nivel: 2, slug: 'markdown-seo', modulo: 'Markdown SEO',
        title: 'Markdown y SEO: escribir contenido que se lee bien y se indexa mejor',
        summary: 'Encabezados con jerarquía, listas y enlaces bien hechos: cómo la estructura de un texto en Markdown se convierte en señales que los buscadores entienden.',
        tags: ['Markdown', 'Encabezados', 'Contenido', 'SEO on-page'], readTime: 3, estado: 'proximamente',
        que: 'Cómo redactar contenido en Markdown pensando en su forma final como HTML: jerarquía de encabezados, párrafos escaneables, enlaces internos y metadatos del documento.',
        porque: 'El contenido es lo que posiciona. Un texto bien estructurado ayuda a lectores, lectores de pantalla, buscadores y sistemas de IA a entender de qué trata una página.',
        aprendes: ['Planificar la jerarquía de encabezados de un artículo.', 'Escribir para escanear sin perder profundidad.', 'Enlazar internamente con intención.', 'Preparar metadatos coherentes con el contenido.'],
        regla: 'La estructura del texto es parte del mensaje.',
        encaja: 'Complementa Títulos e indexación; ambos se miden después con Seguimiento y datos.',
    },
    {
        nivel: 2, slug: 'seguimiento-y-datos', modulo: 'Google Tracking & Data Collection',
        title: 'Seguimiento y datos: medir la venta, no el clic',
        summary: 'Analytics y Google Ads en un sitio estático con pagos externos: qué pregunta responde cada herramienta y por qué la venta se cuenta una sola vez.',
        tags: ['GA4', 'Google Ads', 'Conversiones', 'Embudo'], readTime: 4, estado: 'guia',
        que: 'Cómo encajan Google Analytics y Google Ads en un sitio que cobra con una pasarela externa: qué mide cada uno, cómo se lee el embudo y dónde debe registrarse una compra.',
        porque: 'Sin datos fiables no se puede invertir en publicidad con criterio. Contar ventas dos veces, o contar clics como si fueran ventas, lleva a pagar más por campañas que no venden.',
        aprendes: ['Saber qué pregunta responde Analytics y cuál Ads.', 'Entender por qué la compra se registra tras el pago confirmado.', 'Leer el recorrido desde el anuncio hasta la venta.', 'Detectar cuándo los datos no cuadran con la caja.'],
        regla: 'La venta se cuenta una vez, cuando el pago ya está confirmado.',
        encaja: 'Usa la página de agradecimiento del Nivel 1 y es la base de las métricas del Nivel 5.',
    },
    {
        nivel: 2, slug: 'trafico-pagado-vs-organico', modulo: 'Web Traffic',
        title: 'Tráfico web: pagado frente a orgánico y cómo evaluarlos cada mes',
        summary: 'Qué hace y qué no hace la publicidad por un sitio, qué proporción de tráfico pagado es sana según la etapa del negocio y qué rastreadores no hay que bloquear.',
        tags: ['Tráfico', 'Orgánico', 'Pagado', 'ROAS', 'robots.txt'], readTime: 4, estado: 'guia',
        que: 'Los canales por los que llegan las visitas, la diferencia entre comprar tráfico y ganarlo, y una evaluación mensual que separa lo que la publicidad realmente aporta.',
        porque: 'Muchos negocios confunden más visitas con más ventas, o bloquean sin saberlo a los rastreadores que les traerían tráfico gratuito. Tener bandas de referencia evita ambas trampas.',
        aprendes: ['Distinguir los canales de tráfico y su papel.', 'Interpretar la proporción entre pagado y orgánico.', 'Evaluar cada mes si la inversión es incremental.', 'Revisar que el sitio no bloquee rastreadores útiles.'],
        regla: 'La publicidad acelera lo que funciona; no arregla lo que no funciona.',
        encaja: 'Cierra el Nivel 2 y abre el Nivel 5, dedicado a la publicidad.',
    },

    // --- NIVEL 3 · OPERACIONES ---
    {
        nivel: 3, slug: 'odoo-panel-de-aplicaciones', modulo: 'Odoo Dashboard',
        title: 'Odoo: el panel de aplicaciones como centro del negocio',
        summary: 'Una introducción a Odoo como sistema único para productos, precios, stock y ventas, y a cómo se eligen las aplicaciones que necesita una pyme.',
        tags: ['Odoo', 'ERP', 'Aplicaciones', 'Pyme'], readTime: 3, estado: 'video',
        que: 'Un primer recorrido por Odoo: el panel de aplicaciones, cómo se relacionan entre sí y qué conjunto mínimo necesita un pequeño negocio para empezar.',
        porque: 'Cuando productos, precios y existencias viven en hojas sueltas, cada sistema dice algo distinto. Un ERP bien elegido da una sola fuente de verdad al negocio.',
        aprendes: ['Orientarte en el panel y sus aplicaciones.', 'Elegir qué aplicaciones activar y cuáles no todavía.', 'Entender cómo fluye un dato de una aplicación a otra.', 'Explicar al cliente el valor de un sistema único.'],
        regla: 'Odoo es la fuente única: los demás sistemas reciben, no inventan.',
        encaja: 'Puerta de entrada del Nivel 3, antes de Catálogo, Inventario, Punto de venta y Códigos de barras.',
    },
    {
        nivel: 3, slug: 'odoo-catalogo', modulo: 'Odoo Catalogue',
        title: 'Catálogo en Odoo: un SKU, un precio, un identificador',
        summary: 'Por qué un catálogo serializado, con un registro por variante vendible, es la base de inventario, tienda, pagos y reportes.',
        tags: ['Odoo', 'Catálogo', 'SKU', 'Precios', 'Importación'], readTime: 4, estado: 'guia',
        que: 'Cómo pensar un catálogo para que cada variante vendible tenga un SKU, un precio y un identificador únicos, y cómo una misma estructura sirve para un catálogo global y para cada sitio.',
        porque: 'Un catálogo mal definido se nota en todas partes: precios distintos entre tienda y caja, duplicados al importar y reportes que no cuadran. Bien hecho, todo lo demás se alimenta de él.',
        aprendes: ['Diseñar una gramática de SKU coherente.', 'Decidir dónde vive cada precio y quién lo cambia.', 'Entender un catálogo global frente a uno por sitio.', 'Actualizar sin duplicar registros.'],
        regla: 'Un precio se escribe una vez; una variante tiene un único identificador en todos los sistemas.',
        encaja: 'Primer módulo práctico del Nivel 3; Inventario, Punto de venta y Códigos de barras dependen de él.',
    },
    {
        nivel: 3, slug: 'odoo-inventario', modulo: 'Odoo Inventory',
        title: 'Inventario en Odoo: saber qué hay, dónde está y qué falta',
        summary: 'Existencias, ubicaciones y movimientos: cómo un inventario bien llevado conecta la tienda en línea con el almacén y evita vender lo que no hay.',
        tags: ['Odoo', 'Inventario', 'Existencias', 'Almacén'], readTime: 3, estado: 'proximamente',
        que: 'Los conceptos del inventario en Odoo: existencias, ubicaciones, movimientos y reabastecimiento, y cómo se reflejan en la tienda y en la caja.',
        porque: 'Vender un producto agotado o descubrir faltantes al cerrar el mes cuesta clientes y dinero. Un inventario fiable convierte la intuición en datos.',
        aprendes: ['Entender cómo se mueve el stock entre ubicaciones.', 'Leer el estado real de las existencias.', 'Planificar reabastecimientos sencillos.', 'Conectar inventario y venta en línea.'],
        regla: 'Todo movimiento de mercancía deja rastro en el sistema.',
        encaja: 'Usa el Catálogo y alimenta el Punto de venta y los Códigos de barras.',
    },
    {
        nivel: 3, slug: 'odoo-punto-de-venta', modulo: 'Odoo Point of Purchase',
        title: 'Punto de venta en Odoo: la caja física conectada al resto del negocio',
        summary: 'Cómo la venta en mostrador comparte catálogo, precios e inventario con la tienda en línea, para que el negocio vea una sola realidad.',
        tags: ['Odoo', 'Punto de venta', 'POS', 'Tienda física'], readTime: 3, estado: 'proximamente',
        que: 'El papel del punto de venta de Odoo en un negocio con tienda física: sesiones de caja, métodos de pago y su conexión con catálogo, inventario y contabilidad.',
        porque: 'Cuando la caja vive aparte, las existencias y los ingresos se descuadran. Integrarla hace que cada venta, en línea o en mostrador, cuente igual.',
        aprendes: ['Entender el ciclo de una sesión de caja.', 'Relacionar ventas en mostrador con inventario.', 'Conciliar lo cobrado con lo registrado.', 'Explicar al equipo de tienda qué cambia para ellos.'],
        regla: 'Una venta es una venta, sin importar por qué canal entra.',
        encaja: 'Se apoya en Catálogo e Inventario y se completa con Códigos de barras y Contabilidad.',
    },
    {
        nivel: 3, slug: 'odoo-codigos-de-barras', modulo: 'Odoo Barcode',
        title: 'Códigos de barras en Odoo: menos teclado, menos errores',
        summary: 'Por qué un SKU bien diseñado se convierte en un código escaneable y cómo los códigos de barras aceleran recepción, inventario y venta.',
        tags: ['Odoo', 'Códigos de barras', 'Escáner', 'Operaciones'], readTime: 3, estado: 'proximamente',
        que: 'Cómo los códigos de barras conectan el catálogo con las operaciones diarias: recepción de mercancía, conteos de inventario y venta en caja.',
        porque: 'Escribir a mano es la mayor fuente de errores operativos. Escanear reduce equivocaciones y tiempo, siempre que el código y el SKU sean coherentes.',
        aprendes: ['Relacionar SKU, identificador y código de barras.', 'Entender dónde ahorra tiempo el escáner.', 'Preparar etiquetas coherentes con el catálogo.', 'Detectar códigos duplicados o huérfanos.'],
        regla: 'El mismo identificador en la etiqueta, en Odoo y en la tienda.',
        encaja: 'Cierra el recorrido Catálogo → Inventario → Punto de venta → Códigos de barras.',
    },
    {
        nivel: 3, slug: 'odoo-contabilidad', modulo: 'Módulo Contabilidad',
        title: 'Contabilidad en Odoo: facturar, conciliar y entender los reportes',
        summary: 'Una introducción a la contabilidad dentro de Odoo para pymes: facturación, conciliación bancaria y los reportes que el negocio necesita leer.',
        tags: ['Odoo', 'Contabilidad', 'Facturación', 'Conciliación'], readTime: 3, estado: 'video',
        que: 'Los conceptos básicos de la aplicación de contabilidad: cómo se registran ventas y compras, cómo se concilian con el banco y qué reportes resumen la salud del negocio.',
        porque: 'La contabilidad es donde se comprueba si el negocio gana dinero. Tenerla en el mismo sistema que las ventas evita retrabajo y errores de captura.',
        aprendes: ['Entender el recorrido de una factura.', 'Saber qué significa conciliar y por qué importa.', 'Leer los reportes básicos.', 'Saber cuándo involucrar al contador del cliente.'],
        regla: 'Nada se cobra ni se paga fuera del registro.',
        encaja: 'Es la fase de decisión del proyecto: el cliente la activa cuando sus pagos ya están en producción.',
    },
    {
        nivel: 3, slug: 'terminal-linux', modulo: 'LinuxTM',
        title: 'Terminal Linux: la herramienta que comparten todos los niveles',
        summary: 'Por qué un desarrollador web necesita la terminal, qué conceptos son imprescindibles y cómo prepara el trabajo con servidores del Nivel 4.',
        tags: ['Linux', 'Terminal', 'WSL', 'Permisos'], readTime: 3, estado: 'proximamente',
        que: 'El primer módulo de la serie «Terminal Master»: archivos, rutas, permisos, procesos y variables de entorno, explicados desde la necesidad de un desarrollador web.',
        porque: 'Servidores, despliegues, Odoo y automatizaciones se manejan desde la terminal. Sentirse cómodo en ella es la diferencia entre seguir instrucciones y entender lo que se hace.',
        aprendes: ['Moverte por el sistema de archivos con soltura.', 'Entender permisos y por qué protegen.', 'Reconocer procesos y variables de entorno.', 'Trabajar con Linux también desde Windows.'],
        regla: 'Entiende lo que ejecutas antes de ejecutarlo.',
        encaja: 'Prepara directamente AWS, Azure y los scripts de shell del Nivel 4.',
    },

    // --- NIVEL 4 · NUBE Y DATOS ---
    {
        nivel: 4, slug: 'scripts-de-shell', modulo: 'Shell Scripts (.sh)',
        title: 'Scripts de shell: el director de orquesta que no toca ningún instrumento',
        summary: 'Qué es un archivo .sh, cómo arranca y enlaza Python y JavaScript, y por qué nunca debe contener lógica de negocio ni secretos.',
        tags: ['Bash', 'Shell', 'Automatización', 'Python', 'Node'], readTime: 4, estado: 'guia',
        que: 'El papel de los scripts de shell en un proyecto: comprobar requisitos, cargar configuración y llamar en orden a los programas que hacen el trabajo real.',
        porque: 'Las tareas repetidas a mano acaban hechas de forma distinta cada vez. Un buen script las hace iguales siempre; uno malo esconde lógica y secretos donde nadie los revisa.',
        aprendes: ['Leer la anatomía de un script de shell.', 'Entender cómo un script coordina otros lenguajes.', 'Detener un proceso al primer error.', 'Mantener secretos fuera del código.'],
        regla: 'Un .sh comprueba, carga y llama en orden; nunca contiene lógica de negocio ni secretos.',
        encaja: 'Se apoya en la Terminal Linux y sostiene las integraciones del resto del nivel.',
    },
    {
        nivel: 4, slug: 'aws-desde-la-terminal', modulo: 'AWS Linux TM',
        title: 'AWS desde la terminal: entrar a un servidor sin abrir puertas',
        summary: 'Cómo se accede a máquinas en la nube de Amazon sin exponer puertos a internet, y por qué el acceso gestionado es más seguro que la llave de siempre.',
        tags: ['AWS', 'Session Manager', 'Linux', 'Acceso seguro'], readTime: 3, estado: 'video',
        que: 'Una introducción al acceso a servidores en AWS desde la terminal mediante sesiones gestionadas, sin depender de puertos abiertos ni llaves repartidas.',
        porque: 'Cada puerto abierto es una puerta que alguien intentará forzar. El acceso gestionado deja registro de quién entró y cuándo, y se retira en un clic.',
        aprendes: ['Entender el acceso gestionado frente al acceso clásico.', 'Conocer la relación entre identidad y permisos en la nube.', 'Saber qué queda registrado en cada sesión.', 'Retirar accesos sin cambiar el servidor.'],
        regla: 'Ningún puerto abierto que no sea imprescindible.',
        encaja: 'Junto con Azure CLI forma la parte de servidores en la nube del Nivel 4.',
    },
    {
        nivel: 4, slug: 'azure-cli', modulo: 'Azure CLI Linux TM',
        title: 'Azure CLI: administrar la nube de Microsoft desde la línea de comandos',
        summary: 'Por qué trabajar con la nube desde la terminal y no solo desde el portal: repetibilidad, registro de cambios y menos clics que olvidar.',
        tags: ['Azure', 'CLI', 'Linux', 'Nube'], readTime: 3, estado: 'video',
        que: 'Una introducción a la herramienta de línea de comandos de Azure: autenticación, organización de recursos y cómo se piensa la nube cuando se gestiona por texto.',
        porque: 'Lo que se hace en un portal se olvida; lo que se hace por línea de comandos se puede repetir, revisar y documentar.',
        aprendes: ['Orientarte en la organización de recursos de Azure.', 'Entender la autenticación desde la terminal.', 'Pensar los cambios como pasos repetibles.', 'Comparar el enfoque con otras nubes.'],
        regla: 'Si se puede escribir, se puede repetir y revisar.',
        encaja: 'Complementa AWS desde la terminal y se apoya en la Terminal Linux.',
    },
    {
        nivel: 4, slug: 'supabase-usuarios-y-archivos', modulo: 'Supabase User DB',
        title: 'Supabase: usuarios, inicio de sesión social y archivos privados',
        summary: 'Iniciar sesión demuestra quién eres; las reglas de acceso deciden qué puedes tocar. Una base de usuarios bien diseñada, con archivos que el navegador nunca expone.',
        tags: ['Supabase', 'OAuth', 'RLS', 'Almacenamiento', 'S3'], readTime: 4, estado: 'guia',
        que: 'Cómo diseñar la base de usuarios de una plataforma: inicio de sesión con Google o Microsoft, seguridad a nivel de fila en la base de datos y archivos privados guardados en un almacenamiento externo.',
        porque: 'Los datos de los usuarios son responsabilidad del negocio. Un error en las reglas de acceso puede exponer información de unos clientes a otros, y eso no se arregla con una disculpa.',
        aprendes: ['Distinguir autenticación de autorización.', 'Entender las reglas de acceso por fila.', 'Separar el puntero del archivo de los propios bytes.', 'Clasificar los datos por nivel de sensibilidad.'],
        regla: 'El inicio de sesión prueba quién es alguien; las reglas de acceso deciden qué puede tocar.',
        encaja: 'Se apoya en Scripts de shell. La autenticación, los correos de confirmación y las reglas de acceso por fila se estudian a fondo en Ciberseguridad · Nivel 2.',
    },
    {
        nivel: 4, slug: 'n8n-whatsapp', modulo: 'n8n WhatsApp Trigger',
        title: 'n8n y WhatsApp: convertir mensajes en datos limpios',
        summary: 'Cómo un mensaje de WhatsApp se convierte en un evento que una automatización puede leer, y por qué normalizarlo una sola vez simplifica todo lo demás.',
        tags: ['n8n', 'WhatsApp', 'Automatización', 'JSON', 'Webhooks'], readTime: 4, estado: 'guia',
        que: 'Una introducción a recibir mensajes de WhatsApp Business en n8n: qué datos llegan, qué tipos de mensaje y estado existen y cómo transformarlos en un formato propio y estable.',
        porque: 'WhatsApp es el canal principal de muchas pymes. Automatizar la recepción permite responder antes, registrar pedidos y no perder conversaciones.',
        aprendes: ['Entender qué contiene un evento entrante.', 'Distinguir mensajes de estados de entrega.', 'Normalizar datos en un único punto.', 'Separar el entorno de prueba del de producción.'],
        regla: 'La salida del disparador es materia prima: se normaliza una vez, en un único lugar.',
        encaja: 'Primera automatización del nivel; conecta con los agentes del Nivel 6.',
    },
    {
        nivel: 4, slug: 'conexion-de-reservas', modulo: 'Citas Booking Connection',
        title: 'Conectar un motor de reservas a un sitio estático',
        summary: 'Cómo un sitio sin servidor puede ofrecer citas en línea: las piezas que intervienen, las formas de integrarlas y por qué reservar no es lo mismo que cobrar.',
        tags: ['Reservas', 'Citas', 'Integración', 'Sesión'], readTime: 3, estado: 'guia',
        que: 'La arquitectura de un servicio de reservas separado del sitio del cliente: cómo se muestran los horarios, cómo se comparte la sesión del usuario y qué opciones existen para integrarlo.',
        porque: 'Las reservas en línea ahorran llamadas y huecos vacíos en la agenda, pero mezclar mal dos sistemas genera dobles reservas o datos de clientes en el lugar equivocado.',
        aprendes: ['Entender el reparto de trabajo entre sitio y motor de reservas.', 'Comparar las formas de integrar un servicio externo.', 'Pensar el aislamiento de datos entre clientes.', 'Distinguir la reserva del pago.'],
        regla: 'Una reserva no es un pago; cada uno tiene su propio registro.',
        encaja: 'Usa lo aprendido en Supabase y prepara la variante «tienda con reservas».',
    },
    {
        nivel: 4, slug: 'despliegue-desde-la-terminal', modulo: 'Deploy from Terminal', published: '2026-12-13',
        title: 'Desplegar desde la terminal: publicar, seguir y diagnosticar cada despliegue',
        summary: 'Subir un cambio es la mitad del trabajo; la otra mitad es saber si llegó al sitio real. Cómo leer el estado de un despliegue y decidir entre repetirlo o lanzar uno nuevo.',
        tags: ['Git', 'GitHub Pages', 'PowerShell', 'CI', 'Credenciales'], readTime: 4, estado: 'guia',
        que: 'El camino completo de un cambio desde la terminal hasta el sitio publicado: subir con la credencial que el sistema ya guarda, seguir la ejecución del despliegue, leer su error y comprobar que el sitio responde. Incluye un caso real en el que el fallo estaba en la cadena de despliegue y no en el sitio.',
        porque: 'Un despliegue que falla en silencio deja al cliente viendo la versión vieja mientras el equipo cree que todo está publicado. Saber leer el estado y la causa en un minuto evita horas de cambios a ciegas, y cuidar la credencial de Git evita que una llave olvidada quede expuesta.',
        aprendes: ['Subir cambios desde PowerShell, Git Bash o WSL con la misma credencial.', 'Leer el estado y el error de cualquier despliegue con una sola orden.', 'Distinguir cuándo repetir una ejecución y cuándo lanzar una nueva.', 'Saber dónde vive la credencial de Git y cómo rotarla.'],
        regla: 'Terminado significa que el sitio real responde con la versión nueva, no que el comando terminó.',
        encaja: 'Continúa Scripts de shell y prepara los Commits acotados y el CI/CD del Nivel 7.',
    },
    {
        nivel: 4, slug: 'api-de-google-analytics', modulo: 'Google Analytics API', published: '2026-12-13',
        title: 'La API de Google Analytics: informes de cada sitio sin abrir el panel',
        summary: 'Un único proyecto de nube y una cuenta de servicio de solo lectura bastan para sacar páginas, fuentes, países y compras de cualquier sitio en una tabla, sin compartir contraseñas.',
        tags: ['GA4', 'API', 'Cuenta de servicio', 'Informes', 'Python'], readTime: 4, estado: 'guia',
        que: 'Una configuración general para leer los datos de Google Analytics 4 desde un script: un proyecto de nube, una cuenta de servicio con permiso de lectura en cada propiedad y un informe reutilizable de páginas, fuentes, países, grupos de contenido y compras. También cómo ejecutarlo desde una automatización sin guardar ninguna llave.',
        porque: 'Abrir el panel de cada cliente cada semana no escala. Un informe automático, con permisos mínimos, da los mismos números a todo el equipo y deja constancia de cómo se calcularon.',
        aprendes: ['Entender qué es una cuenta de servicio y por qué solo debe leer.', 'Conectar un sitio nuevo al informe en pocos minutos.', 'Respetar las cuotas de la API.', 'Ejecutar informes en una automatización sin llaves guardadas.'],
        regla: 'Una sola identidad de solo lectura por propósito, nunca la contraseña de una persona.',
        encaja: 'Usa el seguimiento del Nivel 2 y las reglas de Llaves y secretos de Ciberseguridad · Nivel 3.',
    },

    // --- NIVEL 5 · PUBLICIDAD Y MÉTRICAS ---
    {
        nivel: 5, slug: 'meta-business-suite', modulo: 'Meta Business Suite',
        title: 'Meta Business Suite: el centro de mando de Facebook e Instagram',
        summary: 'Publicaciones, mensajes, estadísticas y permisos en un solo lugar: cómo se organiza la presencia de un negocio en las plataformas de Meta.',
        tags: ['Meta', 'Facebook', 'Instagram', 'Redes sociales'], readTime: 3, estado: 'proximamente',
        que: 'Una introducción a Meta Business Suite como espacio de trabajo del negocio: páginas, cuentas, bandeja de mensajes, contenido programado y estadísticas.',
        porque: 'Cuando las cuentas dependen de un perfil personal, el negocio no es dueño de su propia presencia. Ordenar activos y permisos protege al cliente.',
        aprendes: ['Entender la relación entre páginas, cuentas y negocio.', 'Organizar contenido y mensajes del equipo.', 'Leer las estadísticas básicas.', 'Asignar permisos sin compartir contraseñas.'],
        regla: 'Los activos del negocio pertenecen al negocio, no a una persona.',
        encaja: 'Primer paso del Nivel 5, antes de Facebook Ads y portafolio comercial.',
    },
    {
        nivel: 5, slug: 'facebook-ads-y-portafolio', modulo: 'Facebook Ads & Business Portfolio',
        title: 'Facebook Ads y portafolio comercial: anunciarse sobre una base ordenada',
        summary: 'Cuentas publicitarias, píxeles, públicos y la estructura de campañas: lo que conviene tener claro antes de gastar el primer peso en anuncios.',
        tags: ['Facebook Ads', 'Portafolio comercial', 'Campañas', 'Públicos'], readTime: 3, estado: 'proximamente',
        que: 'Cómo se organiza la publicidad en Meta: el portafolio comercial, las cuentas publicitarias, la estructura campaña-conjunto-anuncio y la medición de conversiones.',
        porque: 'Una cuenta publicitaria desordenada gasta presupuesto sin aprender. La estructura correcta permite comparar, escalar lo que funciona y apagar lo que no.',
        aprendes: ['Entender la jerarquía de una campaña.', 'Relacionar la medición con la página de agradecimiento.', 'Definir públicos con intención.', 'Leer resultados más allá del alcance.'],
        regla: 'Primero medir bien, después invertir más.',
        encaja: 'Se apoya en Meta Business Suite y en Seguimiento y datos del Nivel 2.',
    },
    {
        nivel: 5, slug: 'google-ads', modulo: 'Google Ads',
        title: 'Google Ads: aparecer cuando alguien ya está buscando',
        summary: 'Búsqueda frente a descubrimiento, palabras clave y pujas automáticas: por qué Google Ads funciona distinto que las redes sociales y cómo conectarlo con las ventas reales.',
        tags: ['Google Ads', 'Búsqueda', 'Palabras clave', 'Pujas'], readTime: 3, estado: 'proximamente',
        que: 'Una introducción a Google Ads: tipos de campaña, intención de búsqueda, palabras clave, pujas inteligentes y la importación de conversiones desde Analytics.',
        porque: 'Quien busca ya tiene una necesidad. Aparecer en ese momento es valioso, pero sin conversiones bien medidas las pujas automáticas optimizan hacia el objetivo equivocado.',
        aprendes: ['Distinguir intención de búsqueda de interés.', 'Entender cómo aprende una puja automática.', 'Leer los términos de búsqueda reales.', 'Evitar contar conversiones dos veces.'],
        regla: 'Una sola fuente de conversiones por cuenta.',
        encaja: 'Continúa lo aprendido en Seguimiento y datos (Nivel 2).',
    },
    {
        nivel: 5, slug: 'tiktok-ads', modulo: 'TikTok Ads',
        title: 'TikTok Ads: publicidad que primero tiene que ser contenido',
        summary: 'Formato vertical, creatividad nativa y públicos en descubrimiento: qué cambia en TikTok y cuándo tiene sentido para una pyme.',
        tags: ['TikTok Ads', 'Video', 'Creatividad', 'Descubrimiento'], readTime: 3, estado: 'proximamente',
        que: 'Cómo funciona la publicidad en TikTok: estructura de campañas, la importancia del contenido nativo y la medición de resultados en una plataforma de descubrimiento.',
        porque: 'TikTok puede dar alcance enorme a bajo costo, pero un anuncio que parece anuncio se salta en un segundo. Saber cuándo encaja evita gastar en el canal equivocado.',
        aprendes: ['Reconocer qué negocios encajan en TikTok.', 'Entender el peso de la creatividad en el resultado.', 'Comparar su medición con la de Meta y Google.', 'Plantear pruebas pequeñas antes de escalar.'],
        regla: 'Probar en pequeño, medir y solo después escalar.',
        encaja: 'Completa los canales del Nivel 5 antes de comparar resultados en Métricas.',
    },
    {
        nivel: 5, slug: 'metricas-cpc-cpa-cac', modulo: 'Ad Metrics (CPC, CPA, CAC)',
        title: 'Métricas publicitarias: CPC, CPA y CAC sin confundirlas',
        summary: 'Cuánto cuesta un clic, una venta y un cliente no es lo mismo. Cómo leer las tres métricas juntas para decidir dónde invertir el siguiente peso.',
        tags: ['CPC', 'CPA', 'CAC', 'ROAS', 'Rentabilidad'], readTime: 4, estado: 'proximamente',
        que: 'Las métricas que traducen la publicidad a dinero: costo por clic, costo por adquisición, costo de adquisición de cliente y retorno sobre la inversión publicitaria, y cómo se relacionan.',
        porque: 'Un clic barato que no vende es caro. Sin métricas comparables entre plataformas, las decisiones de presupuesto se toman por intuición.',
        aprendes: ['Distinguir costo por clic, por venta y por cliente.', 'Calcular el CAC combinado de todos los canales.', 'Relacionar CAC con el margen del producto.', 'Comparar plataformas con el mismo criterio.'],
        regla: 'La métrica que manda es la que termina en la caja.',
        encaja: 'Cierra el Nivel 5 y reúne lo medido en todos los canales.',
    },
    {
        nivel: 5, slug: 'monetizacion-adsense', modulo: 'Google AdSense Monetization', published: '2026-12-13',
        title: 'Monetizar visitas con AdSense: del sitio aprobado al primer pago',
        summary: 'Google Ads es pagar para anunciarte; AdSense es cobrar por mostrar anuncios. Qué necesita un sitio para ser aprobado y qué cambia al cobrar desde España, Suiza, Estados Unidos o México.',
        tags: ['AdSense', 'Monetización', 'Consentimiento', 'ads.txt', 'Impuestos'], readTime: 5, estado: 'guia',
        que: 'La ruta completa para monetizar un sitio propio con AdSense: requisitos del dominio, indexación previa, alta de la cuenta, verificación del sitio, anuncios automáticos frente a bloques manuales, consentimiento de cookies por región y la configuración fiscal y de pagos por país.',
        porque: 'Un sitio con tráfico puede pagar su propio mantenimiento. Pero una solicitud rechazada, un aviso de consentimiento incorrecto o un dato fiscal mal puesto retrasan meses el primer pago o lo bloquean.',
        aprendes: ['Distinguir AdSense de Google Ads.', 'Preparar un sitio para que lo aprueben a la primera.', 'Elegir entre anuncios automáticos y bloques manuales.', 'Cumplir el consentimiento y la fiscalidad de cada país.'],
        regla: 'Primero un sitio indexado y legalmente en regla; después, los anuncios.',
        encaja: 'Se apoya en Registros DNS (Nivel 1) y Search Console (Nivel 2).',
    },
    {
        nivel: 5, slug: 'calendario-de-contenidos', modulo: 'Content Calendar Dashboard', published: '2026-12-13',
        title: 'El calendario de contenidos: planificar publicaciones sin perder cambios',
        summary: 'Un panel compartido donde el equipo planifica y registra cada publicación. Qué se guarda solo, qué necesita un clic y cómo comprobar que nada se perdió.',
        tags: ['Contenido', 'Calendario', 'Redes sociales', 'Equipo', 'Copias'], readTime: 3, estado: 'guia',
        que: 'El uso diario del calendario de contenidos de Lameyer: el plan con su estado y sus multiplicadores, el registro de publicaciones, cómo comprobar lo guardado y cómo se hacen y restauran las copias de seguridad.',
        porque: 'La publicidad funciona mejor con un ritmo constante de contenido. Si el equipo no confía en que el panel guarda bien, vuelve a las hojas sueltas y el plan se fragmenta.',
        aprendes: ['Saber qué cambios se guardan solos y cuáles no.', 'Registrar una publicación correctamente.', 'Verificar que un cambio quedó guardado.', 'Restaurar una versión anterior si algo sale mal.'],
        regla: 'Si no aparece un aviso rojo y el valor sigue tras recargar, está guardado.',
        encaja: 'Acompaña a las campañas del Nivel 5 y alimenta el recorte de video.',
    },
    {
        nivel: 5, slug: 'recortes-de-video-con-ia-local', modulo: 'Video-clipper', published: '2026-12-13',
        title: 'Recortes de video con IA local: el motor que corre en tu propio equipo',
        summary: 'Un recortador de video que usa un modelo de lenguaje local para elegir los mejores momentos. Qué instala el motor, qué cambia en el sistema y cómo comprobar que funciona.',
        tags: ['Video', 'IA local', 'Ollama', 'WSL', 'Contenido'], readTime: 4, estado: 'guia',
        que: 'La pieza de IA de la cadena de recorte de video: instalar un motor de modelos locales en Linux dentro de Windows, entender qué toca en el sistema, verificar la instalación con un primer modelo y una llamada a su API, y resolver los fallos habituales.',
        porque: 'Cortar clips a mano consume horas. Un modelo local los propone gratis y sin enviar el material a la nube, pero solo si se instala sabiendo lo que hace.',
        aprendes: ['Saber qué cambia en el sistema antes de instalar.', 'Verificar que el motor responde.', 'Llamar a un modelo local desde un programa.', 'Situar la IA dentro de la cadena de recorte.'],
        regla: 'Lee qué hace un instalador antes de ejecutarlo.',
        encaja: 'Usa el calendario de contenidos y conecta con IA local del Nivel 6.',
    },

    // --- NIVEL 6 · AGENTES E IA ---
    {
        nivel: 6, slug: 'conectividad-del-agente', modulo: 'AGENT Connectivity',
        title: 'Conectividad del agente: reglas claras y conexiones seguras',
        summary: 'Un agente, humano o de IA, necesita saber qué reglas aplican y con qué sistemas puede hablar. Cómo se diseña ese marco y cómo se conecta sin exponer secretos.',
        tags: ['Agentes', 'IA', 'Odoo', 'Stripe', 'Secretos'], readTime: 4, estado: 'guia',
        que: 'El documento de instrucciones que gobierna a los agentes y el mapa de conexiones que necesitan: servidor, ERP, pagos, sitio, copias de seguridad y monitorización, cada una con su prueba y su secreto bien guardado.',
        porque: 'Un agente sin reglas improvisa, y uno con demasiados permisos es un riesgo. Definir el marco y las conexiones antes de automatizar es lo que hace que la automatización sea confiable.',
        aprendes: ['Leer un archivo de instrucciones para agentes y aplicarlo.', 'Pedir tareas a una IA sin sacarla de las reglas.', 'Entender el mapa de conexiones y dónde vive cada secreto.', 'Probar cada conexión antes de darla por buena.'],
        regla: 'Todo cambio de negocio aterriza en la fuente única; el agente no inventa datos.',
        encaja: 'Primer módulo del Nivel 6; requiere Odoo (Nivel 3) y Scripts y Supabase (Nivel 4).',
    },
    {
        nivel: 6, slug: 'mantenimiento-del-agente', modulo: 'AGENT Maintenance',
        title: 'Mantenimiento del agente: rutinas que evitan sorpresas',
        summary: 'Software, secretos, copias de seguridad y accesos envejecen. Qué revisar cada día, semana, mes y año para que un sistema automatizado siga siendo confiable.',
        tags: ['Mantenimiento', 'Copias de seguridad', 'Rotación de secretos', 'Runbooks'], readTime: 4, estado: 'guia',
        que: 'Un calendario de mantenimiento para el agente y sus conexiones: señales diarias, revisiones semanales, actualizaciones y pruebas de restauración mensuales, y procedimientos ante incidentes.',
        porque: 'Un sistema diseñado para no fallar en silencio solo funciona si alguien lee sus señales. El mantenimiento convierte esas señales en una rutina con responsable y registro.',
        aprendes: ['Saber qué se degrada con el tiempo y cómo se nota.', 'Planificar revisiones con frecuencia y responsable.', 'Entender por qué una copia sin probar no es una copia.', 'Actuar con procedimientos ante un incidente.'],
        regla: 'Una señal que nadie lee es lo mismo que no tener señal.',
        encaja: 'Continúa Conectividad del agente y precede a IA local.',
    },
    {
        nivel: 6, slug: 'ia-local-sin-conexion', modulo: 'Local AI',
        title: 'IA local: un cerebro que funciona sin internet',
        summary: 'Modelos abiertos en tu propia máquina, sin cuotas ni suscripciones, como cerebro de un agente con límites de seguridad, y una primera red neuronal entrenada desde cero.',
        tags: ['IA local', 'LLM', 'Redes neuronales', 'Privacidad'], readTime: 4, estado: 'guia',
        que: 'Cómo ejecutar modelos de lenguaje abiertos sin conexión, convertirlos en el cerebro de un agente con controles de seguridad, y entender las redes neuronales entrenando una de forma manual y otra con una herramienta profesional.',
        porque: 'La IA en la nube cuesta por uso y envía datos fuera. Un modelo local es privado, predecible y gratuito de ejecutar; no es un modelo de frontera, pero basta para clasificar, extraer, redactar y buscar en tus propios documentos.',
        aprendes: ['Dimensionar una máquina para IA local.', 'Entender qué puede y qué no puede hacer un modelo pequeño.', 'Diseñar un agente con herramientas permitidas y registro de auditoría.', 'Comprender cómo aprende una red neuronal.'],
        regla: 'Lo que toca dinero o clientes sigue pasando por una persona.',
        encaja: 'Cierra el Nivel 6 y prepara el trabajo en equipo del Nivel 7. Los frenos de seguridad de los agentes están en Ciberseguridad · Nivel 3.',
    },

    // --- NIVEL 7 · EQUIPO Y ENTREGA ---
    {
        nivel: 7, slug: 'repositorios-colaborativos', modulo: 'Collaborative Repositories', published: '2026-12-13',
        title: 'Repositorios colaborativos: cambios acotados y peticiones claras a los agentes',
        summary: 'Muchas personas y agentes de IA en el mismo repositorio solo funcionan si cada cambio es pequeño y cada petición dice qué tocar y qué no. Commits acotados y prompts para colaborar.',
        tags: ['Git', 'Ramas', 'Agentes', 'Prompts', 'Revisión'], readTime: 5, estado: 'guia',
        que: 'Dos hábitos para trabajar en equipo. Primero, entregar cada petición como un cambio pequeño en su propia rama, con solo los archivos que necesita y una comprobación de alcance antes de guardarlo. Segundo, pedir trabajo a un agente de IA con un prompt de seis partes que produce ese mismo cambio acotado, en lugar de una reescritura.',
        porque: 'Un cambio que toca de más rompe el trabajo de otros y es imposible de revisar. Con agentes que escriben código en segundos, el riesgo se multiplica: sin límites claros reescriben lo que nadie pidió.',
        aprendes: ['Convertir una petición en un único cambio legible.', 'Comprobar el alcance antes de guardar.', 'Escribir prompts que producen cambios acotados.', 'Repartir una funcionalidad entre varias personas o agentes en paralelo.'],
        regla: 'Una tarea, una rama, un cambio que se puede revisar de un vistazo.',
        encaja: 'Se apoya en Desplegar desde la terminal (Nivel 4) y en las reglas de los agentes (Nivel 6).',
    },
    {
        nivel: 7, slug: 'estrategias-de-compilacion', modulo: 'Compiling Strategies', published: '2026-12-13',
        title: 'Estrategias de compilación: del código fuente a un programa que se puede entregar',
        summary: 'Compilado, interpretado, bytecode o transpilado: cada lenguaje da su método. Cómo elegir el tipo de build y hacer que compilar sea repetible y rápido.',
        tags: ['Compilación', 'Build', 'Optimización', 'Unreal', 'Enlazado'], readTime: 4, estado: 'guia',
        que: 'Los métodos de compilación y los pasos de cualquier build, con sus errores típicos: tipos de build, optimización, enlazado y recarga en caliente, velocidad de compilación, compilación cruzada y cómo se compila, cocina y empaqueta un proyecto de Unreal.',
        porque: 'Un build que solo sale bien en el equipo de una persona no es un build. Entender las etapas permite leer un error y saber en qué paso nació, y hacerlo repetible es la base de la entrega continua.',
        aprendes: ['Reconocer el método de compilación de cada lenguaje.', 'Elegir build de depuración u optimizado según la tarea.', 'Ubicar un error en el paso correcto.', 'Acelerar builds con compilación incremental y caché.'],
        regla: 'Un build lo ejecuta un script, nunca una persona de memoria.',
        encaja: 'Primera pieza de la cadena: la usan Estrategias de pruebas y CI/CD.',
    },
    {
        nivel: 7, slug: 'estrategias-de-pruebas', modulo: 'Testing Strategies', published: '2026-12-13',
        title: 'Estrategias de pruebas: la pirámide que atrapa los errores antes que el cliente',
        summary: 'Muchas pruebas unitarias rápidas, menos de integración y unas pocas de extremo a extremo. Por qué una prueba debe dar siempre el mismo resultado y señalar una sola causa.',
        tags: ['Pruebas', 'Pirámide', 'Playwright', 'Lighthouse', 'Unreal'], readTime: 4, estado: 'guia',
        que: 'La pirámide de pruebas aplicada a sitios web y a proyectos de Unreal: pruebas unitarias, dobles de prueba, pruebas inestables y determinismo, cobertura y otros enfoques, pruebas de navegador y de rendimiento, y un plan de pruebas de una página.',
        porque: 'Un error encontrado minutos después del cambio cuesta un arreglo rápido; el mismo error encontrado por un cliente cuesta confianza. Las pruebas pagan su coste la primera semana.',
        aprendes: ['Escribir pruebas con la estructura preparar, actuar, comprobar.', 'Eliminar la inestabilidad de una prueba.', 'Probar un sitio en un navegador real.', 'Redactar un plan de pruebas para un proyecto.'],
        regla: 'Misma entrada, misma respuesta; cada fallo apunta a una sola causa.',
        encaja: 'Va entre Compilación y CI/CD, y da criterios a los tickets de Jira.',
    },
    {
        nivel: 7, slug: 'tickets-de-jira', modulo: 'Jira Tickets', published: '2026-12-13',
        title: 'Tickets de Jira: cada trabajo con un motivo, un dueño y un criterio que se puede probar',
        summary: 'Un buen ticket se entiende sin preguntar: título claro, razón, criterios de aceptación comprobables y un enlace a los cambios que lo cierran.',
        tags: ['Jira', 'Scrum', 'Kanban', 'Criterios de aceptación', 'Bugs'], readTime: 4, estado: 'guia',
        que: 'Cómo organizar el trabajo en Jira: tipos de incidencia y jerarquía, los campos que importan, criterios de aceptación en formato dado, cuando, entonces, reportes de errores con severidad, flujos Scrum y Kanban, estimación, búsquedas y automatizaciones.',
        porque: 'Sin tickets claros, el trabajo se discute dos veces y se entrega a medias. Un ticket bien escrito es también la mejor instrucción para un agente de IA.',
        aprendes: ['Escribir criterios de aceptación que se pueden probar.', 'Reportar un error que otra persona puede reproducir.', 'Elegir entre Scrum y Kanban.', 'Enlazar tickets con los cambios de código.'],
        regla: 'Si no se puede probar, todavía no es un criterio de aceptación.',
        encaja: 'Organiza el trabajo de todo el Nivel 7 y recibe el resultado del CI/CD.',
    },
    {
        nivel: 7, slug: 'introduccion-ci-cd', modulo: 'CI-CD Introduction', published: '2026-12-13',
        title: 'Introducción a CI/CD: que cada cambio se compile, pruebe y publique solo',
        summary: 'Una subida al repositorio dispara una cadena que compila, prueba, empaqueta y despliega, y se detiene en el primer paso rojo. Así el trabajo roto nunca llega a los usuarios.',
        tags: ['CI/CD', 'GitHub Actions', 'Despliegue', 'DORA', 'Rollback'], readTime: 4, estado: 'guia',
        que: 'Integración, entrega y despliegue continuos: las etapas de una cadena, un flujo de GitHub Actions que publica un sitio, secretos y entornos, un build de Unreal en un ejecutor propio, estrategias de despliegue y vuelta atrás, y las métricas DORA.',
        porque: 'Los despliegues manuales desde el portátil de una persona son la causa clásica del «en mi máquina funciona». Una cadena automática hace que publicar sea aburrido, que es exactamente lo que se busca.',
        aprendes: ['Distinguir integración, entrega y despliegue continuos.', 'Leer y escribir un flujo de trabajo de CI.', 'Guardar secretos de despliegue correctamente.', 'Medir la entrega con las métricas DORA.'],
        regla: 'El primer paso en rojo detiene la cadena.',
        encaja: 'Cierra el Nivel 7 reuniendo Compilación, Pruebas y Jira.',
    },

    // --- NIVEL 8 · MEDIOS AVANZADOS ---
    {
        nivel: 8, slug: 'animacion-blueprint', modulo: 'Animation Blueprint', published: '2026-12-13',
        title: 'Animation Blueprint: añadir movimientos a un personaje sin romper los demás',
        summary: 'Correr, apuntar, trepar o deslizarse en un mismo personaje. Cómo depurar un blueprint de animación con números y añadir cada movimiento demostrando que nada más cambió.',
        tags: ['Unreal Engine', 'Animación', 'Blueprints', 'Pruebas', 'Agentes'], readTime: 4, estado: 'guia',
        que: 'Un caso real de depuración y reconstrucción de un personaje de Unreal que combina varios conjuntos de animación: cada error con su síntoma, causa, arreglo y prueba, capas de animación solo para los brazos, una prueba de movimiento medida y buenas prácticas de guardado.',
        porque: 'En un personaje complejo, un cambio pequeño en un nodo puede hacer que deslice, se incline o gire sin motivo. Sin medición, los arreglos se convierten en nuevos errores.',
        aprendes: ['Localizar qué parte del blueprint empuja o gira al personaje.', 'Poner poses de arma solo en los brazos.', 'Medir un movimiento antes y después de un cambio.', 'Trabajar con un agente especializado en animación.'],
        regla: 'Cada movimiento nuevo se demuestra con números contra una base conocida.',
        encaja: 'Primer módulo del Nivel 8; se apoya en Estrategias de pruebas (Nivel 7).',
    },
    {
        nivel: 8, slug: 'interaccion-entre-personajes', modulo: 'NPC Interaction', published: '2026-12-13',
        title: 'Interacción entre personajes: peleas que se ven naturales',
        summary: 'Por qué unos golpes parecen reales y otros no: animaciones sincronizadas entre dos personajes, la elección de la clase base y una prueba de pelea medida.',
        tags: ['Unreal Engine', 'NPC', 'Animación sincronizada', 'Combate'], readTime: 4, estado: 'guia',
        que: 'Cómo funcionan las interacciones sincronizadas entre varios personajes, por qué una versión anterior no se veía bien, cómo se evaluó la clase base, la reconstrucción con una prueba de pelea medida y el plan para añadir más acciones.',
        porque: 'Un golpe que atraviesa al rival o un placaje a distancia rompen la ilusión del juego. Entender la sincronización evita meses de ajustes manuales.',
        aprendes: ['Entender las animaciones emparejadas entre personajes.', 'Evaluar una clase base antes de construir encima.', 'Medir distancias y tiempos de una interacción.', 'Planificar nuevas acciones sin romper las existentes.'],
        regla: 'Elige bien la base: todo lo que construyas encima hereda sus aciertos y sus fallos.',
        encaja: 'Continúa Animation Blueprint y usa la grabación de pruebas como evidencia.',
    },
    {
        nivel: 8, slug: 'grabacion-de-pruebas-obs', modulo: 'OBS Test Recording', published: '2026-12-13',
        title: 'Grabar cada prueba con OBS: evidencia en video sin pulsar un botón',
        summary: 'Cada prueba de juego empieza y termina una grabación automáticamente, en Windows o en Ubuntu, y el video queda archivado junto a sus resultados.',
        tags: ['OBS', 'WebSocket', 'Pruebas', 'Ubuntu', 'Automatización'], readTime: 3, estado: 'guia',
        que: 'Cómo conectar OBS con los scripts de prueba a través de su servidor WebSocket para que cada ejecución grabe su propio video, en Windows y en Ubuntu, con los mismos códigos de salida, carpetas y registro.',
        porque: 'Un número dice que algo falló; un video muestra cómo. Grabar a mano se olvida; automatizarlo da evidencia de cada prueba sin coste extra.',
        aprendes: ['Activar el control remoto de OBS de forma segura.', 'Entender el protocolo que usan los scripts.', 'Grabar automáticamente al inicio y al final de cada prueba.', 'Mantener el mismo flujo en Windows y en Linux.'],
        regla: 'Toda prueba deja evidencia, y la evidencia se archiva con la prueba.',
        encaja: 'Acompaña a los módulos de animación del Nivel 8.',
    },
];


var CIBER_POSTS = [
    // --- CIBERSEGURIDAD · NIVEL 1 · INFRAESTRUCTURA Y CONTINUIDAD ---
    {
        nivel: 1, slug: 'enlace-caido-diagnostico-por-capas', modulo: 'CCNA Link Down', published: '2026-12-13',
        title: 'La red está caída: diagnosticar un enlace por capas',
        summary: '«No hay red» no es un diagnóstico. Cómo encontrar la capa que falló, de la luz del puerto a la puerta de enlace, y qué descarta cada comprobación.',
        tags: ['Redes', 'CCNA', 'VLAN', 'Incidencias', 'Cisco'], readTime: 4, estado: 'guia',
        que: 'Un método de tres bloques para una incidencia de enlace caído, alineado con CCNA: luz, cable y puerto; interfaz y VLAN; dirección y respuesta de la puerta de enlace. Con diagramas de dónde muere el paquete, comprobaciones de solo lectura y un registro de incidencias.',
        porque: 'La disponibilidad es parte de la seguridad. Cambiar cosas al azar durante una caída alarga la incidencia y puede abrir huecos; un orden fijo encuentra la causa y deja constancia.',
        aprendes: ['Recorrer las capas en orden y saber qué descarta cada prueba.', 'Leer el estado de una interfaz y una VLAN.', 'Diagnosticar sin modificar la configuración.', 'Documentar una incidencia para que no se repita.'],
        regla: 'Primero se observa y se anota; después, y solo si hace falta, se cambia.',
        encaja: 'Primer módulo de Ciberseguridad; prepara la continuidad del equipo.',
    },
    {
        nivel: 1, slug: 'copias-de-seguridad-y-limpieza', modulo: 'PC Backup and Clean', published: '2026-12-13',
        title: 'Copias de seguridad y limpieza del equipo: borrar solo lo que ya está a salvo',
        summary: 'Una copia que nunca se ha restaurado no es una copia. La regla 3-2-1, qué se puede borrar sin romper un proyecto y una rutina mensual para el equipo de desarrollo.',
        tags: ['Copias de seguridad', '3-2-1', 'Restauración', 'Almacenamiento', 'Rutina'], readTime: 4, estado: 'guia',
        que: 'Copias y limpieza profesionales basadas en documentación oficial: la regla 3-2-1 y las pruebas de restauración, qué es seguro borrar (temporales, cachés, descargas), almacenamiento avanzado, memoria de la GPU, proyectos pesados como Unreal y cuidado del hardware.',
        porque: 'El ransomware, un disco que falla o un borrado equivocado acaban igual: sin datos. Las copias probadas son la última línea de defensa, y una limpieza sin método destruye justo lo que no tenía copia.',
        aprendes: ['Demostrar que una copia funciona antes de borrar nada.', 'Distinguir una caché de un archivo fuente.', 'Recuperar espacio sin romper un proyecto.', 'Mantener una rutina mensual con registro.'],
        regla: 'Nada se borra hasta que su copia se ha restaurado con éxito.',
        encaja: 'Cierra el Nivel 1 de Ciberseguridad y protege todo lo que construyes en Desarrollo.',
    },

    // --- CIBERSEGURIDAD · NIVEL 2 · IDENTIDAD Y ACCESO ---
    {
        nivel: 2, slug: 'inicio-de-sesion-social-y-rls', modulo: 'Social Login & RLS', published: '2026-12-13',
        title: 'Inicio de sesión social y reglas por fila: cada cliente ve solo lo suyo',
        summary: 'Google y Microsoft demuestran quién es el usuario; las reglas de acceso por fila deciden qué puede leer. Cómo encajan OAuth, PKCE y RLS en una plataforma.',
        tags: ['OAuth', 'PKCE', 'RLS', 'Supabase', 'MFA'], readTime: 5, estado: 'guia',
        que: 'El flujo OAuth/OIDC con PKCE, el registro de aplicaciones en Google y Microsoft, el contrato de autenticación del sitio y los patrones de seguridad a nivel de fila: perfiles, filas con dueño, roles y políticas que exigen un segundo factor. Más los ajustes avanzados: redirecciones, sesiones, MFA y CAPTCHA.',
        porque: 'Una política de acceso mal escrita puede mostrar los datos de un cliente a otro, y eso es una brecha aunque nadie haya «hackeado» nada. La base de datos debe negar por defecto.',
        aprendes: ['Explicar el flujo OAuth con PKCE.', 'Escribir políticas por fila con dueño y rol.', 'Exigir un segundo factor donde hace falta.', 'Probar las políticas antes de publicarlas.'],
        regla: 'Negar por defecto; cada permiso es una política escrita y probada.',
        encaja: 'Primer módulo del Nivel 2; parte de la base de usuarios de Desarrollo · Nivel 4.',
    },
    {
        nivel: 2, slug: 'autenticacion-paso-a-paso', modulo: 'Supabase Auth step by step', published: '2026-12-13',
        title: 'Autenticación paso a paso: solo los métodos permitidos y enlaces que no caducan antes de usarse',
        summary: 'Un caso real: enlaces de restablecimiento que llegaban caducados porque los escáneres de correo los abrían primero. Cómo se diseñó una autenticación cerrada y fiable.',
        tags: ['Autenticación', 'Restablecer contraseña', 'OTP', 'Redirecciones', 'Supabase'], readTime: 4, estado: 'guia',
        que: 'La configuración de un proyecto para que solo se pueda entrar con Google o con correo y contraseña: URL de retorno exacta, todo lo demás desactivado, una plantilla de restablecimiento que el sitio verifica por sí mismo, caducidad de los enlaces y cambio de contraseña que pide la actual.',
        porque: 'Cada método de acceso que queda activo sin usarse es una puerta. Y un enlace de seguridad que falla empuja al usuario a pedir ayuda por canales menos seguros.',
        aprendes: ['Reducir los métodos de acceso a los necesarios.', 'Fijar redirecciones exactas.', 'Diseñar enlaces que resisten a los escáneres de correo.', 'Pedir la contraseña actual antes de cambiarla.'],
        regla: 'Lo que no se usa, se apaga.',
        encaja: 'Continúa Inicio de sesión social y va de la mano de Correo de autenticación.',
    },
    {
        nivel: 2, slug: 'correo-de-autenticacion', modulo: 'SMTP, Passwords & Confirmations', published: '2026-12-13',
        title: 'Correo de autenticación: confirmaciones y cambios de contraseña seguros',
        summary: 'El correo es parte del sistema de acceso. Remitente propio con SPF, DKIM y DMARC, registros que no revelan si una cuenta existe y cuatro capas para cambiar una contraseña.',
        tags: ['SMTP', 'DKIM', 'DMARC', 'Contraseñas', 'Enumeración'], readTime: 4, estado: 'guia',
        que: 'Sustituir el correo de pruebas de la plataforma de autenticación por un remitente transaccional propio y autenticado, subir los límites de envío, escribir plantillas de confirmación que sobreviven a los escáneres, un registro que no permite adivinar cuentas y las reglas para cambiar contraseña o correo.',
        porque: 'Si el correo de confirmación acaba en spam, el usuario no entra; si el registro dice «este correo ya existe», un atacante obtiene una lista de clientes. Las dos cosas se resuelven en el diseño.',
        aprendes: ['Configurar un remitente autenticado para la plataforma.', 'Evitar la enumeración de cuentas en el registro.', 'Aplicar las cuatro capas de un cambio de contraseña.', 'Tratar los casos de recuperación y de cuentas solo con Google.'],
        regla: 'Ninguna respuesta del sistema revela si una cuenta existe.',
        encaja: 'Se apoya en Correo SMTP de Desarrollo · Nivel 1 y cierra el Nivel 2.',
    },

    // --- CIBERSEGURIDAD · NIVEL 3 · SECRETOS Y AGENTES SEGUROS ---
    {
        nivel: 3, slug: 'llaves-y-secretos', modulo: 'Keys and Secrets', published: '2026-12-13',
        title: 'Llaves y secretos: cada secreto en un solo lugar seguro',
        summary: 'Un secreto es como la llave de una casa: quien tiene una copia puede abrir, y no se distingue del original. Cómo clasificar, guardar, rotar y actuar ante una filtración.',
        tags: ['Secretos', 'Variables de entorno', 'Rotación', 'Git', 'Filtraciones'], readTime: 5, estado: 'guia',
        que: 'Un hábito aplicado a todas las plataformas: clasificar cada variable como pública, secreta o de configuración; guardar el secreto en un único almacén fuera de la carpeta sincronizada; entregarlo a los programas solo al ejecutarse; proteger Git contra fugas; y rotar con un procedimiento ante filtraciones. Incluye las reglas para agentes de IA.',
        porque: 'La mayoría de las brechas en pequeñas empresas empiezan con una llave en un repositorio, un chat o un PDF. Un solo error se copia en cada clon y cada copia de seguridad.',
        aprendes: ['Clasificar cada variable de un proyecto.', 'Guardar secretos fuera del código y de la nube sincronizada.', 'Bloquear secretos antes de que lleguen a Git.', 'Seguir un procedimiento claro ante una filtración.'],
        regla: 'El secreto vive en un solo lugar y los programas lo reciben al ejecutarse.',
        encaja: 'Base de todo el Nivel 3 y requisito de las conexiones del agente en Desarrollo · Nivel 6.',
    },
    {
        nivel: 3, slug: 'presupuesto-y-limites-del-agente', modulo: 'Agent Budget & Rate Limiting', published: '2026-12-13',
        title: 'Presupuesto y límites de tasa del agente: rechazar antes de gastar',
        summary: 'Un agente sin límites funciona en la demo y en producción quema la cuota del día en diez minutos. Cinco capas para que respete al servidor y cuente cada unidad.',
        tags: ['Rate limiting', 'Presupuesto', 'Tokens', 'Backoff', 'Agentes'], readTime: 4, estado: 'guia',
        que: 'Límites y presupuestos para agentes: la diferencia entre peticiones, unidades de cuota y tokens; cinco capas de protección, desde el cortacircuitos hasta los reintentos con espera aleatoria; cuentas de cuota reales y gestión de tokens de los modelos, con un caso probado sin conexión.',
        porque: 'Un bucle sin freno es un ataque contra tu propia cuenta: facturas inesperadas, bloqueos del proveedor y servicios caídos. Los límites son seguridad económica.',
        aprendes: ['Distinguir peticiones, cuotas y tokens.', 'Comprobar el presupuesto antes de cada llamada.', 'Obedecer las cabeceras de límite del servidor.', 'Reintentar sin empeorar la saturación.'],
        regla: 'Rechaza antes de gastar, obedece al servidor y cuenta todo.',
        encaja: 'Continúa Llaves y secretos y prepara las Barandillas del agente.',
    },
    {
        nivel: 3, slug: 'barandillas-del-agente', modulo: 'Agent Guardrails', published: '2026-12-13',
        title: 'Barandillas del agente: cinco frenos antes de cada acción',
        summary: 'Dinero, número de pasos, repeticiones y riesgo se comprueban antes de que el agente actúe. Las escrituras no se repiten y las acciones arriesgadas esperan a una persona.',
        tags: ['Agentes', 'Guardrails', 'Idempotencia', 'Aprobación humana', 'IA'], readTime: 4, estado: 'guia',
        que: 'Cinco frenos detrás de una única puerta por la que pasa cada llamada a una herramienta: presupuesto por ejecución, número máximo de pasos con aterrizaje suave, detector de bucles, herramientas idempotentes y una tabla de riesgo con aprobación humana.',
        porque: 'Un agente que repite un pago, borra datos o entra en un bucle no es un fallo de la IA, es un fallo de diseño. Los frenos convierten un sistema impredecible en uno auditable.',
        aprendes: ['Poner todas las acciones detrás de un solo control.', 'Detectar bucles y falta de progreso.', 'Hacer que un reintento nunca repita una escritura.', 'Decidir qué acciones necesitan aprobación humana.'],
        regla: 'Lo que toca dinero, clientes o datos espera un «sí» de una persona.',
        encaja: 'Cierra Ciberseguridad · Nivel 3 y protege a los agentes de Desarrollo · Nivel 6.',
    },
];
CIBER_POSTS.forEach(function (p) { p.cat = 'ciberseguridad'; });

// Instructivos en PDF de Meyer/Academy que resume cada artículo: nombre de archivo → [título, páginas].
// Se nombran en el artículo; el PDF se comparte dentro de la Academia (nunca se publica en el sitio).
var ACADEMIA_PDFS = {
    "Lameyer-Academy-L1-Programming-Languages.pdf": [
        "Programming Languages",
        9
    ],
    "Lameyer-Academy-L1-HTML-Debugging.pdf": [
        "HTML Debugging",
        6
    ],
    "Lameyer-Academy-L1-Unstyled-Page.pdf": [
        "Unstyled Page",
        8
    ],
    "Lameyer-Academy-L1-Deploy-Debugging.pdf": [
        "Deploy Debugging",
        6
    ],
    "Lameyer-Academy-L1-Apex-DNS-Records.pdf": [
        "Apex DNS Records",
        7
    ],
    "Lameyer-Academy-L1-Cloudflare-Pages.pdf": [
        "Cloudflare Pages",
        7
    ],
    "Lameyer-Academy-L1-SMTP-Sending-Receiving.pdf": [
        "SMTP Sending Receiving",
        7
    ],
    "Lameyer-Academy-L1-SMTP-Cloudflare-Gmail.pdf": [
        "SMTP Cloudflare Gmail",
        8
    ],
    "Lameyer-Academy-L1-Stripe-Payment-Links.pdf": [
        "Stripe Payment Links",
        7
    ],
    "Lameyer-Academy-L1-Stripe-Four-Methods.pdf": [
        "Stripe Four Methods",
        10
    ],
    "Lameyer-Academy-L2-Search-Console-Sitemaps.pdf": [
        "Search Console Sitemaps",
        9
    ],
    "Lameyer-Academy-L2-Google-Tracking.pdf": [
        "Google Tracking",
        10
    ],
    "Lameyer-Academy-L2-Web-Traffic-Paid-vs-Organic.pdf": [
        "Web Traffic Paid vs Organic",
        9
    ],
    "Lameyer-Academy-L3-Odoo-Catalogue-Catalogo-Global.pdf": [
        "Odoo Catalogue Catalogo Global",
        7
    ],
    "Lameyer-Academy-L3-Odoo-Catalogue-Serializacion-Precios.pdf": [
        "Odoo Catalogue Serializacion Precios",
        6
    ],
    "Lameyer-Academy-L4-Shell-Scripts.pdf": [
        "Shell Scripts",
        9
    ],
    "Lameyer-Academy-L4-Supabase-S3-Bucket.pdf": [
        "Supabase S3 Bucket",
        11
    ],
    "Lameyer-Academy-L4-Supabase-Edge-Signup-R2.pdf": [
        "Supabase Edge Signup R2",
        8
    ],
    "Lameyer-Academy-L4-n8n-WhatsApp-Trigger-JSON.pdf": [
        "n8n WhatsApp Trigger JSON",
        9
    ],
    "Lameyer-Academy-L4-Citas-Connection.pdf": [
        "Citas Connection",
        9
    ],
    "Lameyer-Academy-L4-Deploy-from-Terminal.pdf": [
        "Deploy from Terminal",
        10
    ],
    "Lameyer-Academy-L4-Google-Analytics-API.pdf": [
        "Google Analytics API",
        9
    ],
    "Lameyer-Academy-L5-Google-AdSense-Monetization.pdf": [
        "Google AdSense Monetization",
        16
    ],
    "Lameyer-Academy-L5-Content-Calendar-Dashboard.pdf": [
        "Content Calendar Dashboard",
        6
    ],
    "Lameyer-Academy-L5-Video-Clipper-Ollama-WSL.pdf": [
        "Video Clipper Ollama WSL",
        7
    ],
    "Lameyer-Academy-L6-Working-with-AGENT-md.pdf": [
        "Working with AGENT.md",
        9
    ],
    "Lameyer-Academy-L6-AGENT-Connections-Setup.pdf": [
        "AGENT Connections Setup",
        13
    ],
    "Lameyer-Academy-L6-AGENT-Maintenance.pdf": [
        "AGENT Maintenance",
        9
    ],
    "Lameyer-Academy-L6-Local-AI-Offline-Brain.pdf": [
        "Local AI Offline Brain",
        13
    ],
    "Lameyer-Academy-L7-Scoped-Commits.pdf": [
        "Scoped Commits",
        9
    ],
    "Lameyer-Academy-L7-Prompting-for-Collaboration.pdf": [
        "Prompting for Collaboration",
        9
    ],
    "Lameyer-Academy-L10-Compiling-Strategies.pdf": [
        "Compiling Strategies",
        5
    ],
    "Lameyer-Academy-L10-Testing-Strategies.pdf": [
        "Testing Strategies",
        6
    ],
    "Lameyer-Academy-L10-Jira-Tickets.pdf": [
        "Jira Tickets",
        5
    ],
    "Lameyer-Academy-L10-CI-CD-Introduction.pdf": [
        "CI/CD Introduction",
        6
    ],
    "Lameyer-Academy-L9-Animation-Blueprint.pdf": [
        "Animation Blueprint",
        10
    ],
    "Lameyer-Academy-L9-NPC-Interaction.pdf": [
        "NPC Interaction",
        9
    ],
    "Lameyer-Academy-L9-OBS-Test-Recording.pdf": [
        "OBS Test Recording",
        5
    ],
    "Lameyer-Academy-L9-OBS-Ubuntu-26.04-WebSocket.pdf": [
        "OBS Ubuntu 26.04 WebSocket",
        12
    ],
    "Lameyer-Academy-L7-CCNA-Link-Down.pdf": [
        "CCNA Link Down",
        10
    ],
    "Lameyer-Academy-L7-PC-Backup-and-Clean.pdf": [
        "PC Backup and Clean",
        12
    ],
    "Lameyer-Academy-L4-Supabase-Social-Login-RLS.pdf": [
        "Supabase Social Login RLS",
        10
    ],
    "Lameyer-Academy-L4-Supabase-Auth-Step-by-Step.pdf": [
        "Supabase Auth Step by Step",
        7
    ],
    "Lameyer-Academy-L4-SMTP-Passwords-Confirmations.pdf": [
        "SMTP Passwords Confirmations",
        6
    ],
    "Lameyer-Academy-L6-Keys-and-Secrets.pdf": [
        "Keys and Secrets",
        18
    ],
    "Lameyer-Academy-L6-Agent-Budget-Rate-Limiting.pdf": [
        "Agent Budget Rate Limiting",
        8
    ],
    "Lameyer-Academy-L9-Agent-Guardrails.pdf": [
        "Agent Guardrails",
        9
    ]
};
var MODULO_PDFS = {
    "lenguajes-de-programacion": [
        "Lameyer-Academy-L1-Programming-Languages.pdf"
    ],
    "depuracion-html": [
        "Lameyer-Academy-L1-HTML-Debugging.pdf",
        "Lameyer-Academy-L1-Unstyled-Page.pdf",
        "Lameyer-Academy-L1-Deploy-Debugging.pdf"
    ],
    "registros-dns-apex": [
        "Lameyer-Academy-L1-Apex-DNS-Records.pdf"
    ],
    "despliegue-cloudflare-pages": [
        "Lameyer-Academy-L1-Cloudflare-Pages.pdf"
    ],
    "correo-smtp-envio-recepcion": [
        "Lameyer-Academy-L1-SMTP-Sending-Receiving.pdf",
        "Lameyer-Academy-L1-SMTP-Cloudflare-Gmail.pdf"
    ],
    "pagos-stripe": [
        "Lameyer-Academy-L1-Stripe-Payment-Links.pdf",
        "Lameyer-Academy-L1-Stripe-Four-Methods.pdf"
    ],
    "search-console-sitemaps": [
        "Lameyer-Academy-L2-Search-Console-Sitemaps.pdf"
    ],
    "seguimiento-y-datos": [
        "Lameyer-Academy-L2-Google-Tracking.pdf"
    ],
    "trafico-pagado-vs-organico": [
        "Lameyer-Academy-L2-Web-Traffic-Paid-vs-Organic.pdf"
    ],
    "odoo-catalogo": [
        "Lameyer-Academy-L3-Odoo-Catalogue-Catalogo-Global.pdf",
        "Lameyer-Academy-L3-Odoo-Catalogue-Serializacion-Precios.pdf"
    ],
    "scripts-de-shell": [
        "Lameyer-Academy-L4-Shell-Scripts.pdf"
    ],
    "supabase-usuarios-y-archivos": [
        "Lameyer-Academy-L4-Supabase-S3-Bucket.pdf",
        "Lameyer-Academy-L4-Supabase-Edge-Signup-R2.pdf"
    ],
    "n8n-whatsapp": [
        "Lameyer-Academy-L4-n8n-WhatsApp-Trigger-JSON.pdf"
    ],
    "conexion-de-reservas": [
        "Lameyer-Academy-L4-Citas-Connection.pdf"
    ],
    "despliegue-desde-la-terminal": [
        "Lameyer-Academy-L4-Deploy-from-Terminal.pdf"
    ],
    "api-de-google-analytics": [
        "Lameyer-Academy-L4-Google-Analytics-API.pdf"
    ],
    "monetizacion-adsense": [
        "Lameyer-Academy-L5-Google-AdSense-Monetization.pdf"
    ],
    "calendario-de-contenidos": [
        "Lameyer-Academy-L5-Content-Calendar-Dashboard.pdf"
    ],
    "recortes-de-video-con-ia-local": [
        "Lameyer-Academy-L5-Video-Clipper-Ollama-WSL.pdf"
    ],
    "conectividad-del-agente": [
        "Lameyer-Academy-L6-Working-with-AGENT-md.pdf",
        "Lameyer-Academy-L6-AGENT-Connections-Setup.pdf"
    ],
    "mantenimiento-del-agente": [
        "Lameyer-Academy-L6-AGENT-Maintenance.pdf"
    ],
    "ia-local-sin-conexion": [
        "Lameyer-Academy-L6-Local-AI-Offline-Brain.pdf"
    ],
    "repositorios-colaborativos": [
        "Lameyer-Academy-L7-Scoped-Commits.pdf",
        "Lameyer-Academy-L7-Prompting-for-Collaboration.pdf"
    ],
    "estrategias-de-compilacion": [
        "Lameyer-Academy-L10-Compiling-Strategies.pdf"
    ],
    "estrategias-de-pruebas": [
        "Lameyer-Academy-L10-Testing-Strategies.pdf"
    ],
    "tickets-de-jira": [
        "Lameyer-Academy-L10-Jira-Tickets.pdf"
    ],
    "introduccion-ci-cd": [
        "Lameyer-Academy-L10-CI-CD-Introduction.pdf"
    ],
    "animacion-blueprint": [
        "Lameyer-Academy-L9-Animation-Blueprint.pdf"
    ],
    "interaccion-entre-personajes": [
        "Lameyer-Academy-L9-NPC-Interaction.pdf"
    ],
    "grabacion-de-pruebas-obs": [
        "Lameyer-Academy-L9-OBS-Test-Recording.pdf",
        "Lameyer-Academy-L9-OBS-Ubuntu-26.04-WebSocket.pdf"
    ],
    "enlace-caido-diagnostico-por-capas": [
        "Lameyer-Academy-L7-CCNA-Link-Down.pdf"
    ],
    "copias-de-seguridad-y-limpieza": [
        "Lameyer-Academy-L7-PC-Backup-and-Clean.pdf"
    ],
    "inicio-de-sesion-social-y-rls": [
        "Lameyer-Academy-L4-Supabase-Social-Login-RLS.pdf"
    ],
    "autenticacion-paso-a-paso": [
        "Lameyer-Academy-L4-Supabase-Auth-Step-by-Step.pdf"
    ],
    "correo-de-autenticacion": [
        "Lameyer-Academy-L4-SMTP-Passwords-Confirmations.pdf"
    ],
    "llaves-y-secretos": [
        "Lameyer-Academy-L6-Keys-and-Secrets.pdf"
    ],
    "presupuesto-y-limites-del-agente": [
        "Lameyer-Academy-L6-Agent-Budget-Rate-Limiting.pdf"
    ],
    "barandillas-del-agente": [
        "Lameyer-Academy-L9-Agent-Guardrails.pdf"
    ]
};

// Las dos categorías de la Academia en el blog. `indice` es la página que lista sus niveles (?nivel=N filtra uno).
var ACADEMIA_CATS = {
    desarrollo: { id: 'desarrollo', nombre: 'Desarrollo', base: '/blog/desarrollo/', indice: '/blog/desarrollo/', niveles: NIVELES, posts: DESARROLLO_POSTS },
    ciberseguridad: { id: 'ciberseguridad', nombre: 'Ciberseguridad', base: '/blog/ciberseguridad/', indice: '/blog/ciberseguridad/niveles/', niveles: CIBER_NIVELES, posts: CIBER_POSTS },
};
DESARROLLO_POSTS.forEach(function (p) { p.cat = 'desarrollo'; });
DESARROLLO_INTRO.cat = 'desarrollo';
[DESARROLLO_POSTS, CIBER_POSTS].forEach(function (l) { l.forEach(function (p) {
    p.published = p.published || '2026-11-15';
    p.pdfs = (MODULO_PDFS[p.slug] || []).map(function (f) { return { archivo: f, titulo: ACADEMIA_PDFS[f][0], paginas: ACADEMIA_PDFS[f][1] }; });
}); });
var nivelById = function (n, cat) { return ACADEMIA_CATS[cat || 'desarrollo'].niveles.find(function (x) { return x.n === n; }); };
var desarrolloPath = function (p) {
    if (p.nivel === 0) return '/blog/desarrollo/introduccion/' + p.slug + '/';
    return ACADEMIA_CATS[p.cat].base + nivelById(p.nivel, p.cat).id + '/' + p.slug + '/';
};
DESARROLLO_INTRO.path = desarrolloPath(DESARROLLO_INTRO);
DESARROLLO_POSTS.forEach(function (p) { p.path = desarrolloPath(p); });
CIBER_POSTS.forEach(function (p) { p.path = desarrolloPath(p); });
