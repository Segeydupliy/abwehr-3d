// MODEL CONFIG — texts and numbers of THIS door model only: Queen Frame B, painted MDF (code LP5): sidelight on the lock side + transom, 1200 x 2550.
// What the Frame models share (captions of common materials, section steps, cameras) is in shared/series-frame.js; any
// key of it can be repeated here to override it for this model. What the STEP does not contain (fillings, seals, the
// furniture of the «Queen» leaf) is built by shared/platform-frame.js from `build`; the glass of the leaf is put into the
// blank leaf of the STEP by parts.py (shared/platform-frame.py). Layout B as №32 (FR2R-L-1200.STEP).
window.DOOR = {
  title: 'Queen Frame B MDF 3D',
  series: 'frame',                     // shared/series-frame.js
  platform: 'frame',                   // shared/platform-frame.js
  // painted MDF outside too: bare board on the back and the cut of both overlays, paint/film on the face and edges (client, 02.12)
  mdf: { raw: { lampre:1, mdf_white:-1, mdf_white_insert:-1 }, edges:'film' },
  build: { leaf:'mdf', transom:true },
  // nominal size of the whole unit, mm; bottom = lowest point of the frame; depth = CAD depth of the outer face of the leaf
  // (the pane of its glass) and of the inner face of the frame.
  // mirror: the numbers of the platform have the hinges on the left; the MDF doors are shown with the hinges on the right (as 33-out.png).
  door: { width:1200, height:2550, bottom:-25, depth:[-24.3, 133], mirror:true },
  // leaf: hinge axis in metres (x from the unit's centre: ball centres of the STEP hinges, Z 17.0, Y -17.5) and the angle
  // the leaf turns by when opened, degrees. The leaf opens outwards.
  leaves: { leaf: { pivot:[-0.583, 0, 0.0175], open:-72 } },

  // «CRYSTAL BLACK», painted MDF (RAL, coating HardLine): matte black; base fitted to the photo 33-out.png (no sample of
  // the paint). frame = colour of the frame steel (black on the photo).
  finishes: [ { id:'crystalblack', name:'Crystal Black', swatch:'#1b1b1d', base:0x161617, frame:0x111113, rough:0.7, nscale:0.06, spec:0.6 } ],
  defaultFinish: 'crystalblack',

  info: { 'Модель':'LP5. Queen', 'Комплектація':'Frame', 'Фрамуги':'бокова + верхня', 'Покриття':'Фарбування по RAL (HardLine)', 'Колір':null, 'Замки':'Кале' },
  storageKey: 'queen-frame-b-mdf-finish',

  texts: {
    lampre:  ['Зовнішня МДФ накладка 16 мм', 'Вологостійка, фарбована по RAL (покриття HardLine): {color}'],
    overlay: ['Внутрішня МДФ накладка 16 мм', 'Вологостійка, з вуличною плівкою Vinorit, сіра; вставка довкола скла темна'],
  },

  section: { capHeight: 1.645, steps: { lampre:1.535 } },
};
