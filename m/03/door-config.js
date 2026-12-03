// MODEL CONFIG — texts and numbers of THIS door model only: Queen, Bionica Combo (code LP5), 960 x 2050.
// What the models of the series share (colours, captions of common materials, section steps, cameras) is in
// shared/series-bionica.js; any key of it can be repeated here to override it for this model.
// The model is put together from two STEP files (see parts.py). What no STEP contains: fillings and seals are in
// shared/platform-bionica-960.js, the hardware in geometry.js next to this file.
window.DOOR = {
  title: 'Queen Bionica Combo 3D',     // page title, name of the offline file, the model's name for screen readers
  series: 'bionica',                   // shared/series-bionica.js
  platform: 'bionica-960',             // shared/platform-bionica-960.js: fillings, thermal breaks, seals, strike plugs
  // strike holes of the lock post of the frame, [X0, X1, Y0, Y1] mm and corner radius: bolts of Kale 257Ц, night latch, bolts of Kale 257
  // Client, 01.12: wallSide 'open' = no backing sheets on the wall side of the frame, the mineral wool shows there;
  // damper 'button' = the damper is only the round button under the seal, turned to the rebate of the frame, no plates;
  // magnet = black plate with two screws under the lintel (+ counter-plate on the leaf), centre Z mm (assumed from the photo).
  build: { strikes: [ { r:[952.7, 1029.7, 23.7, 47.2], rad:11.75 }, { r:[1166.1, 1191.3, 24.4, 49.6], rad:1.5 }, { r:[1327.7, 1404.7, 23.7, 47.2], rad:11.75 } ],
           wallSide:'open', damper:'button', magnet:110 },
  // nominal size, mm: the camera frames the door from it; width/2 is the CAD centre line. bottom = lowest point of the frame
  // (CAD height, mm): the floor is put there. depth = CAD depth (mm) of the outer face of the leaf and of the inner face of the frame.
  door: { width:960, height:2050, bottom:-26, depth:[-29.5, 162] },
  // leaf: hinge axis in metres (x from the door's centre, z towards the street) and the angle the leaf turns by when
  // opened, degrees (+ = anticlockwise seen from above). Hinges on the right as seen from the street, as on the photos.
  leaves: { leaf: { pivot:[0.4635, 0, 0.0175], open:72 } },

  // characteristics card, top right. null = filled with the selected colour's name
  info: { 'Модель':'LP5. Queen', 'Комплектація':'Bionica Combo', 'Покриття':'Lampre', 'Колір':null, 'Замки':'Кале' },
  storageKey: 'queen-finish',          // localStorage key that remembers the chosen colour; unique per model
  // Client, 01.12: «Колір Антрацит — в наявності, решта кольорів — під замовлення». Shown under the colour's name in the
  // card and in the tooltip of every swatch.
  finishStock: { anthracite:'в наявності', blackash:'під замовлення', walnut:'під замовлення', goldoak:'під замовлення', white:'під замовлення' },

  texts: {
    overlay:       ['Внутрішня МДФ накладка 16 мм', 'Вологостійка, з вуличною плівкою Vinorit, біла'],
    glazing:       ['Дзеркальний склопакет', 'Енергоефективний, трикамерний, на всю висоту полотна'],
    handle:        ['Довга ручка WALA', 'Чорна вертикальна, з обох боків полотна'],
    lampre_trim:   ['Лиштва, Lampre', 'Зовнішнє обрамлення коробу, чорна текстура'],
    frame_fix:     ['Кріплення лиштви', 'Сталеві кліпси й вуха, пофарбовані в колір короба'],
    damper:        ['Амортизатор', 'Кнопка під ущільнювачем полотна: плавне зачинення; розміри за фото'],
    magnet:        ['Магніт', 'Планка на верхньому торці полотна, біля другого контуру ущільнення: тримає полотно зачиненим; розміри за фото'],
    lock_upper:    ['Верхній замок Kale 257', 'Сувальдний, з броненакладкою'],
    latch:         ['Нічна засувка', 'Замикається зсередини поворотною ручкою'],
    lock_lower:    ['Нижній замок Kale 257Ц', 'Циліндровий, з броненакладкою'],
  },
  elements: {
    glazing: ['black_matte', 'glass', 'glassEdge'],
    overlay: ['mdf_white', 'mdf_white_insert'],
  },

  // pull (inner handle): ends at 1.737 m, below the step of the inner overlay (1.74), so it is whole; pull_out (outer
  // handle, client 01.12: cut it in the section): cut with the Lampre sheet at 1.50 and closed with a lid (geometry.js).
  // lampre_trim: the black architrave has its own material now, cut where the Lampre is. frame_fix: with the frame steel.
  section: { capHeight: 1.6, steps: { pull:1.80, pull_out:1.50, lampre_trim:1.50, frame_fix:1.58 } },
};
