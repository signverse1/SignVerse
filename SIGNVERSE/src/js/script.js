/* --- MENSAJES ALEATORIOS --- */

const mensajesCorrecto = [
  "¡Lo hiciste increíble!",
  "¡Bien hecho!",
  "¡Correctooo!",
  "¡Perfecto, así se hace!",
  "¡Eres un/a crack!",
  "¡Wooow, que pro!",
  "¡Te salió perfecto!",
  "¡Esooo, tú puedes!",
  "¡Cada vez más cerca del siguiente nivel!"
];

const mensajesIncorrecto = [
  "No pasa nada, inténtalo otra vez",
  "Casi casi, tú puedes!",
  "Tranqui, esa estaba difícil",
  "Esta vez fuiste nuv, pero la  proxima seras pro",
  "Equivocarse también es aprender",
  "Ay nooo, pero vamos por la siguiente",
  "Respira, tú puedes!",
  "Ups, casi lo logras",
  "Que nuv, inténtalo otra vez"
];


function mezclarElementos(padre) {
  if (!padre) return;
  const elementos = Array.from(padre.children);
  for (let i = elementos.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    padre.appendChild(elementos[j]);
    elementos.splice(j, 1);
  }
}

function mezclarOpcionesEnPregunta(pregunta) {
  if (!pregunta) return;
  const contOpciones = pregunta.querySelector("div");
  if (!contOpciones) return;
  const opciones = Array.from(contOpciones.children);
  for (let i = opciones.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    contOpciones.appendChild(opciones[j]);
  }
}

function mezclarTodasLasOpciones() {
  const preguntas = document.querySelectorAll("[class^='pregunta']");
  preguntas.forEach(mezclarOpcionesEnPregunta);
}

let _barraLlenado = null;
let _mascota = null;
let _burbuja = null;
let _burbujaTexto = null;
let _pantallaFinal = null;
let _btnReintentarTodo = null;
let _btnReintentarNivel = null;

function actualizarRefsUI() {
  _barraLlenado = document.querySelector(".barra-llenado");
  _mascota = document.querySelector(".mascota");
  _burbuja = document.querySelector(".burbuja-mensaje");
  _burbujaTexto = document.querySelector(".texto-burbuja");
  _pantallaFinal = document.getElementById("pantallaFinal");
  _btnReintentarTodo = document.getElementById("reintentarTodo");
  _btnReintentarNivel = document.getElementById("reintentarNivel");
}

document.addEventListener("DOMContentLoaded", () => {
  actualizarRefsUI();

  const inicio = document.querySelector(".inicio");
  const indice = document.querySelector(".indice");
  const interpretador = document.querySelector(".interpretador");
  const juego = document.querySelector(".juego");

  const btnIrIndice = document.getElementById("irIndice");
  const btnInterpretador = document.getElementById("interpretador");
  const btnJuego = document.getElementById("juegodeaprendizaje");
  const regresar = document.getElementById("regresarmenu");
  const regresar2 = document.getElementById("regresarmenu2");

  const navInicio = document.getElementById("nav_inicio");
  const navIndice = document.getElementById("nav_indice");
  const navInter = document.getElementById("nav_interpretador");
  const navJuego = document.getElementById("nav_juego");

  const hamburger = document.getElementById("hamburgerBtn");
  const navMenu = document.getElementById("navMenu");

  inicio.style.display = "flex";
  indice.style.display = "none";
  interpretador.style.display = "none";
  juego.style.display = "none";

  function closeMobileMenu() {
    if (!navMenu || !hamburger) return;
    navMenu.classList.remove("nav-open");
    hamburger.setAttribute("aria-expanded", "false");
    navMenu.setAttribute("aria-hidden", "true");
  }

  function showInicio() {
    inicio.style.display = "flex";
    indice.style.display = "none";
    interpretador.style.display = "none";
    juego.style.display = "none";
    closeMobileMenu();
  }
  function showIndice() {
    inicio.style.display = "none";
    indice.style.display = "flex";
    interpretador.style.display = "none";
    juego.style.display = "none";
    closeMobileMenu();
  }
  function showInterpretador() {
    inicio.style.display = "none";
    indice.style.display = "none";
    interpretador.style.display = "flex";
    juego.style.display = "none";
    closeMobileMenu();

    const nombre = localStorage.getItem("nombreUsuario") || "";
    if (nombre) {
      const ingresarLabel = document.getElementById("ingresar");
      if (ingresarLabel) {
        ingresarLabel.textContent = `¡Hola ${nombre}, ingresa el texto que deseas interpretar: !`;
      }
    }
  }

  function showJuego() {
    inicio.style.display = "none";
    indice.style.display = "none";
    interpretador.style.display = "none";
    juego.style.display = "flex";
    closeMobileMenu();

    const n1 = document.getElementById("nivel1");
    const n2 = document.getElementById("nivel2");
    const n3 = document.getElementById("nivel3");

    // mezclar preguntas por nivel
    if (n1) mezclarElementos(n1);
    if (n2) mezclarElementos(n2);
    if (n3) mezclarElementos(n3);

    // mezclar opciones dentro de cada pregunta
    mezclarTodasLasOpciones();

    // refrescar refs UI
    actualizarRefsUI();

    // reiniciar barra/mascota cuando entras al juego
    reiniciarMascota();

    // ocultar pantalla final por si estaba visible
    if (_pantallaFinal) _pantallaFinal.style.display = "none";
    actualizarProgresoTexto();
  }

  btnIrIndice && btnIrIndice.addEventListener("click", showIndice);
  btnInterpretador && btnInterpretador.addEventListener("click", showInterpretador);
  btnJuego && btnJuego.addEventListener("click", showJuego);
  regresar && regresar.addEventListener("click", showIndice);
  regresar2 && regresar2.addEventListener("click", showIndice);

  navInicio && navInicio.addEventListener("click", showInicio);
  navIndice && navIndice.addEventListener("click", showIndice);
  navInter && navInter.addEventListener("click", showInterpretador);
  navJuego && navJuego.addEventListener("click", showJuego);

  if (hamburger && navMenu) {
    hamburger.addEventListener("click", () => {
      navMenu.classList.toggle("nav-open");
      const isOpen = navMenu.classList.contains("nav-open");
      hamburger.setAttribute("aria-expanded", String(isOpen));
      navMenu.setAttribute("aria-hidden", String(!isOpen));
    });
  } else {
    console.warn("Hamburger o navMenu no encontrados. Revisa los IDs en HTML.");
  }

  // setup botones reintento si existen
  if (_btnReintentarTodo) {
    _btnReintentarTodo.addEventListener("click", reiniciarJuegoCompleto);
  }
  if (_btnReintentarNivel) {
    _btnReintentarNivel.addEventListener("click", reintentarNivelActual);
  }
});

/* ------------------ INTERPRETADOR ------------------ */
function interpretar() {
  const nombre = localStorage.getItem("nombreUsuario") || "";
  const textoElem = document.getElementById("ingresarTexto");
  if (!textoElem) return;
  let texto = textoElem.value;

  texto = texto.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

  const contenedor = document.getElementById("resultadoLetras");
  if (!contenedor) return;
  contenedor.innerHTML = "";

  if (nombre) {
    const saludo = document.createElement("p");
    saludo.textContent = `Aquí tienes tu texto, ${nombre}:`;
    saludo.style.marginBottom = "15px";
    saludo.style.fontWeight = "600";
    contenedor.appendChild(saludo);
  }

  let hayLetras = false;
  for (let char of texto) {
    if (/[a-z]/.test(char)) {
      hayLetras = true;
      const img = document.createElement("img");
      img.src = `src/img/letras/${char}.png`;
      img.classList.add("letra-sena");
      contenedor.appendChild(img);
    }
  }

  if (!hayLetras) {
    contenedor.innerHTML = "<p>No se pudo interpretar esa entrada 😭</p>";
  }
}

/* ------------------ NOMBRE / LIMPIEZA ------------------ */
function guardarNombre() {
  const nombreInp = document.getElementById("nombre");
  if (!nombreInp) return;
  const nombre = nombreInp.value.trim();
  if (nombre !== "") {
    localStorage.setItem("nombreUsuario", nombre);
    const saludoElem = document.getElementById("saludo");
    if (saludoElem) saludoElem.textContent = `¡Hola ${nombre} :)! Bienvenid@ a SignVerse`;
  } else {
    const saludoElem = document.getElementById("saludo");
    if (saludoElem) saludoElem.textContent = "";
  }
}

function limpiar() {
  const ingresar = document.getElementById("ingresarTexto");
  const resultado = document.getElementById("resultadoLetras");
  if (ingresar) ingresar.value = "";
  if (resultado) resultado.innerHTML = "";
}

function borrarNombre() {
  localStorage.removeItem("nombreUsuario");
  const nombreInp = document.getElementById("nombre");
  const saludoElem = document.getElementById("saludo");
  if (nombreInp) nombreInp.value = "";
  if (saludoElem) saludoElem.textContent = "";
}

/* --------- CONTROL DE NIVELES (1 -> 2 -> 3) --------- */
const nivel1 = document.getElementById("nivel1");
const nivel2 = document.getElementById("nivel2");
const nivel3 = document.getElementById("nivel3");

if (nivel1) nivel1.style.display = "block";
if (nivel2) nivel2.style.display = "none";
if (nivel3) nivel3.style.display = "none";

// conteos
let totalP1 = nivel1 ? nivel1.querySelectorAll('[class^="pregunta"]').length : 0;
let correctasP1 = 0;

let totalP2 = nivel2 ? nivel2.querySelectorAll('[class^="pregunta"]').length : 0;
let correctasP2 = 0;

let totalP3 = nivel3 ? nivel3.querySelectorAll('[class^="pregunta"]').length : 0;
let correctasP3 = 0;

function actualizarProgresoTexto() {
    const texto = document.getElementById("textoProgreso");

    // Saber en qué nivel estamos
    let nivelActual = 1;
    let correctas = correctasP1;
    let total = totalP1;

    if (nivel2 && nivel2.style.display === "block" && nivel3.style.display === "none") {
        nivelActual = 2;
        correctas = correctasP2;
        total = totalP2;
    }

    if (nivel3 && nivel3.style.display === "block") {
        nivelActual = 3;
        correctas = correctasP3;
        total = totalP3;
    }

    texto.textContent = `Nivel ${nivelActual} — Preguntas correctas: ${correctas} / ${total}`;
}

function mostrarNivel(n) {
  if (n === 1) {
    nivel1 && (nivel1.style.display = "block");
    nivel2 && (nivel2.style.display = "none");
    nivel3 && (nivel3.style.display = "none");
    reiniciarMascota();
    nivel1 && nivel1.classList.add("fade");
    window.scrollTo({ top: nivel1 ? nivel1.offsetTop - 90 : 0, behavior: "smooth" });
  } else if (n === 2) {
    nivel1 && (nivel1.style.display = "none");
    nivel2 && (nivel2.style.display = "block");
    nivel3 && (nivel3.style.display = "none");
    reiniciarMascota();
    nivel2 && nivel2.classList.add("fade");
    window.scrollTo({ top: nivel2 ? nivel2.offsetTop - 90 : 0, behavior: "smooth" });
  } else if (n === 3) {
    nivel1 && (nivel1.style.display = "none");
    nivel2 && (nivel2.style.display = "none");
    nivel3 && (nivel3.style.display = "block");
    reiniciarMascota();
    nivel3 && nivel3.classList.add("fade");
    window.scrollTo({ top: nivel3 ? nivel3.offsetTop - 90 : 0, behavior: "smooth" });
  }
}

function revisarNivel1Completado() {
  if (correctasP1 >= totalP1) {
    if (nivel2) nivel2.style.display = "block";
    alert("¡Bien hecho has completado el nivel 1! Ahora vas al Nivel Medio :D");
    reiniciarMascota();
    totalP2 = nivel2 ? nivel2.querySelectorAll('[class^="pregunta"]').length : 0;
    nivel2 && nivel2.classList.add("fade");
    nivel2 && nivel2.scrollIntoView({ behavior: "smooth" });
  }
}

function revisarNivel2Completado() {
  if (correctasP2 >= totalP2) {
    if (nivel3) nivel3.style.display = "block";
    alert("¡Bien hecho, has completado el nivel medio! Ahora vas al nivel difícil :D");
    reiniciarMascota();
    totalP3 = nivel3 ? nivel3.querySelectorAll('[class^="pregunta"]').length : 0;
    nivel3 && nivel3.classList.add("fade");
    nivel3 && nivel3.scrollIntoView({ behavior: "smooth" });
  }
}

function revisarNivel3Completado() {
  if (correctasP3 >= totalP3) {
    // mostrar pantalla final
    actualizarRefsUI();
    if (_pantallaFinal) {
      _pantallaFinal.style.display = "block";
      _pantallaFinal.classList.add("fade");
    }
    reiniciarMascota();
    // ir al final de la página
    window.scrollTo({ top: document.body.scrollHeight, behavior: "smooth" });
  }
}

/* --------------------- DETECTAR RESPUESTAS --------------------- */
const sonidoCorrecto = new Audio("src/sonidos/correcto.mp3");
const sonidoIncorrecto = new Audio("src/sonidos/incorrecto.mp3");

document.addEventListener("click", (e) => {
  if (!e.target) return;
  if (e.target.tagName !== "BUTTON" && (!e.target.parentElement || e.target.parentElement.tagName !== "BUTTON")) return;

  const btn = e.target.tagName === "BUTTON" ? e.target : e.target.parentElement;
  const pregunta = btn.closest("[class^='pregunta']");
  const contenedorNivel = btn.closest("section");

  if (!pregunta || !contenedorNivel) return;
  if (pregunta.classList.contains("respondida")) return;

  if (btn.classList.contains("opc-correct")) {
    // acertó
    btn.style.backgroundColor = "#4c53afff";
    sonidoCorrecto.play();
    pregunta.classList.add("respondida");
    // marcar opacidad para que se vea respondida
    pregunta.style.opacity = "0.55";

    // avance visual + burbuja
    avanzarMascota();
    mostrarBurbuja(mensajesCorrecto[Math.floor(Math.random() * mensajesCorrecto.length)]);

    // sumar al nivel correspondiente
    if (contenedorNivel.id === "nivel1") {
      correctasP1++;
      actualizarProgresoTexto();
      revisarNivel1Completado();
    } else if (contenedorNivel.id === "nivel2") {
      correctasP2++;
      actualizarProgresoTexto();
      revisarNivel2Completado();
    } else if (contenedorNivel.id === "nivel3") {
      correctasP3++;
      actualizarProgresoTexto();
      revisarNivel3Completado();
    }

    mostrarMensaje(pregunta, "¡Correcto! ", "correcto");
  } else {
    // falló
    btn.style.backgroundColor = "#D32F2F";
    sonidoIncorrecto.play();

    // retroceso visual + burbuja
    retrocederMascota();
    mostrarBurbuja(mensajesIncorrecto[Math.floor(Math.random() * mensajesIncorrecto.length)]);

    mostrarMensaje(pregunta, "Incorrecto ", "incorrecto");
  }
});

/* ----------------- MENSAJES EN PREGUNTA ----------------- */
function mostrarMensaje(pregunta, texto, tipo) {
  if (tipo === "correcto") {
    texto = mensajesCorrecto[Math.floor(Math.random() * mensajesCorrecto.length)];
  } else {
    texto = mensajesIncorrecto[Math.floor(Math.random() * mensajesIncorrecto.length)];
  }

  const msg = document.createElement("p");
  msg.textContent = texto;
  msg.className = tipo === "correcto" ? "msg-correcto" : "msg-error";

  msg.style.padding = "8px";
  msg.style.marginTop = "10px";
  msg.style.borderRadius = "8px";
  msg.style.fontWeight = "600";
  msg.style.textAlign = "center";
  msg.style.background = tipo === "correcto" ? "#c8cae6ff" : "#FFCDD2";
  msg.style.color = tipo === "correcto" ? "#2e3c7dff" : "#B71C1C";

  pregunta.appendChild(msg);

  setTimeout(() => msg.remove(), 1600);
}

/* --- Juego: barra / mascota / reinicios --- */
const AVANCE_POR_ACIERTO = 6; // % por acierto
const RETROCESO_POR_ERROR = 4; // % por error
let progresoActual = 0;

function reiniciarMascota() {
  progresoActual = 0;
  if (!_barraLlenado || !_mascota) actualizarRefsUI();
  if (_barraLlenado) _barraLlenado.style.width = "0%";
  if (_mascota) _mascota.style.transform = `translateX(0%)`;
}

function actualizarBarra() {
  if (!_barraLlenado || !_mascota) actualizarRefsUI();
  if (!_barraLlenado || !_mascota) return;
  progresoActual = Math.max(0, Math.min(100, progresoActual));
  _barraLlenado.style.width = progresoActual + "%";
  _mascota.style.transform = `translateX(${progresoActual}%)`;
}

function avanzarMascota() {
  progresoActual += AVANCE_POR_ACIERTO;
  if (progresoActual > 100) progresoActual = 100;
  if (!_mascota || !_barraLlenado) actualizarRefsUI();

  if (_mascota) {
    const xPos = progresoActual;
    _mascota.style.transition = "transform 300ms cubic-bezier(.2,.8,.2,1)";
    _mascota.style.transform = `translateX(${xPos}%) translateY(-18px)`;
    setTimeout(() => {
      actualizarBarra();
      _mascota.style.transform = `translateX(${progresoActual}%)`;
    }, 300);
  } else {
    actualizarBarra();
  }
}

function retrocederMascota() {
  progresoActual -= RETROCESO_POR_ERROR;
  if (progresoActual < 0) progresoActual = 0;
  if (!_mascota || !_barraLlenado) actualizarRefsUI();
  if (_mascota) {
    _mascota.style.transition = "transform 250ms ease";
    actualizarBarra();
  } else {
    actualizarBarra();
  }
}

function mostrarBurbuja(texto) {
  if (!_burbuja || !_burbujaTexto) actualizarRefsUI();
  if (!_burbuja || !_burbujaTexto) return;
  _burbujaTexto.textContent = texto;
  _burbuja.style.display = "block";
  clearTimeout(window._burbujaTimeout);
  window._burbujaTimeout = setTimeout(() => {
    _burbuja.style.display = "none";
  }, 1600);
}

/* --------------- REINTENTOS / PANTALLA FINAL ------------- */

function reiniciarJuegoCompleto() {
  // reinicia todo: contadores, UI preguntas, niveles, barra, pantalla final
  correctasP1 = 0; correctasP2 = 0; correctasP3 = 0;
  progresoActual = 0;
  reiniciarMascota();

  // quitar respondida y resetear opacidades
  document.querySelectorAll("[class^='pregunta']").forEach(p => {
    p.classList.remove("respondida");
    p.style.opacity = "1";
  });

  nivel2 && (nivel2.style.display = "none");
  nivel3 && (nivel3.style.display = "none");
  if (_pantallaFinal) _pantallaFinal.style.display = "none";

  if (nivel1) mezclarElementos(nivel1);
  if (nivel2) mezclarElementos(nivel2);
  if (nivel3) mezclarElementos(nivel3);
  mezclarTodasLasOpciones();

  window.scrollTo({ top: 0, behavior: "smooth" });
}

function reintentarNivelActual() {
  // reintentar solo el nivel visible: resetea preguntas respondidas de ese nivel y reinicia mascota
  const visibleNivel = nivel1 && getComputedStyle(nivel1).display !== "none" ? nivel1
                    : nivel2 && getComputedStyle(nivel2).display !== "none" ? nivel2
                    : nivel3 && getComputedStyle(nivel3).display !== "none" ? nivel3
                    : null;

  if (!visibleNivel) return;

  // quitar respondida y restaurar opacidad en ese nivel
  visibleNivel.querySelectorAll("[class^='pregunta']").forEach(p => {
    p.classList.remove("respondida");
    p.style.opacity = "1";
  });

  // reiniciar contadores del nivel actual
  if (visibleNivel === nivel1) correctasP1 = 0;
  if (visibleNivel === nivel2) correctasP2 = 0;
  if (visibleNivel === nivel3) correctasP3 = 0;

  reiniciarMascota();
  // regresar arriba del nivel
  window.scrollTo({ top: visibleNivel.offsetTop - 60, behavior: "smooth" });
}

/* ---------------- Mensajes dinámicos de la burbuja del inicio ---------------- */

const mensajesInicio = [
  "¡Hola! Yo te guiaré por SignVerse",
  "Aquí aprenderás lenguaje de señas ",
  "Ve al índice para comenzar tu aventura",
  "Aprender es más fácil conmigo",
  "¿List@ para empezar? "
];

function animarBurbujaInicio() {
  const texto = document.getElementById("textoBurbujaInicio");
  let i = 0;

  setInterval(() => {
    i = (i + 1) % mensajesInicio.length;

    // animación suave al cambiar texto
    texto.style.opacity = 0;
    setTimeout(() => {
      texto.textContent = mensajesInicio[i];
      texto.style.opacity = 1;
    }, 300);

  }, 4000);
}

document.addEventListener("DOMContentLoaded", animarBurbujaInicio);