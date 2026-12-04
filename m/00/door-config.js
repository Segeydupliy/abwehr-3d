// MODEL CONFIG — texts and numbers of THIS door model only. A new model starts by copying this folder.
// What the models of the series share (colours, captions of common materials, section steps, cameras) is in
// shared/series-termix.js; any key of it can be repeated here to override it for this model.
// The geometry that is not in the STEP file (fillings, seals, hardware) is in shared/platform-termix-960.js, common to
// the Termix 960 doors; what is this model's own (polystyrene of its overlay trays) is in geometry.js next to this file.
window.DOOR = {
  title: 'Tower Termix 3D',            // page title, name of the offline file, the model's name for screen readers
  series: 'termix',                    // shared/series-termix.js
  platform: 'termix-960',              // shared/platform-termix-960.js
  // the leaf has a glazing: where the wool fields end at the two ribs beside it (walls Z 568.5…569.5 and 756.5…757.5) and
  // the heights the glass takes between the short ribs, mm
  build: { glass: { z:[568.2, 757.8], x:[246, 1752] }, wallSide:'open' },   // wallSide: client, 03.12 — as №28: the wool shows through the anchor cut-outs on the wall side
  // nominal size, mm: the camera frames the door from it; width/2 is the CAD centre line. bottom = lowest point of the frame
  // (CAD height, mm): the floor is put there. depth = CAD depth (mm) of the outer face of the leaf and of the inner face of the frame.
  door: { width:960, height:2050, bottom:-26, depth:[-29.5, 115] },
  // leaves: hinge axis in metres (x from the door's centre, z towards the street; here the ball centres of the hinges in the
  // STEP) and the angle the leaf turns by when opened, degrees (+ = anticlockwise seen from above; 0 = the leaf stays shut)
  leaves: { leaf: { pivot:[-0.4845, 0, 0.0175], open:-72 } },

  overlayShift: 0.003,                 // m: the inner MDF overlay is moved off the steel by the 3 mm cork thermal break under it (client)

  // characteristics card, top right. null = filled with the selected colour's name
  info: { 'Модель':'527. Tower', 'Комплектація':'Termix', 'Покриття':'Lampre', 'Колір':null, 'Замки':'Кале' },
  storageKey: 'tower-finish',          // localStorage key that remembers the chosen colour; unique per model
  inStock: ['anthracite', 'walnut'],   // client, 04.12 (comments page): «на кольори Антрацит та Венге темний додати примітку В наявності»

  // Captions of this model's own products. A lock with its furniture is one element (geometry.js): body + plates + handle.
  texts: {
    overlay:       ['Внутрішня МДФ накладка 10 мм', 'Вологостійка'],
    glazing:       ['Склопакет із декоративною вставкою', 'Загартоване скло, вставка чорний мат'],
    lock_upper:    ['Верхній замок Kale 257', 'Сувальдний, з броненакладкою'],
    latch:         ['Нічна засувка', 'Замикається зсередини поворотною ручкою'],
    lock_lower:    ['Нижній замок Kale 252', 'Циліндровий, з броненакладкою'],
  },

  // Materials that together are one product of this model (client): the glass unit with its black insert, the inner overlay with its insert.
  elements: {
    glazing: ['black_matte', 'glass', 'glassEdge'],
    overlay: ['mdf_white', 'mdf_white_insert'],
  },

  // capHeight = the height the CAD cut contours in door-caps.js were taken at (CUT_MM of parts.py, in metres)
  section: { capHeight: 1.6 },
};
