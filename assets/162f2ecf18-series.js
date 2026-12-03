// SERIES CONFIG «termix» — what all models of one series have in common (ABWEHR doors in Lampre sheet with the «Termix»
// thermal-break frame). One copy for every model that says `series: 'termix'` in its door-config.js: a change here
// reaches all of them at the next build.
// A model's door-config.js adds its own keys and may override any of these (see the top of the script in viewer.html).
window.DOOR_SERIES = {
  // Colours of the Lampre sheet. tex:true = tile in finish-tex.js (albedo + normal + roughness under the same id).
  // tile = size in metres one tile covers; off = UV offset; tone = albedo multiplier calibrated against the manufacturer's
  // scan (tools/build/calibrate.mjs); base = flat fallback colour while textures load; spec = specular intensity;
  // nscale = relief strength; seal = colour of the leaf seals when it is not black.
  // A model that is not made in every colour lists the ids it has: `colours: ['anthracite', 'walnut']` in its door-config.js.
  finishes: [
    { id:'anthracite', name:'Антрацит',     tex:true, tile:[0.530,1.405], off:[0.660,0.0],   tone:[0.404,0.420,0.458], rough:0.74, nscale:0.14, base:0x292d3b },
    { id:'blackash',   name:'Black Wood',   tex:true, tile:[0.52,1.72], off:[0.13,0.21], tone:0.41, rough:0.7,  nscale:0.5,  spec:0.75, base:0x222326 },
    { id:'walnut',     name:'Венге Темний', tex:true, tile:[0.708,1.927], off:[0.746,0.535], tone:[0.463,0.362,0.303], rough:0.66, nscale:0.08, spec:0.75, base:0x4a3b36 },
    { id:'goldoak',    name:'Дуб Темний',   tex:true, tile:[0.762,1.927], off:[0.764,0.535], tone:[0.455,0.405,0.289], rough:0.64, nscale:0.15, spec:0.75, base:0x8c4d2d },
    { id:'white',      name:'Arctic Wood',  tex:true, swatch:'#e4e4e4', tile:[0.108,0.108], off:[0,0], tone:0.727, rough:0.55, nscale:0.7, base:0xcdcdcd, seal:0xe2e2e0 },
  ],
  defaultFinish: 'anthracite',

  // Captions for the selected element, by material name: [title, description] or { leaf:[..], frame:[..] } when the
  // same material means different things on the leaf and on the frame. {color} = name of the selected colour.
  // Only what is the same in every model of the series; a model's own products (locks, overlay, glazing) are in its door-config.js.
  // Client, 02.12: «структура МДФ всередині, ззовні плівка … треба так і на вуличних»: the inner MDF overlay shows the bare board
  // on its back and on the section cut; the film covers its face and wraps its edges (viewer: RAW MDF, as on the apartment series).
  mdf: { raw: { mdf_white:-1, mdf_white_insert:-1 }, edges:'film' },

  texts: {
    lampre:        { leaf:['Метал Lampre 1 мм', 'Зовнішня обшивка полотна. Покриття: {color}'], frame:['Лиштва, Lampre', 'Зовнішнє обрамлення коробу'] },
    powder_frame:  ['Утеплений короб 115 мм', 'Гнутий 3-ступеневий профіль, порошкове фарбування'],
    powder_dark:   { leaf:['Метал 1 мм', 'Сталевий каркас і внутрішній лист полотна'], frame:['Утеплений короб 115 мм', 'Гнутий 3-ступеневий профіль'] },
    xps:           { leaf:['Екструдований пінополістирол 20 мм', 'Під зовнішньою обшивкою Lampre'], frame:['Екструдований пінополістирол', 'Утеплення лиштви'] },
    foil:          ['Фольгоізол', 'Комплект «Зима»: відбиває тепло назад у приміщення'],
    wool:          { leaf:['Мінвата', 'Комплект «Зима»: утеплене полотно 100 мм'], frame:['Мінвата', 'Заповнення утепленого коробу'] },
    wool_f:        ['Мінвата', 'Заповнення утепленого коробу'],
    cork:          ['Пробкове дерево', 'Терморозрив: лежить на металі під внутрішньою накладкою'],
    cork_f:        ['Пробкове дерево', 'Терморозрив коробу'],
    leafSeal:      ['Три контури ущільнення', 'На полотні: по одному на кожній сходинці торця'],
    rubber:        ['Ущільнювач', ''],
    handle:        ['Натискна ручка', 'На квадратній розетці, з обох боків полотна'],
    hinge:         ['Петля', 'Посилена, з регулюванням'],
    steel_brushed: ['Поріг з нержавійки', ''],
    steel_raw:     ['Кріплення лиштви', 'Сталева кліпса'],
    plugs:         ['Заглушки', 'Закривають отвори під ригелі замків у коробі'],
    pin:           ['Два антизрізи', 'Штирі в торці полотна: не дають витягнути його з коробу, навіть якщо зрізати петлі'],
    regulator:     ['Регулятор притвору', 'Налаштовує щільність притискання полотна'],
  },

  // ELEMENTS. An element is normally «one material on the leaf» or «one material on the frame». People click products,
  // not parts, so the materials listed here form one element across the leaf and the frame, with one caption in `texts`
  // under the element's name (client): a hinge has a half on the leaf and a half on the frame.
  elements: {
    hinge: ['hinge'],
  },

  // Stepped section: height (m) every material is cut at, rising from the outside in. Steel, Lampre and glass steps must
  // stay where the door's cross-section is constant (527 Tower: 1.49..1.64 m); plain slabs (wool, cork, MDF) may go higher.
  // A model whose hinge pockets or glass sit elsewhere overrides single steps in its door-config.js.
  section: {
    steps: { lampre:1.50, leafSeal:1.52, rubber:1.52, xps:1.54, powder_dark:1.58, powder_frame:1.58, glass:1.58, glassEdge:1.58,
             wool_f:1.576, cork_f:1.64, powder_frame_in:1.68, powder_frame_rear:1.68, wool_fi:1.676,
             foil:1.62, wool:1.66, cork:1.70, mdf_white:1.74, mdf_white_insert:1.74 },
    // The frame is two profiles with the cork thermal break between them (CAD depth 65.6..68.4 mm). Everything of the frame
    // steel deeper than 67 mm is the rear profile: it becomes `powder_frame_in` (same look and caption) with its own step,
    // so the cork stands 60 mm proud of the front profile and is easy to click (client). The rear profile is prismatic
    // from 1.57 to 1.70 m, so its step may be higher than the front one.
    // `powder_frame_rear` (same step) is the rear profile where it is a material of its own: the backing sheets that close
    // its wall side (platform), and its STEP parts in the models whose parts.py sorts them so.
    split: [ { part:'frame', material:'powder_frame', inner:'powder_frame_in', depth:0.067 } ],
    other: 1.58,                       // every material not listed above
  },

  // Camera presets: position and target in metres (x right, y up, z towards the street). The distance of out/in is fitted
  // to the window automatically; only the direction and the target matter for them. A door of another height moves the
  // targets in its door-config.js: `views: { out:{ pos:[…], tgt:[0, height/2, 0] }, … }`.
  views: {
    out: { pos:[1.7, 1.30, 4.6],   tgt:[0, 1.03, 0] },
    in:  { pos:[-1.7, 1.30, -4.6], tgt:[0, 1.03, 0] },
    cut: { pos:[1.55, 2.25, 1.75], tgt:[0.12, 1.50, -0.02] },
  },
};
