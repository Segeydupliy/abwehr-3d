// MODEL CONFIG — 490 Adelina, Comfort, 860 x 2050 (product page p1292; client 04.12, STEP «А(N)-860х2050»).
// Series: the apartment doors (shared/series-megapolis.js); platform: shared/platform-comfort-860.js; pattern: parts.py.
window.DOOR = {
  title: 'Adelina Comfort 3D',
  series: 'megapolis',
  platform: 'comfort-860',
  // bottom: the threshold profile (X -35); depth: outer face of the outer overlay (Y -29.8), back of the frame (Y 81).
  // The photo shows the hinges on the right, as in the STEP: no mirror.
  door: { width:860, height:2050, bottom:-35, depth:[-29.8, 81] },
  // hinge axis: the hinges «АМ-ПТ» of the STEP (barrel Z 847.5, Y -27.5)
  leaves: { leaf: { pivot:[0.4175, 0, 0.0275], open:72 } },
  finishes: [ { id:'anthracite', name:'Антрацит', tex:true, tile:[0.530,1.405], off:[0.660,0.0], tone:[0.404,0.420,0.458], rough:0.74, nscale:0.14, base:0x292d3b } ],
  defaultFinish: 'anthracite',
  info: { 'Модель':'490. Adelina', 'Комплектація':'Comfort', 'Зовні':null, 'Всередині':'Біла', 'Замки':'Avers' },
  storageKey: 'adelina-finish',
  inStock: ['anthracite'],             // product page: «Складська програма» — in the colour of the card
  texts: {
    handle:        ['Ручка на розетці Avers', 'Хромована, з обох боків полотна'],
    lampre:        { leaf:['Зовнішня накладка МДФ 10 мм', 'З фрезеруванням, у плівці: {color}'], frame:['Лиштва МДФ', 'У плівці кольору накладки'] },
    mdf_white:     ['Внутрішня накладка МДФ 10 мм', 'Біла'],
    powder_frame:  ['Короб 93 мм', 'Гнутий профіль, метал; короб не утеплений'],
    powder_dark:   { leaf:['Метал полотна 1,5 мм', 'Торець полотна пофарбовано в колір короба; полотно 70 мм'] },
    wool:          ['Мінеральна вата', 'Наповнення полотна'],
    leafSeal:      ['Ущільнювач', 'Два контури на полотні'],
    regulator:     ['Регулятор притвору', 'Ексцентрик: налаштовує щільність притискання полотна'],
    lock_upper:    ['Верхній замок Avers R35', 'Сувальдний'],
    latch:         ['Нічна засувка', 'Замикається зсередини поворотною ручкою'],
    lock_lower:    ['Нижній замок Avers T52', 'Циліндровий, серцевина Avers'],
  },
  section: { capHeight: 1.6 },
};
