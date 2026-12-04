// SERIES CONFIG «megapolis» — what all models of the Megapolis segment have in common (ABWEHR doors with MDF overlays
// in film on both faces: Megapolis MG3, Megapolis Kale, City). One copy for every model that says
// `series: 'megapolis'` in its door-config.js: a change here reaches all of them at the next build.
// A model's door-config.js adds its own keys and may override any of these (see the top of the script in viewer.html).
// Layers and wording follow the segment's section on the manufacturer's site (product page, «Опис»: MG3 srez.jpg):
// MDF overlay 16 mm outside, steel 1.5 mm, mineral wool, MDF overlay 10 mm inside; leaf 100 mm (client 27.11; the section picture on the site says 102), frame 110 mm; three seals.
window.DOOR_SERIES = {
  // Every model has its own film: it lists it in its door-config.js as `finishes: [ { id, name, base, rough, nscale } ]`
  // (base = colour of the film; a wood film adds tex:true with tiles under the same id). This entry is only a fallback.
  finishes: [ { id:'film', name:'Плівка', base:0x77787a, rough:0.6, nscale:0.1 } ],
  defaultFinish: 'film',
  // Client, 01.12 («кольори на квартирні моделі»): besides its own film every model offers Антрацит, Дуб Табак, Спил дерева
  // коньячного and Чорна шагрень (viewer: `extraFinishes`; a model whose own film has one of these names does not repeat it).
  //   anthracite      the manufacturer's flat scan «Антрацит» the other series use (ASSUMPTION: the same decor on MDF film)
  //   tabak_oak       the film of Laguna Classic Prime (tile from the manufacturer's photo of that door from the street,
  //                   tools/tex/film_from_photo.py, crop x 75…540, y 815…1485 at 1.40 mm/px (ASSUMED scale); shared/finish-tex.js)
  //   cognac_film     the film of Stella Megapolis MG3 (tile from the manufacturer's photo, shared/finish-tex.js)
  //   black_shagreen  as on Rain, Harmonia and Sunset: plain colour with the coarse grain
  extraFinishes: [
    { id:'anthracite',     name:'Антрацит',               tex:true, tile:[0.530,1.405], off:[0.660,0.0], tone:[0.404,0.420,0.458], rough:0.74, nscale:0.14, base:0x292d3b },
    { id:'tabak_oak',      name:'Дуб Табак',              tex:true, tile:[1.302,1.876], off:[0,0], tone:[0.461,0.403,0.362], rough:0.6, nscale:0.1, base:0x74554c },
    { id:'cognac_film',    name:'Спил дерева коньячного', tex:true, tile:[1.324,4.008], off:[0.657,0.2505], tone:[0.500,0.451,0.419], rough:0.6, nscale:0.1, base:0x9a6b5c },
    { id:'black_shagreen', name:'Чорна шагрень',          swatch:'#343438', base:0x343438, rough:0.8, nscale:0.4 },
  ],
  // Client, 01.12: the back, the through edges and the section cut of the MDF overlays and architraves show bare MDF, not the
  // film (viewer: RAW MDF). Value = where the film face looks: +1 the street, -1 the room.
  // `edges:'film'` here would leave the film on the edges and bare MDF only on the back and on the cut.
  // Client, 02.12: «плівка не з усіх сторін, а тільки з 1 та по торцам» — the film wraps the face and the edges; bare MDF only
  // on the back and on the cut (photo of a real overlay: white film on the face and edges, brown board behind).
  mdf: { raw: { lampre:1, lampre_trim:1, mdf_white:-1 }, edges:'film' },

  // Captions for the selected element, by material name: [title, description] or { leaf:[..], frame:[..] } when the
  // same material means different things on the leaf and on the frame. {color} = name of the selected colour.
  // The outer overlay and the architraves are the material `lampre` of the viewer (the one that takes the model's film).
  // client, 04.12 (№11: «монтажні вуха об'єднати з коробом, на всіх моделях квартирних дверей треба так зробити»): the
  // fixing ears (STEP «Вухо» / «Ухо», material steel_raw) are drawn, selected and captioned as the frame.
  frameMerge: ['steel_raw'],
  texts: {
    lampre:        { leaf:['Зовнішня накладка МДФ 16 мм', 'Вологостійка, у плівці: {color}'], frame:['Лиштва МДФ 90 мм', 'Три планки — дві стійки й верхня; у плівці накладки, в рівень із нею; прихований монтаж на кліпсах'] },
    mdf_white:     ['Внутрішня накладка МДФ 10 мм', 'Вологостійка, у плівці'],
    powder_frame:  ['Утеплений короб 110 мм', 'Гнутий триступеневий профіль, метал 1,5 мм, заповнений мінеральною ватою'],
    powder_dark:   { leaf:['Метал 1,5 мм', 'Сталевий каркас із чотирма горизонтальними ребрами жорсткості та фасадний лист полотна'], frame:['Утеплений короб 110 мм', 'Гнутий триступеневий профіль, метал 1,5 мм'] },
    wool:          { leaf:['Мінеральна вата', 'Утеплене полотно 100 мм'], frame:['Мінеральна вата', 'Заповнення утепленого коробу'] },
    wool_f:        ['Мінеральна вата', 'Заповнення утепленого коробу'],
    leafSeal:      ['Три контури ущільнення', 'На полотні: по одному на кожній сходинці торця'],
    rubber:        ['Ущільнювач', ''],
    handle:        ['Натискна ручка', 'Квадратна фурнітура чорного кольору, з обох боків полотна'],
    hinge:         ['Петлі кулькові', 'Три завіси з кулькою всередині: захист від провисання, до 250 000 відкриттів'],
    pin:           ['Два антизрізи', 'Штирі в торці полотна: не дають витягнути його з коробу, навіть якщо зрізати петлі'],
    viewer:        ['Вічко', 'У центрі полотна'],
    inlay:         ['Декоративна вставка', 'Чорне скло, врізане в накладку'],
    steel_brushed: ['Поріг з нержавіючої сталі', ''],
    plugs:         ['Заглушки', 'Закривають отвори коробу: під ригелі замків і монтажні'],
    regulator:     ['Регулятор притвору', 'Ексцентрик: налаштовує щільність притискання полотна'],
  },

  // ELEMENTS: materials that form one element across the leaf and the frame, with one caption in `texts` under its name.
  elements: {
    hinge: ['hinge'],
  },

  // Stepped section: height (m) every material is cut at, rising from the outside in. The outer overlay and its
  // inlays are cut lowest, the inner overlay highest. A model whose pattern has something at these heights may
  // override single steps in its door-config.js.
  section: {
    // The outer overlay is cut at 1.60 m = capHeight, the height its contour was taken at, so a pattern of any direction
    // is shown as it is there. The steel is cut at 1.65: the round holes of the facade sheet (X 1618…1643 near both
    // edges) lie whole inside the band and none is cut through (1539…1564 and the slot of the viewer are below the
    // overlay's cut; the upper hinge pocket starts at 1656). The wool of the frame is cut at 1.695, above the upper
    // socket of the anti-removal pins (X 1667…1689), so the cut does not pass through its pocket.
    steps: { lampre:1.60, inlay:1.60, mirror:1.60, leafSeal:1.615, rubber:1.615, powder_dark:1.65, powder_frame:1.65, wool_f:1.695, wool:1.715, mdf_white:1.74 },
    other: 1.65,                       // every material not listed above
  },

  // Camera presets: position and target in metres (x right, y up, z towards the street).
  views: {
    out: { pos:[1.7, 1.30, 4.6],   tgt:[0, 1.03, 0] },
    in:  { pos:[-1.7, 1.30, -4.6], tgt:[0, 1.03, 0] },
    cut: { pos:[-1.55, 2.35, 1.75], tgt:[-0.12, 1.60, -0.02] },      // towards the lock side (on the left in the axes of the STEP)
  },
};
