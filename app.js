/* Atreus · web. Idioma, vídeos y el selector de tema y acento. */

/* ---- Textos en español. El inglés es el propio HTML (se guarda al cargar). ---- */
const ES = {
  nav_train: "Entrenar", nav_plan: "El bloque", nav_progress: "Progreso", nav_get: "Descargar",
  hero_eye: "Diario de entrenamiento de fuerza e hipertrofia",
  hero_h1a: "Tú levantas.", hero_h1b: "Atreus lleva la cuenta.",
  hero_sub: "Apunta cada serie en dos toques. Atreus recuerda lo que hiciste la última vez, te propone el siguiente peso y te enseña si el bloque está funcionando.",
  get_on: "Disponible en", dl_on: "Descárgala en la",
  free: "Gratis. Pro es opcional.",
  f_ex: "ejercicios con vídeo 3D y guía", f_prog: "programas listos para usar", f_off: "Funciona sin conexión", f_units: "kg o lb", f_lang: "Español e inglés",

  c1_eye: "En el gimnasio", c1_h: "Dos toques por serie.",
  c1_p: "Peso, repeticiones y esfuerzo en una sola fila, con lo que hiciste la sesión anterior al lado. El temporizador de descanso, la calculadora de discos y las series de calentamiento están en la misma pantalla.",
  c1_1k: "Todos los tipos de serie.", c1_1: "Calentamiento, drop sets, rest-pause y superseries.",
  c1_2k: "Cinco modos de registro.", c1_2: "Con peso, peso corporal, asistido, isométrico y cardio. Cada uno pide solo lo que necesita.",
  c1_3k: "RIR o RPE.", c1_3: "Tú eliges cómo medir el esfuerzo.",
  c1_4k: "Notas por ejercicio.", c1_4: "Para la altura del asiento que siempre se te olvida.",

  cr_eye: "Tu rutina", cr_h: "¿Sin rutina? Contesta cuatro preguntas.",
  cr_p: "Cuántos días entrenas, qué material tienes, qué experiencia llevas y a qué músculos quieres dar prioridad. Atreus te propone una semana y cambias lo que quieras antes de guardarla.",
  cr_1k: "Equilibrio de la rutina.", cr_1: "Mira a qué músculos les faltan series y a cuáles les sobran, y cámbialo ahí mismo.",
  cr_2k: "11 programas.", cr_2: "Para 3, 4 o 5 días a la semana.",
  cr_3k: "Busca con tus palabras.", cr_3: "Escribe «levantar los brazos a los lados» y te encuentra el ejercicio.",

  c2_eye: "El bloque", c2_h: "Un plan que lee tus números.",
  c2_p: "Bloques de fuerza o de hipertrofia con semanas de carga, intensificación y descarga. Cada serie llega con un peso y un rango de repeticiones sugeridos, según tus últimas sesiones y el esfuerzo que marcaste.",
  c2_1k: "Check-in diario.", c2_1: "Dile cómo has dormido y cómo tienes las agujetas. La sesión se ajusta.",
  c2_2k: "Salta un día.", c2_2: "Tu historial y tus estadísticas no se ensucian.",
  c2_3k: "¿Te molesta algo?", c2_3: "Marca la zona y la sesión te avisa de qué ejercicios la cargan.",
  c2_4k: "O sin plan.", c2_4: "El modo libre va rotando tus propias rutinas.",

  c3_eye: "Progreso", c3_h: "¿Ha funcionado el bloque? Mira los números.",
  c3_p: "Al cerrar un bloque, Atreus compara tus mejores series con las de partida. Te enseña los récords que has batido y el volumen semanal de cada músculo.",
  c3_1k: "1RM estimado", c3_1: "de cada ejercicio, a partir de tu mejor serie de cada sesión.",
  c3_2k: "Récords por rango de repeticiones,", c3_2: "marcados en el momento en que los consigues.",
  c3_3k: "Series semanales por músculo,", c3_3: "comparadas con el rango en el que crece.",
  c3_4k: "Compara dos bloques", c3_4: "uno al lado del otro.",

  c4_eye: "Técnica", c4_h: "Aprende el gesto, no solo la carga.",
  c4_p: "Los 175 ejercicios traen un vídeo 3D y su guía: músculos implicados, colocación, ejecución, agarre, respiración y errores frecuentes. Y un glosario para cuando alguien en el gimnasio dice «serie efectiva».",

  c5_eye: "Comunidad", c5_h: "Un rango de fuerza según tu peso corporal.",
  c5_p: "Seis rangos por grupo muscular y uno global, con la misma escala para todos. Añade amigos, compara rangos con tu círculo y comparte rutinas con un enlace.",

  pro_h: "Lo básico es gratis. Pro añade el Coach IA.",
  pro_p: "El registro, el historial, los bloques, las analíticas, la sincronización, los amigos y los rangos son gratis, con ejercicios personalizados sin límite. Pro es para quien quiere una segunda opinión sobre su entrenamiento.",
  p1k: "Coach IA", p1: "Lee tu progreso, responde tus dudas en un chat y te diseña un bloque entero según tu material y tu tiempo.",
  p2k: "Analizar este ejercicio", p2: "Una valoración por escrito de un ejercicio concreto: cómo va y qué cambiar.",
  p3k: "Importa cualquier rutina", p3: "Pega el texto o hazle una foto a tu libreta o a la hoja de tu entrenador. Atreus monta la rutina.",
  p4k: "Alertas de entrenamiento", p4: "Un aviso cuando un ejercicio se estanca o un músculo se sale de su rango.",
  p5k: "Informe de bloque", p5: "Un resumen por escrito al cerrar cada bloque, y objetivos con proyección.",
  p6k: "Cambio al momento", p6: "Un ejercicio alternativo cuando la máquina está ocupada o algo te molesta.",
  pro_price: "Suscripción mensual. Se renueva sola y la puedes cancelar cuando quieras desde tu tienda de aplicaciones.",

  cu_eye: "Tus colores", cu_h: "Hazla tuya.",
  cu_p: "Elige un acento y un tema aquí abajo y la página cambia contigo. Son las mismas paletas de la app. Cuatro acentos y tres temas son gratis. El resto vienen con Pro, junto con otros seis iconos de app.",
  cu_acc: "Acento", cu_th: "Tema",
  th_dark: "Oscuro", th_light: "Claro", th_mist: "Niebla", th_mid: "Medianoche", th_graph: "Grafito", th_sepia: "Sepia", th_forest: "Bosque", th_plum: "Ciruela",

  pv_eye: "Privacidad", pv_h: "Tus datos, en tu móvil.",
  pv1k: "Funciona sin conexión", pv1: "Todo se guarda en el teléfono y se sincroniza con tu cuenta cuando hay conexión.",
  pv2k: "Copia y exportación", pv2: "Copia en la nube, restauración y exportación a CSV para cuando quieras irte.",
  pv3k: "¿Vienes de otra app?", pv3: "Importa tu historial desde un CSV de Strong, Hevy o FitNotes.",
  pv4k: "Widget y apps de salud", pv4: "Widget en la pantalla de inicio, Health Connect en Android y Salud en iPhone.",
  pv5k: "Seguimiento corporal", pv5: "Peso, medidas con cinta y fotos de progreso. Las fotos no salen de tu móvil.",
  pv6k: "Peso corporal y sexo", pv6: "Se usan para calcular tu rango. Tu peso solo lo ves tú, y tu sexo no sale del móvil.",

  fin_a: "Empieza en", fin_b: "tu próxima sesión.",
  fin_p: "Gratis para empezar. Tu registro vive en tu móvil desde la primera serie.",
  foot_pp: "Política de privacidad", foot_tc: "Términos y condiciones", foot_del: "Eliminar cuenta",
  disc: "Atreus ofrece orientación de entrenamiento, no consejo médico. Consulta con un profesional antes de empezar un programa.",

  // Textos alternativos de vídeos y capturas (aria-label y alt).
  v_sesion: "Series de peso muerto apuntadas en Atreus: peso sugerido, un récord nuevo y la siguiente serie en dos toques",
  v_informe: "Informe del bloque: 20 de 20 sesiones, la sentadilla sube un 17,4 % y los récords conseguidos",
  v_guia: "Guía de la sentadilla trasera con barra: el vídeo 3D del movimiento, con los músculos que trabajan en verde",
  v_rango: "Rango de fuerza: Vigor en global y un rango para cada grupo muscular",
  v_coach: "Analizar este ejercicio: el Coach IA repasa tu sentadilla y propone la próxima sesión",
  v_apariencia: "Ajustes de apariencia de la app: cambio de color de acento y de tema",
  a_train: "Dos series de peso muerto apuntadas; la primera, marcada como récord",
  a_routine: "Las cuatro preguntas para proponerte una rutina: días, material, experiencia y músculos con prioridad",
  a_block: "Pantalla de entreno con el bloque activo y las sesiones de la semana",
};

const root = document.documentElement;
const EN = {};
document.querySelectorAll("[data-i18n]").forEach(el => { EN[el.dataset.i18n] = el.innerHTML; });
document.querySelectorAll("img[data-es]").forEach(im => { im.dataset.en = im.getAttribute("src"); });
// aria-label de los vídeos y alt de las capturas también cambian de idioma.
const ATTRS = [["i18nLabel", "data-i18n-label", "aria-label"], ["i18nAlt", "data-i18n-alt", "alt"]];
ATTRS.forEach(([k, sel, a]) => document.querySelectorAll(`[${sel}]`).forEach(el => { EN[el.dataset[k]] = el.getAttribute(a); }));
let lang = "en";

function setLang(l, save) {
  lang = l;
  const dict = l === "es" ? ES : EN;
  document.querySelectorAll("[data-i18n]").forEach(el => {
    const v = dict[el.dataset.i18n];
    if (v !== undefined) el.innerHTML = v;
  });
  document.querySelectorAll("img[data-es]").forEach(im => { im.src = l === "es" ? im.dataset.es : im.dataset.en; });
  ATTRS.forEach(([k, sel, a]) => document.querySelectorAll(`[${sel}]`).forEach(el => {
    const v = dict[el.dataset[k]];
    if (v !== undefined) el.setAttribute(a, v);
  }));
  root.lang = l;
  document.getElementById("lang-en").classList.toggle("on", l === "en");
  document.getElementById("lang-es").classList.toggle("on", l === "es");
  document.querySelectorAll("video.clip").forEach(loadClip);
  if (save) { try { localStorage.setItem("atreus_lang", l); } catch (e) {} }
}
document.getElementById("lang-en").addEventListener("click", () => setLang("en", true));
document.getElementById("lang-es").addEventListener("click", () => setLang("es", true));

/* ---- Vídeos: cada clip existe en los dos idiomas. Se cargan al acercarse a la pantalla y solo
   se reproducen mientras se ven. Con "reducir movimiento" se quedan en el póster. ---- */
const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
// En pantallas estrechas va la versión vertical (-m), con la letra de las notas más grande.
const narrow = matchMedia("(max-width: 900px)");
const clipFile = (v) => `video/${v.dataset.clip}-${lang}${narrow.matches ? "-m" : ""}`;
function loadClip(v) {
  const src = `${clipFile(v)}.mp4`;
  v.poster = `${clipFile(v)}.webp`;
  if (v.dataset.loaded && !v.src.endsWith(src)) { v.src = src; if (v.dataset.visible && !still) v.play().catch(() => {}); }
}
narrow.addEventListener("change", () => document.querySelectorAll("video.clip").forEach(loadClip));
const vio = new IntersectionObserver(entries => {
  entries.forEach(({ target: v, isIntersecting }) => {
    v.dataset.visible = isIntersecting ? "1" : "";
    if (isIntersecting) {
      if (!v.dataset.loaded) { v.dataset.loaded = "1"; v.src = `${clipFile(v)}.mp4`; }
      if (!still) v.play().catch(() => {});
    } else v.pause();
  });
}, { threshold: 0.35 });
document.querySelectorAll("video.clip").forEach(v => vio.observe(v));

/* ---- Entrada suave de cada bloque al hacer scroll ---- */
const rio = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add("in"); rio.unobserve(e.target); }
}), { threshold: 0.15 });
document.querySelectorAll(".ch-copy, .ch-media, .pro-head, .pro-grid, .custom-head, .pickers, .pv-list, .final h2")
  .forEach(el => { el.classList.add("rv"); rio.observe(el); });

/* ---- Tema y acento: las paletas reales de la app (src/lib/theme.ts). ---- */
const SKINS = {
  dark:     ["#000000", "#17171D", "#1E1E25", "#FFFFFF", "#A6A6AE", "#87878F", "rgba(255,255,255,.09)"],
  light:    ["#F2F2F7", "#FFFFFF", "#EDEDF2", "#000000", "#6C6C70", "#8E8E93", "rgba(0,0,0,.10)"],
  mist:     ["#E9EEF6", "#FFFFFF", "#DCE4F0", "#0F1926", "#55637A", "#808DA3", "rgba(23,42,77,.10)"],
  midnight: ["#070B14", "#0E1424", "#131B2E", "#FFFFFF", "#A9B2C7", "#7E879C", "rgba(255,255,255,.08)"],
  graphite: ["#14110E", "#1E1A16", "#24201B", "#FBF7F0", "#B4ABA0", "#8C8478", "rgba(255,255,255,.07)"],
  sepia:    ["#F3EBDD", "#FBF5EA", "#EBE0CE", "#2A2016", "#6B5D49", "#938674", "rgba(60,40,10,.12)"],
  forest:   ["#050F0A", "#0F1D16", "#16261D", "#F1FAF4", "#A3BCAD", "#7B9284", "rgba(255,255,255,.08)"],
  plum:     ["#0D0714", "#191022", "#20152B", "#F7F2FB", "#B6A6C6", "#8B7C9B", "rgba(255,255,255,.08)"],
};
const VARS = ["--bg", "--surface", "--raised", "--text", "--text-2", "--text-3", "--line"];

function pick(list, btn) { list.forEach(b => b.classList.toggle("sel", b === btn)); }
const accents = [...document.querySelectorAll("#accents button")];
accents.forEach(b => b.addEventListener("click", () => {
  root.style.setProperty("--accent", b.style.getPropertyValue("--c"));
  pick(accents, b);
}));
const themes = [...document.querySelectorAll("#themes button")];
themes.forEach(b => b.addEventListener("click", () => {
  SKINS[b.dataset.skin].forEach((v, i) => root.style.setProperty(VARS[i], v));
  pick(themes, b);
}));

document.getElementById("year").textContent = new Date().getFullYear();

/* ---- Idioma inicial: el guardado, si no el del navegador. ---- */
let saved = null;
try { saved = localStorage.getItem("atreus_lang"); } catch (e) {}
setLang(saved || ((navigator.language || "").toLowerCase().startsWith("es") ? "es" : "en"), false);
