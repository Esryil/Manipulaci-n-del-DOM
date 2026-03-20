// 1) Selección de elementos (herramientas DOM)
const titulo=document.querySelector("#titulo");
const nota=document.querySelector("#nota");
const texto=document.querySelector(".nota__texto");
const idInterno=document.querySelector("#idInterno");
const imgNota=document.querySelector("#imgNota");
const btnCambiarTitulo=document.querySelector("#btnCambiarTitulo");
const btnToggleDestacado=document.querySelector("#btnToggleDestacado");
const btnCambiarImagen=document.querySelector("#btnCambiarImagen");

// 2) Leer contenido y atributos
idInterno.textContent = nota.dataset.id;// lee data-id
console.log("Título actual:",titulo.textContent);
console.log("Clase actual nota:",nota.className);

// 3) Actualizar contenido
btnCambiarTitulo.addEventListener("click", () => {
  titulo.textContent="Panel de Noticias (Actualizado)";
});

// 4) Actualizar características (clases/atributos/estilos)
btnToggleDestacado.addEventListener("click", () => {
  nota.classList.toggle("destacada");
});

// 5) Cambiar atributo src (ejemplo real)
btnCambiarImagen.addEventListener("click", () => {
  const nueva="https://upload.wikimedia.org/wikipedia/commons/4/43/The_Earth_seen_from_Apollo_17_with_transparent_background.png";
  imgNota.setAttribute("src",nueva);
  texto.textContent="La imagen y el texto fueron actualizados desde el DOM.";
});

const formAdd=document.querySelector("#formAdd");
const inpTitulo=document.querySelector("#inpTitulo");
const inpTag=document.querySelector("#inpTag");
const lista=document.querySelector("#lista");

// Crear elemento de lista (agregar nodos)
function crearItem(titulo, tag) {
  const li=document.createElement("li");
  li.className="item";
  li.innerHTML=`
    <div>
      <strong class="item__title"></strong>
      <div class="item__meta">
        <span class="pill"></span>
        <span class="muted"></span>
      </div>
    </div>
    <div class="actions">
      <button data-action="toggle">Destacar</button>
      <button data-action="delete">Eliminar</button>
    </div>
  `;

  li.querySelector(".item__title").textContent=titulo;
  li.querySelector(".pill").textContent=tag;
  li.querySelector(".muted").textContent=`Creado: ${new Date().toLocaleString()}`;

  return li;
}

// Evento submit (agregar)
formAdd.addEventListener("submit", (e) => {
  e.preventDefault();

  const tituloVal=inpTitulo.value.trim();
  const tagVal=inpTag.value.trim();

  if (!tituloVal||!tagVal) return;

  const item=crearItem(tituloVal, tagVal);
  lista.prepend(item); // agrega al inicio

  // Si hay una búsqueda activa, aplicamos el filtro al nuevo item de inmediato
  filtrarItems();

  formAdd.reset();
  inpTitulo.focus();
});

// Delegación de eventos (eliminar y toggle sin agregar listeners por item)
lista.addEventListener("click", (e) => {
  const btn=e.target.closest("button");
  if (!btn) return;

  const li=e.target.closest(".item");
  const action=btn.dataset.action;

  if (action==="delete") {
    li.remove(); // eliminar nodo
    actualizarContador(); // recontamos al eliminar
  }

  if (action==="toggle") {
    li.classList.toggle("destacada");
  }
});

// ── 6) Búsqueda local ─────────────────────────────────────────────────────────
// Seleccionamos el input y el contador de resultados
const inpBuscar   = document.querySelector("#inpBuscar");
const searchCount = document.querySelector("#searchCount");

// Actualiza el texto "X de Y resultados" y el mensaje de lista vacía
function actualizarContador() {
  const todos    = lista.querySelectorAll(".item");
  const visibles = lista.querySelectorAll(".item:not(.hidden)");

  // Si no hay items en la lista, ocultamos el contador
  if (todos.length === 0) {
    searchCount.textContent = "";
    return;
  }

  const query = inpBuscar.value.trim();

  // Solo mostramos el contador cuando hay algo escrito
  if (query === "") {
    searchCount.textContent = "";
  } else {
    searchCount.textContent = `${visibles.length} de ${todos.length}`;
  }

  // Mensaje cuando el filtro no encuentra ningún resultado
  let emptyMsg = lista.querySelector(".empty-msg");
  if (visibles.length === 0 && query !== "") {
    if (!emptyMsg) {
      emptyMsg = document.createElement("li");
      emptyMsg.className = "empty-msg";
      emptyMsg.textContent = "No se encontraron notas con ese criterio.";
      lista.appendChild(emptyMsg);
    }
  } else {
    if (emptyMsg) emptyMsg.remove();
  }
}

// Lógica de filtrado: oculta/muestra items según la búsqueda
function filtrarItems() {
  // Normalizamos: minúsculas y sin espacios extremos
  // para comparar sin distinción de mayúsculas/minúsculas
  const query = inpBuscar.value.trim().toLowerCase();

  // Recorremos todos los items de la lista
  const items = lista.querySelectorAll(".item");

  items.forEach((li) => {
    // Leemos el título y la etiqueta (pill) de cada item
    const titulo = li.querySelector(".item__title").textContent.toLowerCase();
    const tag    = li.querySelector(".pill").textContent.toLowerCase();

    // Comprobamos si alguno de los dos contiene el texto buscado
    const coincide = titulo.includes(query) || tag.includes(query);

    // classList.toggle("hidden", condición):
    // agrega "hidden" si !coincide, la quita si coincide
    li.classList.toggle("hidden", !coincide);
  });

  actualizarContador();
}

// Escucha el evento "input": se dispara en cada tecla que el usuario presiona.
// Es preferible a "keyup" porque también reacciona a pegar texto (Ctrl+V)
// y a limpiar el campo con el botón ✕ del input type="search".
inpBuscar.addEventListener("input", filtrarItems);