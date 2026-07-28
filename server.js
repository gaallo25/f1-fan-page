const express = require("express");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

// Almacenamiento temporal en memoria (se reinicia si el servidor se reinicia)
let comentarios = [
  {
    nombre: "Escuderia F1",
    texto: "¡Bienvenido a la página de fans de la Fórmula 1! Dejá tu comentario más abajo.",
    fecha: new Date().toISOString(),
  },
];

// Obtener todos los comentarios
app.get("/api/comentarios", (req, res) => {
  res.json(comentarios);
});

// Agregar un nuevo comentario
app.post("/api/comentarios", (req, res) => {
  const { nombre, texto } = req.body;

  if (!nombre || !texto || !nombre.trim() || !texto.trim()) {
    return res.status(400).json({ error: "Nombre y comentario son obligatorios." });
  }

  const nuevoComentario = {
    nombre: nombre.trim().slice(0, 50),
    texto: texto.trim().slice(0, 300),
    fecha: new Date().toISOString(),
  };

  comentarios.unshift(nuevoComentario);
  res.status(201).json(nuevoComentario);
});

app.listen(PORT, () => {
  console.log(`Servidor de la página F1 corriendo en el puerto ${PORT}`);
});
