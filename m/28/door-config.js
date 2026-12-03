// MODEL CONFIG — texts and numbers of THIS door model only: 527 Tower, Termix, 960 x 2050, blind (product page p1735).
// It is Tower Termix (models/527-tower-termix) without the glazing: the middle part of the overlay is a black strip.
// What the models of the series share (colours, captions of common materials, section steps, cameras) is in
// shared/series-termix.js; any key of it can be repeated here to override it for this model.
// The geometry that is not in the STEP file (fillings, seals, hardware) is in shared/platform-termix-960.js, common to
// the Termix 960 doors; what is this model's own (polystyrene of its three overlay trays) is in geometry.js next to
// this file, its materials (film of the inner overlay, frame inside) in materials.js.
// Hardware and locks are those of the product page (lever handle, Kale 257 + 252), not of the STEP (long handle,
// Kale 257 + 257Ц): see parts.py and NOTES.md.
window.DOOR = {
  title: 'Tower Termix глуха 3D',      // page title, the model's name for screen readers
  file: 'Tower-Termix-Blind-3D',       // name of the offline file (tools/build/build.py): ASCII, as the files of the other models
  series: 'termix',                    // shared/series-termix.js
  platform: 'termix-960',              // shared/platform-termix-960.js
  // face: scene z (m) of the faces the hardware stands on: the Lampre overlay (Y -29.3) and the inner overlay
  // (Y 73.5 + 3 mm of cork). No `glass`: the leaf is blind. lever: length of the handle's lever from its axis, m
  // (manufacturer's photos: 115…120 mm).
  // wallSide: client, 01.12 — the posts are open towards the wall: the wool shows through the cut-outs of the frame plates.
  build: { face:[0.0293, -0.0765], lever:0.118, wallSide:'open' },
  defaultFinish: 'walnut',             // product page: Lampre Венге темний (new) + вулична плівка; all five Lampre colours of the series, as Tower
  // nominal size, mm: the camera frames the door from it; width/2 is the CAD centre line. bottom = lowest point of the frame
  // (CAD height, mm): the floor is put there. depth = CAD depth (mm) of the outer face of the leaf and of the inner face of the frame.
  door: { width:960, height:2050, bottom:-26, depth:[-29.3, 115], mirror:true },
  // leaf: hinge axis in metres (x from the door's centre, z towards the street; the ball centres of the hinges in the
  // STEP) and the angle the leaf turns by when opened, degrees (+ = anticlockwise seen from above).
  // mirror: the manufacturer's photo shows the hinges on the right; without it the door is shown with the hinges on the
  // left, as Tower (see parts.py). Numbers stay in the axes of the platform.
  leaves: { leaf: { pivot:[-0.4845, 0, 0.0175], open:-72 } },

  overlayShift: 0.003,                 // m: the inner MDF overlay is moved off the steel by the 3 mm cork thermal break under it (client, Tower)

  // characteristics card, top right. null = filled with the selected colour's name
  info: { 'Модель':'527. Tower (глуха)', 'Комплектація':'Termix', 'Покриття':'Lampre', 'Колір':null, 'Замки':'Kale' },
  storageKey: 'tower-blind-finish',    // localStorage key that remembers the chosen colour; unique per model

  // Captions of this model's own products (product page: «Характеристики», «Опис»). A lock with its furniture is one
  // element (platform): body + plates.
  texts: {
    lampre:           { leaf:['Метал Lampre 1 мм', 'Зовнішня накладка полотна з трьох частин. Покриття: {color}'], frame:['Лиштва Lampre 90 мм', 'Утеплена пінополістиролом, прихований монтаж на кліпсах'] },
    black_strip:      ['Декоративна вставка, чорний мат', 'Середня частина накладки на всю висоту полотна: метал із чорним матовим покриттям'],
    mdf_white:        ['Внутрішня МДФ накладка 10 мм', 'Вологостійка, у вуличній плівці'],
    handle:           ['Натискна ручка Ilavio', 'Грецька фурнітура чорного кольору, з обох боків полотна'],
    powder_frame:     ['Утеплений короб 115 мм', 'Гнутий 3-ступеневий профіль з терморозривом, метал 1,5 мм'],
    powder_dark:      { leaf:['Метал 1 мм', 'Сталевий каркас і внутрішній лист полотна'], frame:['Утеплений короб 115 мм', 'Гнутий 3-ступеневий профіль'] },
    hinge:            ['Петлі кулькові', 'Три петлі з чорним блокатором'],
    lock_upper:       ['Верхній замок Kale 257', 'Сувальдний, з броненакладкою'],
    latch:            ['Нічна засувка', 'Замикається зсередини поворотною ручкою'],
    lock_lower:       ['Нижній замок Kale 252', 'Циліндровий, з броненакладкою'],
  },

  // capHeight = the height the CAD cut contours in door-caps.js were taken at (CUT_MM of parts.py, in metres): 1.56,
  // between the holes Ø25 of the facade sheet (X 1512…1537 and 1582…1607); the steel step of the series, 1.58, lies below
  // the upper of them too. black_strip: the black middle part of the overlay is cut together with the Lampre parts.
  section: { capHeight: 1.56, steps: { black_strip: 1.50 } },
};
