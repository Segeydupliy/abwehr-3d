// MODEL CONFIG — texts and numbers of THIS door model only: Queen Frame, painted MDF (code LP5, site card p1539,
// «МДФ-МДФ», CRYSTAL BLACK + вулична плівка): leaf with a painted MDF overlay + fixed glazed sidelight on the lock side,
// no transom, 1200 x 2050. What the Frame models share (captions of common materials, section steps, cameras) is in
// shared/series-frame.js; any key of it can be repeated here to override it for this model. What the STEP does not
// contain: fillings, seals, the furniture of the «Queen» leaf are in shared/platform-frame.js; the glass of the leaf is
// put into the blank leaf of the STEP by parts.py (shared/platform-frame.py).
window.DOOR = {
  title: 'Queen Frame MDF 3D',         // page title, name of the offline file, the model's name for screen readers
  series: 'frame',                     // shared/series-frame.js
  platform: 'frame',                   // shared/platform-frame.js
  // painted MDF outside too: bare board on the back and the cut of both overlays, paint/film on the face and edges (client, 02.12)
  mdf: { raw: { lampre:1, mdf_white:-1, mdf_white_insert:-1 }, edges:'film' },
  build: { leaf:'mdf', transom:false },    // painted MDF on the leaf (no polystyrene); no transom
  // nominal size of the whole unit, mm: the camera frames it from it; width/2 is the CAD centre line. bottom = lowest
  // point of the frame (CAD height, mm): the floor is put there. depth = CAD depth (mm) of the outer face of the leaf
  // (the pane of its glass) and of the inner face of the frame.
  // mirror: the numbers of the platform have the hinges on the left; this door (photo 33-out.png, and FR1R-L.STEP as it
  // is drawn) has them on the right and the sidelight on the left — the viewer shows the mirror image.
  door: { width:1200, height:2050, bottom:-25, depth:[-24.3, 133], mirror:true },
  // leaf: hinge axis in metres (x from the unit's centre, z towards the street; ball centres of the STEP hinges:
  // Z 17.0, Y -17.5) and the angle the leaf turns by when opened, degrees. The leaf opens outwards.
  leaves: { leaf: { pivot:[-0.583, 0, 0.0175], open:-72 } },

  // The one colour of the site card: «CRYSTAL BLACK», painted MDF (RAL, coating HardLine): matte black. No sample of the
  // paint: `base` is fitted to the photo 33-out.png with tools/build/film_base.py; smooth paint: low relief, matte.
  // frame = colour of the frame steel (black on the photo).
  finishes: [ { id:'crystalblack', name:'Crystal Black', swatch:'#1b1b1d', base:0x161617, frame:0x111113, rough:0.7, nscale:0.06, spec:0.6 } ],
  defaultFinish: 'crystalblack',

  // characteristics card, top right. null = filled with the selected colour's name
  info: { 'Модель':'LP5. Queen', 'Комплектація':'Frame', 'Фрамуги':'бокова', 'Покриття':'Фарбування по RAL (HardLine)', 'Колір':null, 'Замки':'Кале' },
  storageKey: 'queen-frame-mdf-finish',      // localStorage key that remembers the chosen colour; unique per model

  texts: {
    lampre:  ['Зовнішня МДФ накладка 16 мм', 'Вологостійка, фарбована по RAL (покриття HardLine): {color}'],
    overlay: ['Внутрішня МДФ накладка 16 мм', 'Вологостійка, з вуличною плівкою Vinorit, сіра; вставка довкола скла темна'],
  },

  // The unit is 2050 high: the fitted views aim at half of that.
  views: { out:{ pos:[1.7, 1.30, 4.6], tgt:[0, 1.0, 0] }, in:{ pos:[-1.7, 1.30, -4.6], tgt:[0, 1.0, 0] } },

  // capHeight = the height the CAD cut contours in door-caps.js were taken at (CUT_MM of shared/platform-frame.py, in metres).
  // lampre 1.535 (series: 1.50): with no polystyrene in front of it, the facade sheet shows above the cut of the overlay,
  // and its square holes at X 1506…1531 would stand there open; at 1.535 they stay under the overlay (rule 19а, as on Ufo Black).
  section: { capHeight: 1.645, steps: { lampre:1.535 } },
};
