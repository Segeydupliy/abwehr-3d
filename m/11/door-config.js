// MODEL CONFIG — texts and numbers of THIS door model only: 593 Briona, Megapolis MG3, 860 x 2050.
// What the models of the segment share (captions of common materials, section steps, cameras) is in
// shared/series-megapolis.js; any key of it can be repeated here to override it for this model.
// Fillings, seals, pins, plugs, hardware and the door viewer are in shared/platform-megapolis-860.js; the pattern of the
// outer overlay (grooves, glass inlays) is in parts.py (PATTERN), drawn from the manufacturer's photo: the client has
// no drawing of it («без схеми»).
window.DOOR = {
  title: 'Briona Megapolis MG3 3D',   // page title, name of the offline file, the model's name for screen readers
  series: 'megapolis',                 // shared/series-megapolis.js
  platform: 'megapolis-860',           // shared/platform-megapolis-860.js
  // nominal size, mm: the camera frames the door from it; width/2 is the CAD centre line. bottom = lowest point of the frame
  // (CAD height, mm): the floor is put there. depth = CAD depth (mm) of the outer face of the leaf and of the inner face of the frame.
  // the manufacturer's photos show this model with the hinges on the right, as the STEP has them: no mirror.
  door: { width:860, height:2050, bottom:-29.3, depth:[-23.8, 110] },
  // leaf: hinge axis in metres (x from the door's centre, z towards the street; the ball centres of the hinges in the
  // STEP) and the angle the leaf turns by when opened, degrees (+ = anticlockwise seen from above)
  leaves: { leaf: { pivot:[0.4305, 0, 0.0175], open:72 } },

  // the film of the outer overlay and the architraves (product page: «Дрімвуд темний»): wood figure taken from the photo
  // from the street (tools/tex/film_from_photo.py -> finish-tex.js of this model), tone from tools/build/calibrate.mjs
  finishes: [ { id:'dreamwood_dark', name:'Дрімвуд темний', tex:true, tile:[0.657,2.307], off:[0,0], tone:[0.433,0.404,0.376], rough:0.6, nscale:0.1, base:0x776359 } ],
  defaultFinish: 'dreamwood_dark',

  // characteristics card, top right. null = filled with the selected colour's name
  info: { 'Модель':'593. Briona', 'Комплектація':'Megapolis MG3', 'Зовні':null, 'Всередині':'Білий супермат', 'Замки':'Kale' },
  storageKey: 'briona-finish',         // localStorage key that remembers the chosen colour; unique per model
  inStock: ['dreamwood_dark'],   // client, 04.12 (comments page): «колір Дрім Вуд зробити 'В наявності' решту - під замовлення»

  // Captions of this model's own products. A lock with its furniture is one element: body + plates.
  texts: {
    handle:        ['Натискна ручка Scandium', 'Квадратна фурнітура чорного кольору, з обох боків полотна'],
    mdf_white:     ['Внутрішня накладка МДФ 10 мм', 'Вологостійка, у плівці: Білий супермат'],
    inlay:         ['Декоративні вставки', 'Дві похилі смуги чорного скла, врізані в зовнішню накладку'],
    inlay_in:      ['Декоративні вставки', 'Три вертикальні смуги чорного скла, врізані у внутрішню накладку'],
    lock_upper:    ['Верхній замок Kale 257', 'Сувальдний, з броненакладкою'],
    latch:         ['Нічна засувка', 'Замикається зсередини поворотною ручкою'],
    lock_lower:    ['Нижній замок Kale 252', 'Циліндровий, з броненакладкою'],
  },

  // capHeight = the height the CAD cut contours in door-caps.js were taken at (CUT_MM of parts.py, in metres)
  // inlay_in: the glass strips of the inner overlay are cut together with it (mdf_white, 1.74 m)
  section: { capHeight: 1.6, steps: { inlay_in: 1.74 } },
};
