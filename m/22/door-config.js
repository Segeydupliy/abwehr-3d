// MODEL CONFIG — texts and numbers of THIS door model only: 516 Rain, Megapolis MG3, 860 x 2050.
// What the models of the segment share (captions of common materials, section steps, cameras) is in
// shared/series-megapolis.js; any key of it can be repeated here to override it for this model.
// Fillings, seals, pins, plugs, hardware and the door viewer are in shared/platform-megapolis-860.js; the pattern of the
// outer overlay (grooves, glass inlays) is in parts.py (PATTERN), drawn from the manufacturer's photo: the client has
// no drawing of it («без схеми»).
window.DOOR = {
  title: 'Rain Megapolis MG3 3D',     // page title, name of the offline file, the model's name for screen readers
  series: 'megapolis',                 // shared/series-megapolis.js
  platform: 'megapolis-860',           // shared/platform-megapolis-860.js
  // nominal size, mm: the camera frames the door from it; width/2 is the CAD centre line. bottom = lowest point of the frame
  // (CAD height, mm): the floor is put there. depth = CAD depth (mm) of the outer face of the leaf and of the inner face of the frame.
  // the manufacturer's photos show this model with the hinges on the right, as the STEP has them: no mirror.
  door: { width:860, height:2050, bottom:-29.3, depth:[-23.8, 110] },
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
  info: { 'Модель':'516. Rain', 'Комплектація':'Megapolis MG3', 'Зовні':null, 'Всередині':'Білий супермат', 'Замки':'Securemme' },
  storageKey: 'rain-finish',         // localStorage key that remembers the chosen colour; unique per model
  inStock: ['black_shagreen'],   // client, 04.12 (comments page): «Чорна шагрень в наявн решту під замовл»

  // Captions of this model's own products. A lock with its furniture is one element: body + plates.
  texts: {
    handle:        ['Натискна ручка Scandium', 'Квадратна фурнітура чорного кольору, з обох боків полотна'],
    mdf_white:     ['Внутрішня накладка МДФ 10 мм', 'Вологостійка, з фрезерованою рамкою, у плівці: Білий супермат'],
    inlay:         ['Декоративні вставки', 'Шість похилих смуг чорного скла, врізані в накладку'],
    lock_upper:    ['Верхній замок Securemme 2019', 'Сувальдний, з броненакладкою'],
    latch:         ['Нічна засувка', 'Замикається зсередини поворотною ручкою'],
    lock_lower:    ['Нижній замок Securemme 2061', 'Циліндровий, з броненакладкою'],
  },

  // capHeight = the height the CAD cut contours in door-caps.js were taken at (CUT_MM of parts.py, in metres)
  // The series cuts the outer overlay at capHeight (1.60 m), as the slanted pattern of this model needs.
  section: { capHeight: 1.6 },
};
