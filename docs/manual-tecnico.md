# Manual Técnico

## Arquitectura general

Sitio estático de una sola página (`index.html`), sin frameworks ni dependencias externas más allá de Google Fonts. La navegación entre "secciones" es en realidad scroll suave dentro de la misma página (no hay rutas ni recarga de página).

```
index.html   → estructura semántica de las 5 secciones
css/styles.css → sistema de diseño completo (variables, layout, responsivo)
js/main.js   → toda la interactividad
```

## CSS — sistema de diseño

Las variables de color y tipografía están centralizadas en `:root` y se sobrescriben en `[data-theme="light"]` para el modo claro:

```css
:root {
  --bg-0: #14161c;
  --accent: #e8a23d;
  --font-display: "JetBrains Mono", monospace;
  --font-body: "Inter", sans-serif;
  /* ... */
}
[data-theme="light"] { --bg-0: #fafaf8; /* ... */ }
```

El layout usa principalmente **Flexbox** (con `flex-wrap` para las tarjetas de habilidades y proyectos, evitando depender de CSS Grid para máxima compatibilidad). Los puntos de quiebre (breakpoints) responsivos son:

- `560px` — la cuadrícula de datos personales pasa de 2 a más columnas (automático por `flex-wrap`)
- `640px` — el avatar pasa de estar arriba del texto a estar al costado
- `720px` — aparece el "gutter" decorativo de números de línea
- `820px` — aparece la barra de pestañas de escritorio (en lugar del menú móvil)

## JavaScript — funciones principales (`js/main.js`)

| Función | Responsabilidad |
|---|---|
| `initTabNavigation()` | Escucha clics en elementos `[data-target]` (pestañas y botones) y hace scroll suave a la sección correspondiente |
| `setActiveTab(id)` | Marca como activa la pestaña (de escritorio y del menú móvil) que corresponde a la sección visible |
| `initScrollSpy()` | Usa `IntersectionObserver` para detectar qué sección está en pantalla mientras el usuario hace scroll manualmente, y llama a `setActiveTab()` |
| `initThemeToggle()` | Cambia el atributo `data-theme` del `<body>` y guarda la preferencia en `localStorage` bajo la clave `portfolio-theme` |
| `initMobileDrawer()` | Abre/cierra el menú de pestañas en pantallas pequeñas |
| `initContactForm()` | Valida el formulario en el evento `submit` y limpia errores mientras el usuario escribe |
| `validateField()` | Función reutilizable que marca un campo como inválido y muestra el mensaje de error correspondiente |
| `initFooterYear()` | Actualiza el año del copyright automáticamente con `new Date().getFullYear()` |

### Validación del formulario

```js
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
```

- **Nombre:** mínimo 2 caracteres (después de quitar espacios)
- **Correo:** debe cumplir el patrón `texto@texto.texto` (mínimo 2 caracteres en el dominio)
- **Mensaje:** mínimo 10 caracteres

Actualmente el formulario **no envía datos a ningún servidor**: solo valida en el navegador y muestra un mensaje de éxito simulado. Para conectarlo a un envío real, las opciones más simples son:

1. Un servicio de formularios como [Formspree](https://formspree.io) (sin backend propio)
2. Un endpoint propio (PHP, Node/Express, etc.) que reciba los datos por `fetch()`

## Compatibilidad de navegadores

Probado visualmente en Chromium. Usa únicamente características con soporte amplio en navegadores modernos (2020+): variables CSS, Flexbox, `IntersectionObserver`, `localStorage`, arrow functions y plantillas de texto de ES6. No requiere transpilación ni *build step*.

## Limitaciones conocidas / mejoras futuras

- El formulario de contacto no envía correos reales (ver sección anterior)
- Las tarjetas de proyectos usan datos de ejemplo; deben reemplazarse por proyectos reales con sus enlaces
- No incluye pruebas automatizadas; las pruebas realizadas fueron manuales (ver `docs/documentacion.pdf`, sección de pruebas)
- Posible mejora futura: extraer los proyectos a un archivo JSON separado y renderizar las tarjetas dinámicamente con JavaScript
