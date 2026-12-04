// MODEL CONFIG — 576 Simfonia, Classic Prime, 860 x 2050 (product page p1558; client 04.12, STEP «КС(Р)»).
// Series: the apartment doors (shared/series-megapolis.js: colours, captions, section steps); platform: shared/platform-
// classic-860.js (fillings, seals, plugs, regulator, hardware, viewer of this STEP). Pattern of the outer overlay: parts.py.
window.DOOR = {
  title: 'Simfonia Classic Prime 3D',
  series: 'megapolis',
  platform: 'classic-860',
  // bottom: the threshold profile (X -25); depth: outer face of the outer overlay (Y -36.8), back of the frame (Y 97).
  // mirror: the product photo shows the hinges on the left; the STEP has them on the right.
  door: { width:860, height:2050, bottom:-25, depth:[-36.8, 97], mirror:true },
  // hinge axis: the balls «Шарик» of the STEP (Z 844.5, Y -28.5)
  leaves: { leaf: { pivot:[0.4145, 0, 0.0285], open:72 } },
  finishes: [ { id:'black_shagreen', name:'Чорна шагрень', base:0x343438, rough:0.8, nscale:0.4, swatch:'#555559' } ],
  defaultFinish: 'black_shagreen',
  info: { 'Модель':'576. Simfonia', 'Комплектація':'Classic Prime', 'Зовні':null, 'Всередині':'Кашемір супермат', 'Замки':'Kale' },
  storageKey: 'simfonia-finish',
  inStock: ['black_shagreen'],         // product page: «Складська програма», «В наявності» — in the colour of the card
  texts: {
    handle:        ['Натискна ручка MODO', 'Квадратна фурнітура чорного кольору, з обох боків полотна'],
    lampre:        { leaf:['Зовнішня накладка МДФ 16 мм', 'Вологостійка, з фрезеруванням і вставками чорного скла, у плівці: {color}'], frame:['Лиштва МДФ 90 мм', 'Товщина 20 мм, в рівень з накладкою, прихований монтаж'] },
    mdf_white:     ['Внутрішня накладка МДФ 10 мм', 'Вологостійка, у плівці: Кашемір супермат'],
    inlay:         ['Декоративне скло', 'Вузькі вставки чорного скла у фрезеруванні накладки'],
    powder_frame:  ['Утеплений короб 110 мм', 'Гнутий двоступеневий профіль, метал 1,5 мм, заповнений мінеральною ватою'],
    powder_dark:   { leaf:['Метал полотна 1,5 мм', 'Каркас полотна з трьома ребрами жорсткості, утеплений мінеральною ватою'] },
    wool:          ['Мінеральна вата', 'Наповнення полотна'],
    leafSeal:      ['Ущільнювач', 'Два контури на полотні'],
    regulator:     ['Регулятор притвору', 'Ексцентрик: налаштовує щільність притискання полотна'],
    lock_upper:    ['Верхній замок Kale 257', 'Сувальдний, з броненакладкою'],
    latch:         ['Нічна засувка', 'Замикається зсередини поворотною ручкою'],
    lock_lower:    ['Нижній замок Kale 252', 'Циліндровий, серцевина Aspect, з броненакладкою'],
  },
  section: { capHeight: 1.6 },
};
