// MODEL CONFIG — texts and numbers of THIS door model only: 515 Stella, Megapolis MG3, 860 x 2050.
// What the models of the segment share (captions of common materials, section steps, cameras) is in
// shared/series-megapolis.js; any key of it can be repeated here to override it for this model.
// Fillings, seals, pins, plugs, hardware and the door viewer are in shared/platform-megapolis-860.js; the pattern of the
// outer overlay (grooves, glass inlays) is in parts.py (PATTERN), drawn from the manufacturer's photo: the client has
// no drawing of it («без схеми»).
window.DOOR = {
  title: 'Stella Megapolis MG3 3D',   // page title, name of the offline file, the model's name for screen readers
  series: 'megapolis',                 // shared/series-megapolis.js
  platform: 'megapolis-860',           // shared/platform-megapolis-860.js
  // nominal size, mm: the camera frames the door from it; width/2 is the CAD centre line. bottom = lowest point of the frame
  // (CAD height, mm): the floor is put there. depth = CAD depth (mm) of the outer face of the leaf and of the inner face of the frame.
  // mirror: the manufacturer's photos show this model with the hinges on the left; the STEP has them on the right.
  door: { width:860, height:2050, bottom:-29.3, depth:[-23.8, 110], mirror:true },
  // leaf: hinge axis in metres (x from the door's centre, z towards the street; the ball centres of the hinges in the
  // STEP) and the angle the leaf turns by when opened, degrees (+ = anticlockwise seen from above)
  leaves: { leaf: { pivot:[0.4305, 0, 0.0175], open:72 } },

  // the film of the outer overlay and the architraves (product page: «Спил дерева коньячного»): a wood film, its figure
  // is taken from the manufacturer's photo (finish-tex.js, tools/tex/film_from_photo.py: the hinge-side field of
  // photos/21-out.png, 662 x 2004 mm). off puts the crop where it is on the photo (the door viewer of the photo under
  // the door viewer of the model); the joint of the tile with its mirror copy is under the glass strip.
  finishes: [ { id:'cognac', name:'Спил дерева коньячного', tex:true, tile:[1.324,4.008], off:[0.657,0.2505], tone:[0.500,0.451,0.419], rough:0.6, nscale:0.1, base:0x9a6b5c } ],
  defaultFinish: 'cognac',

  // characteristics card, top right. null = filled with the selected colour's name
  info: { 'Модель':'515. Stella', 'Комплектація':'Megapolis MG3', 'Зовні':null, 'Всередині':'Спил дерева коньячного', 'Замки':'Securemme' },
  storageKey: 'stella-mg3-finish',         // localStorage key that remembers the chosen colour; unique per model
  inStock: ['cognac'],   // client, 04.12 (comments page): «Спил дерева коньячного в наявн решту під замовл»

  // Captions of this model's own products. A lock with its furniture is one element: body + plates.
  texts: {
    handle:        ['Натискна ручка Scandium', 'Квадратна фурнітура чорного кольору, з обох боків полотна'],
    mdf_white:     ['Внутрішня накладка МДФ 10 мм', 'Вологостійка, у плівці: Спил дерева коньячного'],
    inlay:         ['Декоративна вставка', 'Смуга чорного скла на всю висоту полотна, врізана в накладку'],
    lock_upper:    ['Верхній замок Securemme 2019', 'Сувальдний, з броненакладкою'],
    latch:         ['Нічна засувка', 'Замикається зсередини поворотною ручкою'],
    lock_lower:    ['Нижній замок Securemme 2061', 'Циліндровий, з броненакладкою'],
  },

  // capHeight = the height the CAD cut contours in door-caps.js were taken at (CUT_MM of parts.py, in metres)
  section: { capHeight: 1.6 },
};
