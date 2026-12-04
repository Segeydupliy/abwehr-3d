// MODEL CONFIG — texts and numbers of THIS door model only: LP6 Revolution, Termix, 960 x 2050 (product page p1571; №40,
// client 03.12: «зроби цю модель» for the file TRX-LP6.STEP).
// What the models of the series share (colours, captions of common materials, section steps, cameras) is in
// shared/series-termix.js; any key of it can be repeated here to override it for this model.
// The geometry that is not in the STEP file (fillings, seals, strike plugs, pins) is in shared/platform-termix-960.js, common
// to the Termix 960 doors; this model's own (the long handle and the escutcheons, polystyrene of the two Lampre trays and of the
// rails) is in geometry.js next to this file, its materials (rails, guides, white frame inside) in materials.js.
// The STEP is the version that is sold: long pull handle, Kale 257 + 257Ц + night latch (see parts.py, NOTES.md).
window.DOOR = {
  title: 'Revolution Termix 3D',       // page title, name of the offline file, the model's name for screen readers
  series: 'termix',                    // shared/series-termix.js
  platform: 'termix-960',              // shared/platform-termix-960.js
  build: {
    // face: scene z (m) of the faces the hardware stands on: the Lampre fragments (Y -29.8) and the inner overlay
    // (Y 73.5 + 3 mm of cork).
    face: [0.0298, -0.0765],
    // the platform's lever handle and escutcheons (Kale 252 set) are not built: geometry.js builds the long handle and the
    // escutcheons of Kale 257 + 257Ц on the holes of this STEP.
    hardware: false,
    // glass: walls of the ribs «Ребро СПЗ» beside the glass (Z 351…352 / 608…609, ±0.3) and of the short ribs «Ребро СПЗ_255»
    // below / above it (X 535…536 / 1736…1737): the platform fills the fields round them (tools/cad/outline.py X 1560, Z 480)
    glass: { z:[350.7, 609.3], x:[535.0, 1737.0] },
    // strike holes of the frame post «Стійка короба_Замкова 257Ц+257+Н-рис536» (section Z 920.6): Ø20, bolts of Kale 257Ц,
    // night latch, bolts of Kale 257, Ø20. No spring latch in this lock set — no closing-pressure regulator (as №31).
    strikes: [
      { r:[ 311.0,  331.0, 29.8, 49.8], rad:10 },
      { r:[ 850.0,  927.0, 19.5, 43.0], rad:11.75 },
      { r:[1064.9, 1090.1, 22.0, 47.2], rad:1.5 },
      { r:[1227.5, 1304.5, 19.5, 43.0], rad:11.75 },
      { r:[1667.0, 1687.0, 29.8, 49.8], rad:10 },
    ],
    // plates «Пластина під замок» behind the wall of the lock stile: X 760…1129 (257Ц + latch) and 1137…1397 (257)
    lockPocket: [760, 1397],
    // faceplates of the three locks (tools/cad/holes.py on KALE 257_Kale257Ц, APECS, KALE 257; outline.py at X 889 / 1078 /
    // 1266: bolts at Y 32, faceplate Z 910.5)
    faceplate: { screw:[791, 806, 972, 987, 1058, 1098, 1168, 1183, 1349, 1364], bolt:[866, 889, 912, 1243, 1266, 1289], latch:[1078],
                 y:32, face:910.5, owner:[1040, 1120] },
    magnet: 871,                       // client, 04.12: «магніт під ущільнювачем, який на лампре» — top of the leaf, 76 mm from the
                                       // start of the Lampre contour at the lock edge (Z 947), as on Bionica Combo (Z 110 from Z 34)
    wallSide: 'open',                  // as every Termix model since 03.12 (client: like №28, the wool shows through the cut-outs)
  },
  // Colours: all five Lampre finishes of the series (no `colours`); the default one, `anthracite`, is the colour of the product
  // page (Lampre Антрацит + вулична плівка). The inner overlay and its insert stay white in every colour (photo 40-in.png).
  // Note of every colour: the client's words for the Termix series (01.12), as on №29 / №30.
  finishStock: Object.fromEntries(['anthracite', 'goldoak', 'blackash', 'walnut', 'white'].map(id => [id, 'Антрацит та Дуб темний на складі — решта під замовлення'])),
  // nominal size, mm: the camera frames the door from it; width/2 is the CAD centre line. bottom = lowest point of the frame
  // (CAD height, mm): the floor is put there. depth = CAD depth (mm) of the outer face of the leaf and of the inner face of the frame.
  // mirror: the photo 40-out.png shows the hinges on the RIGHT; without it the door is shown with them on the left (parts.py).
  // Numbers stay in the axes of the platform.
  door: { width:960, height:2050, bottom:-26, depth:[-29.8, 115], mirror:true },
  // leaf: hinge axis in metres (x from the door's centre, z towards the street; the ball centres of the hinges in the
  // STEP) and the angle the leaf turns by when opened, degrees (+ = anticlockwise seen from above).
  leaves: { leaf: { pivot:[-0.4845, 0, 0.0175], open:-72 } },

  overlayShift: 0.003,                 // m: the inner MDF overlay is moved off the steel by the 3 mm cork thermal break under it (client, Tower)

  // characteristics card, top right. null = filled with the selected colour's name
  info: { 'Модель':'LP6. Revolution', 'Комплектація':'Termix', 'Покриття':'Lampre', 'Колір':null, 'Замки':'Kale' },
  storageKey: 'revolution-termix-finish', // localStorage key that remembers the chosen colour; unique per model

  // Captions of this model's own products (product page p1571: «Характеристики»). A lock with its furniture is one element.
  texts: {
    lampre:           { leaf:['Метал Lampre 1 мм', 'Зовнішня накладка полотна з двох частин. Покриття: {color}'], frame:['Лиштва Lampre 90 мм', 'Утеплена пінополістиролом, прихований монтаж на кліпсах'] },
    magnet:        ['Магніт', 'У першому контурі ущільнення (на Lampre) на верхньому торці полотна, замість частини ущільнювача: тримає полотно зачиненим'],
    rail_caps:     ['Заглушки рейок', 'Чорні пластикові заглушки на верхніх торцях декоративних рейок'],
    rails:            ['Декоративні рейки', 'Дві вертикальні рейки в покритті Lampre на всю висоту полотна; над і під склом — темні напрямні панелі'],
    xps_rail:         ['Пінополістирол у рейках', 'Вставки всередині декоративних рейок'],
    overlay:          ['Внутрішня МДФ накладка 10 мм', 'Вологостійка, у вуличній плівці: Біла; біла вставка-рамка довкола скла'],
    glazing:          ['Дзеркальний склопакет', 'Енергоефективний, двокамерний'],
    handle:           ['Довга ручка WALA', 'Чорна вертикальна, з обох боків полотна'],
    powder_frame:     ['Утеплений короб 115 мм', 'Гнутий 3-ступеневий профіль з терморозривом, метал 1,5 мм'],
    powder_dark:      { leaf:['Метал 1 мм + 1 мм', 'Сталевий каркас і внутрішній лист полотна'], frame:['Утеплений короб 115 мм', 'Гнутий 3-ступеневий профіль'] },
    hinge:            ['Петлі кулькові', 'Три петлі з чорним блокатором'],
    lock_upper:       ['Верхній замок Kale 257', 'Сувальдний, 3 клас секретності, з накладками'],
    latch:            ['Нічна засувка', 'Замикається зсередини поворотною ручкою'],
    lock_lower:       ['Нижній замок Kale 257Ц', 'Циліндровий, 4 клас секретності, з броненакладкою; серцевина Aspect'],
  },
  elements: {
    glazing: ['glass', 'glassEdge'],
    overlay: ['mdf_white', 'mdf_white_insert'],
    rails:   ['rail', 'guide'],
  },

  // SECTION. capHeight 1.56 (= CUT_MM of parts.py): between the holes Ø25 of the facade sheet (X 1512…1537 and 1582…1607).
  // Steps that differ from the series, as in №31 (the same glass, insert and rails): the insert «Вставка для СПЗ» is a frame
  // whose top bar starts at X 1706.5, so the MDF is cut at 1.70, not at the series' 1.74 (a cut across the top bar would show
  // a cap of two stiles), and the layers under it go lower with it. The long handle ends at X 1500: it is below every step
  // and is not cut. The rails are cut with the Lampre at 1.50 (hollow tubes; their polystyrene blocks end at X 1436).
  section: { capHeight: 1.56, steps: { foil:1.61, wool:1.64, cork:1.67, mdf_white:1.70, mdf_white_insert:1.70 } },
};
