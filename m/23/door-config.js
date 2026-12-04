// MODEL CONFIG — texts and numbers of THIS door model only: 580 Violetta, City, 860 x 2050.
// City is the Megapolis construction with one lock (Mottura 54.797 monoblock) and a deviator above it: the series is
// shared/series-megapolis.js, the platform shared/platform-megapolis-860.js with `build.locks: 'city'`.
// The pattern of the outer overlay (grooves, glass inlays) is in parts.py (PATTERN), drawn from the manufacturer's photo:
// the client has no drawing of it («без схеми»).
window.DOOR = {
  title: 'Violetta City 3D',           // page title, name of the offline file, the model's name for screen readers
  series: 'megapolis',                 // shared/series-megapolis.js
  platform: 'megapolis-860',           // shared/platform-megapolis-860.js
  build: { locks: 'city' },
  // nominal size, mm: the camera frames the door from it; width/2 is the CAD centre line. bottom = lowest point of the frame
  // (CAD height, mm): the floor is put there. depth = CAD depth (mm) of the outer face of the leaf and of the inner face of the frame.
  door: { width:860, height:2050, bottom:-29.3, depth:[-23.8, 110] },
  // leaf: hinge axis in metres (x from the door's centre, z towards the street; the ball centres of the hinges in the
  // STEP) and the angle the leaf turns by when opened, degrees (+ = anticlockwise seen from above)
  leaves: { leaf: { pivot:[0.4305, 0, 0.0175], open:72 } },

  // the film of the outer overlay and the architraves (product page: «Бронзова Шагрінь»); base = its colour
  finishes: [ { id:'bronze', name:'Бронзова Шагрінь', base:0x4e4542, rough:0.78, nscale:0.35, swatch:'#766a67' } ],
  // swatch (02.12): the colour of the leaf as rendered on the facade view. With the four colours of the series added (client, 01.12,
  // item C) the model's own colour got a button in the switcher, and without `swatch` a flat colour's button is an empty grey.
  defaultFinish: 'bronze',

  // characteristics card, top right. null = filled with the selected colour's name
  info: { 'Модель':'580. Violetta', 'Комплектація':'City', 'Зовні':null, 'Всередині':'Кашемір супермат', 'Замки':'Mottura' },
  storageKey: 'violetta-city-finish',  // localStorage key that remembers the chosen colour; unique per model
  inStock: ['bronze'],   // client, 04.12 (comments page): «Кашемір супермат в наявності решту під замовлення» (Кашемір супермат — колір всередині: в наявності — модель у своєму кольорі)

  // Captions of this model's own products. The lock with its furniture is one element: body + plates.
  texts: {
    handle:        ['Натискна ручка Scandium', 'Квадратна фурнітура чорного кольору, з обох боків полотна'],
    mdf_white:     ['Внутрішня накладка МДФ 10 мм', 'Вологостійка, у плівці: Кашемір супермат'],
    inlay:         ['Декоративна вставка', 'Ступінчаста смуга чорного скла на всю висоту полотна, врізана в накладку'],
    lock_lower:    ['Замок-моноблок Mottura 54.797', 'Двосистемний, 4 клас: 5 ригелів Ø18 мм, виліт 40 мм'],
    deviator:      ['Девіатор Barrera', 'Додаткова верхня точка замикання, працює разом з основним замком'],
    latch:         ['Нічна засувка', 'Замикається зсередини поворотною ручкою'],
  },

  // capHeight = the height the CAD cut contours in door-caps.js were taken at (CUT_MM of parts.py, in metres)
  // the series cuts the outer overlay at capHeight (1.60 m), above the cross grooves of the pattern (they end at X 1524.5)
  // City: the strike holes of the deviator are at X 1620.6…1675.4 of the lock post, inside the steel band of the series
  // (1.60…1.65). The frame (its steel, wool and plugs) is therefore cut just below them, at 1.615; the leaf keeps the
  // steps of the series. lock_liner: the liner of the lock pocket reaches up to the deviator (X 1789.9) and is cut with the
  // wool of the leaf.
  section: { capHeight: 1.6, steps: { powder_frame:1.615, wool_f:1.617, plug:1.615, plug_in:1.615, regulator:1.615, lock_liner:1.715 } },
};
