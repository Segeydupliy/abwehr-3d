// MODEL CONFIG — texts and numbers of THIS door model only: 493 Moderna, Grand, 860 x 2050.
// What the models of the segment share (captions of common materials, section steps, cameras) is in
// shared/series-grand.js; any key of it can be repeated here to override it for this model.
// Fillings, seals, pins, plugs, hardware and the door viewer are in shared/platform-grand-860.js; the four grooves of
// the outer overlay and the black strip of the inner one are in parts.py (PATTERN), measured on the manufacturer's
// photos (no drawing: «без схеми»; see NOTES.md).
window.DOOR = {
  title: 'Moderna Grand 3D',            // page title, name of the offline file, the model's name for screen readers
  series: 'grand',                     // shared/series-grand.js
  platform: 'grand-860',               // shared/platform-grand-860.js
  // nominal size, mm: the camera frames the door from it; width/2 is the CAD centre line. bottom = lowest point of the frame
  // (CAD height, mm): the floor is put there. depth = CAD depth (mm) of the outer face of the leaf and of the inner face of the frame.
  // The manufacturer's photos show this model with the hinges on the right, as the STEP has them: no mirror.
  door: { width:860, height:2050, bottom:-24.5, depth:[-23.8, 126] },
  // leaf: hinge axis in metres (x from the door's centre, z towards the street; the ball centres of the Megapolis hinges
  // moved to this door, see parts.py) and the angle the leaf turns by when opened, degrees (+ = anticlockwise seen from above)
  leaves: { leaf: { pivot:[0.4125, 0, 0.0175], open:72 } },   // hinges 5 mm closer to the leaf (client, 04.12, №06), axis Z 842.5

  // the film of the outer overlay and the architraves (product page: «Асфальт»): a smooth matt grey film;
  // base = its colour, set by tools/build/film_base.py to the leaf of photos/25-out.png (see NOTES.md)
  finishes: [ { id:'asfalt', name:'Асфальт', base:0x595d67, rough:0.62, nscale:0.08, swatch:'#818692' } ],
  // swatch (01.12): the colour of the leaf as rendered on the facade view. With the four colours of the series added (client, 01.12,
  // item C) the model's own colour got a button in the switcher, and without `swatch` a flat colour's button is an empty grey.
  defaultFinish: 'asfalt',

  // characteristics card, top right. null = filled with the selected colour's name
  info: { 'Модель':'493. Moderna', 'Комплектація':'Grand', 'Зовні':null, 'Всередині':'Білий супермат', 'Замки':'Securemme' },
  storageKey: 'moderna-grand-finish',   // localStorage key that remembers the chosen colour; unique per model

  // Captions of this model's own products. A lock with its furniture is one element: body + plates.
  texts: {
    lampre:        { leaf:['Зовнішня накладка МДФ 16 мм', 'Вологостійка, з чотирма фрезерованими горизонтальними лініями, у плівці: {color}'], frame:['Лиштва МДФ 90 мм', 'У плівці накладки, в рівень із нею; прихований монтаж на кліпсах'] },
    mdf_white:     ['Внутрішня накладка МДФ 16 мм', 'Вологостійка, у плівці: Білий супермат'],
    inlay:         ['Декоративна вставка', 'Чорна горизонтальна смуга на висоті ручки, врізана у внутрішню накладку'],
    handle:        ['Натискна ручка Ilavio', 'Грецька фурнітура чорного кольору, з обох боків полотна'],
    lock_upper:    ['Верхній замок Securemme 2663', 'Циліндровий, редукторний: 5 ригелів Ø18 мм'],
    latch:         ['Нічна засувка', 'Замикається зсередини поворотною ручкою'],
    lock_lower:    ['Нижній замок Securemme 2653', 'Циліндровий, редукторний: 4 ригелі Ø18 мм і засувка'],
  },

  // capHeight = the height the CAD cut contours in door-caps.js were taken at (CUT_MM of parts.py, in metres)
  section: { capHeight: 1.6 },
};
