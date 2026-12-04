// MODEL CONFIG — texts and numbers of THIS door model only: Ufo Black, Bionica Combo (code 496), 960 x 2050.
// What the models of the series share (captions of common materials, section steps, cameras) is in shared/series-bionica.js;
// any key of it can be repeated here to override it for this model.
// The model is put together from two STEP files (see parts.py). What no STEP contains: fillings, seals, plugs and the damper
// are in shared/platform-bionica-960.js, the hardware and the film of the glass frame in geometry.js next to this file.
window.DOOR = {
  title: 'Ufo Black Bionica Combo 3D', // page title, name of the offline file, the model's name for screen readers
  series: 'bionica',                   // shared/series-bionica.js
  platform: 'bionica-960',             // shared/platform-bionica-960.js
  build: {
    // strike holes of the lock post of the frame (BC-LP5.STEP, wall Z 57.5…59, section at Z 58.2), [X0, X1, Y0, Y1] mm and
    // corner radius: bolts of Kale 252, latch of Kale 252 (closing-pressure regulator, screw in the slot X 1007.5…1014.5,
    // Y 52.5…63.5), night latch, bolts of Kale 257
    strikes: [ { r:[884.5, 961.5, 23.7, 47.2], rad:11.75 }, { r:[997.7, 1024.2, 22.7, 50.2], rad:1.5, latch:true, screw:[1011, 58] },
               { r:[1166.1, 1191.3, 24.4, 49.6], rad:1.5 }, { r:[1327.7, 1404.7, 23.7, 47.2], rad:11.75 } ],
    trays: false,                      // «МДФ-МДФ»: the outer overlay and the architraves are solid MDF, no polystyrene
    face: [0.0238, -0.084],            // outer face of the MDF overlay Y -23.8, inner face of the white overlay Y 84
    lockPocket: [782.2, 1495.7],       // plate «Пластина під замок_Кале252+Н+257» of BC-LP5
    wallSide: 'open',                  // client, 01.12: no backing sheets on the wall side of the frame, the mineral wool shows there
    damper: 'button',                  // client, 01.12 («амортизатор змістити», as on Queen): only the round button under the seal, turned to the rebate; no plates
    magnet: 110,                       // client, 01.12 («додати магніт»): black plate with two screws under the lintel + counter-plate on the leaf, centre Z mm (assumed from the photo)
  },
  door: { width:960, height:2050, bottom:-26, depth:[-24, 162] },
  // hinge axis of the ball hinges: Z 943.5, Y -17.5 (the same leaf and hinges as Queen); hinges on the right from the street (photo 5-out.png)
  leaves: { leaf: { pivot:[0.4635, 0, 0.0175], open:72 } },

  info: { 'Модель':'496. Ufo Black', 'Комплектація':'Bionica Combo', 'Покриття':'Фарбування по RAL (HardLine)', 'Колір':null, 'Замки':'Кале' },
  storageKey: 'ufo-black-finish',

  // Colours (client, 27.11): RAL 7016, 7021, 9003, 8019; default 7016. `frame` = colour of the architrave (and, through the
  // template's only mechanism for it, of the frame steel): RAL 9005 with 7016 (client), the leaf's colour with the others.
  // base: 7016 matched to the product photo 5-out.png with tools/build/film_base.py (photo leaf mean 72 / 73 / 85; render
  // 67 / 74 / 85 with the nominal-like 0x353b44 -> 0x393b43); the RAL 9005 architrave a touch lifted from #0a0a0a to match
  // the photo (architrave 54 / 51 / 55); the others are the nominal RAL values (no photo of them). Smooth paint: low relief (nscale), satin roughness.
  // seal: the leaf seals are light grey on the white door (as Arctic Wood of the Lampre series; assumption).
  // `frame` = architrave and the front profile of the frame (client 27.11: RAL 9005 with RAL 7016, the colour of the leaf with the
  // others); `paint.powder_frame_in` = the rear profile, light as on the site photo from the room (5-in.png: 230 230 228) — assumption.
  // «МДФ-МДФ»: the outer overlay and the architraves are solid MDF too, so they show the bare board on the back and the cut
  // (client, 02.12, as on the apartment series); the film wraps the face and the edges.
  mdf: { raw: { lampre:1, lampre_trim:1, mdf_white:-1, mdf_white_insert:-1 }, edges:'film' },
  finishes: [
    { id:'ral7016', name:'RAL 7016', swatch:'#383e42', base:0x393b43, frame:0x121214, paint:{ powder_frame_in:0xe6e6e4 }, rough:0.55, nscale:0.06 },   // anthracite grey, architrave RAL 9005
    { id:'ral7021', name:'RAL 7021', swatch:'#2f3234', base:0x2f3234, frame:0x2f3234, paint:{ powder_frame_in:0xe6e6e4 }, rough:0.55, nscale:0.06 },   // black grey
    { id:'ral9003', name:'RAL 9003', swatch:'#f4f4f4', base:0xeaeaea, frame:0xeaeaea, paint:{ powder_frame_in:0xe6e6e4 }, rough:0.55, nscale:0.06, seal:0xe2e2e0 },   // signal white
    { id:'ral8019', name:'RAL 8019', swatch:'#3d3635', base:0x3d3635, frame:0x3d3635, paint:{ powder_frame_in:0xe6e6e4 }, rough:0.55, nscale:0.06 },   // grey brown
  ],
  defaultFinish: 'ral7016',
  // Client, 01.12: «7016 в наявності, решту під замовлення». Shown under the colour's name in the card and in the tooltip of every swatch.
  finishStock: { ral7016:'в наявності', ral7021:'під замовлення', ral9003:'під замовлення', ral8019:'під замовлення' },

  texts: {
    lampre:        { leaf:['Вологостійка накладка МДФ 16 мм, зовнішня', 'Зовні, фарбована по RAL (покриття HardLine): {color}'], frame:['Лиштва МДФ', 'Фарбована'] },
    trim:          ['Лиштва МДФ', 'Фарбована по RAL; з RAL 7016 — у кольорі RAL 9005 (чорний)'],
    powder_dark:   { leaf:['Оцинкований метал 1,5 мм', 'Сталевий каркас і лист полотна'], frame:['Утеплений короб 161 мм', 'Гнутий 3-ступеневий профіль, метал 1,5 мм'] },
    powder_frame:  ['Утеплений короб 161 мм', 'Гнутий 3-ступеневий профіль, метал 1,5 мм, мінеральна вата, терморозрив'],
    wool:          { leaf:['Мінеральна вата', 'Комплект «ЗИМА»: утеплене полотно 107 мм'], frame:['Мінеральна вата', 'Заповнення утепленого коробу'] },
    overlay:       ['Вологостійка накладка МДФ 16 мм, внутрішня', 'Всередині, біла вулична плівка; вставка УФО з вікном'],
    glazing:       ['Дзеркальний склопакет', 'Трикамерний, на всю висоту полотна; рамка біля скла — темна матова плівка'],
    handle:        ['Ручка роздільна квадратна Ilavio', 'Греція, чорна, з обох боків полотна'],
    damper:        ['Амортизатор', 'Кнопка під ущільнювачем полотна: плавне зачинення; розміри за фото'],
    magnet:        ['Магніт', 'У першому контурі ущільнення (на Lampre) на верхньому торці полотна, замість частини ущільнювача: тримає полотно зачиненим'],
    lock_upper:    ['Верхній замок Kale 257', 'Сувальдний, з накладками'],
    latch:         ['Нічна засувка', 'Замикається зсередини поворотною ручкою'],
    lock_lower:    ['Нижній замок Kale 252', 'Циліндровий, з броненакладкою'],
  },
  elements: {
    glazing: ['film', 'glass', 'glassEdge'],
    overlay: ['mdf_white', 'mdf_white_insert'],
    trim:    ['trim'],
  },

  // The outer MDF overlay, the architraves and the film of the glass frame are cut at 1.515, not at the series' 1.50: the
  // facade sheet behind the MDF has Ø25 holes at X 1483…1508 (beside the glass, both sides), and with no polystyrene in
  // front of them (Queen has it at 1.54) a cut at 1.50 showed the upper sliver of each hole with the foil in it (rule 19а).
  // At 1.515 the holes stay wholly under the overlay. Architrave notches of the hinges: X 1472…1654, below and above.
  section: { capHeight: 1.6, steps: { lampre:1.515, trim:1.515, film:1.515 } },
};
