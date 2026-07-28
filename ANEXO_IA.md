# Anexo: Interacción con la IA

**Herramienta utilizada:** Claude (Anthropic), a través de Claude Code.

A continuación se transcribe la interacción real que tuve con la IA para desarrollar el backend
y conectar el formulario interactivo de la página de Fórmula 1, incluyendo las preguntas guía
sugeridas por la consigna del trabajo.

---

**Yo:** Necesito armar una página personal sobre Fórmula 1 con introducción, galería de imágenes,
un formulario interactivo de comentarios y un backend en Node.js que guarde los datos del
formulario y los muestre en la misma página, para desplegar en Glitch, Replit o Render.

**IA:** Antes de escribir código, conviene definir el tema exacto y la plataforma de despliegue,
porque eso condiciona el estilo visual y las instrucciones de publicación. A partir de tu
respuesta (Fórmula 1 / Render), la IA armó:

- Un `server.js` con Express que expone dos rutas: `GET /api/comentarios` (devuelve la lista
  actual) y `POST /api/comentarios` (agrega un comentario nuevo), guardando todo en un arreglo
  en memoria del lado del servidor.
- Un `index.html` con las secciones de introducción, galería y formulario.
- Un `script.js` en el frontend que usa `fetch` para pedir los comentarios al cargar la página y
  para enviar el formulario sin recargarla.

**Yo:** ¿Cómo puedo crear un formulario que guarde comentarios en el backend con Node.js?

**IA:** La forma más simple para un proyecto chico es un array en memoria dentro de `server.js`
(no hace falta una base de datos para este alcance). El formulario del frontend, en vez de hacer
un `submit` tradicional, intercepta el evento con `event.preventDefault()` y envía los datos como
JSON mediante `fetch` a una ruta `POST /api/comentarios`. El servidor valida que `nombre` y
`texto` no estén vacíos, arma un objeto con la fecha, lo agrega al array y responde con el
comentario creado.

**Yo:** ¿Cómo muestro los comentarios almacenados en la misma página usando JavaScript?

**IA:** Después de guardar el comentario, el frontend vuelve a pedir la lista completa con un
`GET /api/comentarios` y la "pinta" en el DOM generando un `<div>` por cada comentario dentro de
un contenedor (`#lista-comentarios`), usando `textContent`/`escapeHtml` para evitar que el texto
ingresado se interprete como HTML.

**Yo:** ¿Qué pasa si el servidor se reinicia? ¿Se pierden los comentarios?

**IA:** Sí, porque se guardan en una variable en memoria (un array), no en un archivo ni en una
base de datos. Para el alcance de este trabajo práctico está bien, ya que la consigna pide que los
datos "puedan almacenarse temporalmente". Si más adelante se quisiera persistencia real, se podría
guardar en un archivo JSON o en una base de datos como SQLite o MongoDB.

**Yo:** ¿Puede el código correr igual en Glitch, Replit o Render?

**IA:** Sí, porque es un proyecto Node.js/Express estándar que lee el puerto desde
`process.env.PORT`, que es como las tres plataformas exponen la aplicación al exterior. Lo único
que cambia entre plataformas es la forma de importar el proyecto y el comando de arranque
(`npm start`), no el código en sí.

---

## Reflexión sobre la utilidad de la interacción

La conversación con la IA fue útil y pude implementar el código sugerido sin cambios mayores. Lo
más valioso fue la explicación de **por qué** convenía separar la validación en dos capas (en el
navegador, con JavaScript, para dar feedback inmediato al usuario; y en el servidor, con Express,
para no depender solo del cliente) y la sugerencia de escapar el texto de los comentarios antes de
insertarlos en el DOM, algo que no había considerado y que evita que un comentario con etiquetas
HTML rompa el diseño de la página.

Los ajustes que hice sobre el código sugerido fueron menores:

- Limité la longitud de nombre y comentario (`.slice(0, 50)` y `.slice(0, 300)`) para evitar
  comentarios excesivamente largos.
- Adapté los colores y textos del CSS y el HTML a la temática de Fórmula 1 elegida.
- Agregué un comentario inicial de bienvenida en el array del servidor para que la sección de
  comentarios no se vea vacía la primera vez que alguien entra a la página.

En general, la IA fue útil principalmente para estructurar rápido la comunicación entre frontend
y backend (rutas, formato de los datos JSON, manejo de errores) y para explicar decisiones de
diseño que de otra forma hubiera tenido que investigar por separado.
