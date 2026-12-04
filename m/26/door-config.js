// MODEL CONFIG — texts and numbers of THIS door model only: 569 Enigma, Grand, 860 x 2050.
// What the models of the segment share (captions of common materials, section steps, cameras) is in
// shared/series-grand.js; any key of it can be repeated here to override it for this model.
// Fillings, seals, pins, plugs, hardware and the door viewer are in shared/platform-grand-860.js; the pattern of the
// outer overlay (frame grooves, black glass frames, slats) and the milled frames of the inner one are in parts.py
// (PATTERN): the design of Enigma Megapolis placed by the manufacturer's photos of Enigma Grand (no drawing: «без
// схеми»; see NOTES.md).
window.DOOR = {
  title: 'Enigma Grand 3D',            // page title, name of the offline file, the model's name for screen readers
  series: 'grand',                     // shared/series-grand.js
  platform: 'grand-860',               // shared/platform-grand-860.js
  // nominal size, mm: the camera frames the door from it; width/2 is the CAD centre line. bottom = lowest point of the frame
  // (CAD height, mm): the floor is put there. depth = CAD depth (mm) of the outer face of the leaf and of the inner face of the frame.
  // The manufacturer's photos show this model with the hinges on the right, as the STEP has them: no mirror.
  door: { width:860, height:2050, bottom:-24.5, depth:[-23.8, 126] },
  // leaf: hinge axis in metres (x from the door's centre, z towards the street; the ball centres of the Megapolis hinges
  // moved to this door, see parts.py) and the angle the leaf turns by when opened, degrees (+ = anticlockwise seen from above)
  leaves: { leaf: { pivot:[0.4125, 0, 0.0175], open:72 } },   // hinges 5 mm closer to the leaf (client, 04.12, №06), axis Z 842.5

  // the film of the outer overlay, the architraves and the inner overlay (product page: «Дуб темний» on both sides): a
  // wood film. No sample: its figure is taken from the manufacturer's photo (finish-tex.js, tools/tex/film_from_photo.py
  // on the plain field inside the lower panel of photos/26-in.png, x 162…386, y 700…1060 at 1.71 mm/px = 383 x 616 mm; the crop's row-to-row colour drift is evened out first, else the
  // mirrored tile showed as horizontal bands),
  // so it is APPROXIMATE (a soft web photo: the figure, not the grain). tone set with tools/build/calibrate.mjs to the
  // hinge-side field of photos/26-out.png (see NOTES.md); the inner overlay has its own tone (materials.js).
  finishes: [ { id:'dark-oak', name:'Дуб темний', tex:true, tile:[0.766,1.231], off:[0,0], tone:[0.515,0.403,0.294], rough:0.75, nscale:0.1, spec:0.3, base:0x655047 } ],
  defaultFinish: 'dark-oak',

  // characteristics card, top right. null = filled with the selected colour's name
  info: { 'Модель':'569. Enigma', 'Комплектація':'Grand', 'Зовні':null, 'Всередині':'Дуб темний', 'Замки':'Securemme' },
  storageKey: 'enigma-grand-finish',   // localStorage key that remembers the chosen colour; unique per model

  // Captions of this model's own products. A lock with its furniture is one element: body + plates.
  texts: {
    lampre:        { leaf:['Зовнішня накладка МДФ 16 мм', 'Вологостійка, фрезерована: дві фільонки з вертикальними ламелями в рамках, у плівці: {color}. Дизайн запатентовано'], frame:['Лиштва МДФ 90 мм', 'У плівці накладки, в рівень із нею; прихований монтаж на кліпсах'] },
    mdf_white:     ['Внутрішня накладка МДФ 16 мм', 'Вологостійка, з фрезерованими рамками, у плівці: Дуб темний'],
    inlay:         ['Декоративні вставки', 'Дві рамки зі смуг чорного скла з кутами на вус, врізані в накладку'],
    handle:        ['Натискна ручка Ilavio', 'Грецька фурнітура чорного кольору, з обох боків полотна'],
    lock_upper:    ['Верхній замок Securemme 2663', 'Циліндровий, редукторний: 5 ригелів Ø18 мм'],
    latch:         ['Нічна засувка', 'Замикається зсередини поворотною ручкою'],
    lock_lower:    ['Нижній замок Securemme 2653', 'Циліндровий, редукторний: 4 ригелі Ø18 мм і засувка'],
  },

  // capHeight = the height the CAD cut contours in door-caps.js were taken at (CUT_MM of parts.py, in metres)
  section: { capHeight: 1.6 },
};
