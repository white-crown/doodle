// Shared config, themes and shapes for the phone, display and operator pages.

var _params = new URLSearchParams(location.search);

// Publishable key: safe in the browser, access is limited by RLS (see supabase/schema.sql).
window.DW = {
  SUPABASE_URL: 'https://dwwsyaanyisevtioaiht.supabase.co',
  SUPABASE_KEY: 'sb_publishable_Ynnr4pueZ2Rfqhq4uPXCNQ_V8k-Bj-O',
  BUCKET: 'doodle-wall',
  TABLE: 'doodle_drawings',
  EVENTS_TABLE: 'doodle_events',
  // ?e=<event> picks the wall. Each wall has its own drawings and theme.
  EVENT: (_params.get('e') || 'main').slice(0, 40),
  // ?theme= forces a theme for previewing; normally the operator picks it.
  THEME_OVERRIDE: _params.get('theme'),
  MAX_PARAM: +_params.get('max') || 0,
};

DW.client = function () {
  return supabase.createClient(DW.SUPABASE_URL, DW.SUPABASE_KEY);
};

DW.imageUrl = function (path) {
  return DW.SUPABASE_URL + '/storage/v1/object/public/' + DW.BUCKET + '/' + path;
};

function starPath(cx, cy, outer, inner, points) {
  var d = '';
  for (var i = 0; i < points * 2; i++) {
    var r = i % 2 === 0 ? outer : inner;
    var a = -Math.PI / 2 + (i * Math.PI) / points;
    d += (i === 0 ? 'M' : 'L') + (cx + r * Math.cos(a)).toFixed(2) + ' ' + (cy + r * Math.sin(a)).toFixed(2) + ' ';
  }
  return d + 'Z';
}

// Six round petals around a round middle. Every circle winds the same way, so they merge.
function flowerPath() {
  function circle(cx, cy, r) {
    return 'M' + (cx + r).toFixed(1) + ' ' + cy.toFixed(1) + ' A' + r + ' ' + r + ' 0 1 1 ' + (cx - r).toFixed(1) + ' ' + cy.toFixed(1) +
      ' A' + r + ' ' + r + ' 0 1 1 ' + (cx + r).toFixed(1) + ' ' + cy.toFixed(1) + ' Z ';
  }
  var d = '';
  for (var i = 0; i < 6; i++) {
    var a = -Math.PI / 2 + i * Math.PI / 3;
    d += circle(50 + Math.cos(a) * 26, 50 + Math.sin(a) * 26, 20);
  }
  return d + circle(50, 50, 18);
}

// Qatar outline (geoBoundaries, simplified). 1000-tall version for the display map,
// 100-box version for the phone shape.
DW.QATAR_MAP = { w: 488, h: 1000, d: 'M268.8 0.0 L253.6 11.2 L242.3 6.1 L236.2 11.8 L234.2 7.1 L212.9 44.8 L199.9 52.4 L193.3 46.3 L185.4 53.8 L178.5 47.8 L175.3 58.6 L152.0 68.3 L155.5 85.6 L152.9 101.8 L145.1 101.6 L146.1 113.1 L136.4 117.9 L133.7 104.9 L127.9 105.0 L131.9 142.2 L110.1 192.7 L126.4 200.3 L124.9 226.5 L110.2 233.2 L112.1 220.4 L96.8 207.9 L83.9 226.2 L89.5 248.9 L76.2 266.6 L81.6 301.9 L95.2 317.1 L115.0 311.8 L119.7 299.8 L127.5 307.0 L114.2 322.2 L116.2 332.1 L109.4 334.7 L101.6 322.7 L91.0 332.1 L94.1 337.6 L83.8 365.7 L88.3 386.2 L74.7 368.9 L63.0 364.8 L65.3 352.6 L59.0 340.5 L69.5 312.3 L53.2 307.2 L51.6 299.5 L46.9 311.1 L55.7 321.6 L35.4 318.0 L23.4 331.0 L30.6 336.7 L41.7 332.8 L45.9 358.1 L36.5 373.2 L46.5 384.5 L50.1 394.7 L45.5 398.2 L53.2 410.5 L40.2 411.4 L26.2 372.6 L3.6 387.9 L10.6 397.1 L0.0 436.6 L6.9 453.0 L10.5 508.1 L5.4 524.6 L11.3 619.3 L32.4 650.8 L25.4 696.5 L54.5 734.5 L61.0 758.3 L55.9 784.6 L64.7 804.2 L60.4 822.6 L33.0 837.9 L98.7 958.1 L130.9 980.3 L186.6 1000.0 L295.3 979.4 L294.4 940.7 L303.6 923.8 L293.5 927.8 L286.2 923.3 L285.8 912.0 L282.6 918.1 L249.3 912.3 L252.1 898.1 L281.6 890.6 L284.3 896.1 L288.3 878.5 L297.9 902.5 L298.1 897.4 L305.7 901.4 L308.0 891.8 L318.1 889.5 L326.0 911.8 L320.5 921.0 L317.8 915.3 L317.6 926.1 L311.3 924.3 L314.4 949.2 L336.4 928.2 L333.0 922.4 L346.8 891.4 L346.2 902.5 L356.4 894.4 L358.1 899.9 L367.1 889.5 L366.4 876.1 L369.8 879.6 L389.8 834.1 L392.2 815.1 L387.8 820.4 L382.8 814.4 L394.0 812.5 L386.4 811.2 L391.6 798.6 L394.4 811.6 L395.9 785.2 L440.9 738.3 L456.3 705.5 L445.3 707.8 L449.1 700.7 L486.9 671.4 L454.7 688.5 L451.1 666.4 L455.6 665.2 L459.8 679.2 L484.2 666.9 L466.3 661.8 L469.6 673.2 L463.8 664.3 L469.0 673.5 L461.8 674.2 L460.2 644.1 L466.7 632.3 L460.9 586.0 L469.1 565.1 L455.0 543.8 L464.6 533.6 L471.6 536.8 L460.0 507.6 L452.9 515.9 L447.6 512.6 L448.1 519.1 L443.6 508.9 L429.3 516.5 L432.9 503.8 L422.1 513.7 L412.2 509.2 L424.4 493.8 L413.7 487.5 L419.7 472.0 L404.0 467.4 L423.9 458.7 L415.1 453.5 L422.6 451.6 L421.5 444.3 L406.3 438.7 L409.5 434.2 L410.8 441.5 L418.2 443.0 L412.7 437.1 L417.7 434.3 L422.4 443.3 L420.6 424.5 L409.8 416.7 L422.7 424.2 L425.4 420.0 L419.2 421.3 L404.7 407.3 L421.2 403.4 L397.2 405.1 L387.8 382.2 L400.3 367.3 L397.9 330.8 L422.8 321.2 L430.1 308.3 L429.9 294.0 L418.7 289.2 L423.3 281.1 L416.2 283.6 L404.5 276.3 L431.2 268.2 L435.1 280.0 L426.7 283.3 L437.6 283.2 L439.2 288.8 L445.5 285.9 L451.5 266.7 L448.4 250.8 L442.7 248.2 L439.3 256.5 L421.8 242.5 L434.8 246.3 L440.1 228.8 L433.2 230.5 L448.6 217.8 L453.3 226.4 L446.3 176.5 L488.4 154.2 L483.5 147.8 L488.1 154.1 L480.4 151.9 L446.4 176.0 L441.7 159.2 L435.6 159.6 L441.7 158.6 L435.6 158.5 L474.6 151.2 L465.4 147.0 L467.1 151.0 L447.9 157.3 L450.0 148.1 L467.3 139.0 L474.9 143.5 L463.6 138.2 L448.4 144.0 L458.6 138.8 L449.4 137.7 L453.6 133.2 L465.8 136.0 L456.3 130.8 L469.1 128.7 L486.3 137.7 L467.2 128.0 L453.5 130.1 L439.7 142.2 L428.9 137.2 L428.3 129.6 L422.0 134.4 L428.4 128.1 L421.9 134.3 L395.0 118.5 L369.8 124.8 L350.4 114.8 L347.5 87.8 L325.5 62.9 L326.1 33.1 L268.8 0.0 Z' };
var QATAR_D100 = 'M52.4 2.0 L50.9 3.1 L49.8 2.6 L49.3 3.1 L49.1 2.7 L47.0 6.3 L45.8 7.0 L45.1 6.4 L44.4 7.2 L43.7 6.6 L43.4 7.6 L41.2 8.6 L41.5 10.2 L41.3 11.8 L40.5 11.8 L40.6 12.9 L39.7 13.3 L39.4 12.1 L38.9 12.1 L39.2 15.7 L37.1 20.5 L38.7 21.2 L38.6 23.7 L37.2 24.4 L37.3 23.2 L35.9 22.0 L34.6 23.7 L35.2 25.9 L33.9 27.6 L34.4 31.0 L35.7 32.4 L37.6 31.9 L38.1 30.8 L38.8 31.5 L37.5 32.9 L37.7 33.9 L37.1 34.1 L36.3 33.0 L35.3 33.9 L35.6 34.4 L34.6 37.1 L35.1 39.1 L33.7 37.4 L32.6 37.0 L32.8 35.8 L32.2 34.7 L33.2 32.0 L31.7 31.5 L31.5 30.8 L31.1 31.9 L31.9 32.9 L30.0 32.5 L28.8 33.8 L29.5 34.3 L30.6 33.9 L31.0 36.4 L30.1 37.8 L31.0 38.9 L31.4 39.9 L30.9 40.2 L31.7 41.4 L30.4 41.5 L29.1 37.8 L26.9 39.2 L27.6 40.1 L26.6 43.9 L27.2 45.5 L27.6 50.8 L27.1 52.4 L27.7 61.5 L29.7 64.5 L29.0 68.9 L31.8 72.5 L32.4 74.8 L31.9 77.3 L32.8 79.2 L32.4 81.0 L29.7 82.4 L36.1 94.0 L39.1 96.1 L44.5 98.0 L54.9 96.0 L54.8 92.3 L55.7 90.7 L54.8 91.1 L54.1 90.6 L54.0 89.6 L53.7 90.1 L50.5 89.6 L50.8 88.2 L53.6 87.5 L53.9 88.0 L54.3 86.3 L55.2 88.6 L55.2 88.2 L55.9 88.5 L56.1 87.6 L57.1 87.4 L57.9 89.5 L57.3 90.4 L57.1 89.9 L57.1 90.9 L56.5 90.7 L56.8 93.1 L58.9 91.1 L58.5 90.6 L59.9 87.6 L59.8 88.6 L60.8 87.9 L61.0 88.4 L61.8 87.4 L61.8 86.1 L62.1 86.4 L64.0 82.1 L64.2 80.2 L63.8 80.8 L63.3 80.2 L64.4 80.0 L63.7 79.9 L64.2 78.7 L64.4 79.9 L64.6 77.4 L68.9 72.9 L70.4 69.7 L69.3 69.9 L69.7 69.3 L73.3 66.5 L70.2 68.1 L69.9 66.0 L70.3 65.9 L70.7 67.2 L73.1 66.0 L71.3 65.5 L71.7 66.6 L71.1 65.8 L71.6 66.7 L70.9 66.7 L70.8 63.8 L71.4 62.7 L70.8 58.3 L71.6 56.2 L70.3 54.2 L71.2 53.2 L71.8 53.5 L70.7 50.7 L70.1 51.5 L69.5 51.2 L69.6 51.8 L69.2 50.9 L67.8 51.6 L68.1 50.4 L67.1 51.3 L66.1 50.9 L67.3 49.4 L66.3 48.8 L66.9 47.3 L65.4 46.9 L67.3 46.0 L66.4 45.5 L67.1 45.4 L67.0 44.7 L65.6 44.1 L65.9 43.7 L66.0 44.4 L66.7 44.5 L66.2 44.0 L66.7 43.7 L67.1 44.6 L67.0 42.8 L65.9 42.0 L67.2 42.7 L67.4 42.3 L66.8 42.4 L65.4 41.1 L67.0 40.7 L64.7 40.9 L63.8 38.7 L65.0 37.3 L64.8 33.8 L67.2 32.8 L67.9 31.6 L67.8 30.2 L66.8 29.8 L67.2 29.0 L66.5 29.2 L65.4 28.5 L68.0 27.7 L68.3 28.9 L67.5 29.2 L68.6 29.2 L68.7 29.7 L69.3 29.4 L69.9 27.6 L69.6 26.1 L69.1 25.8 L68.7 26.6 L67.1 25.3 L68.3 25.6 L68.8 24.0 L68.2 24.1 L69.6 22.9 L70.1 23.7 L69.4 18.9 L73.5 16.8 L73.0 16.2 L73.4 16.8 L72.7 16.6 L69.4 18.9 L69.0 17.3 L68.4 17.3 L69.0 17.2 L68.4 17.2 L72.1 16.5 L71.3 16.1 L71.4 16.5 L69.6 17.1 L69.8 16.2 L71.4 15.3 L72.2 15.8 L71.1 15.3 L69.6 15.8 L70.6 15.3 L69.7 15.2 L70.1 14.8 L71.3 15.1 L70.4 14.6 L71.6 14.4 L73.3 15.2 L71.4 14.3 L70.1 14.5 L68.8 15.7 L67.8 15.2 L67.7 14.4 L67.1 14.9 L67.7 14.3 L67.1 14.9 L64.5 13.4 L62.1 14.0 L60.2 13.0 L59.9 10.4 L57.8 8.0 L57.9 5.2 L52.4 2.0 Z';

// Every shape lives in a 100 x 100 box.
var SHAPES = {
  star: { label: 'Star', d: starPath(50, 54, 46, 20, 5) },
  tree: { label: 'Tree',
    d: 'M50 4 L72 34 L62 34 L81 59 L69 59 L90 85 L57 85 L57 97 L43 97 L43 85 L10 85 L31 59 L19 59 L38 34 L28 34 Z' },
  ornament: { label: 'Ornament',
    d: 'M42 10 L58 10 L58 23 L42 23 Z M85 58 A35 35 0 1 1 15 58 A35 35 0 1 1 85 58 Z' },
  gingerbread: { label: 'Gingerbread',
    d: 'M50 4 C61 4 67 13 64 23 C63 26 62 28 60 29 L84 32 C93 33 93 46 84 47 L64 47 L66 62 L81 86 C85 95 74 100 69 92 L50 71 L31 92 C26 100 15 95 19 86 L34 62 L36 47 L16 47 C7 46 7 33 16 32 L40 29 C38 28 37 26 36 23 C33 13 39 4 50 4 Z' },
  stocking: { label: 'Stocking',
    d: 'M32 4 L72 4 L72 22 L68 22 L68 54 C68 61 65 66 59 71 L43 87 C35 96 18 95 14 84 C10 74 16 67 23 62 L36 53 L36 22 L32 22 Z' },
  bell: { label: 'Bell',
    d: 'M50 6 C54 6 57 9 57 13 C71 17 77 29 77 45 C77 61 81 70 89 77 L89 83 L11 83 L11 77 C19 70 23 61 23 45 C23 29 29 17 43 13 C43 9 46 6 50 6 Z M41 87 A9 9 0 0 0 59 87 Z' },

  face: { label: 'Face',
    d: 'M50 3 C70 3 84 14 85 38 C88 38 90 41 90 46 L90 56 C90 62 88 65 84 66 C82 72 79 76 74 82 C66 91 58 97 50 97 C42 97 34 91 26 82 C21 76 18 72 16 66 C12 65 10 62 10 56 L10 46 C10 41 12 39 15 38 C16 14 30 3 50 3 Z' },

  cake: { label: 'Cake',
    d: 'M47 6 C47 2 53 2 53 6 C53 9 51 11 50 12 C49 11 47 9 47 6 Z M47 14 L53 14 L53 34 L47 34 Z M14 34 L86 34 C90 34 92 36 92 40 L92 90 L8 90 L8 40 C8 36 10 34 14 34 Z M4 90 L96 90 L96 96 L4 96 Z' },
  gift: { label: 'Gift',
    d: 'M8 40 L92 40 L92 56 L86 56 L86 94 L14 94 L14 56 L8 56 Z M50 40 C40 22 22 18 24 30 C25 36 38 40 50 40 Z M50 40 C60 22 78 18 76 30 C75 36 62 40 50 40 Z' },
  ring: { label: 'Ring',
    d: 'M84 62 A34 34 0 1 1 16 62 A34 34 0 1 1 84 62 Z M74 62 A24 24 0 1 0 26 62 A24 24 0 1 0 74 62 Z M36 16 L43 6 L57 6 L64 16 L50 28 Z' },
  dove: { label: 'Dove',
    d: 'M10 52 C20 50 30 52 38 56 C36 40 30 26 20 14 C36 18 50 32 56 50 C62 44 70 40 78 40 C84 40 88 44 90 46 L98 48 L90 52 C88 60 80 68 68 72 C58 76 46 76 36 72 L18 80 C22 72 26 68 28 64 C22 60 16 56 10 52 Z' },
  flower: { label: 'Flower', d: flowerPath() },
  weddingcake: { label: 'Wedding cake',
    d: 'M36 14 L64 14 L64 36 L76 36 L76 62 L88 62 L88 92 L12 92 L12 62 L24 62 L24 36 L36 36 Z' },

  qatar: { label: 'Qatar', d: QATAR_D100 },
  falcon: { label: 'Falcon',
    d: 'M46 10 C54 6 64 10 66 18 L77 22 L66 26 C66 30 64 32 62 34 C72 42 78 56 76 70 C75 78 70 84 64 88 L68 96 L56 96 L54 90 L46 90 L44 96 L32 96 L36 88 C28 82 24 70 26 58 C28 44 34 36 42 32 C38 26 38 16 46 10 Z' },
  dhow: { label: 'Dhow',
    d: 'M50 6 L50 60 L16 60 C24 42 36 22 50 6 Z M55 16 L55 60 L82 60 C78 44 68 28 55 16 Z M6 65 L94 65 L80 86 L20 86 Z' },
  palm: { label: 'Palm',
    d: 'M47 96 C48 80 49 62 48 46 C40 50 28 58 18 66 C22 54 32 44 42 40 C32 38 20 40 8 46 C14 34 30 28 44 32 C38 24 30 18 22 16 C34 12 44 18 50 28 C56 18 66 12 78 16 C70 18 62 24 56 32 C70 28 86 34 92 46 C80 40 68 38 58 40 C68 44 78 54 82 66 C72 58 60 50 52 46 C51 62 52 80 53 96 Z' },
  dallah: { label: 'Dallah',
    d: 'M45 4 L55 4 L57 12 C62 14 64 18 62 22 C67 24 68 30 63 34 C70 42 74 56 72 70 C80 70 86 64 86 56 C86 50 82 46 76 46 L76 40 C86 40 92 48 92 57 C92 68 84 76 71 76 C68 86 61 92 50 92 C38 92 31 86 29 76 C27 62 30 48 37 37 C28 33 18 24 10 12 C20 18 28 23 37 26 C36 22 38 18 42 16 C40 12 42 8 45 4 Z' },
  heart: { label: 'Heart',
    d: 'M50 90 C20 70 6 52 6 34 C6 18 18 8 31 8 C40 8 46 13 50 20 C54 13 60 8 69 8 C82 8 94 18 94 34 C94 52 80 70 50 90 Z' },

  // Qatar National Day shapes, traced from the client art (assets in assets/qatar).
  dallahcups: { label: "Dallah",
    d: 'M42.7 3.1 L44.2 3.0 L44.8 3.3 L45.4 3.7 L45.8 4.4 L46.0 5.3 L46.0 7.3 L47.1 8.2 L47.8 9.3 L48.0 10.9 L47.8 12.0 L47.0 13.6 L47.0 14.0 L48.6 15.2 L49.4 16.1 L50.3 21.9 L52.7 22.7 L54.7 23.8 L56.5 25.2 L58.1 27.0 L59.2 28.8 L60.1 31.1 L60.1 34.9 L60.3 35.1 L64.5 34.1 L67.7 33.7 L71.5 33.5 L74.8 33.7 L77.8 34.4 L80.9 35.7 L83.6 37.5 L84.5 38.5 L84.8 39.1 L84.5 39.7 L84.0 39.9 L80.9 38.8 L79.1 38.6 L76.4 38.5 L73.1 38.8 L69.9 39.7 L66.3 41.3 L63.4 43.3 L61.4 45.4 L59.6 48.1 L58.9 49.6 L58.2 51.9 L58.0 53.5 L57.9 55.7 L59.2 58.8 L60.1 61.5 L61.5 67.1 L62.1 72.9 L61.9 77.6 L61.0 83.7 L60.4 86.6 L59.3 90.2 L58.1 93.1 L56.8 95.8 L56.5 96.2 L55.4 96.8 L32.1 97.0 L30.8 96.4 L28.7 92.2 L26.9 87.5 L25.7 83.0 L25.2 78.5 L25.1 78.4 L24.2 78.8 L23.6 78.9 L21.6 78.6 L20.7 78.1 L19.9 77.4 L19.0 75.8 L18.8 74.9 L18.8 73.8 L19.1 73.2 L19.8 72.3 L20.2 72.0 L21.1 71.8 L21.8 72.0 L22.7 72.5 L22.5 71.4 L22.0 70.0 L18.4 66.8 L10.7 60.6 L9.2 58.4 L7.9 55.9 L7.0 53.5 L6.5 51.2 L6.5 48.1 L7.1 45.4 L8.5 42.7 L10.1 40.8 L11.5 39.7 L13.0 38.8 L14.4 38.4 L17.5 37.8 L18.4 37.4 L19.1 36.7 L20.6 33.5 L22.2 31.5 L23.6 30.5 L26.3 29.5 L27.4 28.9 L28.6 27.7 L30.3 25.3 L31.6 24.1 L33.9 22.9 L36.6 22.0 L37.1 21.4 L37.3 20.5 L37.4 16.7 L37.6 16.1 L38.2 15.4 L39.6 14.3 L39.9 13.8 L39.8 13.2 L39.3 11.6 L39.4 9.8 L39.9 8.7 L41.2 7.3 L41.1 5.3 L41.4 4.2 L41.9 3.5 Z M20.7 42.0 L18.4 42.2 L15.5 42.9 L13.7 43.8 L12.8 44.5 L12.1 45.6 L11.4 47.6 L11.2 49.9 L11.4 52.1 L11.8 53.5 L12.5 54.8 L14.8 57.7 L18.4 61.1 L24.2 65.9 L25.4 67.1 L25.6 67.1 L26.2 64.0 L27.3 59.9 L28.4 57.3 L30.3 53.9 L31.0 52.1 L31.3 50.1 L31.2 48.1 L30.8 46.7 L30.5 46.4 L28.5 46.1 L27.4 45.7 L26.7 45.2 L25.7 44.1 L24.9 42.2 L22.9 42.0 Z M75.9 53.5 L81.6 53.3 L88.7 53.4 L92.1 53.9 L93.0 54.3 L93.2 54.6 L93.3 55.2 L92.3 56.4 L91.6 58.6 L91.1 60.6 L90.6 64.4 L89.7 67.6 L88.5 70.2 L87.5 71.8 L86.7 72.5 L85.1 73.0 L83.1 73.1 L79.3 73.0 L77.8 72.8 L77.1 72.6 L76.1 71.8 L74.8 70.0 L73.9 68.2 L73.0 65.5 L71.3 58.2 L70.8 56.8 L69.8 55.7 L69.6 54.8 L69.9 54.5 L71.3 54.1 Z M78.2 77.2 L85.1 77.1 L90.1 77.3 L92.5 77.8 L93.1 78.1 L93.5 78.5 L93.5 79.2 L92.6 80.1 L91.8 82.6 L91.3 84.6 L90.8 88.6 L89.7 92.2 L88.8 94.0 L87.7 95.8 L86.7 96.5 L84.9 96.9 L83.1 97.0 L80.0 96.9 L77.5 96.5 L76.5 95.8 L75.6 94.9 L74.3 92.4 L73.0 88.6 L71.5 81.9 L71.0 80.6 L70.1 79.6 L69.8 78.8 L70.0 78.5 L70.6 78.2 L72.2 77.8 L75.3 77.4 Z' },
  qmap: { label: "Qatar map",
    d: 'M52.8 3.1 L54.0 3.0 L55.4 3.5 L56.7 4.2 L58.1 5.5 L58.8 7.1 L58.8 10.0 L59.0 10.3 L59.9 10.8 L60.4 11.4 L60.6 11.8 L60.9 14.1 L61.4 14.8 L62.1 15.3 L63.2 15.5 L65.0 15.2 L66.3 14.8 L67.2 14.8 L68.9 16.5 L70.1 17.4 L70.4 18.1 L70.5 21.0 L72.0 26.8 L71.7 27.3 L71.0 27.5 L70.8 27.3 L70.5 26.4 L69.9 26.2 L69.1 27.3 L69.0 27.7 L69.2 28.4 L69.7 28.9 L70.6 28.6 L71.1 28.6 L71.3 30.6 L71.1 31.1 L70.8 31.3 L70.1 31.5 L69.7 31.4 L69.4 31.1 L69.3 29.9 L68.6 29.7 L67.5 29.9 L66.7 30.6 L66.6 31.1 L66.8 31.3 L67.9 31.7 L68.6 32.5 L69.2 32.6 L69.5 33.1 L69.3 34.4 L69.0 34.7 L67.7 35.2 L67.2 35.2 L66.3 34.7 L66.1 35.1 L66.0 36.0 L66.6 37.3 L66.7 38.2 L66.7 38.7 L65.7 40.5 L65.5 41.4 L65.8 42.5 L67.7 44.3 L68.2 45.2 L68.4 46.1 L67.2 52.8 L67.4 54.6 L67.9 55.2 L68.6 55.4 L69.3 55.3 L69.9 54.9 L70.6 54.8 L71.7 54.9 L72.2 55.3 L72.4 55.7 L72.4 57.0 L72.9 58.2 L72.9 58.8 L72.6 63.8 L72.9 70.0 L71.3 72.9 L71.1 74.3 L70.6 75.4 L68.0 78.3 L66.1 81.7 L65.9 82.8 L65.9 85.3 L65.5 86.4 L64.5 87.5 L64.3 88.2 L64.4 90.0 L64.1 91.1 L63.2 92.0 L60.3 93.2 L60.0 93.8 L59.9 95.1 L58.6 96.2 L58.1 96.6 L57.8 96.5 L57.6 95.8 L57.7 95.1 L58.3 94.4 L58.5 93.5 L58.3 93.1 L57.2 92.0 L56.3 92.3 L55.6 92.3 L55.1 91.1 L54.9 90.9 L54.6 91.1 L54.1 92.0 L53.8 92.2 L51.3 92.4 L51.4 94.0 L51.1 94.4 L50.0 95.4 L48.9 96.0 L47.5 96.1 L46.2 96.7 L45.1 97.0 L43.1 97.0 L40.6 96.8 L38.8 96.3 L37.9 95.7 L36.2 93.1 L30.9 86.4 L30.7 85.9 L31.0 85.5 L32.8 83.9 L33.0 83.5 L33.1 82.6 L33.1 82.3 L32.3 81.7 L32.3 81.4 L32.6 77.6 L31.8 76.3 L31.1 74.1 L29.5 72.0 L29.4 71.6 L29.7 68.7 L29.7 66.9 L29.4 66.2 L28.2 64.9 L28.0 64.2 L27.9 59.3 L27.5 57.7 L27.3 55.5 L27.3 54.8 L27.9 53.0 L27.9 50.8 L27.1 45.8 L27.1 45.4 L27.7 44.5 L27.9 43.8 L27.5 41.6 L27.9 40.7 L28.3 40.5 L28.7 40.6 L30.6 44.1 L31.2 44.3 L32.1 44.2 L32.2 43.8 L32.1 41.4 L30.9 40.2 L30.6 39.8 L31.0 37.3 L30.9 36.2 L29.4 35.6 L29.2 35.3 L29.3 34.9 L29.6 34.6 L31.6 34.0 L32.0 33.5 L32.0 32.9 L32.3 32.6 L33.2 33.1 L33.5 33.3 L33.6 34.0 L33.0 36.9 L33.5 38.0 L33.8 39.6 L34.1 39.7 L34.8 39.7 L35.2 39.5 L35.5 39.1 L35.4 36.9 L35.7 35.5 L36.3 35.2 L37.5 35.6 L38.1 35.4 L39.1 33.5 L39.1 33.1 L38.8 33.0 L36.3 33.7 L35.7 33.6 L35.3 33.3 L34.7 32.2 L34.4 28.8 L34.5 28.4 L35.1 27.7 L35.3 27.3 L34.9 25.9 L34.9 25.2 L35.2 25.0 L35.9 24.9 L36.3 24.6 L36.3 23.7 L36.4 23.5 L36.8 23.3 L37.1 23.5 L38.1 25.1 L38.4 25.1 L38.9 24.6 L39.0 22.8 L38.8 22.4 L38.1 22.3 L37.9 22.0 L37.8 20.8 L37.8 20.3 L38.4 19.9 L38.7 18.8 L39.3 17.9 L39.4 13.4 L39.7 13.2 L39.9 13.3 L40.6 14.2 L40.9 14.1 L41.4 12.5 L42.5 10.0 L42.7 8.9 L43.1 8.4 L45.3 7.5 L47.8 7.1 L49.8 4.5 L51.8 4.0 Z' },
  lamp: { label: "Lamp",
    d: 'M36.7 23.1 L37.4 23.1 L37.9 23.3 L38.7 24.0 L39.3 25.4 L39.7 26.7 L40.4 30.6 L40.7 33.5 L40.6 34.4 L40.4 35.0 L39.8 35.7 L39.9 36.2 L43.0 37.4 L46.2 39.3 L49.1 41.5 L52.9 45.0 L55.8 45.4 L58.3 45.5 L61.9 45.5 L63.9 45.2 L67.5 44.5 L74.5 42.6 L78.5 41.7 L83.2 41.1 L86.4 40.9 L89.7 41.0 L92.2 42.3 L94.2 43.0 L96.8 43.6 L97.0 43.8 L94.7 44.5 L89.5 45.8 L84.1 47.4 L78.3 49.3 L74.3 50.9 L70.2 52.7 L67.3 54.3 L57.2 60.9 L52.7 63.4 L50.2 64.5 L47.5 65.4 L45.5 65.9 L42.6 66.3 L42.4 66.5 L42.6 67.2 L44.8 68.0 L46.9 69.1 L48.5 70.5 L49.8 72.2 L50.7 72.5 L51.5 73.0 L51.6 73.4 L51.6 74.8 L51.5 75.0 L51.1 75.3 L48.9 75.9 L46.4 76.4 L41.3 76.9 L36.1 76.9 L32.5 76.7 L29.4 76.2 L27.8 75.8 L27.1 75.5 L26.5 75.0 L26.3 73.2 L27.1 72.7 L28.3 72.3 L29.8 70.3 L31.4 68.9 L33.6 67.8 L35.4 67.4 L35.6 66.5 L35.4 66.3 L32.7 65.8 L30.0 65.2 L26.0 63.6 L24.0 62.5 L21.9 61.0 L20.3 59.1 L19.5 57.6 L19.3 57.5 L17.0 57.5 L15.7 56.9 L14.9 55.9 L14.7 55.3 L14.7 54.4 L14.9 53.9 L15.7 53.1 L17.5 52.3 L17.6 52.1 L13.6 49.3 L11.2 48.0 L6.9 46.1 L4.9 44.8 L3.9 43.8 L3.2 42.5 L3.0 41.6 L3.0 39.8 L3.5 38.4 L4.0 37.7 L4.9 37.1 L6.2 36.6 L8.9 36.1 L10.9 36.0 L16.6 36.1 L18.8 36.4 L20.6 37.0 L21.5 37.7 L22.2 38.6 L22.7 39.8 L22.9 40.9 L22.8 44.3 L26.2 41.3 L29.1 39.1 L31.8 37.4 L34.5 36.3 L34.6 36.2 L33.8 34.8 L33.4 33.9 L33.8 30.1 L34.2 27.9 L34.9 25.8 L35.8 24.0 L36.3 23.3 Z M12.1 39.0 L11.6 39.4 L11.1 40.2 L11.1 41.1 L11.4 41.8 L17.5 49.0 L19.0 51.0 L19.3 51.0 L19.4 49.9 L16.2 44.0 L13.7 40.4 L12.6 39.3 Z' },
  qface: { label: "Face",
    d: 'M47.4 3.1 L52.6 3.0 L55.9 3.3 L58.8 3.7 L62.4 4.6 L65.8 5.9 L69.1 7.8 L71.6 9.5 L73.9 11.6 L75.5 13.4 L77.7 16.5 L79.5 19.9 L80.9 23.0 L82.0 26.6 L82.8 30.4 L83.3 33.8 L83.6 38.5 L86.8 40.2 L88.5 41.6 L89.8 43.2 L90.5 44.3 L91.3 46.1 L91.8 47.9 L92.1 49.7 L92.1 52.1 L91.6 54.6 L90.7 56.6 L89.7 57.9 L88.4 59.2 L86.6 60.3 L84.1 61.1 L81.8 61.5 L81.1 65.1 L80.2 68.7 L79.3 71.6 L77.7 75.6 L76.2 79.0 L74.6 81.9 L73.0 84.4 L71.0 87.1 L68.9 89.3 L66.9 91.2 L65.1 92.5 L62.7 94.0 L60.2 95.2 L57.7 96.0 L55.7 96.5 L52.4 97.0 L48.5 97.0 L46.1 96.7 L43.8 96.3 L40.7 95.4 L38.0 94.2 L35.3 92.7 L32.7 90.7 L30.4 88.6 L27.9 85.7 L26.1 83.3 L24.1 79.9 L22.5 76.8 L21.0 73.0 L19.6 68.9 L18.7 65.6 L18.0 61.8 L14.1 59.8 L11.8 58.2 L10.6 57.1 L9.6 55.7 L8.9 54.6 L8.2 52.8 L7.9 51.2 L8.0 49.0 L8.4 46.5 L9.1 44.7 L10.0 43.2 L11.2 41.6 L12.7 40.2 L14.3 39.3 L15.9 38.7 L16.0 35.6 L16.5 32.2 L17.4 28.2 L18.5 24.6 L20.7 19.4 L22.5 16.5 L24.5 13.8 L26.7 11.6 L29.1 9.5 L31.3 8.0 L34.7 6.2 L37.4 5.1 L40.5 4.2 L43.8 3.5 Z' },
  camel: { label: "Camel",
    d: 'M69.9 11.5 L71.4 11.4 L73.2 11.8 L75.0 13.0 L76.3 14.2 L89.1 14.2 L91.1 14.5 L92.6 15.0 L94.4 16.2 L96.0 18.2 L96.6 19.5 L97.0 22.2 L96.5 24.9 L94.7 27.4 L93.8 28.1 L92.2 29.0 L89.4 29.8 L89.3 38.3 L89.1 41.0 L88.5 44.2 L87.1 48.6 L85.6 52.0 L84.0 54.7 L82.2 57.1 L79.9 59.5 L77.9 61.1 L76.3 61.9 L73.6 63.0 L71.1 63.2 L70.3 63.5 L69.9 64.1 L69.0 67.0 L67.7 69.7 L66.1 71.9 L63.9 73.9 L63.2 78.0 L63.2 79.1 L63.5 79.3 L65.8 79.5 L66.7 79.7 L67.8 80.3 L69.2 81.8 L70.1 83.3 L70.3 84.7 L70.3 86.0 L69.6 87.4 L69.1 87.9 L67.8 88.6 L57.3 88.6 L55.7 87.9 L55.1 87.4 L53.9 85.4 L53.7 85.2 L49.9 85.0 L46.3 84.5 L44.7 83.8 L44.2 83.3 L43.6 82.4 L43.3 80.7 L44.3 67.7 L42.8 64.1 L42.3 63.8 L37.3 63.7 L33.1 63.0 L32.6 63.1 L32.4 63.4 L31.5 67.0 L32.1 73.0 L32.6 75.7 L32.9 76.3 L35.3 76.3 L36.9 76.8 L37.8 77.2 L39.1 78.4 L40.1 79.8 L40.5 81.1 L40.5 82.4 L40.1 84.0 L39.4 84.8 L38.2 85.2 L36.4 85.4 L30.6 85.5 L30.3 85.8 L30.0 86.7 L29.7 87.1 L28.8 87.9 L27.7 88.6 L17.2 88.6 L15.4 87.7 L14.4 86.5 L14.0 85.1 L13.7 80.2 L13.3 78.4 L12.4 71.3 L12.4 68.3 L13.2 63.4 L13.2 58.9 L13.0 57.6 L12.4 55.8 L11.5 54.5 L10.6 52.2 L10.2 50.4 L10.1 48.9 L9.8 48.7 L9.6 48.8 L9.1 49.8 L8.7 51.3 L8.6 54.0 L8.8 56.7 L9.0 57.8 L10.5 62.1 L10.6 62.7 L10.3 63.4 L9.8 64.0 L9.1 64.4 L8.2 64.6 L6.7 64.7 L5.3 64.6 L3.8 64.1 L3.2 63.6 L3.0 63.2 L3.0 61.8 L4.7 56.7 L4.8 49.8 L5.1 48.6 L5.7 47.3 L6.5 46.2 L7.6 45.2 L8.7 44.5 L10.5 44.0 L10.8 43.7 L12.6 39.0 L14.9 35.0 L16.5 32.8 L19.2 29.8 L21.3 27.1 L22.6 25.1 L25.9 19.1 L27.3 17.5 L28.8 16.3 L31.1 15.4 L33.8 15.4 L34.7 15.7 L36.0 16.3 L37.6 17.5 L39.1 19.3 L41.1 22.7 L41.8 23.2 L42.5 23.4 L43.4 23.1 L43.9 22.7 L45.8 19.3 L47.1 17.7 L49.0 16.3 L50.3 15.7 L52.1 15.4 L53.7 15.5 L55.7 16.1 L57.9 17.7 L59.1 19.3 L66.4 32.5 L67.1 33.5 L67.5 33.4 L68.3 32.5 L69.2 30.3 L69.3 26.0 L69.2 21.1 L67.9 18.9 L67.5 16.8 L67.5 15.5 L67.9 13.7 L68.7 12.1 L69.4 11.6 Z M53.9 71.4 L53.6 71.7 L53.4 72.6 L53.0 75.3 L53.1 76.0 L53.5 76.2 L53.9 76.0 L54.0 75.5 L54.1 72.1 Z M22.6 73.9 L22.5 76.0 L22.6 78.6 L22.7 79.1 L23.0 79.3 L23.7 79.1 L23.8 78.9 L22.9 73.9 L22.8 73.8 Z' },
  carpet: { label: "Carpet",
    d: 'M23.5 3.1 L25.0 3.1 L25.7 3.6 L25.9 4.0 L25.6 11.4 L25.7 11.6 L27.7 11.6 L28.0 11.6 L28.0 11.4 L27.6 4.5 L27.6 4.0 L27.9 3.6 L28.8 3.1 L29.5 3.0 L30.2 3.1 L31.0 3.6 L31.2 4.2 L30.8 11.4 L31.1 11.7 L32.7 11.7 L32.9 11.4 L32.5 4.0 L32.9 3.4 L33.8 3.1 L35.1 3.1 L35.8 3.5 L36.1 4.0 L35.7 11.4 L35.8 11.7 L36.0 11.7 L38.3 11.6 L37.9 4.0 L38.2 3.5 L39.1 3.1 L40.5 3.1 L41.2 3.4 L41.5 4.0 L41.1 11.4 L41.1 11.6 L41.4 11.7 L43.5 11.6 L43.1 4.2 L43.4 3.6 L43.8 3.2 L44.5 3.1 L45.6 3.1 L46.2 3.3 L46.6 3.8 L46.3 11.4 L46.3 11.6 L46.5 11.7 L48.5 11.7 L48.8 11.6 L48.4 4.0 L48.8 3.4 L49.7 3.1 L50.6 3.0 L51.2 3.2 L51.8 3.6 L52.0 4.0 L51.6 11.6 L51.9 11.7 L53.5 11.8 L53.7 11.6 L53.3 4.2 L53.4 3.8 L53.9 3.3 L54.8 3.0 L55.7 3.1 L56.4 3.3 L56.7 3.8 L56.8 4.2 L56.5 11.6 L56.6 11.8 L58.8 11.8 L59.1 11.6 L58.7 4.2 L58.8 3.8 L59.3 3.3 L60.2 3.0 L61.1 3.1 L61.8 3.3 L62.2 4.0 L61.8 11.6 L62.0 11.8 L64.2 11.8 L64.4 11.6 L64.0 4.2 L64.2 3.6 L64.7 3.2 L65.3 3.0 L66.5 3.0 L67.1 3.3 L67.5 3.8 L67.2 11.6 L67.3 11.8 L69.1 11.9 L69.3 11.6 L68.9 4.2 L69.1 3.6 L69.4 3.3 L70.0 3.0 L71.4 3.0 L72.0 3.3 L72.4 3.8 L72.1 11.6 L72.3 11.9 L74.5 11.9 L74.7 11.6 L74.3 4.2 L74.5 3.6 L75.4 3.0 L76.3 3.0 L77.0 3.1 L77.7 3.6 L77.8 4.2 L77.5 11.8 L78.8 11.9 L78.9 12.1 L78.9 87.9 L78.8 88.3 L77.3 88.4 L77.7 95.8 L77.5 96.5 L77.2 96.7 L76.3 97.0 L75.2 96.9 L74.6 96.7 L74.2 96.2 L74.6 88.6 L74.6 88.4 L74.3 88.3 L72.3 88.3 L72.1 88.4 L72.5 95.8 L72.4 96.2 L72.0 96.6 L71.2 97.0 L69.8 96.9 L69.1 96.5 L68.9 96.0 L69.3 88.6 L69.1 88.3 L67.3 88.3 L67.2 88.4 L67.6 95.8 L67.3 96.5 L66.2 97.0 L65.1 97.0 L64.5 96.7 L64.1 96.2 L64.4 88.6 L64.4 88.4 L64.2 88.3 L62.0 88.3 L61.8 88.4 L62.2 95.8 L61.9 96.5 L61.5 96.8 L60.9 97.0 L59.5 96.9 L59.1 96.7 L58.7 96.2 L59.0 88.6 L58.8 88.3 L56.6 88.4 L56.9 96.0 L56.6 96.6 L55.7 96.9 L54.6 97.0 L53.9 96.7 L53.4 96.0 L53.8 88.6 L53.8 88.4 L53.5 88.3 L51.5 88.3 L51.3 88.4 L51.7 95.8 L51.5 96.5 L50.6 96.9 L49.2 96.9 L48.6 96.7 L48.2 96.2 L48.5 88.6 L48.5 88.4 L48.3 88.3 L46.4 88.4 L46.8 96.0 L46.5 96.5 L45.6 96.9 L44.3 96.9 L43.8 96.8 L43.3 96.2 L43.7 88.6 L43.7 88.4 L43.4 88.3 L41.1 88.4 L41.5 95.8 L41.2 96.5 L40.7 96.8 L40.0 97.0 L38.9 96.9 L38.3 96.7 L38.0 96.2 L38.3 88.6 L38.3 88.4 L38.0 88.3 L35.7 88.4 L36.1 95.8 L36.0 96.2 L35.6 96.7 L34.9 97.0 L33.5 97.0 L32.9 96.7 L32.6 96.2 L32.9 88.6 L32.9 88.4 L32.7 88.3 L30.8 88.4 L31.2 95.8 L31.2 96.2 L30.9 96.6 L30.2 96.9 L28.8 97.0 L28.2 96.8 L27.7 96.2 L28.0 88.6 L28.0 88.4 L27.7 88.3 L25.4 88.4 L25.8 96.2 L25.3 96.7 L24.4 97.0 L23.3 97.0 L22.5 96.5 L22.3 95.8 L22.7 88.4 L21.2 88.3 L21.1 87.9 L21.1 11.8 L21.2 11.6 L22.6 11.6 L22.8 11.4 L22.4 4.2 L22.6 3.6 Z' },

  firework: { label: 'Firework', d: starPath(50, 50, 47, 28, 12) },
  balloon: { label: 'Balloon',
    d: 'M50 6 C72 6 84 24 84 42 C84 62 66 76 54 78 L58 86 L42 86 L46 78 C34 76 16 62 16 42 C16 24 28 6 50 6 Z' },
  glass: { label: 'Glass',
    d: 'M30 6 L70 6 C72 28 66 46 54 52 L54 82 L68 90 L68 95 L32 95 L32 90 L46 82 L46 52 C34 46 28 28 30 6 Z' },
  clock: { label: 'Clock',
    d: 'M90 56 A40 40 0 1 1 10 56 A40 40 0 1 1 90 56 Z M16 18 L30 6 L36 13 L22 25 Z M84 18 L70 6 L64 13 L78 25 Z' },
  hat: { label: 'Party hat',
    d: 'M50 6 L80 88 C70 95 30 95 20 88 Z M58 7 A8 8 0 1 1 42 7 A8 8 0 1 1 58 7 Z' },
};

DW.THEMES = {
  christmas: {
    label: 'Christmas',
    title: 'Merry Christmas!',
    tagline: 'Scan the code, draw your own, and watch it appear here',
    shapes: ['star', 'tree', 'ornament', 'gingerbread', 'stocking', 'bell', 'face'],
    palette: ['#c8323b', '#8e1b24', '#f07f2e', '#e8b64c', '#ffe066', '#7ccf6b', '#2f8f4e', '#174d34',
              '#6ec3f0', '#2e5fc8', '#8a5cd6', '#f28cb8', '#8b5a3c', '#ffffff', '#9aa3ad', '#23201c'],
    vars: { bg1: '#1d4a3b', bg2: '#0a1f19', accent: '#c8323b', accentInk: '#ffffff', soft: '#cfe3d8' },
    max: 40,
  },
  qatar: {
    label: 'Qatar',
    title: 'Draw for Qatar',
    tagline: 'Scan the code, draw, and watch the falcon bring it to the map',
    // shapes: ['qatar', 'falcon', 'dhow', 'palm', 'dallah', 'heart', 'face'],
    // shapes: ['dallahcups', 'qmap', 'lamp', 'qface', 'camel', 'carpet', 'falcon', 'dhow', 'palm', 'heart'],
    shapes: ['dallahcups', 'qmap', 'lamp', 'qface', 'camel', 'carpet'],
    // Wall background: looping flag video plus the rope and emblem art (no calligraphy).
    video: 'assets/qatar/flag.mp4',
    overlays: [{ src: 'assets/qatar/rope.png', cls: 'rope' }],
    logos: ['assets/qatar/wifaq.png', 'assets/qatar/emblem.png'],
    // Client asked for no map and no title text on the wall; drawings spread over the whole wall.
    noMap: true,
    // Drawings float around and bump into each other instead of sitting in a grid.
    bump: true,
    hideTitle: true,
    palette: ['#8a1538', '#5c0e25', '#ffffff', '#e9d8b4', '#c9a14a', '#d9822b', '#7a5a42', '#3e8e4f',
              '#1f5132', '#6ec3f0', '#1f6fb2', '#2bb3a8', '#f28cb8', '#8a5cd6', '#9aa3ad', '#23201c'],
    vars: { bg1: '#8a1538', bg2: '#33050f', accent: '#8a1538', accentInk: '#ffffff', soft: '#f1dbe2' },
    max: 30,
  },
  newyear: {
    label: 'New Year',
    title: 'Happy New Year!',
    tagline: 'Scan the code, draw your wish, and light up the sky',
    shapes: ['firework', 'star', 'balloon', 'glass', 'clock', 'hat', 'face'],
    palette: ['#e8b64c', '#ffe066', '#c9d1d9', '#ffffff', '#e5484d', '#f28cb8', '#8a5cd6', '#5b3fd1',
              '#2e5fc8', '#4cc9f0', '#4caf50', '#b5e853', '#f07f2e', '#8b5a3c', '#1b2350', '#23201c'],
    vars: { bg1: '#1f2a66', bg2: '#05060f', accent: '#e8b64c', accentInk: '#1b1405', soft: '#d6dcf5' },
    max: 40,
  },
  birthday: {
    label: 'Birthday',
    title: 'Happy Birthday!',
    tagline: 'Scan the code, draw a birthday wish, and watch the balloons bring it up',
    shapes: ['cake', 'balloon', 'gift', 'hat', 'star', 'heart', 'face'],
    palette: ['#ff5d8f', '#ff99b6', '#ffb347', '#ffe066', '#b5e853', '#4caf50', '#4cc9f0', '#2e5fc8',
              '#8a5cd6', '#c77dff', '#e5484d', '#8b5a3c', '#ffffff', '#c9d1d9', '#9aa3ad', '#23201c'],
    vars: { bg1: '#7b3fd1', bg2: '#2a0f5c', accent: '#ff5d8f', accentInk: '#ffffff', soft: '#ead9ff' },
    max: 40,
  },
  wedding: {
    label: 'Wedding',
    title: 'Happily Ever After',
    tagline: 'Scan the code and draw a wish for the couple',
    shapes: ['heart', 'ring', 'dove', 'flower', 'weddingcake', 'glass', 'face'],
    palette: ['#f4c2c2', '#e8909c', '#c45b74', '#fff8ee', '#f3e5c8', '#d4af37', '#b8935a', '#a8c3a0',
              '#5f8a6a', '#a7c7e7', '#5b7fa6', '#c8b6e2', '#ffffff', '#c9c9c9', '#7a6e66', '#2b2420'],
    vars: { bg1: '#5a3a4a', bg2: '#1e1418', accent: '#d4af37', accentInk: '#1e1418', soft: '#f3e5e8' },
    max: 40,
  },
};

// Operator's custom background for a theme: { c1, c2, image } (each optional).
DW.backgroundFor = function (cfg, theme) {
  var all = (cfg && cfg.backgrounds) || {};
  return all[theme] || {};
};
DW.bgImageUrl = function (path) {
  return DW.SUPABASE_URL + '/storage/v1/object/public/doodle-bg/' + path;
};
// Picture fit: cover (fill screen), contain (whole picture), stretch, or custom zoom %.
DW.bgSize = function (bg) {
  if (bg.fit === 'contain') return 'contain';
  if (bg.fit === 'stretch') return '100% 100%';
  if (bg.fit === 'custom') return (bg.zoom || 100) + '% auto';
  return 'cover';
};
DW.applyBackground = function (theme, bg) {
  var v = DW.theme(theme).vars, s = document.documentElement.style, b = document.body.style;
  bg = bg || {};
  s.setProperty('--bg1', bg.c1 || v.bg1);
  s.setProperty('--bg2', bg.c2 || v.bg2);
  if (bg.image) {
    b.backgroundImage = 'linear-gradient(rgba(0,0,0,.35), rgba(0,0,0,.35)), url("' + DW.bgImageUrl(bg.image) + '"), ' +
      'radial-gradient(120% 80% at 50% 0%, var(--bg1) 0%, var(--bg2) 70%)';
    b.backgroundSize = 'cover, ' + DW.bgSize(bg) + ', cover';
    b.backgroundPosition = 'center'; b.backgroundRepeat = 'no-repeat';
  } else {
    b.backgroundImage = ''; b.backgroundSize = ''; b.backgroundPosition = ''; b.backgroundRepeat = '';
  }
};

// ---------------------------------------------------------------- drawing replay
// The phone records every stroke and saves it inside the PNG (a text chunk), so the
// wall can replay how the drawing was made. No extra table or file needed.
DW.PAD_SIZE = 800; DW.PAD_MARGIN = 130;
DW.shapePath2D = function (id) {
  var p = new Path2D(), sc = (DW.PAD_SIZE - DW.PAD_MARGIN * 2) / 100;
  p.addPath(new Path2D(DW.shape(id).d), new DOMMatrix([sc, 0, 0, sc, DW.PAD_MARGIN, DW.PAD_MARGIN]));
  return p;
};
// Final look of a drawing: white halo around strokes, white shape, paint, dark outline.
DW.composeDoodle = function (paint, shapePath, target) {
  var S = DW.PAD_SIZE, oc = target.getContext('2d');
  oc.clearRect(0, 0, S, S);
  for (var a = 0; a < 16; a++) oc.drawImage(paint, Math.cos(a / 16 * 6.283) * 5, Math.sin(a / 16 * 6.283) * 5);
  oc.globalCompositeOperation = 'source-in'; oc.fillStyle = 'rgba(255,255,255,.9)'; oc.fillRect(0, 0, S, S);
  oc.globalCompositeOperation = 'source-over';
  oc.fillStyle = '#ffffff'; oc.fill(shapePath);
  oc.drawImage(paint, 0, 0);
  oc.lineWidth = 7; oc.lineJoin = 'round'; oc.strokeStyle = '#23201c'; oc.stroke(shapePath);
};
// Apply one recorded action to the paint layer. Points up to n (all if undefined).
DW.paintAction = function (pctx, act, shapePath, n) {
  var S = DW.PAD_SIZE;
  if (act.k === 'f') {
    pctx.save(); pctx.clip(shapePath);
    pctx.globalCompositeOperation = 'destination-over';
    pctx.fillStyle = act.c; pctx.fillRect(0, 0, S, S);
    pctx.restore(); return;
  }
  var p = act.p, end = Math.min(p.length / 2, n === undefined ? Infinity : n);
  pctx.globalCompositeOperation = act.k === 'e' ? 'destination-out' : 'source-over';
  pctx.strokeStyle = act.c || '#000'; pctx.lineWidth = act.w; pctx.lineCap = 'round'; pctx.lineJoin = 'round';
  pctx.beginPath(); pctx.moveTo(p[0], p[1]);
  if (end <= 1) pctx.lineTo(p[0] + 0.01, p[1]);
  for (var i = 1; i < end; i++) pctx.lineTo(p[i * 2], p[i * 2 + 1]);
  pctx.stroke();
  pctx.globalCompositeOperation = 'source-over';
};

var CRC_TABLE = (function () {
  var t = [];
  for (var n = 0; n < 256; n++) { var c = n; for (var k = 0; k < 8; k++) c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1; t[n] = c >>> 0; }
  return t;
})();
function crc32(bytes) {
  var c = 0xFFFFFFFF;
  for (var i = 0; i < bytes.length; i++) c = CRC_TABLE[(c ^ bytes[i]) & 0xFF] ^ (c >>> 8);
  return (c ^ 0xFFFFFFFF) >>> 0;
}
function b64(bytes) { var s = ''; for (var i = 0; i < bytes.length; i += 0x8000) s += String.fromCharCode.apply(null, bytes.subarray(i, i + 0x8000)); return btoa(s); }
function unb64(str) { var s = atob(str), b = new Uint8Array(s.length); for (var i = 0; i < s.length; i++) b[i] = s.charCodeAt(i); return b; }
async function streamBytes(bytes, stream) {
  return new Uint8Array(await new Response(new Blob([bytes]).stream().pipeThrough(stream)).arrayBuffer());
}
var CHUNK_KEY = 'doodle-strokes';

// Put the recording into the PNG right after the header chunk.
DW.embedStrokes = async function (pngBlob, data) {
  try {
    var json = new TextEncoder().encode(JSON.stringify(data)), text;
    if (window.CompressionStream) text = 'z' + b64(await streamBytes(json, new CompressionStream('gzip')));
    else text = 'j' + b64(json);
    var png = new Uint8Array(await pngBlob.arrayBuffer());
    if (png.length + text.length > 950000) return pngBlob;      // bucket limit is 1 MB
    var body = new TextEncoder().encode(CHUNK_KEY + '\0' + text);
    var chunk = new Uint8Array(12 + body.length), dv = new DataView(chunk.buffer);
    dv.setUint32(0, body.length);
    chunk.set([116, 69, 88, 116], 4);                             // "tEXt"
    chunk.set(body, 8);
    dv.setUint32(8 + body.length, crc32(chunk.subarray(4, 8 + body.length)));
    var at = 8 + 25;                                              // signature + IHDR
    var out = new Uint8Array(png.length + chunk.length);
    out.set(png.subarray(0, at), 0); out.set(chunk, at); out.set(png.subarray(at), at + chunk.length);
    return new Blob([out], { type: 'image/png' });
  } catch (e) { console.error(e); return pngBlob; }
};

// Read the recording back from a PNG. Returns null for drawings made before this existed.
DW.readStrokes = async function (url) {
  try {
    var png = new Uint8Array(await (await fetch(url)).arrayBuffer()), dv = new DataView(png.buffer), at = 8;
    while (at + 8 <= png.length) {
      var len = dv.getUint32(at), type = String.fromCharCode(png[at + 4], png[at + 5], png[at + 6], png[at + 7]);
      if (type === 'IDAT' || type === 'IEND') return null;
      if (type === 'tEXt') {
        var body = new TextDecoder('latin1').decode(png.subarray(at + 8, at + 8 + len)), z = body.indexOf('\0');
        if (body.slice(0, z) === CHUNK_KEY) {
          var t = body.slice(z + 1), raw = unb64(t.slice(1));
          if (t[0] === 'z') raw = await streamBytes(raw, new DecompressionStream('gzip'));
          return JSON.parse(new TextDecoder().decode(raw));
        }
      }
      at += 12 + len;
    }
  } catch (e) { console.error(e); }
  return null;
};

DW.theme = function (name) { return DW.THEMES[name] || DW.THEMES.christmas; };
DW.shape = function (id) { var s = SHAPES[id] || SHAPES.star; return { id: id, label: s.label, d: s.d }; };
DW.shapesFor = function (theme) { return DW.theme(theme).shapes.map(DW.shape); };

// Event settings picked by the operator: { theme, title, tagline }.
DW.loadEvent = async function (db) {
  var cfg = { theme: 'christmas', title: null, tagline: null, backgrounds: {} };
  try {
    var res = await db.from(DW.EVENTS_TABLE).select('theme,title,tagline,backgrounds').eq('event', DW.EVENT).maybeSingle();
    if (res.data) cfg = res.data;
  } catch (e) { console.error(e); }
  if (DW.THEME_OVERRIDE && DW.THEMES[DW.THEME_OVERRIDE]) cfg.theme = DW.THEME_OVERRIDE;
  return cfg;
};

DW.applyVars = function (theme, cfg) {
  var v = DW.theme(theme).vars, s = document.documentElement.style;
  DW.applyBackground(theme, DW.backgroundFor(cfg, theme));
  s.setProperty('--accent', v.accent); s.setProperty('--accent-ink', v.accentInk); s.setProperty('--soft', v.soft);
  document.body.dataset.theme = DW.THEMES[theme] ? theme : 'christmas';
};
