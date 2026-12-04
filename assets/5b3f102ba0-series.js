// SERIES CONFIG «frame» — what the Frame models share: captions of the common materials, step heights of the section,
// cameras. ABWEHR Frame: a leaf 100 mm with a fixed glazed sidelight (and, in some variants, a transom) in one frame
// 133 mm with a thermal break; «гнутий двоступеневий профіль»; the outer overlay of the leaf is either a Lampre panel or
// painted MDF — that is the model's (its colour, the caption of the overlay). A model's door-config.js may repeat any
// key to override it. Captions follow the site cards p1703 / p1539 («Характеристики» + «Опис»).
window.DOOR_SERIES = {
  // COLOURS are the model's: every Frame model is shown in the one colour of its site card, so `finishes` and
  // `defaultFinish` are in its door-config.js (a colour declared here would put its texture tiles into every Frame model).

  // Captions for the selected element, by material name: [title, description] or { leaf:[..], frame:[..] } when the
  // same material means different things on the leaf and on the frame. {color} = name of the selected colour.
  // Client, 02.12: «структура МДФ всередині, ззовні плівка … треба так і на вуличних»: the inner MDF overlay shows the bare board
  // on its back and on the section cut; the film covers its face and wraps its edges (viewer: RAW MDF, as on the apartment series).
  mdf: { raw: { mdf_white:-1, mdf_white_insert:-1 }, edges:'film' },

  texts: {
    magnet:        ['Магніт', 'У зовнішньому контурі ущільнення на верхньому торці полотна, замість частини ущільнювача: тримає полотно зачиненим'],
    powder_frame:  ['Утеплений короб 133 мм', 'Гнутий двоступеневий профіль з терморозривом, заповнений мінватою'],
    powder_dark:   { leaf:['Метал полотна 1,5 мм', 'Сталевий каркас і фасадний лист полотна 100 мм'], frame:['Утеплений короб 133 мм', 'Гнутий двоступеневий профіль'] },
    xps:           ['Екструдований пінополістирол', 'Утеплення термопанелі Lampre'],
    foil:          ['Фольгоізол', 'Комплект «Зима»: відбиває тепло назад у приміщення'],
    wool:          { leaf:['Мінеральна вата 100 кг/м³', 'Комплект «Зима»: мінвата підвищеної щільності в полотні 100 мм'], frame:['Мінеральна вата', 'Заповнення утепленого короба'] },
    wool_f:        ['Мінеральна вата', 'Заповнення утепленого короба'],
    cork:          ['Коркова пластина 3 мм', 'Терморозрив полотна, комплект «Зима»: між металом і внутрішньою накладкою'],
    cork_f:        ['Коркова пластина 3 мм', 'Терморозрив короба: між двома профілями'],
    leafSeal:      ['Поліуретановий ущільнювач', 'Два контури на полотні: по одному на кожній сходинці торця'],
    rubber:        ['Ущільнювач', ''],
    overlay:       ['Внутрішня МДФ накладка 16 мм', 'Вологостійка, з вуличною плівкою Vinorit'],
    glazing:       ['Дзеркальний склопакет', 'Енергоефективний, трикамерний, у полотні на всю його висоту'],
    sidelight:     ['Бокова фрамуга', 'Металевий каркас з енергоефективним дзеркальним трикамерним склопакетом'],
    transom:       ['Верхня фрамуга', 'Металевий каркас з енергоефективним дзеркальним трикамерним склопакетом'],
    bead:          ['Штапик', 'Профіль Framex: тримає склопакет фрамуги в каркасі'],
    handle:        ['Довга ручка WALA', 'Чорна вертикальна, з обох боків полотна'],
    lock_upper:    ['Верхній замок Kale 257', 'Сувальдний, з броненакладкою'],
    latch:         ['Нічна засувка', 'Замикається зсередини поворотною ручкою'],
    lock_lower:    ['Нижній замок Kale 252', 'Циліндровий, серцевина Aspect, з броненакладкою'],
    hinge:         ['Петлі з кулькою', 'Три петлі; кулька тримає вагу полотна'],
    pin:           ['Чотири антизрізи', 'Штирі в торці полотна: не дають зняти його з короба, навіть якщо зрізати петлі'],
    steel_brushed: ['Поріг з нержавіючої сталі', 'Поверх металевого'],
    steel_raw:     ['Монтажні пластини', 'Кріплення короба до стіни та з’єднання з фрамугою'],
    plugs:         ['Заглушки', 'Закривають отвори під ригелі замків у коробі'],
    regulator:     ['Регулятор притвору', 'Ексцентрик: налаштовує щільність притискання полотна'],
  },

  // ELEMENTS. An element is normally «one material on the leaf» or «one material on the frame». People click products,
  // not parts, so the materials listed here form one element across the leaf and the frame, with one caption in `texts`
  // under the element's name. Every glass unit is a product of its own: the one in the leaf (with the part behind its
  // outer pane), the sidelight, the transom — their materials are separate (shared/platform-frame.js).
  elements: {
    hinge:     ['hinge'],
    glazing:   ['black_matte', 'glass', 'glassEdge'],
    overlay:   ['mdf_white', 'mdf_white_insert'],
    sidelight: ['glass_side', 'glass_sideEdge'],
    transom:   ['glass_top'],
    bead:      ['bead'],
  },

  // Stepped section: height (m) every material is cut at, rising from the outside in. The contours of the STEP parts are
  // taken at 1.645 m (CUT_MM of shared/platform-frame.py: the reasons are listed there) and may be moved only where the
  // part keeps its cross-section:
  //   outer overlay, the part behind the pane      1.50   plain from the upper lock plate (1.374) up
  //   glazing bead of the sidelight                1.56
  //   leaf steel, glass of the leaf and sidelight  1.60   between the holes of the stile flanges (1.564 / 1.608); the
  //                                                       facade sheet is whole from 1.531 to 1.654, the rib ends at 1.555
  //   front profile of the frame                   1.65   its wall towards the sidelight is whole from 1.636 to 1.736;
  //                                                       the socket of the upper anti-removal pin starts at 1.686
  //   cork of the frame                            1.74   90 mm proud of the front profile: easy to click (client), and it
  //                                                       covers the Ø24 hole of the angle inside the middle post's rear
  //                                                       profile (X 1708…1732), which would otherwise stand open over it
  //   rear profile of the frame                    1.78   plain up to the fixing straps (1.805)
  //   hinges, fixings, everything else             1.58   between the middle hinge (up to 1.470) and the upper one (from 1.660):
  //                                                       no hinge is cut
  // Plain slabs of the leaf (wool, cork, inner overlay) step on up to 1.74. The long handle ends at 1.60 and is never cut (pull).
  section: {
    steps: { lampre:1.50, black_matte:1.50, leafSeal:1.52, rubber:1.52, xps:1.54, bead:1.56,
             powder_dark:1.60, glass:1.60, glassEdge:1.60, glass_side:1.60, glass_sideEdge:1.60, foil:1.62,
             wool_f:1.646, powder_frame:1.65, wool:1.66, cork:1.70, mdf_white:1.74, mdf_white_insert:1.74,
             cork_f:1.74, wool_fi:1.776, powder_frame_in:1.78, frame_back_in:1.78, pull:1.80 },
    // The frame is two profiles with the cork thermal break between them (CAD depth 60…63 mm). Everything of the frame
    // steel deeper than 61.5 mm is the rear profile: it becomes `powder_frame_in` (same look and caption) with its own
    // step, so the cork stands proud of the front profile and is easy to click (client's rule from the Tower model).
    split: [ { part:'frame', material:'powder_frame', inner:'powder_frame_in', depth:0.0615 } ],
    other: 1.58,                       // every material not listed above
  },

  // Camera presets: position and target in metres (x right, y up, z towards the street). The distance of out/in is fitted
  // to the window automatically; only the direction and the target matter for them. These are for a unit with a transom
  // (2550 mm high: target at half its height); a model without a transom moves the targets in its door-config.js.
  // cut: the stepped section runs across 1.2 m — the leaf with its glass, the middle post, the sidelight — so the camera
  // stands further back and higher than for a single door and looks at the lock edge of the leaf.
  views: {
    out: { pos:[1.7, 1.52, 4.6],   tgt:[0, 1.25, 0] },
    in:  { pos:[-1.7, 1.52, -4.6], tgt:[0, 1.25, 0] },
    cut: { pos:[1.45, 2.55, 2.35], tgt:[0.10, 1.50, -0.03] },
  },
};
