// MODEL CONFIG — texts and numbers of THIS door model only: 590 Vector, Defender (single door 960 x 2050 with a long handle).
// What the models of the series share (colours, captions of common materials, section steps, cameras) is in
// shared/series-defender.js; any key of it can be repeated here to override it for this model.
// What the STEP file does not contain: fillings and seals are in shared/platform-defender-960.js, the hardware of this
// model in geometry.js next to this file.
window.DOOR = {
  title: 'Vector Defender 3D',          // page title, name of the offline file, the model's name for screen readers
  series: 'defender',                  // shared/series-defender.js
  platform: 'defender-960',            // shared/platform-defender-960.js: fillings, seals, pins, strike plugs of the single-leaf Defender
  build: { insert:[363.2, 596.8], seals:'leaf' },   // seals: both contours on the leaf, as №08 Pulse (client, 04.12: «правки такі ж як на моделі Pulse»; ущільнювач короба — «перенести», фото: стрілка з короба на полотно)    // the guard plate of the facade insert, Z range: wool only behind it
  colours: ['ral7021'],                // client, 26.11: one colour, RAL 7021
  // nominal size, mm: the camera frames the door from it; width/2 is the CAD centre line. bottom = lowest point of the frame
  // (CAD height, mm): the floor is put there. depth = CAD depth (mm) of the outer face of the leaf and of the inner face of the frame.
  door: { width:960, height:2050, bottom:-35, depth:[-40.3, 121] },
  // leaf: hinge axis in metres (x from the door's centre, z towards the street; the axis of the drop hinges in the STEP:
  // Z 935.3, Y -53.5) and the angle the leaf turns by when opened, degrees (+ = anticlockwise seen from above).
  // Hinges are on the right as seen from the street, the door opens outwards: as on the manufacturer's photos.
  leaves: { leaf: { pivot:[0.4553, 0, 0.0535], open:72 } },

  // characteristics card, top right. null = filled with the selected colour's name
  info: { 'Модель':'590. Vector', 'Комплектація':'Defender', 'Розмір':'960×2050', 'Колір':null, 'Замки':'Кале' },
  storageKey: 'vector-finish',          // localStorage key that remembers the chosen colour; unique per model

  // Captions of this model's own products. A lock with its furniture is one element (geometry.js): body + plates.
  texts: {
    leafSeal:      ['Два контури ущільнення на полотні', 'На сходинці торця полотна і на його внутрішньому фланці'],
    lampre:        { leaf:['Метал 1,5 мм', 'Зовнішній лист полотна, фарбування {color}'] },
    insert:        ['Декоративна вставка', 'Вертикальна ніша на всю висоту полотна, у кольорі дверей'],
    baffle:        ['Вертикальні баффели', 'П’ять чорних сталевих профілів 17×17 мм у ніші вставки'],
    handle:        ['Довга ручка', 'Чорна вертикальна, з обох боків полотна'],
    lock_upper:    ['Верхній замок Kale 257', 'Сувальдний, 3 ригелі'],
    lock_lower:    ['Нижній замок Kale 257Ц', 'Циліндровий, 3 ригелі, з броненакладкою'],
    overlay:       ['Внутрішня МДФ накладка 10 мм', 'Вологостійка, біла, гладка'],
    plugs:         ['Заглушки', 'Закривають отвори під ригелі замків та анкерні отвори короба'],
    hinge:         ['Петлі з підшипником', 'Зовнішні, три на полотно: захист від провисання, до 250 000 відкриттів'],
  },
  // one product across several materials: the insert is the channel itself and the guard plate behind it;
  // the five baffles are one product too (material `baffle`)
  elements: { insert: ['insert', 'insert_guard'] },

  // capHeight = the height the CAD cut contours in door-caps.js were taken at (CUT_MM of parts.py, in metres).
  // split: in this frame the cork gap between the two profiles is at CAD depth 51.5…54.5 mm.
  // pull: the long handle ends at 1.632 m; its step is above that, so the handle is never cut.
  section: { capHeight: 1.58,
             split: [ { part:'frame', material:'powder_frame', inner:'powder_frame_in', depth:0.053 } ],
             steps: { insert:1.50, insert_guard:1.50, baffle:1.50, pull:1.65 } },
};
