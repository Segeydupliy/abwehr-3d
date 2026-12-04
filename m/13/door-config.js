// MODEL CONFIG — texts and numbers of THIS door model only: 546 Harmonia, Megapolis Kale, 860 x 2050.
// What the models of the segment share (captions of common materials, section steps, cameras) is in
// shared/series-megapolis.js; any key of it can be repeated here to override it for this model.
// Fillings, seals, pins, plugs, hardware and the door viewer are in shared/platform-megapolis-860.js; the pattern of the
// outer overlay (grooves, glass inlays) is in parts.py (PATTERN), drawn from the manufacturer's photo: the client has
// no drawing of it («без схеми»).
window.DOOR = {
  title: 'Harmonia Megapolis Kale 3D',   // page title, name of the offline file, the model's name for screen readers
  series: 'megapolis',                 // shared/series-megapolis.js
  platform: 'megapolis-860',           // shared/platform-megapolis-860.js
  // nominal size, mm: the camera frames the door from it; width/2 is the CAD centre line. bottom = lowest point of the frame
  // (CAD height, mm): the floor is put there. depth = CAD depth (mm) of the outer face of the leaf and of the inner face of the frame.
  // mirror: the manufacturer's photos show this model with the hinges on the left; the STEP has them on the right.
  door: { width:860, height:2050, bottom:-29.3, depth:[-23.8, 110], mirror:true },
  // leaf: hinge axis in metres (x from the door's centre, z towards the street; the ball centres of the hinges in the
  // STEP) and the angle the leaf turns by when opened, degrees (+ = anticlockwise seen from above)
  leaves: { leaf: { pivot:[0.4305, 0, 0.0175], open:72 } },

  // the film of the outer overlay and the architraves (product page: «Чорна шагрень»); base = its colour: ONE value for
  // Harmonia, Sunset and Rain (the same film), between what their three photos from the street ask for
  finishes: [ { id:'black_shagreen', name:'Чорна шагрень', base:0x343438, rough:0.8, nscale:0.4, swatch:'#555559' } ],
  // swatch (02.12): the colour of the leaf as rendered on the facade view. With the four colours of the series added (client, 01.12,
  // item C) the model's own colour got a button in the switcher, and without `swatch` a flat colour's button is an empty grey.
  defaultFinish: 'black_shagreen',

  // characteristics card, top right. null = filled with the selected colour's name
  info: { 'Модель':'546. Harmonia', 'Комплектація':'Megapolis Kale', 'Зовні':null, 'Всередині':'Олово супермат', 'Замки':'Kale' },
  storageKey: 'harmonia-finish',       // localStorage key that remembers the chosen colour; unique per model
  inStock: ['black_shagreen'],   // client, 04.12 (comments page): «Чорна шагрень в наявності - решта під замовлення»

  // Captions of this model's own products. A lock with its furniture is one element: body + plates.
  texts: {
    handle:        ['Натискна ручка MODO', 'Квадратна фурнітура чорного кольору, з обох боків полотна'],
    mdf_white:     ['Внутрішня накладка МДФ 10 мм', 'Вологостійка, у плівці: Олово супермат'],
    inlay:         ['Декоративні вставки', 'Шість смуг чорного скла, врізані в накладку'],
    lock_upper:    ['Верхній замок Kale 257', 'Сувальдний, з броненакладкою'],
    latch:         ['Нічна засувка', 'Замикається зсередини поворотною ручкою'],
    lock_lower:    ['Нижній замок Kale 252', 'Циліндровий, з броненакладкою'],
  },

  // capHeight = the height the CAD cut contours in door-caps.js were taken at (CUT_MM of parts.py, in metres)
  // steps: the series cuts the outer overlay at 1.60 m, where this model has its wide groove (X 1588…1617). Here it is
  // cut at 1.57: the overlay is plain from capHeight up to the groove, and the cut is above the round holes of the
  // facade sheet (X 1539…1564), so none of them is cut through.
  section: { capHeight: 1.56, steps: { lampre:1.57, inlay:1.57, mirror:1.57, leafSeal:1.585, rubber:1.585 } },
};
