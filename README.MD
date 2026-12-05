# Portafolio digital: Franklin Grisales Castrillón

Portafolio profesional de Franklin Grisales Castrillón, Diseñador Crossmedia y
Realizador Audiovisual. Momento Evaluativo de Aplicaciones móviles y web (UCC),
Ruta B: desarrollo a medida. **Versión 2**, rehecha desde cero tras la revisión
del docente.

- **Sitio publicado:** https://franklin-gc.netlify.app
- **Repositorio:** https://github.com/Frank-lin07/Portafolio_FGC
- **Diseño y Design System (Figma):** https://www.figma.com/design/Tx8rmeRJXL15LL96Dg6vW5/Portafolio_FGC?node-id=0-1&t=Gbws3d3WxrYF8r6U-1

### Versión 1 (evidencia del proceso)

La primera versión se calificó como básica y con poca personalidad, y se rehízo.
Se conserva como evidencia:

- Sitio: https://portafoliofgc.netlify.app
- Repositorio: https://github.com/Frank-lin07/FGC_portafolio
- Figma: https://www.figma.com/design/qSoP1aijzwWpbzeHirBcEX/FGC_Portafolio

## Concepto

La navegación como **inmersión**. El sitio nace en el agua, por mi trayectoria
como nadador, y cada página es una profundidad: Inicio 00 m, Proyectos 02 m,
Sobre mí 04 m, Contacto 06 m e Información legal 08 m. El distintivo visual son
las **ondas concéntricas**, como gotas cayendo en el agua, y una onda de audio
como guiño al trabajo sonoro.

## Páginas

| Página | Archivo | Contenido |
|---|---|---|
| Inicio | `index.html` | Entrada animada, manifiesto con retrato, 3 proyectos destacados, onda de audio y llamado a contacto |
| Proyectos | `proyectos.html` | 6 casos con Rol, Reto, Proceso y Resultado; episodio de Spotify; botón al documental; descarga de la app Spark Point |
| Sobre mí y contacto | `perfil.html` | Presentación, método, habilidades y formulario de contacto |
| Información legal | `legal.html` | Privacidad, términos de uso, seguridad y consentimiento |

## Tecnologías

- HTML5, CSS3 y JavaScript.
- Bootstrap 5.3 (CDN), solo para la cuadrícula y el responsive.
- Anime.js 3.2 para las animaciones.
- Google Fonts: Montserrat y Spectral.
- Netlify para la publicación y Netlify Forms para el formulario.

**Por qué esta ruta:** los tokens del Design System son variables CSS que
controlan todo el sitio. Bootstrap aporta la estructura; la identidad visual, los
componentes y los estados son propios y se cargan después para prevalecer.

## Estructura

```
├── index.html, proyectos.html, perfil.html, legal.html
├── css/
│   ├── tokens.css    Design tokens: color, tipografía, espaciado, bordes, movimiento
│   └── estilos.css   Componentes y estilos
├── js/main.js        Menú, animaciones y formulario
├── imgs/             Monograma FGC, ondas, retrato e imágenes de proyectos
└── descargas/        APK de Spark Point
```

## Design System y Atomic Design

Los tokens de `tokens.css` son las mismas variables de Figma.

| Nivel | Componentes |
|---|---|
| Átomos | Botón primario y secundario, chip de habilidad, gota del menú, monograma |
| Moléculas | Campo con etiqueta y con error, tarjeta de proyecto, caso de estudio, bloque de método, reproductor de episodio |
| Organismos | Cabecera, menú de inmersión, formulario de contacto, footer |
| Plantillas | Cabecera, contenido y footer compartidos por las páginas |
| Páginas | Inicio, Proyectos, Sobre mí y contacto, Información legal |

## Animaciones (Anime.js)

- Menú de inmersión: un círculo se expande desde la gota, aparecen anillos y los enlaces suben escalonados.
- Entrada del Inicio: cae una gota y las ondas revelan el nombre.
- Aparición escalonada del contenido al hacer scroll.
- Onda de audio con movimiento suave.
- Ondas del retrato que palpitan.
- Footer con gota que dispara ondas en ciclo.
- Ondas concéntricas decorativas que se pausan fuera de pantalla.
- Ondas que nacen al hacer clic o tocar la pantalla.
- Se respeta `prefers-reduced-motion`.

## Formulario de contacto

Valida nombre, correo y mensaje en el navegador y envía los datos a **Netlify
Forms**, con trampa anti robots (honeypot), estado de carga y mensajes de éxito
y error. Los mensajes quedan almacenados en el panel de Netlify.

## Accesibilidad y rendimiento

Enlace para saltar al contenido, foco visible, etiquetas en todos los campos,
texto alternativo en imágenes, mensajes anunciados a lectores de pantalla, menú
navegable con teclado (Esc lo cierra), imágenes con carga diferida y
reproductores externos que cargan solo al llegar a su sección.

## Contenido de terceros

El sitio incluye un reproductor de Spotify (episodio de muestra de Think
Culture) y un enlace a YouTube (documental El que Surte). Spotify puede usar
cookies según sus propias políticas, lo que se declara en la página de
Información legal.

## Spark Point (caso 06)

App móvil para Android hecha con Flutter. La APK se descarga desde la página
Proyectos. Repositorio de la app: https://github.com/Frank-lin07/sparkpoint

## Cómo ejecutarlo

Sitio estático: usar Live Server en VS Code. Las máscaras del monograma
necesitan un servidor, así que no abrir el HTML con doble clic. El formulario
solo envía en el sitio publicado.

## Pendientes

- Imagen real del caso 05 (El Telar de las Tradiciones).
- Video de los proyectos y audio sin conexión.
- Perfiles de Behance y LinkedIn.
- Aviso por correo de los mensajes del formulario (requiere plan de pago).
- Monograma con corte ondulado.