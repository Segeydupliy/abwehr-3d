// MODEL CONFIG — 593 Briona, Classic Prime, 860 x 2050 (product page p1682; client 04.12, STEP «КС(Р)»).
// Series: the apartment doors (shared/series-megapolis.js: colours, captions, section steps); platform: shared/platform-
// classic-860.js (fillings, seals, plugs, regulator, hardware, viewer of this STEP). Pattern of the outer overlay: parts.py.
window.DOOR = {
  title: 'Briona Classic Prime 3D',
  series: 'megapolis',
  platform: 'classic-860',
  // bottom: the threshold profile (X -25); depth: outer face of the outer overlay (Y -36.8), back of the frame (Y 97).
    door: { width:860, height:2050, bottom:-25, depth:[-36.8, 97] },   // photo: hinges on the right, as in the STEP
  // hinge axis: the balls «Шарик» of the STEP (Z 844.5, Y -28.5)
  leaves: { leaf: { pivot:[0.4145, 0, 0.0285], open:72 } },
  finishes: [ { id:'anthracite', name:'Антрацит', tex:true, tile:[0.530,1.405], off:[0.660,0.0], tone:[0.404,0.420,0.458], rough:0.74, nscale:0.14, base:0x292d3b } ],
  defaultFinish: 'anthracite',
  info: { 'Модель':'593. Briona', 'Комплектація':'Classic Prime', 'Зовні':null, 'Всередині':'Білий супермат', 'Замки':'Kale' },
  storageKey: 'briona-finish',
  inStock: ['anthracite'],         // product page: «Складська програма», «В наявності» — in the colour of the card
  texts: {
    handle:        ['Натискна ручка MODO', 'Квадратна фурнітура чорного кольору, з обох боків полотна'],
    lampre:        { leaf:['Зовнішня накладка МДФ 16 мм', 'Вологостійка, з фрезеруванням і вставками чорного скла, у плівці: {color}'], frame:['Лиштва МДФ 90 мм', 'Товщина 20 мм, в рівень з накладкою, прихований монтаж'] },
    mdf_white:     ['Внутрішня накладка МДФ 10 мм', 'Вологостійка, у плівці: Білий супермат'],
    inlay:         ['Декоративне скло', 'Похила смуга чорного скла біля фрезерування'],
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
