// MODEL CONFIG — texts and numbers of THIS door model only: Revolution, Bionica Combo (code LP6), 960 x 2050.
// What the models of the series share (colours, captions of common materials, section steps, cameras) is in
// shared/series-bionica.js; any key of it can be repeated here to override it for this model.
// The model is put together from two STEP files (see parts.py). What no STEP contains: fillings, seals, plugs, pins and the
// damper are in shared/platform-bionica-960.js, the hardware and the model's own fillings in geometry.js next to this file.
window.DOOR = {
  title: 'Revolution Bionica Combo 3D', // page title, name of the offline file, the model's name for screen readers
  series: 'bionica',                    // shared/series-bionica.js
  platform: 'bionica-960',              // shared/platform-bionica-960.js: fillings, thermal breaks, seals, strike plugs
  build: {
    // strike holes of the lock post of the frame (post of BC-496.STEP, the long-handle version: see parts.py), [X0, X1, Y0, Y1] mm
    // and corner radius: bolts of Kale 257Ц, night latch, bolts of Kale 257. No spring latch — no closing-pressure regulator on the post.
    strikes: [ { r:[952.7, 1029.7, 23.7, 47.2], rad:11.75 }, { r:[1166.1, 1191.3, 24.4, 49.6], rad:1.5 }, { r:[1327.7, 1404.7, 23.7, 47.2], rad:11.75 } ],
    // fields of the leaf (section X 1615 / 300): ribs beside the glass with the walls at Z 351…352 / 608…609 and the flange
    // Z 317…349.7; Lampre tray of the lock fragment inside Z 33.7…378.8; inner overlay up to Z 336 (its lip to 352). The fields
    // below and above the glass are built in geometry.js (the glass is 1170 mm high, not the whole leaf).
    fields: { rib:[316.8, 350.7], foil:350.6, tray:378.0, cork:335.8, ends:[] },
    // client, 03.12 (№31: «додати магніт та амортизатор виправити, не в ту сторону зараз дивиться»): as Queen and Ufo Black —
    // the damper is the round button under the seal turned to the rebate of the frame, the magnet the black plate with two
    // screws under the lintel, centre Z mm (shared/platform-bionica-960.js).
    damper:'button', magnet:110,
    // client, 03.12 (№31: «також вирізи через які видно мінвату на коробі»): the wall side of the posts is open, as Queen.
    wallSide:'open',
    // no `trimFill`: polystyrene in the architraves, as Queen. Client, 01.12: «під лиштву пінополістирол, зараз там чомусь
    // фольгоізол» (the card of the site says «утеплена фольгоізолом»; the client's word is taken).
  },
  // nominal size, mm: the camera frames the door from it; width/2 is the CAD centre line. bottom = lowest point of the frame
  // (CAD height, mm): the floor is put there. depth = CAD depth (mm) of the outer face of the leaf and of the inner face of the frame.
  door: { width:960, height:2050, bottom:-26, depth:[-29.5, 162] },
  // leaf: hinge axis in metres (x from the door's centre, z towards the street) and the angle the leaf turns by when
  // opened, degrees (+ = anticlockwise seen from above). Hinge axis Z 943.5, Y -17.5 (the hinges of Queen). Hinges on the
  // right as seen from the street, handle on the left: as on the photo 31-out.png.
  leaves: { leaf: { pivot:[0.4635, 0, 0.0175], open:72 } },

  // characteristics card, top right. null = filled with the selected colour's name
  info: { 'Модель':'LP6. Revolution', 'Комплектація':'Bionica Combo', 'Покриття':'Lampre', 'Колір':null, 'Замки':'Кале' },
  storageKey: 'revolution-finish',      // localStorage key that remembers the chosen colour; unique per model
  // One colour (the card: Lampre Антрацит + вулична плівка). The entry is the series' «Антрацит» (shared/series-bionica.js:
  // same tile and calibration — keep the two in step) plus `paint`: the rear profile of the frame, the one seen from the room.
  // On the photo 31-in.png the frame round the leaf is a grey close to the inner overlay (91 96 109 / 88 94 105 on its posts,
  // 81 88 100 on the lintel), not the dark frame colour of the series; no STEP or card names the frame colour. As in Ufo Black,
  // the rear profile is painted as on the photo (ASSUMPTION; colour fitted on the frontal render from the room, mean of the three
  // sides); the front profile and the edge of the leaf keep the series' dark colour.
  finishes: [
    { id:'anthracite', name:'Антрацит', tex:true, tile:[0.530,1.405], off:[0.660,0.0], tone:[0.404,0.420,0.458], rough:0.74, nscale:0.14, base:0x292d3b,
      paint:{ powder_frame_in:0x363c47 } },
  ],
  defaultFinish: 'anthracite',

  texts: {
    damper:        ['Амортизатор', 'Кнопка під ущільнювачем полотна: плавне зачинення; розміри за фото'],
    magnet:        ['Магніт', 'У першому контурі ущільнення (на Lampre) на верхньому торці полотна, замість частини ущільнювача: тримає полотно зачиненим'],
    lampre:        { leaf:['Метал Lampre 1 мм', 'Зовнішня обшивка полотна. Покриття: {color}'], frame:['Металева лиштва 90 мм, Lampre', 'Утеплена пінополістиролом, на кліпсах'] },
    rail_caps:     ['Заглушки рейок', 'Чорні пластикові заглушки на верхніх торцях декоративних рейок'],
    rails:         ['Декоративні рейки', 'Дві вертикальні рейки в покритті Lampre на всю висоту полотна; над і під склом — темні напрямні панелі'],
    xps_rail:      ['Пінополістирол у рейках', 'Вставки всередині декоративних рейок'],
    powder_frame:  ['Утеплений короб 161 мм', 'Гнутий 3-ступеневий профіль, метал 1,5 мм, з терморозривом, заповнений мінватою'],
    overlay:       ['Внутрішня МДФ накладка 16 мм', 'Вологостійка, з вуличною плівкою Vinorit, сіра; темна вставка-рамка довкола скла'],
    glazing:       ['Дзеркальний склопакет', 'Енергоефективний, двокамерний'],
    handle:        ['Довга ручка WALA', 'Чорна вертикальна, з обох боків полотна'],
    lock_upper:    ['Верхній замок Kale 257', 'Сувальдний, з накладками'],
    latch:         ['Нічна засувка', 'Замикається зсередини поворотною ручкою'],
    lock_lower:    ['Нижній замок Kale 257Ц', 'Циліндровий, з броненакладкою; серцевина Securemme'],
  },
  elements: {
    glazing: ['glass', 'glassEdge'],
    overlay: ['mdf_white', 'mdf_white_insert'],
    rails:   ['rail', 'guide'],
  },

  // SECTION. capHeight 1.56 (= CUT_MM of parts.py), not 1.60: at 1600 the contour of the facade sheet would run through its
  // Ø25 holes (X 1582…1607), and above 1601 it would take in the upper reinforcement of the long handle (X 1601…1671), which
  // the steel step at 1.58 does not reach. Steps that differ from the series, and why:
  //   foil 1.61, wool 1.64, cork 1.67, mdf_white / mdf_white_insert 1.70
  //                              the insert «Вставка LP1(6)» is a frame: above X 1706.7 it is the top bar, a cut at the series'
  //                              1.74 would run across it with a cap of two stiles (rule 19б); the overlay's opening ends at 1736.7
  //   pull_out 1.50, pull_in 1.70  client, 01.12: the handle is cut in the section — the outer bar with the Lampre skin, the
  //                              inner one flush with the MDF overlay; each bar is closed with a lid (geometry.js). pull 1.80: unused spare
  // Steel 1.58 (series): between the holes of the facade sheet X 1496…1521 and 1582…1607; glass 1.58: the unit is X 551…1722.
  // The upper guide starts at X 1708.2, above every step: it is not in the section; the lower one is whole.
  // The rails are cut with the Lampre at 1.50 (series): there they are hollow tubes, as in the STEP — their polystyrene blocks
  // end at X 1436.2 and show from above, inside the tubes. A lower step for the rails alone (tried: 1.40, through the upper
  // block) is not possible: the ambient-occlusion pass of the viewer clips everything at the LOWEST step, and the band of the
  // Lampre skin between the two heights got ghost shadows of what is behind it.
  section: { capHeight: 1.56, steps: { foil:1.61, wool:1.64, cork:1.67, mdf_white:1.70, mdf_white_insert:1.70, pull:1.80, pull_out:1.50, pull_in:1.70 } },
};
