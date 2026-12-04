// SERIES CONFIG «defender» — what all models of one series have in common (ABWEHR «Defender»: leaf 90 mm of painted steel
// with a 10 mm MDF overlay inside, frame 155 mm of two profiles with a 3 mm cork thermal break, architrave as a part of
// the frame). One copy for every model that says `series: 'defender'` in its door-config.js: a change here reaches all
// of them at the next build. A model's door-config.js adds its own keys and may override any of these.
window.DOOR_SERIES = {
  // Colours of the series (client, 22.11): RAL 7021 and RAL 8019. The leaf skin (material `lampre`, the one a finish paints) and the frame are painted alike: `frame` is the
  // colour of the frame that goes with the finish. No tile: a plain colour with the fine grain of textured paint.
  // base = colour; rough = roughness; nscale = strength of the grain.
  finishes: [
    // client, 01.12 (№08, №09; №01, №02 before): leaf and architrave in one colour and one structure — `frame` = `base`
    // (it was 3 steps darker), the relief comes from `likeLeaf(M.powder_frame)` in the platform / the model's geometry.js
    { id:'ral7021', name:'RAL 7021', swatch:'#33373d', base:0x2d3138, frame:0x2d3138, rough:0.78, nscale:0.42 },      // black grey
    { id:'ral8019', name:'RAL 8019', swatch:'#40383a', base:0x3a3231, frame:0x3a3231, rough:0.78, nscale:0.42 },      // grey brown
  ],
  defaultFinish: 'ral7021',
  // client, 04.12 (№01, №02, №08, №10; №09 «як на Pulse»): «монтажні пластини об'єднати з коробом, зробити в 1 колір (колір
  // коробу)»: the fixing ears and the threshold plates (STEP «Вухо», «Пластина_58», material steel_raw) are the frame.
  frameMerge: ['steel_raw'],

  // Captions for the selected element, by material name: [title, description], or by part { leaf:[..], leaf2:[..], frame:[..] }
  // when the same material means different things there (leaf2 falls back to leaf). {color} = name of the selected colour.
  // Client, 02.12: «структура МДФ всередині, ззовні плівка … треба так і на вуличних»: the inner MDF overlay shows the bare board
  // on its back and on the section cut; the film covers its face and wraps its edges (viewer: RAW MDF, as on the apartment series).
  mdf: { raw: { mdf_white:-1, mdf_white_insert:-1 }, edges:'film' },

  texts: {
    lampre:        { leaf:['Метал 1,5 мм', 'Зовнішній лист полотна, молоткове фарбування {color}'] },
    powder_frame:  ['Утеплений короб 155 мм', 'Гнутий двоступеневий профіль, метал 1,5 мм; лиштва 70 мм — частина короба'],
    powder_dark:   { leaf:['Ребра жорсткості', 'Сталевий каркас усередині полотна: 11 горизонтальних ребер'], frame:['Утеплений короб 155 мм', 'Гнутий двоступеневий профіль'] },
    overlay:       ['Внутрішня МДФ накладка 10 мм', 'Вологостійка'],
    xps:           { leaf:['Пінополістирол', 'Наповнення полотна 90 мм'], frame:['Пінополістирол', ''] },
    wool:          { leaf:['Мінеральна вата', 'Наповнення полотна 90 мм'], frame:['Мінеральна вата', 'Утеплення короба'] },
    wool_f:        ['Мінеральна вата', 'Утеплення короба'],
    cork_f:        ['Коркова пластина 3 мм', 'Терморозрив короба: між зовнішнім і внутрішнім профілем'],
    foil:          ['Фольгоізол', 'Утеплення лиштви'],
    // client, 01.12: one contour is on the leaf, the other one (it was drawn on the inner flange of the leaf, next to the MDF) is on the rebate of the frame
    leafSeal:      ['Ущільнювач полотна', 'Контур на сходинці торця полотна'],
    frameSeal:     ['Ущільнювач короба', 'Контур на притворі короба: полотно притискається до нього внутрішньою полицею'],
    nameplate:     ['Шильда', 'Табличка виробника на торці полотна'],
    rubber:        ['Ущільнювач', ''],
    handle:        ['Натискна ручка MODO', 'Квадратна чорна фурнітура, з обох боків полотна'],
    hinge:         ['Петлі з підшипником', 'Зовнішні, три на стулку; сріблясте кільце між половинами — опорний підшипник: захист від провисання, до 250 000 відкриттів'],
    pin:           ['Антизрізи', 'Штирі в торці полотна: не дають зняти стулку з боку петель'],
    steel_brushed: ['Поріг з нержавіючої сталі', ''],
    plugs:         ['Заглушки', 'Закривають отвори під ригелі замків'],
    regulator:     ['Регулятор притвору', 'Налаштовує щільність притискання полотна'],
  },

  // Materials that together are one product, across the leaves and the frame (client): a hinge has a half on the leaf
  // and a half on the frame.
  elements: {
    hinge:   ['hinge'],
    overlay: ['mdf_white', 'mdf_white_insert'],
  },

  // Stepped section: height (m) every material is cut at, rising from the outside in. Steel and glass steps must stay
  // where the door's cross-section is constant; plain slabs (wool, cork, MDF) may go higher.
  section: {
    steps: { lampre:1.50, leafSeal:1.52, frameSeal:1.68, rubber:1.52, xps:1.54, powder_dark:1.58, powder_frame:1.58, glass:1.60, glassEdge:1.60,
             wool_f:1.576, foil:1.576, cork_f:1.64, powder_frame_in:1.68, wool_fi:1.676,
             wool:1.64, mdf_white:1.70, mdf_white_insert:1.70 },
    // The frame is two profiles with the cork thermal break between them (CAD depth 46.5..49.5 mm). Everything of the frame
    // steel deeper than 48 mm is the rear profile: it becomes `powder_frame_in` (same look and caption) with its own step,
    // so the cork stands proud of the front profile and is easy to click.
    split: [ { part:'frame', material:'powder_frame', inner:'powder_frame_in', depth:0.048 } ],
    other: 1.58,                       // every material not listed above
  },

  // Camera presets: position and target in metres (x right, y up, z towards the street). The distance of out/in is fitted
  // to the window automatically; only the direction and the target matter for them.
  views: {
    out: { pos:[1.7, 1.30, 4.6],   tgt:[0, 1.03, 0] },
    in:  { pos:[-1.7, 1.30, -4.6], tgt:[0, 1.03, 0] },
    cut: { pos:[1.75, 2.25, 1.75], tgt:[0.15, 1.50, -0.02] },
  },
};
