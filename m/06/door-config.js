// MODEL CONFIG — texts and numbers of THIS door model only: 509 Ramina, Grand, 860 x 2050.
// What the models of the segment share (captions of common materials, section steps, cameras) is in
// shared/series-grand.js; any key of it can be repeated here to override it for this model.
// Fillings, seals, pins, plugs, hardware and the door viewer are in shared/platform-grand-860.js; the milled pattern of
// the overlays is in parts.py (PATTERN): outside by the client's drawing AP3-509-N-860-ramina.dxf, inside by the photo.
window.DOOR = {
  title: 'Ramina Grand 3D',            // page title, name of the offline file, the model's name for screen readers
  series: 'grand',                     // shared/series-grand.js
  platform: 'grand-860',               // shared/platform-grand-860.js
  // nominal size, mm: the camera frames the door from it; width/2 is the CAD centre line. bottom = lowest point of the frame
  // (CAD height, mm): the floor is put there. depth = CAD depth (mm) of the outer face of the leaf and of the inner face of the frame.
  // mirror: the manufacturer's photos show this model with the hinges on the left; the STEP has them on the right.
  door: { width:860, height:2050, bottom:-24.5, depth:[-23.8, 126], mirror:true },
  // leaf: hinge axis in metres (x from the door's centre, z towards the street; the ball centres of the Megapolis hinges
  // moved to this door, see parts.py) and the angle the leaf turns by when opened, degrees (+ = anticlockwise seen from above)
  leaves: { leaf: { pivot:[0.4125, 0, 0.0175], open:72 } },   // hinges 5 mm closer to the leaf (client, 04.12, №06), axis Z 842.5

  // the film of the outer overlay and the architraves (product page: «Бронзовий Браш»): a flat colour with a fine grain;
  // base = its colour, set by tools/build/film_base.py to the field of the leaf on photos/6-out.png (133 106 107)
  finishes: [ { id:'bronze-brush', name:'Бронзовий браш', base:0x5d4949, rough:0.7, nscale:0.06, swatch:'#856a6a' } ],
  // swatch (01.12): the colour of the leaf as rendered on the facade view. With the four colours of the series added (client, 01.12,
  // item C) the model's own colour got a button in the switcher, and without `swatch` a flat colour's button is an empty grey.
  defaultFinish: 'bronze-brush',

  // characteristics card, top right. null = filled with the selected colour's name
  info: { 'Модель':'509. Ramina', 'Комплектація':'Grand', 'Зовні':null, 'Всередині':'Білий супермат', 'Замки':'Securemme' },
  storageKey: 'ramina-grand-finish',   // localStorage key that remembers the chosen colour; unique per model
  inStock: ['bronze-brush'],   // client, 04.12 (comments page): «на бронзовий браш додати 'в наявності' решта - під замовлення»

  // Captions of this model's own products. A lock with its furniture is one element: body + plates.
  texts: {
    lampre:        { leaf:['Зовнішня накладка МДФ 16 мм', 'Вологостійка, з фрезерованими фільонками, у плівці: {color}'], frame:['Лиштва МДФ 90 мм', 'У плівці накладки, в рівень із нею; прихований монтаж на кліпсах'] },
    mdf_white:     ['Внутрішня накладка МДФ 16 мм', 'Вологостійка, з фрезерованими фільонками, у плівці: Білий супермат'],
    handle:        ['Натискна ручка Rich-Art 329', 'Хромована фурнітура, з обох боків полотна'],
    lock_upper:    ['Верхній замок Securemme 2663', 'Циліндровий, редукторний: 5 ригелів Ø18 мм'],
    latch:         ['Нічна засувка', 'Замикається зсередини поворотною ручкою'],
    lock_lower:    ['Нижній замок Securemme 2653', 'Циліндровий, редукторний: 4 ригелі Ø18 мм і засувка'],
  },

  // capHeight = the height the CAD cut contours in door-caps.js were taken at (CUT_MM of parts.py, in metres)
  section: { capHeight: 1.6 },
};
