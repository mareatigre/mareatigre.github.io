// Funciones que usan las tres páginas. Sin librerías externas: el sitio anda sin depender de nadie.
// Si hay escenarios de ejemplo y la dirección trae ?ej=..., se muestra ese escenario en vez de los datos.
const EJ = new URLSearchParams(location.search).get("ej");
const V = (window.EJEMPLOS && EJ && window.EJEMPLOS[EJ]) || window.VIGIA;
// Enlace a otra página conservando el escenario elegido.
const enl = p => p + (EJ ? "?ej=" + encodeURIComponent(EJ) : "");
const DIAS_SEM = ["domingo", "lunes", "martes", "miércoles", "jueves", "viernes", "sábado"];
const NIVELES = {
  normal:  {ico: "✅", titulo: "No se esperan mareas altas", color: "--ok"},
  posible: {ico: "👀", titulo: "Atención: podría subir",     color: "--pos"},
  aviso:   {ico: "⚠️", titulo: "Aviso de marea alta",         color: "--avi"},
  alerta:  {ico: "🚨", titulo: "Alerta de marea alta",        color: "--ale"},
  sin_datos: {ico: "❔", titulo: "Sin datos: no sabemos",      color: "--mut"}
};
// Horas sin actualizar a partir de las cuales se avisa que los datos están viejos (pedido de Fernando, 17/11).
// Es el mismo criterio que usa vigia_marea.py para dar por "viejo" un dato de alturas horarias (6 h).
// Contra: 6 h es media marea; por eso la hora de actualización se muestra siempre arriba.
// (20/11) Se usa también para las fuentes: hasta 6 h sin leer, línea gris; más, cartel.
const HORAS_VIEJO = 6;
// (01/12) Tabla de alturas medidas del SHN (la página nueva; alturashorarias.asp redirige acá).
const URL_ALTURAS = "https://www.hidro.gob.ar/oceanografia/AlturasMareas.asp";
// (01/12, v13b, Fernando) Dato medido utilizable: existe y tiene menos de HORAS_VIEJO (el servidor lo marca `fresco`).
const medidoAlDia = () => !!(V.ultima_real && V.ultima_real.fresco !== false);

const m2 = x => x.toFixed(2).replace(".", ",") + " m";
const fecha = s => new Date(s + "T12:00");
const nomDia = s => { const d = fecha(s), hoy = new Date(V.actualizado.slice(0, 10) + "T12:00");
  const dif = Math.round((d - hoy) / 864e5);
  return dif === 0 ? "Hoy" : dif === 1 ? "Mañana" : DIAS_SEM[d.getDay()][0].toUpperCase() + DIAS_SEM[d.getDay()].slice(1); };
// "el martes" pero "hoy" / "mañana" sin artículo.
const elDia = s => { const n = nomDia(s); return n === "Hoy" || n === "Mañana" ? n.toLowerCase() : "el " + n.toLowerCase(); };
// "hoy 10:05", "ayer 23:05" o "15/11 10:05", según el reloj del que mira la página.
const cuando = s => { const d = new Date(s.slice(0, 10) + "T12:00"), h = new Date(); h.setHours(12, 0, 0, 0);
  const dif = Math.round((h - d) / 864e5);
  return (dif === 0 ? "hoy" : dif === 1 ? "ayer" : ddmm(s)) + " " + hhmm(s) + " h"; };
const ddmm = s => s.slice(8, 10) + "/" + s.slice(5, 7);
const hhmm = s => s.slice(11, 16);
const css = n => getComputedStyle(document.documentElement).getPropertyValue(n).trim();

// Columnas de probabilidad: las fijas, o las de la escalera si el pico llega a 2,90 m (las arma el programa).
if (!V.dias) V.dias = [];
if (!V.resultados) V.resultados = [];
const COLS = V.escalera ? V.escalera.cols : [V.umbrales.compuesto, V.umbrales.aviso, V.umbrales.alerta];
const prob = (d, u) => d.prob[u.toFixed(2)];
const rango = d => d.rango[0].toFixed(2).replace(".", ",") + " a " + d.rango[1].toFixed(2).replace(".", ",") + " m";
// Hora aproximada en Tigre: +60 min (criterio del autor, sin calibrar; con crecida puede ser antes).
const horaTigre = h => { const [a, b] = h.split(":").map(Number); return String((a + 1) % 24).padStart(2, "0") + ":" + String(b).padStart(2, "0"); };

// Experiencia del modelo en la franja de una altura prevista (null si no hay tabla).
function franjaDe(alt) {
  if (!V.experiencia) return null;
  return V.experiencia.franjas.find(f => (f.desde == null || alt >= f.desde) && (f.hasta == null || alt < f.hasta)) || null;
}
// (29/11, servidor v12) Día del MODELO más alto que cualquier pico que ya pudimos comparar con lo medido (`fuera_exp`).
// El margen y los porcentajes salen de esa comparación: arriba de lo comparado no hay datos, así que la página no los
// muestra (el 29/11 decía "86 % de pasar 3,25 m" para un 3,74 del modelo a 3 días). Con un estado.js viejo, nada cambia.
const fueraExp = d => !!(d && d.fuera_exp);
// "jueves 01:00 h" / "hoy 23:00 h" para una hora ISO.
const diaHora = s => `${nomDia(s.slice(0, 10)).toLowerCase()} ${hhmm(s)} h`;
// Lo que dice el pronóstico experimental del INA para ese mismo pico (servidor v12), o "".
function textoIna(d) {
  const i = d && d.ina;
  if (!i) return "";
  const em = V.ina_prono && V.ina_prono.emitido ? `, corrida del ${ddmm(V.ina_prono.emitido)} ${hhmm(V.ina_prono.emitido)} h` : "";
  return `El pronóstico experimental del INA da <b>${m2(i.pico)}</b> (${diaHora(i.hora)}${em})` +
    (i.alto != null ? `; en su banda alta, hasta ${m2(i.alto)}` : "") + "." +
    (i.borde ? " Su pronóstico termina ahí: puede seguir subiendo." : "");
}
// Por qué no hay porcentaje, con los datos de la experiencia (nada inventado).
function notaFueraExp(d) {
  const e = V.experiencia || {}, f = franjaDe(d.eff);
  let t = `<b>Sin porcentaje ni margen:</b> es más alto que cualquier pico que hayamos podido comparar con lo medido`;
  if (e.max_previsto != null) t += ` (el más alto fue ${m2(e.max_previsto)} previsto${e.max_previsto_pico ? `, el ${ddmm(e.max_previsto_pico)}` : ""})`;
  t += ". No sabemos cuánto se equivoca el modelo a esa altura.";
  if (f && f.desde != null && f.sesgo != null && f.picos > 0)
    t += ` En ${f.picos === 1 ? "el pico" : `los ${f.picos} picos`} de más de ${m2(f.desde)} previstos que medimos, el agua quedó
      en promedio ${m2(Math.abs(f.sesgo))} ${f.sesgo < 0 ? "por debajo" : "por encima"} de lo previsto (muy pocos para corregir).`;
  return t;
}
// (30/11) Días fuera de lo medido: el número grande es el pico del MODELO tal cual (`pico`), sin el ajuste por río.
// Por qué: el ajuste (+0,30 m desde 5,00 m en Rosario) es un escalón que sale de un solo episodio; sumarlo encima de
// una altura sin experiencia (3,73 -> 4,03 porque Rosario pasa de 4,99 a 5,00) da una precisión que no tenemos.
// El río no se esconde: va al lado, con lo que calcularía el Vigía.
const altFx = d => fueraExp(d) ? d.pico : d.eff;
function notaRioFx(d) {
  const r = V.rio;
  if (!r || !fueraExp(d)) return "";
  let t = `Río Paraná en Rosario: ${m2(r.nivel)}${textoTendRio(r)}. `;
  if (r.ajuste > 0 && d.eff > d.pico)
    t += `Para los demás días el Vigía suma ${m2(r.ajuste)} por el río alto (desde ${m2(r.umbral)}; dato de un solo episodio).
      Acá no se suma, porque esta altura ya está fuera de lo medido: sumándolo daría ${m2(d.eff)}.`;
  else
    t += textoRio(r);
  return t;
}
// (30/11, Fernando) Ajuste por río apagado (RIO_MARGEN_M=0 en el celu): r.ajuste llega en 0 y no se suma nada.
// (22/12) Que significa el rio para los picos. Debajo del umbral: en 2011-2026 el maximo diario de San Fernando sube solo
// ~3 cm por metro de Rosario. Del umbral para arriba: un solo episodio (2016-17), por eso se avisa y no se suma.
const textoRio = r => r.nivel >= r.umbral
  ? `Con el río en ${m2(r.umbral)} o más, los picos podrían ser más altos que lo previsto. No lo sumamos porque hay un solo antecedente para saber cuánto.`
  : `A esta altura casi no cambia los picos de San Fernando, según los registros de 2011 a 2026. Por eso no sumamos nada.`;
// Tendencia en palabras. Menos de 1 cm por dia (el INA informa al centimetro) = "casi sin cambios".
function textoTendRio(r) {
  if (r.tendencia == null) return "";
  const cm = Math.abs(r.tendencia) * 100, v = r.tendencia > 0 ? "subiendo" : "bajando";
  return cm < 0.95 ? ", casi sin cambios en la última semana" : `, ${v} unos ${Math.round(cm)} cm por día`;
}
// (30/11) Mismo pico en dos días. El Vigía separa por día calendario: el 30/11 el SHN (Alerta Nº 1) dio 3,50 m el
// jueves 02:00 y el modelo 3,91 m el miércoles 23:00. Es la MISMA pleamar, partida por la medianoche. Si hay un pico
// oficial del SHN a +-MISMO_PICO_H horas (media marea: no puede haber otra pleamar en medio) de un pico del modelo,
// manda el SHN: el del modelo no cuenta como "lo más alto", ni como otro día de agua alta; se muestra al lado.
const MISMO_PICO_H = 6;
const tDia = d => new Date(d.fecha + "T" + d.hora);
const cerca = (a, b) => Math.abs(tDia(a) - tDia(b)) <= MISMO_PICO_H * 36e5;
const shnMismoPico = d => d && d.fuente === "modelo" ? V.dias.find(s => s.fuente === "SHN" && cerca(s, d)) || null : null;
const tapado = d => !!shnMismoPico(d);
const modeloMismoPico = s => s && s.fuente === "SHN" ? V.dias.find(d => d.fuente === "modelo" && !d.cola && cerca(s, d)) || null : null;
// "Modelo del SHN: 3,91 m (mié 23:00 h) · INA: 3,40 m (jue 01:00 h)" para un pico oficial, o "".
function otrosPronos(s) {
  const m = modeloMismoPico(s), i = s && s.ina, L = [];
  if (m) L.push(`modelo del SHN <b>${m2(m.pico)}</b> (${diaHora(m.fecha + "T" + m.hora)})`);
  if (i) L.push(`INA <b>${m2(i.pico)}</b> (${diaHora(i.hora)})`);
  return L.length ? `Para el mismo pico, ${L.join(" y ")}.` : "";
}
const nomFranja = f => f.desde == null ? `hasta ${m2(f.hasta)}` : f.hasta == null ? `más de ${m2(f.desde)}` : `${m2(f.desde).replace(" m", "")} a ${m2(f.hasta)}`;

// Color de un día según la etiqueta que YA calcula el programa (no inventamos umbrales nuevos).
// (24/11, pedido de Fernando) El rojo queda solo para 2,90 m o más. El programa también da "alerta" con 2,40 m del SHN
// más crecida fuerte del INA ("ALERTA comp."); en la página ese caso se muestra en naranja (aviso). No cambia el cálculo,
// ni las probabilidades, ni los mensajes de vigia_marea.py: solo el color y el título.
function nivelDia(d) {
  const e = d.etiqueta || "normal";
  return e === "alerta" && d.eff < V.umbrales.alerta ? "aviso" : e;
}
// (v31, 14/12, lo vio Fernando) "cola" revisada con la curva del modelo. El servidor marca `cola` cuando el máximo de un
// día cae en la PRIMERA hora de su ventana (00:00 en los días que vienen), suponiendo que el agua viene bajando de la
// pleamar de la noche anterior. Pero si la pleamar cae justo a las 00:00 esa regla se equivoca: el 14/12 el modelo daba
// mar 23:00 1,74 → MIÉ 00:00 1,76 → 01:00 1,71, una pleamar de verdad, y Día por día decía "— bajando" mientras los
// renglones de mareas decían ▲00:00 1,76 (y el 3 % de pasar 2,50 de ese día no contaba en ningún lado).
// Regla (sin números nuevos): con la curva del modelo (datos/dia.js), si la hora ANTERIOR es más baja y la siguiente no
// es más alta, ese máximo es una pleamar: deja de ser cola. Solo si es la MISMA curva que usó el servidor (la altura del
// día coincide con la curva a ±2 cm, redondeo) y tiene las horas de antes y de después; si no, se respeta al servidor.
// Va acá, antes de las reglas de nivel, porque la de abajo (25/11) baja de "posible" a normal si todos los días en
// posible son cola: con la regla vieja, una pleamar de 2,60 a las 00:00 podía dejar la página en verde.
(() => {
  const M = !EJ && window.DIA && window.DIA.modelo && window.DIA.modelo.puntos;
  if (!M || !M.length) return;
  const c = new Map(M.map(([t, h]) => [+new Date(t), h]));
  for (const d of V.dias) {
    if (!d.cola) continue;
    const t = +new Date(d.fecha + "T" + d.hora), a = c.get(t), antes = c.get(t - 36e5), despues = c.get(t + 36e5);
    if (a == null || antes == null || despues == null || Math.abs(a - d.pico) > 0.02) continue;
    if (antes < a && despues <= a) { d.cola = false; d.cola_revisada = true; }
  }
})();
// Lo mismo para el nivel general (25/11: también cuando la alerta sale de lo MEDIDO). Queda en rojo solo si algún día
// previsto llega a 2,90 m o si lo medido ahora llega a 2,90 m. Única excepción: alerta sin días en alerta y sin el agua
// alta ahora (p. ej. un aviso del SHN que no cae en ningún día): no sabemos la altura, se respeta.
{
  const A = V.umbrales.alerta, enAlerta = V.dias.filter(d => d.etiqueta === "alerta");
  const previstoAlto = enAlerta.some(d => d.eff >= A);
  const medidoAlto = V.ocurriendo && V.ultima_real && V.ultima_real.altura >= A;
  const sinAltura = !enAlerta.length && !V.ocurriendo;
  if (V.nivel === "alerta" && !previstoAlto && !medidoAlto && !sinAltura) {
    const ORD = ["normal", "posible", "aviso", "alerta"];
    // Como mínimo aviso: el programa lo marcó alerta, así que algo alto hay (no puede quedar en amarillo o verde).
    V.nivel = V.dias.map(nivelDia).reduce((a, b) => ORD.indexOf(b) > ORD.indexOf(a) ? b : a, "aviso");
  }
}
// (25/11) Un "posible" que sale solo de la bajante de hoy (día `cola`, servidor v8) no es un aviso: con el agua bajando,
// el resto del día es más bajo. "posible" lo da solo el modelo, así que si todos los días en posible son cola, se recalcula
// con los demás días. Lo medido (`ocurriendo`) no se toca.
if (V.nivel === "posible" && !V.ocurriendo) {
  const pos = V.dias.filter(d => d.etiqueta === "posible");
  if (pos.length && pos.every(d => d.cola)) {
    const ORD = ["normal", "posible", "aviso", "alerta"];
    V.nivel = V.dias.filter(d => !d.cola).map(nivelDia).reduce((a, b) => ORD.indexOf(b) > ORD.indexOf(a) ? b : a, "normal");
  }
}

// Qué quiere decir cada color. El amarillo es "posible" aunque la altura sea alta: el programa nunca da
// aviso ni alerta solo con el modelo (decisión del autor), hace falta el pronóstico oficial del SHN.
function leyenda() {
  const L = [["normal", "Sin riesgo"], ["posible", "Posible: lo marca el modelo o el río, el SHN todavía no lo confirma"],
             ["aviso", "Aviso: el SHN pronostica 2,50 m o más (o 2,40 con crecida en los ríos)"],
             ["alerta", "Alerta: el SHN pronostica 2,90 m o más"]];
  return `<ul class="leyenda">${L.map(([k, t]) => `<li><span class="pto" style="background:var(${NIVELES[k].color})"></span>${t}</li>`).join("")}</ul>`;
}

// Fecha y hora de la última versión del Modelo de Altura Total que publicó el SHN ("17/11 03:00 h"), o "".
// Viene en estado.js (vigia_servidor.py v4). Con un estado.js viejo, sin ese dato, no se muestra nada.
const versionModelo = () => V.modelo && V.modelo.inicializado ? `${ddmm(V.modelo.inicializado)} ${hhmm(V.modelo.inicializado)} h` : "";

// (20/11) Fuentes que NO se leyeron en la última corrida, agrupadas por organismo, con la última vez que sí se
// leyeron (`ultima_lectura`, de vigia_servidor.py v7). Por organismo se toma la lectura MÁS VIEJA de las que fallaron:
// si el pronóstico es de las 08:00 y las alturas de las 10:00, decimos 08:00 (lo prudente).
// t = null: no sabemos desde cuándo (estado.js viejo, o la fuente todavía no se leyó nunca con la v7).
// Devuelve [{org, t, horas}], con horas = cuánto antes de la corrida fue esa lectura (null si no se sabe).
const ORGANISMO = n => /SHN$/.test(n) ? "Hidrografía" : /INA$/.test(n) ? "INA" : n;
// (01/12, v13a) Qué es cada fuente, dicho en corto. Sirve para no decir "Hidrografía no responde" cuando lo que falla es
// UNA de sus cuatro fuentes (el 01/12 cayeron solo las alturas medidas y el pronóstico, los avisos y el modelo andaban).
// (02/12, v13m) "el pronóstico" se leía como "no sabemos qué va a pasar"; lo que falta es el boletín de 12 h.
const QUE_ES = {"Pronóstico SHN": "el boletín de pleamares", "Avisos SHN": "los avisos", "Alturas SHN": "las alturas medidas",
                "Modelo SHN": "el modelo", "Ríos INA": "los ríos"};
// (v13m) Nombre corto para la línea gris cuando falta UNA sola fuente ("Último boletín de Hidrografía: ayer 11:00 h").
const LINEA_GRIS = {"Pronóstico SHN": "Último boletín", "Avisos SHN": "Últimos avisos", "Modelo SHN": "Última versión del modelo"};
const listaY = xs => xs.length < 2 ? (xs[0] || "") : xs.slice(0, -1).join(", ") + " y " + xs[xs.length - 1];
// (01/12, v13h) Una fuente está "cubierta" si lo que falta ya se dice en otro lado de la página: las alturas ("Altura
// actual: ver en Hidrografía") y los avisos SOLO si hay uno en memoria (la caja de alerta dice de cuándo es y pide
// confirmarlo). Sin aviso en memoria NO está cubierta: la página no sabe si hay alerta (01/12 09:00).
// (v13i) Y el pronóstico, si hay un boletín cargado a mano (servidor v16, `pron_memoria`).
// (02/12, v13m, Fernando) Y también el pronóstico si hay un aviso/alerta en memoria Y el modelo se leyó: el pico lo da el
// aviso oficial y el resto de los días el modelo. Sin esto, el 02/12 a las 14:00, en plena Alerta Nº 1, la página decía
// "Sin el pronóstico de Hidrografía desde hace 27 horas". Si el aviso vence o se cae el modelo, el cartel vuelve solo.
// (03/12, v19f, Fernando) Y los avisos, si el buzón (la página del SHN leída por Claude a las 07:31 y 19:31, datos/onda.js)
// tiene menos de BUZON_AVISOS_H horas: ahí dice si hay aviso/alerta o no. 24 h = se puede perder una lectura antes de que
// vuelva el cartel (elección, sin datos). Una página que no carga onda.js queda como antes.
const BUZON_AVISOS_H = 24;
const buzonAvisos = (() => { try {
  const O = window.ONDA; if (!O || !O.escrito || (Date.now() - new Date(O.escrito)) / 36e5 > BUZON_AVISOS_H) return null;
  const sf = (O.estaciones || []).find(e => e.nombre === "San Fernando");
  return {t: O.escrito, alerta: !!(sf && sf.prev), emision: sf && sf.emision};
} catch (e) { return null; } })();
const cubierta = n => n === "Alturas SHN" || (n === "Avisos SHN" && (!!V.avisos_memoria || !!buzonAvisos)) ||
  (n === "Pronóstico SHN" && (!!V.pron_memoria || (!!V.avisos_memoria && !!(V.fuentes || {})["Modelo SHN"])));
function atrasos() {
  // (v13h) La hora, el cartel y el texto salen SOLO de las fuentes caídas que no están cubiertas. Antes la hora era la
  // más vieja de todas: con el pronóstico caído hacía 1 h, el cartel decía "desde hace 17 horas" (las de las alturas) y
  // salía enseguida, salteando las 6 h de línea gris.
  const ul = V.ultima_lectura || {}, por = {};
  for (const [n, ok] of Object.entries(V.fuentes || {})) {
    const o = ORGANISMO(n), g = por[o] = por[o] || {org: o, mal: [], bien: [], t: undefined};
    if (ok) { g.bien.push(n); continue; }
    if (cubierta(n)) continue;
    const t = ul[n] || null;
    g.mal.push(n);
    g.t = g.t === undefined ? t : (g.t === null || t === null) ? null : (t < g.t ? t : g.t);
  }
  return Object.values(por).filter(g => g.mal.length).map(g => ({
    org: g.org, t: g.t, horas: g.t ? (new Date(V.actualizado) - new Date(g.t)) / 36e5 : null,
    // todo = no se pudo leer NINGUNA fuente de ese organismo; si no, `que` dice cuáles faltan y `resto` cuáles andan
    todo: !g.bien.length && g.mal.length === Object.keys(V.fuentes).filter(n => ORGANISMO(n) === g.org).length,
    que: listaY(g.mal.map(n => QUE_ES[n] || n)), resto: listaY(g.bien.map(n => QUE_ES[n] || n)),
    linea: g.mal.length === 1 ? LINEA_GRIS[g.mal[0]] : null,
    soloAlturas: false, cubierto: false,
    // (v13h) Avisos caídos SIN ninguno en memoria: cartel enseguida, sin esperar las 6 h. Es la fuente que puede cambiar
    // el nivel (alerta) y la página no sabe si hay una.
    avisosSinMem: g.mal.includes("Avisos SHN")}));
}

function avisosArriba() {
  let h = "";
  if (V.prueba) h += `<div class="aviso-ejemplo">🧪 <b>MODO PRUEBA.</b> Datos reales de la corrida del ${ddmm(V.actualizado)} a las
    ${hhmm(V.actualizado)} h, <b>congelados: esta página no se actualiza</b>. No la uses para decidir: mirá el SHN y el INA.</div>`;
  if (V.ejemplo) {
    h += `<div class="aviso-ejemplo">🧪 Datos de EJEMPLO (${V.descripcion || "ficticio"}). No es un pronóstico real.`;
    if (window.EJEMPLOS) h += `<div class="ejs">${Object.keys(window.EJEMPLOS).map(k =>
      `<a href="?ej=${k}" class="${k === V.escenario ? "on" : ""}">${k}</a>`).join("")}</div>`;
    h += "</div>";
  }
  const horas = (Date.now() - new Date(V.actualizado)) / 36e5;
  if (!V.ejemplo && !V.prueba && horas > HORAS_VIEJO)
    h += `<div class="viejo">⏸️ Los datos tienen ${Math.floor(horas)} horas. El sistema puede estar sin conexión: consultá directamente al SHN.</div>`;
  // (20/11) Una fuente que no respondió en UNA corrida ya no saca cartel (pedido de Fernando: llamaba más la atención
  // que el pronóstico y la falla es del sitio de Hidrografía, no nuestra). Va en gris debajo de la hora (cabecera()).
  // El cartel vuelve solo si hace más de HORAS_VIEJO que no se puede leer: ahí sí cambia lo que la página sabe.
  const SITIO = {"Hidrografía": `<a href="https://www.hidro.gob.ar/Oceanografia/Pronostico.asp">Hidrografía</a>`,
                 "INA": `<a href="https://alerta.ina.gob.ar/a5/diario/reporte_diario">INA</a>`};
  const SITIO_ALTURAS = `<a href="${URL_ALTURAS}">Hidrografía</a>`;
  // (01/12, v13b, Fernando) Si lo único que falta son las alturas medidas, sin cartel: la línea "Altura actual en San
  // Fernando: ver en Hidrografía" de la portada ya lo dice y manda a la tabla del SHN. El pronóstico no cambia.
  for (const a of atrasos())
    if ((a.horas !== null && a.horas > HORAS_VIEJO || a.avisosSinMem) && !a.cubierto)
      h += a.todo
        ? `<div class="viejo">⏸️ ${SITIO[a.org] || a.org} no responde desde hace ${Math.floor(a.horas)} horas.
            Si hay riesgo de marea alta, consultá directamente su página.</div>`
        : `<div class="viejo">⏸️ Sin ${a.que} de ${a.soloAlturas ? SITIO_ALTURAS : (SITIO[a.org] || a.org)} desde hace
            ${Math.floor(a.horas)} horas.${a.resto ? ` ${a.resto[0].toUpperCase() + a.resto.slice(1)} se ${/ y |^l[ao]s /.test(a.resto) ? "siguen" : "sigue"} leyendo bien.` : ""}</div>`;
  return h;
}

function pie() {
  const f = new Date(V.actualizado);
  return `<footer>
    <p><b>Última actualización:</b> ${ddmm(V.actualizado)} ${hhmm(V.actualizado)} h. Alturas en la escala de ${V.referencia}
       (no hay estación oficial en Tigre; allá la marea llega aprox. 1 hora después).</p>
    <p><b>Es una ayuda para decidir, no un sistema de alerta oficial.</b> No reemplaza al
       <a href="https://www.hidro.gob.ar/">Servicio de Hidrografía Naval</a>, al
       <a href="https://www.ina.gob.ar/">INA</a> ni a Defensa Civil.</p>
    <p>Datos del SHN y del INA, procesados por mareatigre.</p>
    <details><summary>¿De dónde salen los datos?</summary>
      <p>Servicio de Hidrografía Naval (SHN):</p>
      <ul>
        <li><a href="https://www.hidro.gob.ar/Oceanografia/Pronostico.asp">Pronóstico mareológico</a> (pleamares y bajamares oficiales)</li>
        <li><a href="https://www.hidro.gov.ar/oceanografia/alturashorarias.asp">Alturas horarias</a> (lo que se mide en San Fernando)</li>
        <li><a href="https://api.shn.gob.ar/imagenes-modelo/curvas_altura-total/Alturatotal_San_Fernando.svg">Modelo de Altura Total, San Fernando</a> (curva de ~4 días${versionModelo() ? `; última versión publicada por el SHN: ${versionModelo()}` : ""})</li>
        <li><a href="https://www.hidro.gov.ar/oceanografia/AACRIOPLA.asp">Avisos de crecida del Río de la Plata</a></li>
      </ul>
      <p>Instituto Nacional del Agua (INA): <a href="https://alerta.ina.gob.ar/a5/diario/reporte_diario">reporte diario de los ríos</a> (Paraná en Rosario y Frente del Delta)
        y <a href="https://ina.gob.ar/alerta/index.php?seccion=10">pronóstico a 4 días en San Fernando</a> (experimental; solo se muestra para comparar, no entra en el cálculo).</p>
      <p>Historia (para el efecto del río): Copernicus Argentina y Kovacevic (2026),
        <a href="https://doi.org/10.5281/zenodo.23452318">doi:10.5281/zenodo.23452318</a>, CC BY 4.0;
        lecturas de Prefectura Naval publicadas por el INA.</p>
    </details>
  </footer>`;
}

function cabecera(activa) {
  const L = [["index.html", "Hoy"], ["probabilidades.html", "Probabilidades"], ["resultados.html", "Historial"], ["bajante.html", "Bajante"]];
  // Modelo del SHN sin actualizar: nota chica y gris (no es una falla nuestra ni un riesgo, pero cambia lo que se ve).
  // Con estado.js de vigia_servidor v4 (sin `usado`/`atrasado`), vigente=false quería decir "viejo y no usado".
  const mo = V.modelo, atras = mo && (mo.atrasado ?? mo.vigente === false), usado = mo && (mo.usado ?? mo.vigente);
  const notaModelo = !atras ? "" : `<p class="actualizado chico mut" style="margin-top:-8px">Última versión del modelo de Hidrografía: ${versionModelo()}</p>`;
  // (20/11) Organismo que no respondió en esta corrida: en gris, la última vez que se leyó bien.
  // (v13b) Sin la línea de las alturas cuando son lo único que falta: va en la portada ("ver en Hidrografía").
  const notaFuentes = atrasos().filter(a => !a.cubierto).map(a => `<p class="actualizado chico mut" style="margin-top:-8px">` +
    (a.todo ? (a.t ? `Últimos datos de ${a.org}: ${cuando(a.t)}` : `${a.org} no respondió en la última consulta`)
            : (a.t ? `${a.linea || `Últimas ${a.soloAlturas ? "alturas medidas" : "lecturas"}`} de ${a.org}: ${cuando(a.t)}`
                   : `Sin ${a.que} de ${a.org} en la última consulta`)) + `</p>`).join("");
  // (v19f) Avisos del SHN leídos por Claude: línea gris con lo que vio y cuándo (si no hay un aviso cargado en memoria).
  const B = buzonAvisos, notaBuzon = !B || V.avisos_memoria || !(V.fuentes || {}).hasOwnProperty("Avisos SHN") || V.fuentes["Avisos SHN"] ? "" :
    `<p class="actualizado chico mut" style="margin-top:-8px">Avisos del SHN: ${B.alerta ? (B.emision || "aviso vigente").replace(/ N° /, " Nº ")
      : B.emision && /^CESE/i.test(B.emision) ? "terminó la alerta (cese)" : "ninguno vigente"} (visto ${cuando(B.t)})</p>`;
  return `<header class="top"><a class="marca" href="${enl('index.html')}">🌊 Vigía de Marea · Tigre</a>
    <nav>${L.filter(l => l[0] !== activa).map(l => `<a href="${enl(l[0])}">${l[1]}</a>`).join("")}</nav></header>
    <p class="actualizado">Última actualización: <b>${cuando(V.actualizado)}</b></p>${notaModelo}${notaFuentes}${notaBuzon}`;
}
