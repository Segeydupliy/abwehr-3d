// MODEL CONFIG — texts and numbers of THIS door model only: LP12 Supreme, Termix, 960 x 2050 (product page p1689).
// What the models of the series share (colours, captions of common materials, section steps, cameras) is in
// shared/series-termix.js; any key of it can be repeated here to override it for this model.
// The geometry that is not in the STEP file (fillings, seals, hardware) is in shared/platform-termix-960.js, common to
// the Termix 960 doors; what is this model's own (polystyrene of its six overlay trays) is in geometry.js next to this
// file, its materials (white frame inside, black strips of the inner overlay) in materials.js.
window.DOOR = {
  title: 'Supreme Termix 3D',          // page title, name of the offline file, the model's name for screen readers
  series: 'termix',                    // shared/series-termix.js
  platform: 'termix-960',              // shared/platform-termix-960.js
  // face: scene z (m) of the faces the hardware stands on: part 3 of the overlay (the shallow level, Y -24.8) and the
  // inner overlay (Y 73.5 + 3 mm of cork). No `glass`: the leaf is blind. lever: length of the handle's lever from its axis, m
  // (manufacturer's photos: 115…120 mm).
  build: { face:[0.0248, -0.0765], lever:0.118, wallSide:'open' },   // wallSide: client, 03.12 — as №28: the wool shows through the anchor cut-outs on the wall side
  // Colours: all five Lampre finishes of the series (no `colours`); the default one, `anthracite` of the series, is the
  // colour of the product page (Lampre Антрацит + вулична плівка Біла). The inner overlay stays white in every colour.
  // Client, 27.11: the door is made in every Lampre colour of the Termix series; «Антрацит» and «Дуб Темний» are in stock, the
  // other three are made to order. Client, 01.12: the text is «Антрацит та Дуб темний на складі — решта під замовлення», word for
  // word; it is the note of every colour, so it is read whichever colour is chosen. Shown under the colour's name in the card and
  // in the swatch's tooltip (as on №04 Tower Termix 1200).
  finishStock: Object.fromEntries(['anthracite', 'goldoak', 'blackash', 'walnut', 'white'].map(id => [id, 'Антрацит та Дуб темний на складі — решта під замовлення'])),
  // nominal size, mm: the camera frames the door from it; width/2 is the CAD centre line. bottom = lowest point of the frame
  // (CAD height, mm): the floor is put there. depth = CAD depth (mm) of the outer face of the leaf and of the inner face of the frame.
  door: { width:960, height:2050, bottom:-26, depth:[-29.8, 115] },
  // leaf: hinge axis in metres (x from the door's centre, z towards the street; the ball centres of the hinges in the
  // STEP) and the angle the leaf turns by when opened, degrees (+ = anticlockwise seen from above).
  // Hinges on the left as seen from the street, as on the manufacturer's photo (see parts.py).
  leaves: { leaf: { pivot:[-0.4845, 0, 0.0175], open:-72 } },

  // Client, 02.12: the film of parts 2, 3, 6 of the overlay (material `lampre_h`, parts.py) runs crosswise: their UV is turned 90°.
  uvTurn: ['lampre_h'],

  overlayShift: 0.003,                 // m: the inner MDF overlay is moved off the steel by the 3 mm cork thermal break under it (client, Tower)

  // characteristics card, top right. null = filled with the selected colour's name
  info: { 'Модель':'LP12. Supreme', 'Комплектація':'Termix', 'Покриття':'Lampre', 'Колір':null, 'Замки':'Kale' },
  storageKey: 'supreme-termix-finish', // localStorage key that remembers the chosen colour; unique per model

  // Captions of this model's own products (product page: «Характеристики», «Опис»). A lock with its furniture is one
  // element (platform): body + plates.
  texts: {
    lampre:           { leaf:['Метал Lampre 1 мм', 'Зовнішня накладка з шести частин на двох рівнях. Покриття: {color}'], frame:['Лиштва Lampre 90 мм', 'Утеплена пінополістиролом, прихований монтаж на кліпсах'] },
    mdf_white:        ['Внутрішня МДФ накладка 10 мм', 'Вологостійка, у вуличній плівці: Біла'],
    mdf_white_insert: ['Декоративні вставки', 'Дві чорні вертикальні смуги на внутрішній накладці'],
    powder_frame:     ['Утеплений короб 115 мм', 'Гнутий 3-ступеневий профіль з терморозривом, метал 1,5 мм'],
    powder_dark:      { leaf:['Метал 1 мм', 'Сталевий каркас і внутрішній лист полотна'], frame:['Утеплений короб 115 мм', 'Гнутий 3-ступеневий профіль'] },
    hinge:            ['Петлі кулькові', 'Три петлі з чорним блокатором'],
    lock_upper:       ['Верхній замок Kale 257', 'Сувальдний, з броненакладкою'],
    latch:            ['Нічна засувка', 'Замикається зсередини поворотною ручкою'],
    lock_lower:       ['Нижній замок Kale 252', 'Циліндровий, з броненакладкою'],
  },

  // capHeight = the height the CAD cut contours in door-caps.js were taken at (CUT_MM of parts.py, in metres): 1.56,
  // between the holes Ø25 of the facade sheet (X 1512…1537 and 1582…1607); the steel step of the series, 1.58, lies below
  // the upper of them too. mdf_white_insert: the strips are cut with the overlay.
  section: { capHeight: 1.56 },
};
