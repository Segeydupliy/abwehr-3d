// MODEL CONFIG — texts and numbers of THIS door model only: Queen Frame, Lampre (code LP5, site card p1703):
// leaf with a Lampre panel + fixed glazed sidelight on the lock side + glazed transom, 1200 x 2550, with a door closer.
// What the Frame models share (captions of common materials, section steps, cameras) is in shared/series-frame.js; any
// key of it can be repeated here to override it for this model. What the STEP does not contain: fillings, seals, the
// furniture of the «Queen» leaf and the door closer are in shared/platform-frame.js; the
// glass of the leaf is put into the blank leaf of the STEP by parts.py (shared/platform-frame.py).
window.DOOR = {
  title: 'Queen Frame Lampre 3D',      // page title, name of the offline file, the model's name for screen readers
  series: 'frame',                     // shared/series-frame.js
  platform: 'frame',                   // shared/platform-frame.js
  build: { leaf:'lampre', transom:true, closer:true },   // Lampre panel on the leaf; the unit has the transom; door closer (card)
  // nominal size of the whole unit, mm: the camera frames it from it; width/2 is the CAD centre line. bottom = lowest
  // point of the frame (CAD height, mm): the floor is put there. depth = CAD depth (mm) of the outer face of the leaf
  // (the pane of its glass) and of the inner face of the frame.
  door: { width:1200, height:2550, bottom:-25, depth:[-24.3, 133] },
  // leaf: hinge axis in metres (x from the unit's centre, z towards the street; ball centres of the STEP hinges:
  // Z 17.0, Y -17.5) and the angle the leaf turns by when opened, degrees (+ = anticlockwise seen from above).
  // Hinges on the left as seen from the street, as on the photo 32-out.png; the leaf opens outwards.
  leaves: { leaf: { pivot:[-0.583, 0, 0.0175], open:-72 } },

  // The one colour of the site card: Lampre «Антрацит» — the tile and its calibration are those of the Termix / Bionica
  // series (shared/series-bionica.js). off[0]: the vertical seams of the tile lie behind the glass strip (x -0.15 m) and
  // outside the leaf.
  finishes: [ { id:'anthracite', name:'Антрацит', tex:true, tile:[0.530,1.405], off:[0.283,0.0], tone:[0.404,0.420,0.458], rough:0.74, nscale:0.14, base:0x292d3b } ],
  defaultFinish: 'anthracite',

  // characteristics card, top right. null = filled with the selected colour's name
  info: { 'Модель':'LP5. Queen', 'Комплектація':'Frame', 'Фрамуги':'бокова + верхня', 'Покриття':'Lampre', 'Колір':null, 'Замки':'Кале' },
  storageKey: 'queen-frame-lampre-finish',   // localStorage key that remembers the chosen colour; unique per model

  texts: {
    // card: «зовні Lampre 20 мм», leaf «з термопанеллю Lampre 104 мм». The overlay of the STEP is 16 mm (see NOTES.md).
    lampre:  ['Термопанель Lampre 20 мм', 'Метал Lampre 1 мм з пінополістиролом. Покриття: {color}'],
    overlay: ['Внутрішня МДФ накладка 16 мм', 'Вологостійка, з вуличною плівкою Vinorit, сіра'],
    closer:  ['Дотягувач', 'Плавно зачиняє двері; важіль угорі полотна. Форма умовна, за фото'],
  },

  // capHeight = the height the CAD cut contours in door-caps.js were taken at (CUT_MM of shared/platform-frame.py, in metres)
  section: { capHeight: 1.645 },
};
