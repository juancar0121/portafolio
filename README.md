# Portafolio Personal — Carlos [Apellido]

Portafolio web personal desarrollado con **HTML5, CSS3 y JavaScript puro** (sin frameworks), como proyecto del Segundo Parcial de la asignatura Desarrollo Web — Universidad Nacional "Siglo XX".

El diseño está inspirado en la interfaz de un editor de código: las secciones se navegan como si fueran pestañas de archivos abiertos (`inicio.html`, `sobre-mi.md`, `habilidades.json`, `proyectos.js`, `contacto.txt`), con numeración de líneas, breadcrumbs de ruta y una barra de estado al pie, igual que en VS Code.

## Demo

Abre `index.html` en cualquier navegador, o sirve la carpeta con un servidor local (recomendado para que las rutas relativas y fuentes carguen sin problemas):

```bash
# Opción 1: extensión Live Server de VS Code (clic derecho > Open with Live Server)

# Opción 2: servidor simple con Python
python3 -m http.server 8000
# luego abre http://localhost:8000
```

## Tecnologías utilizadas

- **HTML5** semántico (header, main, section, footer)
- **CSS3**: variables personalizadas (custom properties), Flexbox, diseño responsivo con media queries, modo claro/oscuro
- **JavaScript (ES6+)**: manipulación del DOM, `IntersectionObserver`, expresiones regulares, `localStorage`, eventos de formulario
- **Google Fonts**: JetBrains Mono (encabezados) e Inter (texto)

## Estructura del proyecto

```
apellido-nombre-proyecto/
├── index.html
├── README.md
├── .gitignore
├── css/
│   └── styles.css
├── js/
│   └── main.js
├── assets/
│   ├── images/
│   │   └── avatar-placeholder.svg
│   └── icons/
│       └── favicon.svg
├── docs/
│   ├── documentacion.pdf
│   ├── manual-usuario.md
│   └── manual-tecnico.md
└── scrum-kanban/
    └── kanban-board.md
```

## Funcionalidades

- Navegación por pestañas con resaltado automático de la sección activa al hacer scroll (`IntersectionObserver`)
- Modo oscuro / claro con preferencia guardada en `localStorage`
- Menú móvil tipo "drawer" para pantallas pequeñas
- Formulario de contacto con validación en tiempo real (nombre, correo con expresión regular, mensaje), con mensajes de error estilo "linter"
- Diseño 100% responsivo (móvil, tablet, escritorio)
- Accesibilidad: enlace para saltar al contenido, `aria-label`/`aria-live` en el formulario, foco visible por teclado, soporte para `prefers-reduced-motion`

## Personalización pendiente

Antes de entregar, reemplaza:

- `[Apellido]` en `index.html` (hero y footer) por tu apellido real
- Las tarjetas de la sección de proyectos por tus proyectos reales, con enlaces verdaderos a sus repositorios
- `assets/images/avatar-placeholder.svg` por una foto tuya si lo deseas
- Los enlaces `#` de GitHub/LinkedIn/correo por tus perfiles reales
- El destino del formulario de contacto (actualmente solo valida en el navegador; para que envíe correos de verdad puedes conectarlo a un servicio como Formspree)

## Autor

Carlos [Apellido] — Estudiante de Ingeniería Informática, Universidad Nacional "Siglo XX"
