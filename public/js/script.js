const form = document.getElementById("form-comentario");
const listaComentarios = document.getElementById("lista-comentarios");
const mensajeError = document.getElementById("mensaje-error");

function formatearFecha(isoString) {
  const fecha = new Date(isoString);
  return fecha.toLocaleString("es-AR", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function renderComentarios(comentarios) {
  listaComentarios.innerHTML = "";

  if (comentarios.length === 0) {
    listaComentarios.innerHTML = "<p>Todavía no hay comentarios. ¡Sé el primero!</p>";
    return;
  }

  comentarios.forEach((c) => {
    const div = document.createElement("div");
    div.className = "comentario";
    div.innerHTML = `
      <span class="autor">${escapeHtml(c.nombre)}</span>
      <span class="fecha">${formatearFecha(c.fecha)}</span>
      <p class="texto">${escapeHtml(c.texto)}</p>
    `;
    listaComentarios.appendChild(div);
  });
}

function escapeHtml(texto) {
  const div = document.createElement("div");
  div.textContent = texto;
  return div.innerHTML;
}

async function cargarComentarios() {
  try {
    const res = await fetch("/api/comentarios");
    const comentarios = await res.json();
    renderComentarios(comentarios);
  } catch (error) {
    listaComentarios.innerHTML = "<p>No se pudieron cargar los comentarios.</p>";
  }
}

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  mensajeError.hidden = true;

  const nombre = document.getElementById("nombre").value.trim();
  const texto = document.getElementById("texto").value.trim();

  if (!nombre || !texto) {
    mensajeError.textContent = "Por favor completá tu nombre y un comentario.";
    mensajeError.hidden = false;
    return;
  }

  try {
    const res = await fetch("/api/comentarios", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ nombre, texto }),
    });

    if (!res.ok) {
      const data = await res.json();
      throw new Error(data.error || "Error al enviar el comentario.");
    }

    form.reset();
    await cargarComentarios();
  } catch (error) {
    mensajeError.textContent = error.message;
    mensajeError.hidden = false;
  }
});

cargarComentarios();
