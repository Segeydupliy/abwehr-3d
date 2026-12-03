// MODEL CONFIG — texts and numbers of THIS door model only: 506 Nordi Glass, Defender 1200 (double door).
// What the models of the series share (colour, captions of common materials, section steps, cameras) is in
// shared/series-defender.js; any key of it can be repeated here to override it for this model.
// The model's geometry that is not in the STEP file (glazing, fillings, seals, hardware) is in geometry.js next to this file.
window.DOOR = {
  title: 'Nordi Glass Defender 3D',    // page title, name of the offline file, the model's name for screen readers
  series: 'defender',                  // shared/series-defender.js
  colours: ['ral7021'],                // client, 01.12: one colour, RAL 7021 (the series also has RAL 8019)
  // nominal size, mm: the camera frames the door from it; width/2 is the CAD centre line. bottom = lowest point of the frame
  // (CAD height, mm): the floor is put there. depth = CAD depth (mm) of the outer face of the leaf and of the inner face of the frame.
  door: { width:1200, height:2050, bottom:-35, depth:[-45.3, 116] },
  // leaves: hinge axis in metres (x from the door's centre, z towards the street; the axes of the drop hinges in the STEP)
  // and the angle the leaf turns by when opened, degrees (+ = anticlockwise seen from above; 0 = the leaf stays shut).
  // leaf = the wide working leaf (on the right from the street); leaf2 = the narrow leaf, held by its two bolts.
  leaves: {
    leaf:  { pivot:[ 0.5775, 0, 0.0565], open:72 },
    leaf2: { pivot:[-0.5775, 0, 0.0565], open:0 },
  },

  // characteristics card, top right. null = filled with the selected colour's name
  info: { 'Модель':'506. Nordi Glass', 'Комплектація':'Defender', 'Розмір':'1200×2050', 'Колір':null, 'Замки':'Кале' },
  storageKey: 'nordi-glass-finish',    // localStorage key that remembers the chosen colour; unique per model

  // Captions of this model's own products. A lock with its furniture is one element (geometry.js): body + plates + handle.
  // Client, 03.12: the seals of both leaves are one element («об'єднати з тими, що на полотні»): the contours on the ledges of
  // both leaves and the vertical seal on the meeting edge of the narrow leaf (geometry.js). The frame contour stays its own.
  // frameSeal is a variant of leafSeal: it is named here too, or it would join the leafSeal element through its base material.
  elements: { leafSeal: ['leafSeal'], frameSeal: ['frameSeal'] },

  texts: {
    leafSeal:      ['Ущільнювач стулок', 'Контури на сходинках торців обох стулок; на вузькій стулці ще вертикальний у притворі робочої'],
    lampre:        { leaf:['Метал 1,5 мм', 'Зовнішній лист робочої стулки, молоткове фарбування {color}'],
                     leaf2:['Метал 1,5 мм', 'Зовнішній лист вузької стулки, молоткове фарбування {color}'] },
    glazing:       ['Дзеркальний склопакет', 'Енергоефективний, трикамерний'],
    glazing_frame: ['Рамка склопакета', 'Чорна декоративна рамка довкола склопакета з внутрішнього боку полотна'],
    black_matte:   ['Декоративний кутик', 'Закриває стик стулок зсередини; пофарбований у колір полотна, {color}'],
    lock_upper:    ['Верхній замок Kale 257', 'Сувальдний, 3 ригелі'],
    lock_lower:    ['Нижній замок Kale 252', 'Циліндровий, 3 ригелі, з броненакладкою'],
    bolt:          ['Шпінгалет', 'Фіксує вузьку стулку вгорі та внизу'],
    plugs:         ['Заглушки', 'Закривають отвори під ригелі замків та анкерні отвори короба'],
    powder_dark:   { leaf:['Ребра жорсткості', 'Сталевий каркас усередині полотна: 11 горизонтальних ребер'], leaf2:['Каркас вузької стулки', 'Притворна стійка та ребра жорсткості'],
                     frame:['Утеплений короб 155 мм', 'Гнутий двоступеневий профіль'] },
  },

  // capHeight = the height the CAD cut contours in door-caps.js were taken at (CUT_MM of parts.py, in metres)
  section: { capHeight: 1.57, steps: { glass_black:1.70 } },      // the black glass strip lies on the overlay: cut flush with it (1.72 left two black posts standing above the section)
};
