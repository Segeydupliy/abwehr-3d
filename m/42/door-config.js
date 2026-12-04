// MODEL CONFIG — 251 Laguna, Classic Prime, 860 x 2050 (product page p1552; client 04.12, STEP «КС(Р)», as №41 Simfonia).
// Series: shared/series-megapolis.js; platform: shared/platform-classic-860.js; pattern of the outer overlay: parts.py.
window.DOOR = {
  title: 'Laguna Classic Prime 3D',
  series: 'megapolis',
  platform: 'classic-860',
  door: { width:860, height:2050, bottom:-25, depth:[-36.8, 97], mirror:true },   // photo: hinges on the left
  leaves: { leaf: { pivot:[0.4145, 0, 0.0285], open:72 } },
  // card: «Колір: Дуб Табак» — the series' textured film
  finishes: [ { id:'tabak_oak', name:'Дуб Табак', tex:true, tile:[1.302,1.876], off:[0,0], tone:[0.461,0.403,0.362], rough:0.6, nscale:0.1, base:0x74554c } ],
  defaultFinish: 'tabak_oak',
  // the card names no colour inside: white as the series (question to the client, 04.12)
  info: { 'Модель':'251. Laguna', 'Комплектація':'Classic Prime', 'Зовні':null, 'Всередині':'Білий супермат', 'Замки':'Kale' },
  storageKey: 'laguna-finish',
  inStock: ['tabak_oak'],              // product page: «Складська програма», «В наявності» — in the colour of the card
  texts: {
    handle:        ['Натискна ручка MODO', 'Квадратна фурнітура чорного кольору, з обох боків полотна'],
    lampre:        { leaf:['Зовнішня накладка МДФ 16 мм', 'Вологостійка, зі вставкою чорного скла, у плівці: {color}'], frame:['Лиштва МДФ 90 мм', 'Товщина 20 мм, в рівень з накладкою, прихований монтаж'] },
    mdf_white:     ['Внутрішня накладка МДФ 10 мм', 'Вологостійка, у плівці: Білий супермат'],
    inlay:         ['Декоративне скло', 'Горизонтальна смуга чорного скла на рівні ручки'],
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
