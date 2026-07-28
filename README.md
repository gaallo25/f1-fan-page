# Página F1 - Proyecto de Aplicación (Desarrollo Web)

Página personal sobre Fórmula 1 con introducción, galería de imágenes, formulario interactivo
de comentarios y backend en Node.js/Express que guarda y muestra los comentarios de forma dinámica.

## Estructura del proyecto

```
Proyecto finall/
├── server.js              # Backend Express (API de comentarios)
├── package.json
├── public/
│   ├── index.html          # Página principal (intro, galería, formulario)
│   ├── css/style.css       # Estilos con temática F1
│   ├── js/script.js        # Lógica del formulario y fetch al backend
│   └── img/                # Carpeta para tus propias fotos (opcional)
├── INFORME.md               # Informe corto del proyecto
└── ANEXO_IA.md               # Anexo con la conversación con la IA
```

## Cómo correrlo localmente

```bash
npm install
npm start
```

Luego abrí `http://localhost:3000` en el navegador.

## Cómo desplegarlo

El código es un proyecto Node.js/Express estándar, así que funciona igual en Render, Glitch o Replit.
La consigna del trabajo pide específicamente **Glitch o Replit**; dejo las tres opciones por si preferís usar Render.

### Opción A: Replit (recomendado por la consigna)
1. Entrá a https://replit.com/ y creá un "Repl" nuevo, tipo **Node.js**.
2. Subí todos los archivos de esta carpeta (o importá desde un repositorio de GitHub).
3. Replit detecta `package.json` y `server.js` automáticamente. Si te pide comando de ejecución, usá `npm start`.
4. Dale a "Run". Replit te da una URL pública (`https://<tu-repl>.repl.co`).

### Opción B: Glitch (recomendado por la consigna)
1. Entrá a https://glitch.com/ y elegí "New Project" → "Import from GitHub" (o "glitch-hello-node" y reemplazá los archivos).
2. Pegá el contenido de `server.js`, `package.json` y la carpeta `public/` en el editor de Glitch.
3. Glitch instala dependencias solo y levanta el servidor. Te da una URL pública automáticamente.

### Opción C: Render
1. Subí este proyecto a un repositorio de GitHub.
2. En https://render.com/ creá un **Web Service** nuevo apuntando a ese repositorio.
3. Configuración:
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
4. Render asigna la variable de entorno `PORT` automáticamente (el `server.js` ya la usa con `process.env.PORT`).
5. Al finalizar el deploy, Render te da una URL pública (`https://tu-app.onrender.com`).

## Notas

- Los comentarios se guardan en memoria (un array en `server.js`), tal como pide la consigna
  ("almacenarse temporalmente"). Si el servidor se reinicia, la lista vuelve al comentario inicial.
- Las imágenes de la galería son de ejemplo (picsum.photos). Se recomienda reemplazarlas por fotos
  propias relacionadas con la Fórmula 1 antes de la entrega final.
