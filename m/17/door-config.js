// MODEL CONFIG — texts and numbers of THIS door model only: 583 Selena, Megapolis MG3, 860 x 2050.
// What the models of the segment share (captions of common materials, section steps, cameras) is in
// shared/series-megapolis.js; any key of it can be repeated here to override it for this model.
// Fillings, seals, pins, plugs, hardware and the door viewer are in shared/platform-megapolis-860.js; the pattern of the
// outer overlay (grooves, mirror strip) is in parts.py (PATTERN), drawn from the manufacturer's photo: the client has
// no drawing of it («без схеми»); so are the mirror and the milled frame of the inner overlay.
window.DOOR = {
  title: 'Selena Megapolis MG3 3D',   // page title, name of the offline file, the model's name for screen readers
  series: 'megapolis',                 // shared/series-megapolis.js
  platform: 'megapolis-860',           // shared/platform-megapolis-860.js
  // nominal size, mm: the camera frames the door from it; width/2 is the CAD centre line. bottom = lowest point of the frame
  // (CAD height, mm): the floor is put there. depth = CAD depth (mm) of the outer face of the leaf and of the inner face of the frame.
  // mirror: the manufacturer's photos show this model with the hinges on the left; the STEP has them on the right.
  door: { width:860, height:2050, bottom:-29.3, depth:[-23.8, 110], mirror:true },
  // leaf: hinge axis in metres (x from the door's centre, z towards the street; the ball centres of the hinges in the
  // STEP) and the angle the leaf turns by when opened, degrees (+ = anticlockwise seen from above)
  leaves: { leaf: { pivot:[0.4305, 0, 0.0175], open:72 } },
  // the photos show no door viewer: outside a groove runs over its place, inside there is a mirror
  build: { viewer:false },

  // the film of the outer overlay and the architraves (product page: «Асфальт»); base = its colour, set so that the
  // leaf on 1-facade.png of look.mjs has the colour of the film on photos/17-out.png (147 148 153)
  finishes: [ { id:'asphalt', name:'Асфальт', base:0x6a6b70, rough:0.62, nscale:0.08, swatch:'#9c9da2' } ],
  // swatch (02.12): the colour of the leaf as rendered on the facade view. With the four colours of the series added (client, 01.12,
  // item C) the model's own colour got a button in the switcher, and without `swatch` a flat colour's button is an empty grey.
  defaultFinish: 'asphalt',

  // characteristics card, top right. null = filled with the selected colour's name
  info: { 'Модель':'583. Selena', 'Комплектація':'Megapolis MG3', 'Зовні':null, 'Всередині':'Сірий шифер', 'Замки':'Securemme' },
  storageKey: 'selena-mg3-finish',         // localStorage key that remembers the chosen colour; unique per model
  inStock: ['asphalt'],   // client, 04.12 (comments page): «Сірий шифер в наявн, решту під замовл» (Сірий шифер — колір всередині, він той самий з кожним кольором зовні: в наявності — модель у своєму кольорі)

  // Captions of this model's own products. A lock with its furniture is one element: body + plates.
  texts: {
    handle:        ['Натискна ручка Scandium', 'Квадратна фурнітура чорного кольору, з обох боків полотна'],
    mdf_white:     ['Внутрішня накладка МДФ 10 мм', 'Вологостійка, у плівці: Сірий шифер'],
    mirror:        ['Графітове дзеркало', 'Смуга на всю висоту полотна, врізана в зовнішню накладку'],
    mirror_in:     ['Дзеркало з фацетом 400×1715 мм', 'Товщина 4 мм, декоративна обробка краю; на повний зріст, у внутрішній накладці'],
    lock_upper:    ['Верхній замок Securemme 2019', 'Сувальдний, з броненакладкою'],
    latch:         ['Нічна засувка', 'Замикається зсередини поворотною ручкою'],
    lock_lower:    ['Нижній замок Securemme 2061', 'Циліндровий, з броненакладкою'],
  },

  // capHeight = the height the CAD cut contours in door-caps.js were taken at (CUT_MM of parts.py, in metres)
  // steps.mirror_in: the mirror of the inner overlay is cut together with that overlay
  section: { capHeight: 1.6, steps: { mirror_in:1.74 } },
};
