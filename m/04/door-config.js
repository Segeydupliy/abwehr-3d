// MODEL CONFIG — texts and numbers of THIS door model only: 527 Tower, Termix, one-and-a-half door 1200 x 2050.
// What the models of the series share (colours, captions of common materials, section steps, cameras) is in
// shared/series-termix.js; any key of it can be repeated here to override it for this model.
// The model's geometry that is not in the STEP file (fillings, seals, hardware) is in geometry.js next to this file.
window.DOOR = {
  title: 'Tower Termix 1200 3D',           // page title, name of the offline file, the model's name for screen readers
  series: 'termix',                    // shared/series-termix.js
  // nominal size, mm: the camera frames the door from it; width/2 is the CAD centre line. bottom = lowest point of the frame
  // (CAD height, mm): the floor is put there. depth = CAD depth (mm) of the outer face of the leaf and of the inner face of the frame.
  door: { width:1200, height:2050, bottom:-26, depth:[-29.5, 130] },
  // leaves: hinge axis in metres (x from the door's centre, z towards the street; the ball centres of the hinges) and the
  // angle the leaf turns by when opened, degrees (+ = anticlockwise seen from above; 0 = the leaf stays shut).
  // leaf = the working leaf (on the right from the street); leaf2 = the narrow leaf, held by its two flush bolts.
  leaves: {
    leaf:  { pivot:[ 0.6045, 0, 0.0175], open:72 },
    leaf2: { pivot:[-0.6045, 0, 0.0175], open:0 },
  },

  // Client, 03.12 (as №28): the posts of the frame are open towards the wall, the wool shows through the anchor cut-outs (geometry.js)
  build: { wallSide: 'open' },

  overlayShift: 0.003,                 // m: the inner MDF overlay is moved off the steel by the 3 mm cork thermal break under it (client)

  // characteristics card, top right. null = filled with the selected colour's name
  info: { 'Модель':'527. Tower', 'Комплектація':'Termix', 'Розмір':'1200×2050', 'Колір':null, 'Замки':'Кале' },
  storageKey: 'tower1200-finish',         // localStorage key that remembers the chosen colour; unique per model
  // availability of the colours (client, 01.12: «Колір Антрацит — в наявності, решта під замовлення»): shown under the
  // colour's name in the card and in the tooltip of its swatch
  finishStock: { anthracite:'в наявності', blackash:'під замовлення', walnut:'під замовлення', goldoak:'під замовлення', white:'під замовлення' },

  // Captions of this model's own products. A lock with its furniture is one element (geometry.js): body + plates + handle.
  texts: {
    overlay:       ['Внутрішня МДФ накладка 10 мм', 'Вологостійка, з ПВХ плівкою «Олово супермат»'],
    powder_frame:  ['Утеплений короб 115 мм', 'Гнутий 3-ступеневий профіль з терморозривом, метал 1,5 мм'],
    powder_dark:   { leaf:['Метал 1 мм', 'Сталевий каркас і внутрішній лист стулки'], frame:['Утеплений короб 115 мм', 'Гнутий 3-ступеневий профіль'] },
    hinge:         ['Петлі кулькові', 'По три на стулку; біля петель — чорні захисно-декоративні елементи'],
    pin:           ['Антизрізи', 'Штирі в торцях обох стулок: не дають зняти стулку з боку петель'],
    bolt:          ['Шпінгалет', 'Врізний торцевий: фіксує малу стулку в порозі й перемичці'],
    glazing:       ['Склопакет із декоративною вставкою', 'Енергоефективний дзеркальний, двокамерний; вставка чорний мат'],
    lock_upper:    ['Верхній замок Kale 257', 'Сувальдний, з броненакладкою'],
    latch:         ['Нічна засувка', 'Замикається зсередини поворотною ручкою'],
    lock_lower:    ['Нижній замок Kale 252', 'Циліндровий, з броненакладкою'],
    // seals (client, 01.12): the contour that sat on the inner overlay is on the frame now — two contours on the leaves, the third on the frame
    // client, 03.12: the seals of both leaves are one element (`elements.leafSeal`); between the leaves the third contour is on the narrow leaf
    leafSeal:      ['Ущільнювачі стулок', 'Два контури на торцях обох стулок; третій — на коробі, а між стулками — на притворі вузької стулки'],
    frameSeal:     ['Ущільнювач короба', 'Третій контур: на притворі, до нього притискається накладка полотна'],
  },

  // Materials that together are one product of this model (client): the glass unit with its black insert, the inner overlay with its insert.
  elements: {
    leafSeal: ['leafSeal'], frameSeal: ['frameSeal'],     // frameSeal is a variant of leafSeal: named too, or it joins leafSeal through its base
    glazing: ['black_matte', 'glass', 'glassEdge'],
    overlay: ['mdf_white', 'mdf_white_insert'],
  },

  // capHeight = the height the CAD cut contours in door-caps.js were taken at (CUT_MM of parts.py, in metres)
  // the frame is deeper than on Tower 960: the cork between its profiles is at Y 80…83
  // frameSeal: the seal on the rear profile is cut 3 cm above it (the rear profile is cut at 1.68, the overlay at 1.74)
  section: { capHeight: 1.6, steps: { frameSeal: 1.71 }, split: [ { part:'frame', material:'powder_frame', inner:'powder_frame_in', depth:0.0815 } ] },
};
