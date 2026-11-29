const FILAS_INICIALES = [
  ["♜", "♞", "♝", "♛", "♚", "♝", "♞", "♜"],
  ["♟", "♟", "♟", "♟", "♟", "♟", "♟", "♟"],
  ["", "", "", "", "", "", "", ""],
  ["", "", "", "", "", "", "", ""],
  ["", "", "", "", "", "", "", ""],
  ["", "", "", "", "", "", "", ""],
  ["♙", "♙", "♙", "♙", "♙", "♙", "♙", "♙"],
  ["♖", "♘", "♗", "♕", "♔", "♗", "♘", "♖"]
];

const MODOS = {
  principiante: "Principiante (profundidad 1)",
  tactico: "Táctico (profundidad 2)",
  avanzado: "Avanzado (profundidad 3)"
};

const tableroEl = document.getElementById("tablero");
const modoEl = document.getElementById("modo-actual");
const seleccionEl = document.getElementById("seleccion-actual");
const registroEl = document.getElementById("registro");
const btnReiniciar = document.getElementById("btn-reiniciar");

let casillaSeleccionada = null;

function leerModoDesdeUrl() {
  const params = new URLSearchParams(window.location.search);
  const clave = params.get("modo") || "tactico";
  return MODOS[clave] || MODOS.tactico;
}

function notacionCasilla(fila, col) {
  const columnas = ["a", "b", "c", "d", "e", "f", "g", "h"];
  return `${columnas[col]}${8 - fila}`;
}

function agregarLog(texto) {
  const item = document.createElement("li");
  item.textContent = texto;
  registroEl.prepend(item);
}

function renderTablero() {
  if (!tableroEl) return;
  tableroEl.innerHTML = "";

  for (let fila = 0; fila < 8; fila++) {
    for (let col = 0; col < 8; col++) {
      const btn = document.createElement("button");
      const esOscura = (fila + col) % 2 === 1;
      const coord = notacionCasilla(fila, col);
      const pieza = FILAS_INICIALES[fila][col];

      btn.type = "button";
      btn.className = `sq${esOscura ? " sq--dark" : ""}${casillaSeleccionada === coord ? " sq--selected" : ""}`;
      btn.textContent = pieza;
      btn.setAttribute("aria-label", `Casilla ${coord}${pieza ? `, pieza ${pieza}` : ""}`);

      btn.addEventListener("click", () => {
        casillaSeleccionada = casillaSeleccionada === coord ? null : coord;
        seleccionEl.textContent = `Casilla seleccionada: ${casillaSeleccionada || "ninguna"}`;
        if (casillaSeleccionada) {
          agregarLog(`Seleccionada ${casillaSeleccionada}${pieza ? ` (${pieza})` : ""}`);
        }
        renderTablero();
      });

      tableroEl.appendChild(btn);
    }
  }
}

if (modoEl) {
  modoEl.textContent = `Modo: ${leerModoDesdeUrl()}`;
}

if (btnReiniciar) {
  btnReiniciar.addEventListener("click", () => {
    casillaSeleccionada = null;
    seleccionEl.textContent = "Casilla seleccionada: ninguna";
    registroEl.innerHTML = "<li>Vista reiniciada en posición inicial.</li>";
    renderTablero();
  });
}

renderTablero();