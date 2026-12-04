// MODEL CONFIG — texts and numbers of THIS door model only: 506 Nordi Glass, Defender (single door 960 x 2050 with a glass
// strip and a long handle). What the models of the series share (colours, captions of common materials, section steps,
// cameras) is in shared/series-defender.js; any key of it can be repeated here to override it for this model.
// What the STEP file does not contain: fillings and seals are in shared/platform-defender-960.js, the hardware of this
// model in geometry.js next to this file. The STEP is of the lever-handle version; parts.py says how it is mended.
window.DOOR = {
  title: 'Nordi Glass 960 Defender 3D', // page title, name of the offline file, the model's name for screen readers
  series: 'defender',                  // shared/series-defender.js
  platform: 'defender-960',            // shared/platform-defender-960.js: fillings, seals, pins, strike plugs of the single-leaf Defender
  build: { glass:[242.7, 342.7], seals:'leaf' },   // seals: both contours on the leaf (client, 04.12: ущільнювач короба «перенести на полотно»)     // inner faces of the liners of the glass slot: no filling between them
  colours: ['ral8019'],                // client, 26.11: one colour, RAL 8019
  // nominal size, mm: the camera frames the door from it; width/2 is the CAD centre line. bottom = lowest point of the frame
  // (CAD height, mm): the floor is put there. depth = CAD depth (mm) of the outer face of the leaf and of the inner face of the frame.
  door: { width:960, height:2050, bottom:-35, depth:[-45.3, 121] },
  // leaf: hinge axis in metres (x from the door's centre, z towards the street; the axis of the drop hinges in the STEP:
  // Z 935.3, Y -53.5) and the angle the leaf turns by when opened, degrees (+ = anticlockwise seen from above).
  // Hinges are on the right as seen from the street, the door opens outwards: as on the manufacturer's photos.
  leaves: { leaf: { pivot:[0.4553, 0, 0.0535], open:72 } },

  // characteristics card, top right. null = filled with the selected colour's name
  info: { 'Модель':'506. Nordi Glass', 'Комплектація':'Defender', 'Розмір':'960×2050', 'Колір':null, 'Замки':'Кале' },
  storageKey: 'nordi-glass-960-finish', // localStorage key that remembers the chosen colour; unique per model

  // Captions of this model's own products. A lock with its furniture is one element (geometry.js): body + plates.
  texts: {
    leafSeal:      ['Два контури ущільнення на полотні', 'На сходинці торця полотна і на його внутрішньому фланці'],
    lampre:        { leaf:['Метал 1,5 мм', 'Зовнішній лист полотна, фарбування {color}'] },
    // client, 01.12: the glass unit and its black frame are two elements with their own captions (as on Nordi Glass 1200)
    glazing:       ['Дзеркальний склопакет', 'Енергоефективний, трикамерний'],
    glazing_frame: ['Рамка склопакета', 'Чорна декоративна рамка довкола склопакета з внутрішнього боку полотна'],
    handle:        ['Довга ручка з підсвіткою', 'Чорна вертикальна, 1200 мм, з обох боків полотна; LED-підсвітка з датчиком руху'],
    lock_upper:    ['Верхній замок Kale 257', 'Сувальдний, 3 ригелі'],
    lock_lower:    ['Нижній замок Kale 257Ц', 'Циліндровий, 3 ригелі, з броненакладкою'],
    overlay:       ['Внутрішня МДФ накладка 10 мм', 'Вологостійка, колір «слонова кістка»'],
    plugs:         ['Заглушки', 'Закривають отвори під ригелі замків та анкерні отвори короба'],
    hinge:         ['Петлі з підшипником', 'Зовнішні, три на полотно: захист від провисання, до 250 000 відкриттів'],
  },
  // the glass unit (STEP) and its black frame on the inner overlay (STEP part «Вставка для СПЗ») are two elements
  elements: { glazing: ['glass', 'glassEdge'], glazing_frame: ['glass_black'] },

  // capHeight = the height the CAD cut contours in door-caps.js were taken at (CUT_MM of parts.py, in metres).
  // split: in this frame the cork gap between the two profiles is at CAD depth 51.5…54.5 mm.
  // pull_out / pull_in (client, 01.12: cut the handle in the section): the outer handle is cut with the leaf skin at 1.50,
  // the inner one flush with the MDF overlay at 1.70; each bar is closed with a lid (geometry.js). The light strip ends with the outer bar.
  // glass_black: the frame of the glass lies on the overlay, cut flush with it.
  section: { capHeight: 1.57,
             split: [ { part:'frame', material:'powder_frame', inner:'powder_frame_in', depth:0.053 } ],
             steps: { glass_black:1.70, pull:1.75, pull_out:1.50, pull_in:1.70, pull_light:1.50 } },
};
