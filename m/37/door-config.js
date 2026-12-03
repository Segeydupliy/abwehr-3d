// MODEL CONFIG — texts and numbers of THIS door model only: Queen Frame C, painted MDF (code LP5): a sidelight on each side, no transom, 1500 x 2050.
// What the Frame models share (captions of common materials, section steps, cameras) is in shared/series-frame.js; any
// key of it can be repeated here to override it for this model. What the STEP does not contain (fillings, seals, the
// furniture of the «Queen» leaf) is built by shared/platform-frame.js from `build`; the glass of the leaf is put into the
// blank leaf of the STEP by parts.py (shared/platform-frame.py). Layout C: FR2-1500.STEP.
window.DOOR = {
  title: 'Queen Frame C MDF 3D',
  series: 'frame',                     // shared/series-frame.js
  platform: 'frame',                   // shared/platform-frame.js
  // painted MDF outside too: bare board on the back and the cut of both overlays, paint/film on the face and edges (client, 02.12)
  mdf: { raw: { lampre:1, mdf_white:-1, mdf_white_insert:-1 }, edges:'film' },
  build: { leaf:'mdf', sides:'both', transom:false },
  // nominal size of the whole unit, mm; bottom = lowest point of the frame; depth = CAD depth of the outer face of the leaf
  // (the pane of its glass) and of the inner face of the frame.
  // mirror: the numbers of the platform have the hinges on the left; the MDF doors are shown with the hinges on the right (as 33-out.png).
  door: { width:1500, height:2050, bottom:-25, depth:[-24.3, 133], mirror:true },
  // leaf: hinge axis in metres (x from the unit's centre: ball centres of the STEP hinges, Z 312, Y -17.5) and the angle
  // the leaf turns by when opened, degrees. The leaf opens outwards.
  leaves: { leaf: { pivot:[-0.438, 0, 0.0175], open:-72 } },

  // «CRYSTAL BLACK», painted MDF (RAL, coating HardLine): matte black; base fitted to the photo 33-out.png (no sample of
  // the paint). frame = colour of the frame steel (black on the photo).
  finishes: [ { id:'crystalblack', name:'Crystal Black', swatch:'#1b1b1d', base:0x161617, frame:0x111113, rough:0.7, nscale:0.06, spec:0.6 } ],
  defaultFinish: 'crystalblack',

  info: { 'Модель':'LP5. Queen', 'Комплектація':'Frame', 'Фрамуги':'дві бокові', 'Покриття':'Фарбування по RAL (HardLine)', 'Колір':null, 'Замки':'Кале' },
  storageKey: 'queen-frame-c-mdf-finish',

  texts: {
    lampre:  ['Зовнішня МДФ накладка 16 мм', 'Вологостійка, фарбована по RAL (покриття HardLine): {color}'],
    overlay: ['Внутрішня МДФ накладка 16 мм', 'Вологостійка, з вуличною плівкою Vinorit, сіра; вставка довкола скла темна'],
    sidelight: ['Бокові фрамуги', 'Металевий каркас з енергоефективним дзеркальним трикамерним склопакетом, з обох боків полотна'],
  },
  // views: the unit is 2050 high — the fitted views aim at half of that; the section of the wider unit is seen from further to the right
  views: { out:{ pos:[1.7, 1.30, 4.6], tgt:[0, 1.0, 0] }, in:{ pos:[-1.7, 1.30, -4.6], tgt:[0, 1.0, 0] }, cut:{ pos:[1.62, 2.60, 2.55], tgt:[0.26, 1.50, -0.03] } },
  section: { capHeight: 1.645, steps: { lampre:1.535 } },
};
