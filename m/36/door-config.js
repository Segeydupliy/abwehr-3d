// MODEL CONFIG — texts and numbers of THIS door model only: Queen Frame C, Lampre (code LP5): a sidelight on each side, no transom, 1500 x 2050.
// What the Frame models share (captions of common materials, section steps, cameras) is in shared/series-frame.js; any
// key of it can be repeated here to override it for this model. What the STEP does not contain (fillings, seals, the
// furniture of the «Queen» leaf) is built by shared/platform-frame.js from `build`; the glass of the leaf is put into the
// blank leaf of the STEP by parts.py (shared/platform-frame.py). Layout C: FR2-1500.STEP.
window.DOOR = {
  title: 'Queen Frame C Lampre 3D',
  series: 'frame',                     // shared/series-frame.js
  platform: 'frame',                   // shared/platform-frame.js
  build: { leaf:'lampre', sides:'both', transom:false },
  // nominal size of the whole unit, mm; bottom = lowest point of the frame; depth = CAD depth of the outer face of the leaf
  // (the pane of its glass) and of the inner face of the frame.
  door: { width:1500, height:2050, bottom:-25, depth:[-24.3, 133] },
  // leaf: hinge axis in metres (x from the unit's centre: ball centres of the STEP hinges, Z 312, Y -17.5) and the angle
  // the leaf turns by when opened, degrees. The leaf opens outwards.
  leaves: { leaf: { pivot:[-0.438, 0, 0.0175], open:-72 } },

  // Lampre «Антрацит»: the tile and its calibration are those of the Termix / Bionica series; off[0]: the vertical seams of
  // the tile lie behind the glass strip and outside the leaf.
  finishes: [ { id:'anthracite', name:'Антрацит', tex:true, tile:[0.530,1.405], off:[0.0,0.0], tone:[0.404,0.420,0.458], rough:0.74, nscale:0.14, base:0x292d3b } ],
  defaultFinish: 'anthracite',

  info: { 'Модель':'LP5. Queen', 'Комплектація':'Frame', 'Фрамуги':'дві бокові', 'Покриття':'Lampre', 'Колір':null, 'Замки':'Кале' },
  storageKey: 'queen-frame-c-lampre-finish',

  texts: {
    lampre:  ['Термопанель Lampre 20 мм', 'Метал Lampre 1 мм з пінополістиролом. Покриття: {color}'],
    overlay: ['Внутрішня МДФ накладка 16 мм', 'Вологостійка, з вуличною плівкою Vinorit, сіра'],
    sidelight: ['Бокові фрамуги', 'Металевий каркас з енергоефективним дзеркальним трикамерним склопакетом, з обох боків полотна'],
  },
  // views: the unit is 2050 high — the fitted views aim at half of that; the section of the wider unit is seen from further to the right
  views: { out:{ pos:[1.7, 1.30, 4.6], tgt:[0, 1.0, 0] }, in:{ pos:[-1.7, 1.30, -4.6], tgt:[0, 1.0, 0] }, cut:{ pos:[1.62, 2.60, 2.55], tgt:[0.26, 1.50, -0.03] } },
  section: { capHeight: 1.645 },
};
