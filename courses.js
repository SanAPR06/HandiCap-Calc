// Canchas cargadas. Fuente: tarjetas de TheGrint.
// par: [ida, vuelta]; parD: par de damas si es distinto.
// Cada salida: n = nombre, cr = Course Rating 18, s = Slope 18, y = [yardas ida, yardas vuelta], d = salida de damas.
const COURSES = [
  {
    id: 'anaucos', name: 'Los Anaucos Golf Club', city: 'Caracas', par: [35, 35],
    tees: [
      { n: 'Blanco/Negro', cr: 68.2, s: 125, y: [2770, 2892] },
      { n: 'Azul/Negro',   cr: 68.1, s: 119, y: [2748, 2892] },
      { n: 'Blanco/Azul',  cr: 68.1, s: 119, y: [2770, 2748] },
      { n: 'Rojo/Ocre',    cr: 64.1, s: 115, y: [2259, 2514] },
      { n: 'Rojo/Ocre',    cr: 68.8, s: 119, y: [2259, 2514], d: true },
    ],
  },
  {
    id: 'ccc', name: 'Caracas Country Club', city: 'Caracas', par: [36, 35],
    tees: [
      { n: 'Negro',  cr: 71.2, s: 120, y: [3521, 3245] },
      { n: 'Azul',   cr: 69.0, s: 116, y: [3282, 3072] },
      { n: 'Blanco', cr: 66.7, s: 112, y: [3040, 2725] },
      { n: 'Ocre',   cr: 64.9, s: 106, y: [2862, 2578] },
      { n: 'Verde',  cr: 61.8, s: 102, y: [2300, 2316] },
      { n: 'Azul',   cr: 75.0, s: 132, y: [3282, 3072], d: true },
      { n: 'Blanco', cr: 71.4, s: 128, y: [3040, 2725], d: true },
      { n: 'Ocre',   cr: 69.9, s: 122, y: [2862, 2578], d: true },
      { n: 'Verde',  cr: 65.6, s: 112, y: [2300, 2316], d: true },
    ],
  },
  {
    id: 'izcaragua', name: 'Izcaragua Country Club', city: 'Caracas', par: [35, 36],
    tees: [
      { n: 'Negro',  cr: 71.8, s: 129, y: [3208, 3349] },
      { n: 'Azul',   cr: 70.6, s: 128, y: [3075, 3239] },
      { n: 'Blanco', cr: 68.4, s: 126, y: [2849, 3046] },
      { n: 'Ocre',   cr: 66.1, s: 113, y: [2569, 2689] },
      { n: 'Verde',  cr: 64.1, s: 109, y: [2439, 2435] },
      { n: 'Negro',  cr: 77.3, s: 139, y: [3208, 3349], d: true },
      { n: 'Azul',   cr: 76.4, s: 135, y: [3075, 3239], d: true },
      { n: 'Blanco', cr: 73.7, s: 133, y: [2849, 3046], d: true },
      { n: 'Ocre',   cr: 69.9, s: 124, y: [2569, 2689], d: true },
      { n: 'Verde',  cr: 67.7, s: 119, y: [2439, 2435], d: true },
    ],
  },
  {
    id: 'lagunita', name: 'Lagunita Country Club', city: 'Caracas', par: [35, 35], parD: [36, 36],
    tees: [
      { n: 'Negro',  cr: 71.5, s: 118, y: [3387, 3522] },
      { n: 'Azul',   cr: 70.9, s: 114, y: [3337, 3446] },
      { n: 'Blanco', cr: 69.8, s: 110, y: [3171, 3265] },
      { n: 'Ocre',   cr: 66.3, s: 105, y: [2867, 2901] },
      { n: 'Blanco', cr: 75.5, s: 131, y: [3171, 3265], d: true },
      { n: 'Ocre',   cr: 71.3, s: 123, y: [2867, 2901], d: true },
    ],
  },
  {
    id: 'vallearriba', name: 'Valle Arriba Golf Club', city: 'Caracas', par: [35, 35], parD: [35, 36],
    tees: [
      { n: 'Azul',   cr: 70.1, s: 135, y: [3082, 3209] },
      { n: 'Blanco', cr: 68.8, s: 131, y: [2974, 3116] },
      { n: 'Ocre',   cr: 66.0, s: 126, y: [2693, 2782] },
      { n: 'Blanco', cr: 74.1, s: 142, y: [2974, 3116], d: true },
      { n: 'Ocre',   cr: 70.8, s: 131, y: [2693, 2782], d: true },
    ],
  },
  {
    id: 'junko', name: 'Junko Golf Club', city: 'El Junquito', par: [37, 33], parD: [37, 34],
    tees: [
      { n: 'Azul',   cr: 69.7, s: 120, y: [3552, 2545] },
      { n: 'Blanco', cr: 69.5, s: 119, y: [3411, 2452] },
      { n: 'Ocre',   cr: 63.2, s: 106, y: [2792, 2295] },
      { n: 'Blanco', cr: 70.4, s: 124, y: [3411, 2452], d: true },
      { n: 'Ocre',   cr: 70.1, s: 113, y: [2792, 2295], d: true },
    ],
  },
];

// Datos de una salida para 18 hoyos o para 9 (nine: 0 = ida, 1 = vuelta).
// El rating de 9 hoyos es una estimación: par de esos 9 + (rating − par) × proporción de yardas.
function teeData(course, tee, nine) {
  const par = tee.d && course.parD ? course.parD : course.par;
  const par18 = par[0] + par[1];
  if (nine === undefined || nine === null) return { cr: tee.cr, slope: tee.s, par: par18 };
  const share = tee.y[nine] / (tee.y[0] + tee.y[1]);
  return { cr: Math.round((par[nine] + (tee.cr - par18) * share) * 10) / 10, slope: tee.s, par: par[nine] };
}
