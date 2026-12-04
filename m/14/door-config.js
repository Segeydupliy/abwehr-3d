// MODEL CONFIG — texts and numbers of THIS door model only: 572 Riviera, Megapolis Kale, 860 x 2050.
// What the models of the segment share (captions of common materials, section steps, cameras) is in
// shared/series-megapolis.js; any key of it can be repeated here to override it for this model.
// Fillings, seals, pins, plugs, hardware and the door viewer are in shared/platform-megapolis-860.js; the pattern of the
// outer overlay (grooves, glass inlays) is in parts.py (PATTERN), drawn from the manufacturer's photo: the client has
// no drawing of it («без схеми»).
window.DOOR = {
  title: 'Riviera Megapolis Kale 3D',   // page title, name of the offline file, the model's name for screen readers
  series: 'megapolis',                 // shared/series-megapolis.js
  platform: 'megapolis-860',           // shared/platform-megapolis-860.js
  // nominal size, mm: the camera frames the door from it; width/2 is the CAD centre line. bottom = lowest point of the frame
  // (CAD height, mm): the floor is put there. depth = CAD depth (mm) of the outer face of the leaf and of the inner face of the frame.
  // The manufacturer's photos show this model with the hinges on the right, as the STEP has them: no `mirror`.
  door: { width:860, height:2050, bottom:-29.3, depth:[-23.8, 110] },
  // leaf: hinge axis in metres (x from the door's centre, z towards the street; the ball centres of the hinges in the
  // STEP) and the angle the leaf turns by when opened, degrees (+ = anticlockwise seen from above)
  leaves: { leaf: { pivot:[0.4305, 0, 0.0175], open:72 } },

  // the film of the outer overlay and the architraves (product page: «Спил дерева коньячного»): a wood film, its figure
  // is taken from the manufacturer's photo (finish-tex.js, tools/tex/film_from_photo.py: the hinge-side field of
  // photos/14-out.png above the logo, 513 x 1866 mm). off puts the crop where it is on the photo; its joints with the
  // mirror copy are 4 mm from the narrow glass strip, 4 mm from the hinge edge and 147 mm above the bottom of the overlay.
  finishes: [ { id:'cognac', name:'Спил дерева коньячного', tex:true, tile:[1.027,3.732], off:[0.0978,0.2686], tone:[0.477,0.462,0.428], rough:0.6, nscale:0.1, base:0x896353 } ],
  defaultFinish: 'cognac',

  // characteristics card, top right. null = filled with the selected colour's name
  info: { 'Модель':'572. Riviera', 'Комплектація':'Megapolis Kale', 'Зовні':null, 'Всередині':'Спил дерева коньячного', 'Замки':'Kale' },
  storageKey: 'riviera-kale-finish',         // localStorage key that remembers the chosen colour; unique per model
  inStock: ['cognac'],   // client, 04.12 (comments page): «спил дерева - в наявності, решта під замовлення»

  // Captions of this model's own products. A lock with its furniture is one element: body + plates.
  texts: {
    handle:        ['Натискна ручка MODO', 'Квадратна фурнітура чорного кольору, з обох боків полотна'],
    mdf_white:     ['Внутрішня накладка МДФ 10 мм', 'Вологостійка, у плівці: Спил дерева коньячного'],
    inlay:         ['Декоративні вставки', 'Дві смуги чорного скла на всю висоту полотна, врізані в накладку'],
    lock_upper:    ['Верхній замок Kale 257', 'Сувальдний, з броненакладкою'],
    latch:         ['Нічна засувка', 'Замикається зсередини поворотною ручкою'],
    lock_lower:    ['Нижній замок Kale 252', 'Циліндровий, з броненакладкою'],
  },

  // capHeight = the height the CAD cut contours in door-caps.js were taken at (CUT_MM of parts.py, in metres)
  section: { capHeight: 1.6 },
};
