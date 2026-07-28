# Informe del Proyecto

**Tema elegido:** Fórmula 1.

Elegí este tema porque soy fanático del automovilismo y en particular de la Fórmula 1: la
combinación de tecnología de punta, estrategia de equipo y pilotos al límite es algo que sigo
carrera a carrera. Quise trasladar esa pasión a una página simple donde cualquier visitante pueda
leer una introducción al deporte, ver una pequeña galería de imágenes y dejar su propia opinión
sobre un piloto, equipo o Gran Premio.

## Tecnologías utilizadas

- **HTML5** para la estructura semántica de la página (secciones de introducción, galería,
  formulario y pie de página).
- **CSS3** para el diseño visual, con una paleta de colores inspirada en la Fórmula 1 (rojo,
  negro y blanco), tipografía clara y un diseño responsive con `grid` y `flexbox`.
- **JavaScript (frontend)** para manejar el envío del formulario sin recargar la página, usando
  `fetch` para comunicarse con el backend y actualizar la lista de comentarios en tiempo real.
- **Node.js + Express (backend)** para exponer una API REST (`GET /api/comentarios` y
  `POST /api/comentarios`) que guarda los comentarios en memoria y se los devuelve a la página.
- **Render / Glitch / Replit** como plataforma de despliegue (ver `README.md` para el detalle de
  cómo desplegar en cada una).

## Proceso de desarrollo

Primero armé la estructura HTML con las secciones pedidas (introducción, galería y sección
interactiva) y la fui estilando con CSS hasta lograr una identidad visual coherente con el tema.
Después implementé el formulario de comentarios en JavaScript puro, validando que el nombre y el
comentario no estén vacíos antes de enviarlos.

Para el backend, en vez de guardar los comentarios solo del lado del cliente, decidí construir una
API real en Node.js con Express, para practicar el manejo de rutas GET/POST y el intercambio de
datos en formato JSON entre el frontend y el servidor. Los comentarios se almacenan en un arreglo
en memoria del lado del servidor: cada vez que alguien comenta, el frontend hace un `POST` a
`/api/comentarios`, el servidor lo agrega a la lista, y luego el frontend vuelve a pedir la lista
completa con un `GET` y la renderiza dinámicamente en el DOM, sin recargar la página.

Para resolver dudas puntuales sobre cómo estructurar el backend y conectar el formulario con
Node.js, interactué con un asistente de IA (Claude, de Anthropic). El detalle completo de esa
interacción y mi reflexión sobre su utilidad están en el archivo `ANEXO_IA.md`.

## Dificultades y aprendizajes

El mayor desafío fue coordinar el estado entre frontend y backend: decidir qué se valida en el
cliente (JavaScript) y qué se valida en el servidor (Express), para que la aplicación no dependa
únicamente de la validación del navegador. También tuve que pensar cómo evitar que un comentario
vacío o malicioso (por ejemplo, con etiquetas HTML) se inserte directamente en la página, por lo
que agregué un escapado simple de texto en el frontend antes de mostrar cada comentario.
