/* Dati del viaggio: finestre, voli, tappe, rotte. Tutto il resto della pagina si calcola da qui. */
/* Fotografie vere: foto/<chiave>.webp grande, foto/<chiave>-s.webp piccola. t didascalia, a autore, d archivio, u pagina originale. */
const FOTO = {
  pek: { t: 'La Città Proibita dalla collina di Jingshan', a: 'Da Na', d: 'Pexels', u: 'https://www.pexels.com/photo/34470893/', w: 1920, h: 1440 },
  pek2: { t: 'Tetti imperiali al tramonto', a: 'biravencrow', d: 'Pexels', u: 'https://www.pexels.com/photo/39458150/', w: 1920, h: 1440 },
  muro: { t: 'La Grande Muraglia sui crinali, a nord di Pechino', a: 'Stijn Dijkstra', d: 'Pexels', u: 'https://www.pexels.com/photo/18709771/', w: 1920, h: 1169 },
  muro2: { t: 'La Grande Muraglia nell’ora d’oro', a: 'Shuping Zhao', d: 'Pexels', u: 'https://www.pexels.com/photo/37065039/', w: 1920, h: 1235 },
  xiy: { t: 'L’Esercito di Terracotta', a: 'Maciej Cisowski', d: 'Pexels', u: 'https://www.pexels.com/photo/11105685/', w: 1920, h: 1280 },
  xiy2: { t: 'Sulle mura Ming di Xi’an', a: 'Rain Lu', d: 'Pexels', u: 'https://www.pexels.com/photo/28678711/', w: 1920, h: 1440 },
  ctu: { t: 'Panda alla base di Chengdu', a: 'Ningyu', d: 'Unsplash', u: 'https://unsplash.com/photos/K22SK31G-QM', w: 1300, h: 1950 },
  ctu2: { t: 'Il ponte Anshun sul fiume Jin, Chengdu', a: 'xiavil', d: 'Pexels', u: 'https://www.pexels.com/photo/35557996/', w: 1920, h: 1080 },
  pvg: { t: 'Tramonto sullo Huangpu, Shanghai', a: 'Yudi Ding', d: 'Pexels', u: 'https://www.pexels.com/photo/38218977/', w: 1920, h: 1080 },
  pvg2: { t: 'Pudong di notte dal Bund', a: 'Wolfram K', d: 'Pexels', u: 'https://www.pexels.com/photo/745243/', w: 1920, h: 1282 },
  ckg: { t: 'Hongyadong e il ponte Qiansimen, Chongqing', a: 'Lin', d: 'Pexels', u: 'https://www.pexels.com/photo/35439708/', w: 1920, h: 1280 },
  ckg2: { t: 'Chongqing dove si incontrano i due fiumi', a: 'Liuuu', d: 'Pexels', u: 'https://www.pexels.com/photo/32630838/', w: 1920, h: 1280 },
  fhg: { t: 'Tramonto sui ponti di Fenghuang', a: 'phantran', d: 'Pexels', u: 'https://www.pexels.com/photo/33672248/', w: 1920, h: 1280 },
  fhg2: { t: 'Le palafitte di Fenghuang di notte', a: 'phantran', d: 'Pexels', u: 'https://www.pexels.com/photo/33665245/', w: 1920, h: 1280 },
  dyg: { t: 'I pilastri di Zhangjiajie', a: 'David Tran', d: 'Pexels', u: 'https://www.pexels.com/photo/34683510/', w: 1920, h: 1280 },
  dyg2: { t: 'Zhangjiajie nella nebbia', a: 'eevnull', d: 'Pexels', u: 'https://www.pexels.com/photo/37300268/', w: 1300, h: 1733 },
  dyg3: { t: 'Le guglie di Wulingyuan', a: 'David Tran', d: 'Pexels', u: 'https://www.pexels.com/photo/34683501/', w: 1920, h: 1280 },
  ljg: { t: 'Il Monte Nevoso del Drago di Giada', a: 'Bouxin', d: 'Pexels', u: 'https://www.pexels.com/photo/36903829/', w: 1920, h: 1536 },
  ljg2: { t: 'I tetti di Lijiang al crepuscolo', a: 'Franklin David', d: 'Pexels', u: 'https://www.pexels.com/photo/8936979/', w: 1920, h: 1186 },
  ljg3: { t: 'Il Drago di Giada si riflette nello Stagno del Drago Nero', a: 'Feng He', d: 'Pexels', u: 'https://www.pexels.com/photo/38443928/', w: 1300, h: 1733 },
  tlg: { t: 'Le rapide della Gola della Tigre', a: 'Xiaoxian', d: 'Pexels', u: 'https://www.pexels.com/photo/36875562/', w: 1920, h: 1280 },
  tlg2: { t: 'Lo Yangtze stretto fra le pareti', a: 'Xiaoxian', d: 'Pexels', u: 'https://www.pexels.com/photo/36875818/', w: 1300, h: 1950 },
  dig: { t: 'Il monastero di Songzanlin al tramonto', a: 'Richard Chen', d: 'Pexels', u: 'https://www.pexels.com/photo/38086585/', w: 1920, h: 1279 },
  dig2: { t: 'Songzanlin nella foschia del mattino', a: 'Franklin David', d: 'Pexels', u: 'https://www.pexels.com/photo/8936981/', w: 1920, h: 1280 },
  dlu: { t: 'L’isolotto di Xiaoputuo sul lago Erhai', a: 'doing-be', d: 'Pexels', u: 'https://www.pexels.com/photo/36535752/', w: 1920, h: 1080 },
  dlu2: { t: 'Le Tre Pagode di Dali', a: 'William Xin', d: 'Pexels', u: 'https://www.pexels.com/photo/39175542/', w: 1300, h: 1950 },
  hsn: { t: 'Nuvole fra le cime di Huangshan', a: 'Sam Lim', d: 'Pexels', u: 'https://www.pexels.com/photo/1586205/', w: 1920, h: 1280 },
  hsn2: { t: 'Hongcun al crepuscolo', a: '易雨白林', d: 'Unsplash', u: 'https://unsplash.com/photos/MpIoPBR42qg', w: 1920, h: 1293 },
  hgh: { t: 'Ora d’oro sul Lago dell’Ovest', a: '', d: 'Pexels', u: 'https://www.pexels.com/photo/11798482/', w: 1920, h: 1137 },
  hgh2: { t: 'La pagoda Leifeng sul Lago dell’Ovest', a: 'Leon Huang', d: 'Pexels', u: 'https://www.pexels.com/photo/7532194/', w: 1920, h: 1276 },
  kwl: { t: 'Il fiume Li dalla collina di Xianggong', a: 'Daniel Höhe', d: 'Unsplash', u: 'https://unsplash.com/photos/bXHHjxFLw58', w: 1920, h: 1257 },
  kwl2: { t: 'Pescatore con i cormorani sul fiume Li', a: 'Kevin Yung', d: 'Pexels', u: 'https://www.pexels.com/photo/35920369/', w: 1920, h: 1313 },
  kwl3: { t: 'I coni di Yangshuo al tramonto', a: 'wonderofhisworld', d: 'Pexels', u: 'https://www.pexels.com/photo/40905814/', w: 1920, h: 1440 },
  jzg: { t: 'I laghi a gradini del Jiuzhaigou', a: '义 陈', d: 'Pexels', u: 'https://www.pexels.com/photo/31654293/', w: 1920, h: 838 },
  jzg2: { t: 'Acqua turchese e cime innevate, Jiuzhaigou', a: 'Eve Wang', d: 'Pexels', u: 'https://www.pexels.com/photo/38185961/', w: 1300, h: 1733 },
  hlg: { t: 'Le vasche di travertino di Huanglong', a: '义 陈', d: 'Pexels', u: 'https://www.pexels.com/photo/31654289/', w: 1920, h: 771 },
  hlg2: { t: 'Huanglong dall’alto', a: '卡 卡', d: 'Pexels', u: 'https://www.pexels.com/photo/28850474/', w: 1300, h: 2311 },
  eme: { t: 'La vetta dell’Emei sopra il mare di nuvole', a: 'yong zhu', d: 'Pexels', u: 'https://www.pexels.com/photo/38402869/', w: 1920, h: 1272 },
  les: { t: 'Il Buddha di Leshan', a: 'Terry Zhong', d: 'Unsplash', u: 'https://unsplash.com/photos/VPIDYb9s-j8', w: 1300, h: 1950 },
  frg: { t: 'Furong, il borgo sopra la cascata', a: 'ALINA', d: 'Pexels', u: 'https://www.pexels.com/photo/13471324/', w: 1300, h: 1734 },
  lji: { t: 'Le terrazze di Longji piene d’acqua', a: 'Quang Nguyen Vinh', d: 'Pexels', u: 'https://www.pexels.com/photo/6713735/', w: 1920, h: 1280 },
  szh: { t: 'Un padiglione nei giardini di Suzhou', a: 'gang liang', d: 'Pexels', u: 'https://www.pexels.com/photo/36795941/', w: 1300, h: 1956 }
};

const FINESTRE = [
  { id: 'w1', nome: 'Metà maggio', start: '2027-05-15', nota: 'La più fresca e, per quasi tutte le rotte, la più asciutta. Lontana da ogni festa cinese. Costa un giorno di ferie in più perché non c’è il 2 giugno.' },
  { id: 'w2', nome: 'Con il 2 giugno', start: '2027-05-22', nota: 'Il miglior compromesso: il 2 giugno regala un giorno e si rientra prima del ponte cinese del 9.' },
  { id: 'w3', nome: 'Dragon Boat', start: '2027-05-29', nota: 'Mercoledì 9 giugno siete in Cina per la festa delle barche drago. Belle le regate, ma treni e biglietti di quei giorni vanno presi subito.' },
  { id: 'w4', nome: 'Giugno', start: '2027-06-01', nota: 'Si parte a ridosso del 2 giugno. È la finestra più calda e, a sud e a est, la più piovosa.' }
];

/* Orari della stagione estiva 2026, l'ultima completa. g = giorni di partenza, da lunedì a domenica. */
const VOLI = [
  { id: 'pek', linea: 'Air China', cod: 'CA950 / CA949', a: 'Pechino Capital', iata: 'PEK', out: '13:30 → 05:40', ret: '01:30 → 06:30', g: [1,1,1,1,1,1,1], p: '590–760 €' },
  { id: 'pvg-ca', linea: 'Air China', cod: 'CA968 / CA967', a: 'Shanghai Pudong', iata: 'PVG', out: '12:30 → 05:50', ret: '01:30 → 08:05', g: [1,1,1,1,1,1,1], p: '610–780 €' },
  { id: 'pvg-mu', linea: 'China Eastern', cod: 'MU244 / MU243', a: 'Shanghai Pudong', iata: 'PVG', out: '13:10 → 06:25', ret: '01:45 → 08:00', g: [1,1,1,1,1,1,1], p: '580–750 €' },
  { id: 'tfu', linea: 'Air China', cod: 'CA446 / CA445', a: 'Chengdu Tianfu', iata: 'TFU', out: '13:00 → 05:40', ret: '01:45 → 06:55', g: [1,0,1,1,0,1,0], p: '590–740 €' },
  { id: 'hkg', linea: 'Cathay Pacific', cod: 'CX234 / CX233', a: 'Hong Kong', iata: 'HKG', out: '12:45 → 06:25', ret: '00:50 → 07:55', g: [1,1,1,1,1,1,1], p: '720–920 €' },
  { id: 'ckg', linea: 'Hainan Airlines', cod: 'HU428 / HU427', a: 'Chongqing', iata: 'CKG', out: '12:35 → 05:00', ret: '02:40 → 07:55', g: [0,1,0,0,1,0,0], p: '550–710 €' },
  { id: 'szx', linea: 'Hainan Airlines', cod: 'HU7974 / HU7973', a: 'Shenzhen', iata: 'SZX', out: '10:55 → 04:20', ret: '01:50 → 08:25', g: [1,0,1,0,0,1,0], p: '550–720 €' },
  { id: 'xiy', linea: 'China Eastern', cod: 'MU5014 / MU5013', a: 'Xi’an', iata: 'XIY', out: '22:00 → 14:50', ret: '14:15 → 20:00', g: [0,1,0,1,0,0,1], p: '560–720 €' }
];

const TAPPE = {
  pek: { f: ['pek', 'muro', 'pek2'], n: 'Pechino', h: '北京', q: 45, d: 'La Città Proibita, il silenzio degli hutong alle sette del mattino e la Muraglia a Jinshanling, lontano dai pullman.', c: 'Anatra laccata da Siji Minfu, zhajiangmian e jianbing a colazione.' },
  xiy: { f: ['xiy', 'xiy2'], n: 'Xi’an', h: '西安', q: 405, d: 'L’Esercito di Terracotta appena aprono i cancelli e il giro in bici sui 14 km delle mura Ming al tramonto.', c: 'Biangbiang noodles tirati a mano, roujiamo e spiedini al cumino nel quartiere musulmano.' },
  ctu: { f: ['ctu2', 'ctu'], n: 'Chengdu', h: '成都', q: 500, d: 'La città più lenta della Cina: panda all’apertura del parco, case da tè sotto il bambù, mahjong ovunque.', c: 'Mapo tofu, dan dan noodles, hotpot al pepe del Sichuan e tè al gelsomino nel gaiwan.' },
  pvg: { f: ['pvg', 'pvg2', 'szh'], n: 'Shanghai', h: '上海', q: 4, d: 'Platani e ville Art Déco nella Concessione Francese, le torri di Pudong accese al crepuscolo.', c: 'Xiaolongbao al granchio da Jia Jia Tang Bao e cena vista Huangpu.' },
  dyg: { f: ['dyg', 'dyg2', 'frg'], n: 'Zhangjiajie', h: '张家界', q: 330, d: 'Tremila pilastri di quarzite che escono dalle nuvole. Tre giorni pieni nel parco, così la nebbia di un mattino non rovina il viaggio.', c: 'Sanxiaguo, lo stufato Tujia in pentola di ferro, e pesce di fiume piccante.' },
  fhg: { f: ['fhg', 'fhg2'], n: 'Fenghuang', h: '凤凰', q: 350, d: 'La città della Fenice: palafitte di legno sul fiume Tuojiang, magiche all’alba prima dei gruppi.', c: 'Anatra in stile Miao e caramelle allo zenzero tirate a mano.' },
  ckg: { f: ['ckg', 'ckg2'], n: 'Chongqing', h: '重庆', q: 250, d: 'Una metropoli a strati sopra due fiumi: piazze al 22° piano, monorotaia dentro un palazzo, funivia sullo Yangtze.', c: 'Xiaomian a colazione e hotpot a nove scomparti la sera.' },
  ljg: { f: ['ljg', 'ljg2', 'ljg3'], n: 'Lijiang', h: '丽江', q: 2400, d: 'Canali d’acqua di ghiacciaio e cortili Naxi a Shuhe, più quieta del centro, sotto i 5.596 m del Drago di Giada.', c: 'Hotpot di funghi selvatici e formaggio rubing alla piastra.' },
  tlg: { f: ['tlg', 'tlg2'], n: 'Gola della Tigre', h: '虎跳峡', q: 1900, d: 'Lo Yangtze stretto fra due pareti di tremila metri. Si visita la gola superiore: il sentiero alto oggi è chiuso.', c: 'Pranzo semplice a Qiaotou, prima di salire a Shangri-La.' },
  dig: { f: ['dig', 'tlg2', 'dig2'], n: 'Shangri-La', h: '香格里拉', q: 3280, d: 'Il bordo dell’altopiano tibetano: il monastero di Songzanlin, ruote di preghiera, rododendri in fiore.', c: 'Hotpot di yak, focaccia d’orzo e tè al burro.' },
  dlu: { f: ['dlu', 'dlu2'], n: 'Dali', h: '大理', q: 1980, d: 'Il lago Erhai in bici elettrica, i borghi Bai imbiancati a calce e i monti Cangshan alle spalle.', c: 'Pesce del lago con prugne acide e rushan alla rosa.' },
  hsn: { f: ['hsn', 'hsn2'], n: 'Huangshan', h: '黄山', q: 1700, d: 'Il Monte Giallo di mille anni di pittura. Si dorme in vetta per vedere l’alba sopra le nuvole.', c: 'Pesce mandarino dell’Anhui e tè verde Maofeng.' },
  hgh: { f: ['hgh', 'hgh2'], n: 'Hangzhou', h: '杭州', q: 10, d: 'Il Lago dell’Ovest: ponti ad arco, salici, pagode e barche a remi. Il giardino di tutta la poesia cinese.', c: 'Maiale dongpo, gamberi al tè Longjing.' },
  kwl: { f: ['kwl', 'lji', 'kwl2', 'kwl3'], n: 'Guilin e Yangshuo', h: '桂林', q: 150, qt: 'da 150 a 800 m', d: 'Coni di calcare che spuntano dalle risaie, zattere di bambù sullo Yulong e, più a nord, le terrazze di Longji, che a maggio e giugno sono specchi d’acqua.', c: 'Guilin mifen, pesce alla birra e riso cotto nel bambù.' },
  jzg: { f: ['jzg', 'jzg2'], n: 'Jiuzhaigou', h: '九寨沟', q: 2000, d: 'Centoquattordici laghi turchesi, cascate larghe trecento metri e villaggi tibetani sotto le cime innevate. Patrimonio UNESCO, a due ore di treno da Chengdu.', c: 'Zuppa di yak, patate di montagna e tsampa con tè al burro.' },
  eme: { f: ['eme', 'les'], n: 'Emei e Leshan', h: '峨眉山', q: 2430, qt: 'da 360 a 2.430 m', d: 'Una montagna sacra buddhista che sbuca dalle nuvole a 3.077 metri e, a venti minuti di treno, il Buddha seduto più grande del mondo. In vetta fa circa 12 gradi in meno che a valle.', c: 'Tofu di Xiba, anatra dolce di Leshan e bobo ji, spiedini freddi al pepe.' }
};

const ROTTE = [
  {
    id: 'classica', foto: 'muro2', luogo: 'La Muraglia a Jinshanling', nome: 'L’Impero e il Futuro', cjk: '京川沪', pregio: 'La prima volta ideale', acc: '#A62F22', acc2: '#F3DCD2',
    giorni: 14, out: 'pek', ret: 'pvg-ca', stops: ['pek', 'xiy', 'ctu', 'pvg'], ritmo: 'Equilibrato', max: 680,
    prezzo: '650–820 €', bigl: 'Un solo biglietto Air China multitratta: Milano–Pechino e Shanghai–Milano.',
    perche: 'Muraglia, Esercito di Terracotta, panda e Shanghai con quattro basi soltanto. I voli partono tutti i giorni, quindi funziona in qualsiasi finestra, ed è la rotta con meno pioggia.',
    contro: 'È il giro più battuto: Città Proibita, panda e Terracotta vogliono la sveglia presto e la prenotazione con il passaporto. A Pechino a fine maggio si toccano i 32 gradi. È anche la rotta con meno margine sotto i 2.000 euro.',
    tratte: [
      ['pek', 'xiy', 'treno', '4h 10–20', 'Treni G da Pechino Ovest, 587 ¥'],
      ['xiy', 'ctu', 'treno', '3h 30', 'Attraverso i monti Qinling, 263 ¥'],
      ['ctu', 'pvg', 'volo', 'circa 2h 45', 'Volo del mattino, circa 95 €']
    ],
    basi: 4, alto: 'Si dorme sempre sotto i 500 metri: nessun problema di quota.',
    conto: {
      volo: [['Milano–Pechino e Shanghai–Milano', 730]],
      hotel: [['Pechino', 3, 95], ['Xi’an', 2, 65], ['Chengdu', 3, 65], ['Shanghai', 3, 100]],
      treni: [['Pechino–Xi’an, 587 ¥', 82], ['Xi’an–Chengdu, 263 ¥', 37], ['Volo Chengdu–Shanghai', 95], ['Leshan e Suzhou in giornata', 26], ['Bus per Jinshanling', 45], ['Metro, taxi e aeroporti', 45]],
      ingressi: [['Muraglia, Città Proibita, templi', 27], ['Terracotta, mura in bici, moschea', 34], ['Panda e Leshan', 19], ['Suzhou, Giardino Yu', 20]],
      cibo: [['12 giorni a 23 €', 276]], altro: [['Assicurazione sanitaria ed eSIM', 55]]
    },
    extra: [['Salita alla Shanghai Tower', 25], ['Driver privato per Jinshanling all’alba', 95], ['Prima classe sui treni veloci', 75], ['Cena d’anatra e casa da tè privata', 85], ['Camera fino a sera l’ultimo giorno', 55]],
    capitoli: [
      { s: 'pek', n: 3, dove: 'Hutong di Gulou, zona Dongcheng', g: [
        ['Decollo da Malpensa', 'CA950 dal Terminal 1 alle 13:30. Notte a bordo, già sul fuso di Pechino (+6 ore).', 'Volo · 10h 10'],
        ['Hutong, Tempio dei Lama e Jingshan', 'Si atterra alle 05:40. Valigie in hotel, colazione negli hutong di Wudaoying e tramonto sui tetti della Città Proibita dalla collina di Jingshan.', 'Ritmo lento, c’è il fuso'],
        ['La Muraglia a Jinshanling', 'Partenza alle 7. Si cammina sul crinale fra torri Ming e boschi. Se il tempo non regge, Mutianyu ha la funivia. La sera, anatra laccata.', '6–8 km a piedi'],
        ['Città Proibita e Tempio del Cielo', 'Ingresso al mattino dalla porta Meridiana. Pomeriggio fra i cipressi del Tempio del Cielo, con chi gioca a carte e balla.', 'Prenotare 7 giorni prima']
      ] },
      { s: 'xiy', n: 2, dove: 'Dentro le mura, vicino alla Porta Sud', g: [
        ['Treno per Xi’an e mura in bici', 'Quattro ore e venti di treno veloce. Nel tardo pomeriggio il giro completo delle mura Ming in bicicletta.', 'Treno · 4h 20'],
        ['Esercito di Terracotta e Grande Moschea', 'Alle fosse per le 8:30, prima dei gruppi. Pomeriggio nei cortili di legno della moschea e cena di strada nel quartiere musulmano.', 'Mezza giornata fuori città']
      ] },
      { s: 'ctu', n: 3, dove: 'Taikoo Li o vicino al monastero Wenshu', g: [
        ['Oltre i monti Qinling, poi tè', 'Tre ore e mezza di treno per Chengdu. Pomeriggio in poltrona di bambù alla casa da tè Heming, nel Parco del Popolo.', 'Treno · 3h 30'],
        ['Panda all’alba e monastero Wenshu', 'Alla Base dei Panda per le 7:30, quando mangiano e fa fresco. Pomeriggio fra cortili, templi e spezie.', 'Sveglia presto'],
        ['Il Buddha di Leshan', 'Un’ora di treno e si arriva ai piedi del Buddha di 71 metri scavato nella roccia. In alternativa i sentieri taoisti del Qingcheng.', 'Treno · 1h']
      ] },
      { s: 'pvg', n: 3, dove: 'Ex Concessione Francese, Xuhui', g: [
        ['Volo per Shanghai e Bund', 'Volo del mattino. Passeggiata sotto i platani di Wukang Road e Bund all’ora blu.', 'Volo · 2h 45'],
        ['Giardini e canali di Suzhou', 'Mezz’ora di treno: il Giardino del Maestro delle Reti, Pingjiang Road e il museo di I. M. Pei.', 'Treno · 25–35 min'],
        ['Pudong, Giardino Yu e museo', 'Il tè alla Huxinting, i bronzi del nuovo Museo di Shanghai Est, gratuito, e il traghetto da 2 yuan fra le torri.', 'Giornata in città'],
        ['West Bund e ultima cena', 'Giorno lento fra gallerie e fiume. Dopo cena il Maglev per Pudong e l’imbarco.', 'In aeroporto per le 22:30'],
        ['A casa per colazione', 'CA967 decolla all’01:30 e atterra a Malpensa alle 08:05.', 'Volo · 12h 35']
      ] }
    ],
    lista: [
      ['Gennaio', 'Volo multitratta Air China, CA950 e CA967', 'Con China Eastern MU243 il ritorno da Shanghai è comunque giornaliero.'],
      ['Marzo', 'Hotel a Pechino, Xi’an, Chengdu e Shanghai', 'I cortili storici negli hutong finiscono per primi. Tariffa con cancellazione gratuita.'],
      ['15 giorni prima', 'Treni Pechino–Xi’an–Chengdu e Shanghai–Suzhou', 'Le vendite aprono 15 giorni prima della partenza.'],
      ['7 giorni prima', 'Città Proibita e Base dei Panda', 'La Città Proibita apre alle 14:00 italiane e chiude il lunedì.']
    ]
  },
  {
    id: 'avatar', foto: 'dyg3', luogo: 'I pilastri di Zhangjiajie', nome: 'Pietra, Nebbia e Neon', cjk: '蜀渝湘京', pregio: 'La più spettacolare', top: true, acc: '#1F6F62', acc2: '#D6EADF',
    giorni: 14, out: 'tfu', ret: 'pek', stops: ['ctu', 'ckg', 'fhg', 'dyg', 'pek'], ritmo: 'Pieno', max: 1520,
    prezzo: '650–800 €', bigl: 'Un solo biglietto Air China multitratta: Milano–Chengdu e Pechino–Milano.',
    perche: 'Panda, la metropoli verticale di Chongqing, le palafitte di Fenghuang, la cascata di Furong, i pilastri di Zhangjiajie e la Muraglia. Si attraversa la Cina in treno, sempre in avanti, con un solo volo interno.',
    contro: 'È una rotta piena, con cinque basi. Il Monte Tianmen non è nel piano: la funivia principale è ferma dal 13 ottobre 2026 e non c’è una data di riapertura. In Hunan e a Chongqing mettete in conto pioggia un giorno su tre: è la stessa umidità che crea il mare di nuvole.',
    tratte: [
      ['ctu', 'ckg', 'treno', '1h 15', 'Treni G per Chongqing Ovest, 125 ¥'],
      ['ckg', 'fhg', 'treno', 'circa 4h', 'Via Zhangjiajie, a volte con un cambio'],
      ['fhg', 'dyg', 'treno', 'circa 1h', 'Con sosta a Furong, a metà strada'],
      ['dyg', 'pek', 'volo', 'circa 2h 35', 'Diretto della sera, circa 110 €']
    ],
    basi: 5, alto: 'Si dorme sempre sotto i 500 metri: nessun problema di quota.',
    conto: {
      volo: [['Milano–Chengdu e Pechino–Milano', 720]],
      hotel: [['Chengdu', 1, 65], ['Chongqing', 2, 65], ['Fenghuang', 1, 60], ['Wulingyuan', 3, 65], ['Pechino', 4, 95]],
      treni: [['Chengdu–Chongqing, 150 ¥', 21], ['Chongqing–Fenghuang', 41], ['Fenghuang–Furong–Zhangjiajie', 13], ['Volo Zhangjiajie–Pechino', 110], ['Taxi per Furong e Wulingyuan', 20], ['Bus per Jinshanling', 45], ['Metro, taxi e aeroporti', 40]],
      ingressi: [['Panda e funivia sullo Yangtze', 11], ['Furong', 15], ['Parco di Zhangjiajie, 4 giorni', 33], ['Ascensore Bailong e funivie', 28], ['Muraglia, Città Proibita, templi', 31]],
      cibo: [['12 giorni a 22 €', 264]], altro: [['Assicurazione sanitaria ed eSIM', 55]]
    },
    extra: [['Monte Tianmen, se la funivia riapre', 40], ['Salta-coda per funivie e ascensore Bailong', 70], ['Lodge panoramico a Wulingyuan', 115], ['Crociera notturna e hotpot a Chongqing', 60], ['Driver privato per Jinshanling', 95]],
    capitoli: [
      { s: 'ctu', n: 1, dove: 'Vicino al monastero Wenshu', g: [
        ['Decollo da Malpensa', 'CA446 dal Terminal 1 alle 13:00, diretto su Chengdu. Notte a bordo.', 'Volo · 10h 40'],
        ['Tè, vicoli e hotpot', 'Si atterra alle 05:40. Colazione lenta, casa da tè Heming nel Parco del Popolo, vicoli di Kuanzhai e primo hotpot.', 'Ritmo lento, c’è il fuso']
      ] },
      { s: 'ckg', n: 2, dove: 'Jiefangbei, a piedi da Hongyadong', g: [
        ['Panda all’alba, neon la sera', 'Base dei Panda alle 7:30. Nel pomeriggio un’ora e un quarto di treno e si sbuca davanti alle luci di Hongyadong.', 'Treno · 1h 15'],
        ['Chongqing a strati', 'La monorotaia che entra nel palazzo a Liziba, le scale di Shibati, la funivia sullo Yangtze al tramonto e i caffè di Testbed 2.', 'Tante scale, scarpe comode']
      ] },
      { s: 'fhg', n: 1, dove: 'Camera sul fiume, a monte del ponte Hongqiao', g: [
        ['In treno fino alla Fenice', 'Circa quattro ore fra gallerie e montagne. A Fenghuang si arriva per vedere accendersi le lanterne sulle palafitte.', 'Treno · circa 4h']
      ] },
      { s: 'dyg', n: 3, dove: 'Wulingyuan, ingresso est del parco', g: [
        ['La Fenice all’alba, poi Furong', 'Il fiume senza nessuno, poi mezz’ora di treno e si scende a Furong, il borgo di legno costruito sopra una cascata. Nel pomeriggio altra mezz’ora fino a Zhangjiajie e trasferimento a Wulingyuan.', 'Treni · 2 volte 30 min'],
        ['Yuanjiajie e i pilastri sospesi', 'Dentro alle 7:30: ascensore Bailong nella roccia, il primo ponte sotto il cielo e il pilastro diventato celebre con Avatar.', 'Biglietto valido 4 giorni'],
        ['Monte Tianzi e la Frusta d’Oro', 'Le terrazze di Tianzi al mattino, poi giù nel Torrente della Frusta d’Oro, con i pilastri visti da sotto. È anche il giorno di riserva se il primo è tutto nebbia.', '10–12 km a piedi'],
        ['Yangjiajie e volo per Pechino', 'Il lato più silenzioso del parco, con lo stesso biglietto. Se il Tianmen avrà riaperto, lo scambio si fa qui: è sopra l’aeroporto. Volo diretto della sera.', 'Volo · 2h 35']
      ] },
      { s: 'pek', n: 4, dove: 'Hutong di Gulou, zona Dongcheng', g: [
        ['Hutong e Jingshan', 'Mattina senza sveglia, Tempio dei Lama, lago Houhai e tramonto sui tetti imperiali da Jingshan.', 'Giorno lento'],
        ['La Muraglia a Jinshanling', 'Il crinale fra torri Ming e boschi, partendo alle 7. La sera, anatra laccata.', '6–8 km a piedi'],
        ['Città Proibita', 'Ingresso al mattino, poi il 798 o una casa da tè. Con questa rotta non cade mai di lunedì, giorno di chiusura.', 'Prenotare 7 giorni prima'],
        ['Tempio del Cielo e ultima cena', 'Il Tempio del Cielo al mattino, il Palazzo d’Estate nel pomeriggio, poi Capital Airport.', 'In aeroporto per le 22:30'],
        ['A casa per colazione', 'CA949 decolla all’01:30 e atterra a Malpensa alle 06:30.', 'Volo · 11h']
      ] }
    ],
    lista: [
      ['Gennaio', 'Volo multitratta Air China, CA446 e CA949', 'Per Chengdu si parte lunedì, mercoledì, giovedì e sabato. Da Pechino si torna ogni giorno.'],
      ['Marzo', 'Hotel a Wulingyuan e camera sul fiume a Fenghuang', 'A Fenghuang state lontani dalla via dei bar.'],
      ['Aprile', 'Volo serale Zhangjiajie–Pechino', 'Controllate che sia diretto: su Trip.com molti fanno scalo.'],
      ['15 giorni prima', 'Treni Chengdu–Chongqing–Fenghuang–Furong–Zhangjiajie', 'Da Chongqing a Fenghuang cercate prima il diretto, poi con cambio a Zhangjiajie Ovest. A Furong chiedete al centro visitatori dove lasciare le valigie.'],
      ['7 giorni prima', 'Città Proibita e stato del Tianmen', 'Se la funivia dal centro è di nuovo aperta, prenotate la fascia oraria per l’ultimo giorno a Zhangjiajie.']
    ]
  },
  {
    id: 'yunnan', foto: 'ljg3', luogo: 'Il Drago di Giada, 5.596 m', nome: 'Sotto le Nuvole del Sud', cjk: '蜀滇藏', pregio: 'Montagna e aria fresca', acc: '#1B5D86', acc2: '#D5E6EF',
    giorni: 13, out: 'tfu', ret: 'tfu', stops: ['ctu', 'ljg', 'tlg', 'dig', 'dlu'], ritmo: 'Alpino', max: 3700,
    prezzo: '600–760 €', bigl: 'Andata e ritorno Air China su Chengdu, un biglietto semplice.',
    perche: 'Cortili Naxi, monasteri tibetani, laghi alpini e serate fresche, restando sotto i 1.800 euro. Dura 13 giorni perché il volo di ritorno da Chengdu non opera di venerdì: si perde un giorno di riempimento e si risparmia un giorno di ferie.',
    contro: 'Shangri-La è a 3.280 metri: tre notti a Lijiang servono anche ad acclimatarsi, e il salto di quota resta di quasi 900 metri. Il sentiero alto della Gola della Tigre nel 2026 è stato vietato: qui c’è la gola superiore, aperta.',
    tratte: [
      ['ctu', 'ljg', 'volo', 'circa 1h 25', 'Volo del mattino, circa 80 €'],
      ['ljg', 'tlg', 'auto', '1h 45', 'Con autista, valigie in macchina'],
      ['tlg', 'dig', 'auto', 'circa 2h', 'Stesso autista, si sale a 3.280 m'],
      ['dig', 'dlu', 'treno', '3h 15 – 4h', 'Cinque diretti al giorno, 130–150 ¥'],
      ['dlu', 'ctu', 'volo', 'circa 1h 30', 'Volo del pomeriggio, circa 100 €']
    ],
    basi: 4, alto: 'Si sale per gradi: tre notti a 2.400 metri prima di dormire a 3.280, e il primo giorno lassù è leggero.',
    conto: {
      volo: [['Milano–Chengdu, andata e ritorno', 680]],
      hotel: [['Chengdu', 2, 65], ['Shuhe', 3, 65], ['Shangri-La', 3, 65], ['Xizhou', 2, 70]],
      treni: [['Volo Chengdu–Lijiang', 80], ['Volo Dali–Chengdu', 100], ['Autista Lijiang–Gola–Shangri-La, metà', 63], ['Treno Shangri-La–Dali, 140 ¥', 20], ['Bus, bici elettriche, taxi', 55]],
      ingressi: [['Panda', 8], ['Drago di Giada e funivia ai pascoli', 30], ['Gola della Tigre', 6], ['Songzanlin e Pudacuo', 27], ['Cangshan e Tre Pagode', 21]],
      cibo: [['11 giorni a 21 €', 231]], altro: [['Assicurazione sanitaria ed eSIM', 55]]
    },
    extra: [['Cortile Naxi di charme a Shuhe', 90], ['Autista per villaggi tibetani e lago Napa', 85], ['Funivia e ossigeno al Drago di Giada', 45], ['Cena di funghi e tè Pu’er d’annata', 65]],
    capitoli: [
      { s: 'ctu', n: 2, dove: 'Vicino al monastero Wenshu', g: [
        ['Decollo da Malpensa', 'CA446 dal Terminal 1 alle 13:00, diretto su Chengdu. Notte a bordo.', 'Volo · 10h 40'],
        ['Parco del Popolo e case da tè', 'Si atterra alle 05:40. Colazione lenta, tè al gelsomino alla Heming e vicoli di Kuanzhai.', 'Ritmo lento, c’è il fuso'],
        ['Panda all’alba e Wenshu', 'Alla Base dei Panda per le 7:30. Pomeriggio fra monastero, spezie e cucina del Sichuan.', 'Sveglia presto']
      ] },
      { s: 'ljg', n: 3, dove: 'Shuhe o Baisha, non il centro', g: [
        ['Sull’altopiano', 'Un’ora e mezza di volo e si atterra a 2.400 metri, fra tetti di legno e la parete innevata.', 'Volo · 1h 25'],
        ['Baisha in bici elettrica', 'Villaggi Naxi, affreschi Ming e lago del Drago Nero. Sforzo leggero: è il giorno di acclimatazione.', 'Si dorme a 2.400 m'],
        ['I prati del Drago di Giada', 'Funivia ai pascoli degli yak e camminata in quota, poi si torna a dormire in basso. La stazione a 4.500 metri è facoltativa.', 'Si sale, si dorme basso']
      ] },
      { s: 'dig', n: 3, dove: 'Città vecchia di Dukezong', g: [
        ['Gola della Tigre e salita a Shangri-La', 'Le scale e le terrazze della gola superiore sopra le rapide dello Yangtze, poi due ore d’auto fino all’altopiano.', 'Auto · circa 4h in tutto'],
        ['Songzanlin e lago Napa', 'Il grande monastero tibetano al mattino, poi con calma i prati con gli yak attorno al lago.', 'Giorno leggero a 3.280 m'],
        ['I laghi di Pudacuo', 'Passerelle di legno fra foreste e rododendri, lungo il lago Shudu.', 'Fino a circa 3.700 m']
      ] },
      { s: 'dlu', n: 2, dove: 'Xizhou, sulla riva dell’Erhai', g: [
        ['Il treno dell’altopiano', 'Si scende fino al lago Erhai, a 1.980 metri. Tramonto fra le case bianche di Xizhou.', 'Treno · 3h 15 – 4h'],
        ['Lago in bici, Cangshan a piedi', 'La riva ovest in bici elettrica al mattino, poi il sentiero a mezza costa dei monti Cangshan: è la camminata panoramica del viaggio.', 'Trekking facile a 2.600 m'],
        ['Dali, Chengdu, Malpensa', 'Mattina al mercato di Xizhou, volo per Chengdu, ultima cena del Sichuan e di nuovo a Tianfu.', 'Volo · 1h 30'],
        ['A casa per colazione', 'CA445 decolla all’01:45 e atterra a Malpensa alle 06:55.', 'Volo · 11h 10']
      ] }
    ],
    lista: [
      ['Gennaio', 'Volo A/R Air China, CA446 e CA445', 'Opera lunedì, mercoledì, giovedì e sabato. Con il ritorno di sabato diventano 15 giorni.'],
      ['Marzo', 'Cortili a Shuhe, Dukezong e Xizhou', 'Le case tradizionali restaurate sono poche e bellissime.'],
      ['Aprile', 'Voli Chengdu–Lijiang e Dali–Chengdu', 'Scegliete voli da e per Tianfu, lo stesso aeroporto del diretto.'],
      ['Un mese prima', 'Stato del sentiero alto della Gola della Tigre', 'Se avrà riaperto ufficialmente, si può valutare al posto del Drago di Giada.'],
      ['15 giorni prima', 'Treno Shangri-La–Dali', 'Il più rapido impiega 3 ore e un quarto.']
    ]
  },
  {
    id: 'sichuan', foto: 'jzg2', luogo: 'Il Lago Lungo del Jiuzhaigou, 3.100 m', nome: 'I Laghi del Cielo', cjk: '蜀九峨渝', pregio: 'Laghi e templi, il conto più basso', acc: '#0E6A74', acc2: '#CFE9E6',
    giorni: 13, out: 'tfu', ret: 'tfu', stops: ['ctu', 'jzg', 'eme', 'ckg'], ritmo: 'Pieno', max: 3576,
    prezzo: '600–760 €', bigl: 'Andata e ritorno Air China su Chengdu, un biglietto semplice e nessun volo interno.',
    perche: 'Una sola regione, tutta in treno: panda, i laghi turchesi del Jiuzhaigou, le vasche di Huanglong, un’alba sull’Emei, il Buddha di Leshan e i neon di Chongqing. Niente voli interni e città economiche: è la rotta che costa meno.',
    contro: 'Non si vedono Muraglia e Pechino. Il giorno di Huanglong è lungo e arriva a 3.576 metri: si sale piano e si torna a dormire in basso. Sull’Emei la nebbia è frequente e la funivia grande della vetta è in rifacimento fino al 2027: resta quella piccola, con posti contati.',
    tratte: [
      ['ctu', 'jzg', 'treno', 'circa 2h, poi 2h di bus', 'Fino a Huanglongjiuzhai, 135 ¥, poi 51 ¥'],
      ['jzg', 'ctu', 'treno', 'circa 2h', 'Dopo Huanglong; ultimo treno verso le 21:30'],
      ['ctu', 'eme', 'treno', 'circa 1h 10', 'Oltre 50 treni al giorno, 41–65 ¥'],
      ['eme', 'ckg', 'treno', '2–3h', 'Da Leshan: pochi diretti, altrimenti via Chengdu'],
      ['ckg', 'ctu', 'treno', '1h 15', 'Poi metro per l’aeroporto di Tianfu']
    ],
    basi: 6, alto: 'Due notti a 2.000 metri al Jiuzhaigou e una a 2.430 sull’Emei. Huanglong tocca i 3.576, ma solo per qualche ora.',
    conto: {
      volo: [['Milano–Chengdu, andata e ritorno', 680]],
      hotel: [['Chengdu', 3, 65], ['Jiuzhaigou', 2, 65], ['Emei, in quota', 1, 85], ['Leshan', 1, 55], ['Chongqing', 3, 65]],
      treni: [['Chengdu–Jiuzhaigou, treno e bus', 26], ['Jiuzhaigou–Huanglong–Chengdu', 29], ['Chengdu–Emei–Leshan', 11], ['Leshan–Chongqing', 27], ['Dazu in giornata', 11], ['Chongqing–Chengdu, 150 ¥', 21], ['Metro, taxi e aeroporti', 40]],
      ingressi: [['Panda', 8], ['Jiuzhaigou con navetta, 280 ¥', 39], ['Huanglong e funivia, tariffa di giugno', 38], ['Emei con bus e funivia', 52], ['Leshan e Dazu', 31], ['Funivia sullo Yangtze', 3]],
      cibo: [['11 giorni a 21 €', 231]], altro: [['Assicurazione sanitaria ed eSIM', 55]]
    },
    extra: [['Auto privata Jiuzhaigou–Huanglong–stazione', 45], ['Opera del Sichuan e cena a Chengdu', 45], ['Crociera notturna a Chongqing', 25], ['Hotel sulla vetta dell’Emei', 50]],
    capitoli: [
      { s: 'ctu', n: 2, dove: 'Vicino al monastero Wenshu', g: [
        ['Decollo da Malpensa', 'CA446 dal Terminal 1 alle 13:00, diretto su Chengdu. Notte a bordo.', 'Volo · 10h 40'],
        ['Case da tè e vicoli', 'Si atterra alle 05:40. Colazione lenta, tè al gelsomino alla Heming nel Parco del Popolo, vicoli di Kuanzhai e primo hotpot.', 'Ritmo lento, c’è il fuso'],
        ['Panda all’alba e Wenshu', 'Alla Base dei Panda per le 7:30, quando mangiano e fa fresco. Pomeriggio fra monastero e spezie.', 'Sveglia presto']
      ] },
      { s: 'jzg', n: 2, dove: 'Zhangzha, a piedi dall’ingresso del parco', g: [
        ['In treno verso l’altopiano', 'Due ore di gallerie e viadotti, poi due di bus fra i villaggi tibetani. Pomeriggio leggero: si è saliti a 2.000 metri.', 'Treno 2h · bus 2h'],
        ['La valle dei nove villaggi', 'Dentro all’apertura: su in navetta fino al Lago Lungo, a 3.100 metri, poi in discesa a piedi fra lo Stagno dei Cinque Colori, le cascate Nuorilang e i laghi a gradini di Shuzheng.', '8–12 km, in discesa']
      ] },
      { s: 'ctu', n: 1, dove: 'Vicino alla stazione Est o al Wenshu', tit: 'Huanglong', cjk: '黄龙', f: ['hlg', 'hlg2'], d: 'Il Drago Giallo: tre chilometri e mezzo di vasche di travertino, dal bianco al turchese, che scendono da un tempio a 3.576 metri. È sulla via del ritorno, prima di dormire a Chengdu.', c: 'Pranzo al sacco lassù, dan dan noodles la sera in città.', g: [
        ['Le vasche del Drago Giallo', 'Bus alle 7:40 per Huanglong. Si sale in funivia e si scende a piedi lungo le vasche, poi 50 minuti di navetta fino alla stazione e treno della sera per Chengdu.', 'Fino a 3.576 m, giorno lungo']
      ] },
      { s: 'eme', n: 2, q: [2430, 360], dove: 'Una notte a Leidongping, una a Leshan', g: [
        ['Salita al Monte Emei', 'Un’ora di treno, poi il bus sale fra boschi e monasteri fino a 2.430 metri. Tempio Wannian lungo la via, cena semplice e a letto presto.', 'Si dorme in quota'],
        ['Alba sulla Cima d’Oro, poi Leshan', 'In vetta per le sei, davanti al Buddha dorato e, con un po’ di fortuna, al mare di nuvole. Pomeriggio in discesa e venti minuti di treno per Leshan.', 'Vetta a 3.077 m']
      ] },
      { s: 'ckg', n: 3, dove: 'Jiefangbei, a piedi da Hongyadong', g: [
        ['Il Buddha di Leshan, poi Chongqing', 'All’apertura ai piedi del Buddha di 71 metri, scavato nella roccia dove si incontrano tre fiumi. Pomeriggio in treno e sera davanti alle luci di Hongyadong.', 'Treno · 2–3h'],
        ['Chongqing a strati', 'La monorotaia che entra nel palazzo a Liziba, le scale di Shibati, la funivia sullo Yangtze al tramonto e i caffè di Testbed 2.', 'Tante scale, scarpe comode'],
        ['Le grotte di Dazu', 'Bus turistico al mattino per Baodingshan: mille anni di storie buddhiste scolpite e dipinte in una gola, patrimonio UNESCO.', 'Bus · giornata intera'],
        ['Ultima sera a Chengdu', 'Mattina libera fra i vicoli, un’ora e un quarto di treno, ultima cena del Sichuan e metro per Tianfu.', 'In aeroporto per le 22:45'],
        ['A casa per colazione', 'CA445 decolla all’01:45 e atterra a Malpensa alle 06:55.', 'Volo · 11h 10']
      ] }
    ],
    lista: [
      ['Gennaio', 'Volo A/R Air China, CA446 e CA445', 'Opera lunedì, mercoledì, giovedì e sabato: con 13 giorni i conti tornano sempre.'],
      ['Marzo', 'Camera a Leidongping, sull’Emei', 'Poche stanze: con la cancellazione gratuita potete decidere sul meteo.'],
      ['15 giorni prima', 'Treni per Huanglongjiuzhai, Emei e Chongqing', 'Per il ritorno da Huanglong prendete un treno dopo le 18.'],
      ['7 giorni prima', 'Jiuzhaigou, Huanglong, Emei e panda', 'Tutti con posti contati e passaporto. Huanglong costa 60 ¥ fino al 31 maggio, 170 dal 1° giugno.'],
      ['Il giorno prima', 'Bus Jiuzhaigou–Huanglong', 'Ce n’è uno al mattino presto: confermate l’orario in hotel e chiedete del deposito valigie.']
    ]
  },
  {
    id: 'acque', foto: 'kwl2', luogo: 'Il fiume Li a Xingping', nome: 'Carso, Terrazze e Giardini', cjk: '桂杭徽沪', pregio: 'La più poetica', acc: '#3D4A57', acc2: '#DEE4E4',
    giorni: 13, out: 'pvg-mu', ret: 'pvg-mu', stops: ['kwl', 'hgh', 'hsn', 'pvg'], ritmo: 'Vario', max: 1860,
    prezzo: '600–760 €', bigl: 'Andata e ritorno China Eastern su Shanghai: si vola tutti i giorni.',
    perche: 'La Cina dei dipinti a inchiostro: i coni di calcare di Yangshuo, le terrazze di Longji piene d’acqua, il Lago dell’Ovest, l’alba sul Monte Giallo e i giardini di Suzhou. Si comincia da Guilin, così la parte più piovosa cade il prima possibile.',
    contro: 'È la più bagnata: a Guilin fra fine maggio e giugno piove circa un giorno su due. Dà il meglio partendo a metà maggio. Il primo giorno è lungo, perché dopo l’intercontinentale c’è subito un volo interno.',
    tratte: [
      ['pvg', 'kwl', 'volo', 'circa 2h 55', 'Da Pudong alle 11:40, circa 85 €'],
      ['kwl', 'hgh', 'volo', 'circa 1h 55', 'Diretto dopo pranzo, circa 80 €'],
      ['hgh', 'hsn', 'treno', 'circa 1h 30', 'Per Huangshan Nord, 105–120 ¥'],
      ['hsn', 'pvg', 'treno', '2h 20 – 3h', 'Per Shanghai Hongqiao, circa 200 ¥']
    ],
    basi: 6, alto: 'Una notte a 800 metri fra le terrazze e una sola in alto, sulla vetta di Huangshan. Portate una giacca: l’alba è fredda.',
    conto: {
      volo: [['Milano–Shanghai, andata e ritorno', 680]],
      hotel: [['Yangshuo', 3, 65], ['Longji', 1, 75], ['Hangzhou', 2, 80], ['Hongcun', 1, 65], ['Vetta di Huangshan', 1, 190], ['Shanghai', 2, 100]],
      treni: [['Volo Shanghai–Guilin', 85], ['Volo Guilin–Hangzhou', 80], ['Hangzhou–Huangshan–Shanghai', 44], ['Bus e auto fra Yangshuo e Longji', 37], ['Bus di Hongcun e Suzhou', 26], ['Bici, metro, taxi', 45]],
      ingressi: [['Zattera sullo Yulong e fiume Li', 40], ['Terrazze di Longji', 11], ['Hangzhou, barca e templi', 19], ['Hongcun', 13], ['Huangshan con funivie e bus', 57], ['Suzhou e Giardino Yu', 20]],
      cibo: [['11 giorni a 23 €', 253]], altro: [['Assicurazione sanitaria ed eSIM', 55]]
    },
    extra: [['Zattera privata sullo Yulong', 40], ['Boutique hotel fra i picchi a Yangshuo', 115], ['Lingyin e lezione di tè a Longjing', 45], ['Salita alla Shanghai Tower', 25]],
    capitoli: [
      { s: 'kwl', n: 4, q: [150, 150, 150, 800], dove: 'Tre notti nella valle dello Yulong, una a Ping’an fra le terrazze', g: [
        ['Decollo da Malpensa', 'MU244 dal Terminal 1 alle 13:10, diretto su Shanghai. Notte a bordo.', 'Volo · 11h 15'],
        ['Subito fra i coni', 'Si atterra alle 06:25, colazione in aeroporto e volo delle 11:40 per Guilin. Un’ora e mezza di strada e la sera si è in un cortile fra le risaie.', 'Volo · 2h 55'],
        ['Zattera sullo Yulong', 'La discesa in zattera di bambù e il pomeriggio in bici fra ponti e risaie.', '25 km in bici elettrica'],
        ['Xingping e il fiume Li', 'L’alba dalla collina di Xianggong se il cielo è pulito, poi il panorama della banconota da 20 yuan. È anche il giorno di riserva per la pioggia.', 'Flessibile'],
        ['Le terrazze di Longji', 'Verso nord, fino ai villaggi Zhuang e Yao. A maggio e giugno le risaie sono allagate: al tramonto sembrano scale di vetro.', 'Bus · circa 4h']
      ] },
      { s: 'hgh', n: 2, dove: 'Riva ovest del lago', g: [
        ['Alba sulle terrazze, sera sul lago', 'Colazione con vista, discesa all’aeroporto di Guilin e volo dopo pranzo per Hangzhou. Passeggiata sulla diga Su al crepuscolo.', 'Volo · 1h 55'],
        ['Il Lago dell’Ovest', 'Barca a remi all’alba, il tempio Lingyin nel bosco e le colline del tè Longjing in bicicletta.', 'Giorno lento']
      ] },
      { s: 'hsn', n: 2, q: [320, 1700], dove: 'Una notte a Hongcun, una in vetta', g: [
        ['Il villaggio sull’acqua', 'Un’ora e mezza di treno e pomeriggio a Hongcun, fra lo Stagno della Luna e le case bianche dell’Anhui.', 'Treno · 1h 30'],
        ['Salita al Monte Giallo', 'Funivia con uno zaino leggero, sentieri fra pini e granito, tramonto e notte in vetta.', 'Si dorme a 1.700 m']
      ] },
      { s: 'pvg', n: 2, dove: 'Ex Concessione Francese, Xuhui', g: [
        ['Alba sulle nuvole, sera sul Bund', 'L’alba dalla vetta poco dopo le cinque, poi si scende e si va in treno a Shanghai. Pudong si accende al crepuscolo.', 'Treno · 2h 20 – 3h'],
        ['Giardini e canali di Suzhou', 'Mezz’ora di treno: il Giardino del Maestro delle Reti e i vicoli sull’acqua di Pingjiang Road.', 'Treno · 25–35 min'],
        ['Platani, Giardino Yu, ultima cena', 'Giorno lento nella Concessione Francese e tè alla Huxinting. Dopo cena il Maglev per Pudong.', 'In aeroporto per le 22:45'],
        ['A casa per colazione', 'MU243 decolla all’01:45 e atterra a Malpensa alle 08:00.', 'Volo · 12h 15']
      ] }
    ],
    lista: [
      ['Gennaio', 'Volo A/R China Eastern, MU244 e MU243', 'Provate anche Milano–Guilin con scalo a Pudong: un biglietto solo protegge la coincidenza.'],
      ['Febbraio', 'Hotel in vetta a Huangshan', 'Le stanze in cima sono poche, e sono la notte più cara del viaggio.'],
      ['Marzo', 'Voli Shanghai–Guilin e Guilin–Hangzhou', 'Il primo deve partire da Pudong, non prima delle 11.'],
      ['15 giorni prima', 'Treni Hangzhou–Huangshan–Shanghai', 'Per Huangshan scegliete la stazione Nord.']
    ]
  }
];

/* Tour di gruppo letti il 25 dicembre 2026. t = stima a testa con volo, cassa comune, voli interni e pasti (270 euro se esclusi, 700 per il volo se escluso). */
const GRUPPI = [
  { chi: 'SiVola', n: 'Cina Ancient Town', u: 'https://www.sivola.it/viaggi/cina-ancient-town', d: '14 giorni: Chengdu, Emei, Chongqing, Fenghuang, Furong, Zhangjiajie, Pechino', p: '3.390 €, volo incluso, pasti esclusi', t: 3660, r: 'avatar' },
  { chi: 'SiVola', n: 'Cina zaino in spalla', u: 'https://www.sivola.it/viaggi/cina', d: '14 giorni: Pechino, Xi’an, Chengdu, Leshan, Guilin, Shanghai', p: '3.390 €, volo incluso, pasti esclusi', t: 3660, r: 'classica' },
  { chi: 'WeRoad', n: 'Cina 360°', u: 'https://www.weroad.it/viaggi/viaggio-di-gruppo-cina-360', d: '12 giorni: Pechino, Pingyao, Xi’an, Chengdu, Chongqing, Furong, Zhangjiajie, Shanghai', p: 'da 2.049 €, più cassa di circa 350 €; volo e pasti esclusi', t: 3370, r: 'avatar' },
  { chi: 'Avventure nel Mondo', n: 'Cina', u: 'https://www.viaggiavventurenelmondo.it/viaggi/4150', d: '16 giorni, il giro classico', p: '1.690 €, più cassa 1.150 €, voli interni 400 € e supplemento fino a 155 €', t: 3395, r: 'classica' },
  { chi: 'Avventure nel Mondo', n: 'Cina Yunnan', u: 'https://www.viaggiavventurenelmondo.it/viaggi/4380', d: '18 giorni fra Yunnan e altopiano', p: '1.795 €, più cassa 1.140 €, voli interni 205 € e supplemento fino a 155 €', t: 3295, r: 'yunnan' }
];

const KIT = [
  ['证', 'Niente visto', 'Con il passaporto ordinario si entra senza visto fino a 30 giorni, misura valida fino al 31 dicembre 2028. Compilate online la carta d’arrivo, con l’indirizzo del primo hotel.'],
  ['付', 'Alipay e WeChat Pay', 'Si paga tutto con il QR code. Installate le app, verificate il passaporto e collegate la carta prima di partire. Sotto i 200 yuan non ci sono commissioni.'],
  ['网', 'eSIM internazionale', 'Una eSIM di roaming fa passare il traffico fuori dalla Cina, quindi WhatsApp, Gmail e Google funzionano. Sul Wi-Fi degli hotel invece no.'],
  ['车', 'Il passaporto è il biglietto', 'I treni si comprano da 15 giorni prima. Ai varchi si passa con il passaporto. Arrivate 40 minuti prima, ci sono i controlli come in aeroporto.'],
  ['图', 'Mappe e taxi', 'Google Maps in Cina è impreciso. Usate Apple Maps o Amap in inglese e chiamate il taxi con DiDi, già dentro Alipay.'],
  ['票', 'Biglietti nominativi', 'Città Proibita, panda e parchi si prenotano con il numero di passaporto. Per la Città Proibita la vendita apre alle 14:00 italiane di sette giorni prima.']
];

const CAMBIO = 7.15; /* yuan per euro, 25 dicembre 2026 */
const STILI = [
  { n: 'Essenziale', hotel: .68, cibo: .72, treni: 1 },
  { n: 'Comodo', hotel: 1, cibo: 1, treni: 1 },
  { n: 'Charme', hotel: 1.65, cibo: 1.48, treni: 1.35 }
];
const VOCI = [['volo', 'Voli da Malpensa'], ['hotel', 'Hotel, metà doppia'], ['cibo', 'Mangiare e tè'], ['treni', 'Treni e voli interni'], ['ingressi', 'Ingressi e funivie'], ['altro', 'Assicurazione ed eSIM']];
/* conto: hotel = [dove, notti, euro a camera doppia]; le altre voci = [cosa, euro a testa] */
for (const r of ROTTE) r.costi = Object.fromEntries(VOCI.map(([k]) => [k, r.conto[k].reduce((a, x) => a + (k === 'hotel' ? x[1] * x[2] / 2 : x[1]), 0)]));
const TETTO = 2000, BASSO = 1800;

/* Dalla finestra scelta alle date vere: si parte il primo giorno utile in cui quel volo opera. */
const GG = 864e5;
const utc = s => new Date(s + 'T00:00:00Z');
const dow = d => (d.getUTCDay() + 6) % 7;
function viaggio(r, w) {
  const vo = VOLI.find(v => v.id === r.out), vr = VOLI.find(v => v.id === r.ret);
  let i = 0;
  const s = () => new Date(+utc(w.start) + i * GG), e = () => new Date(+s() + (r.giorni - 1) * GG);
  while (i < 7 && !(vo.g[dow(s())] && vr.g[dow(e())])) i++;
  let ferie = 0;
  for (let t = +s(); t <= +e(); t += GG) {
    const d = new Date(t);
    if (dow(d) < 5 && !(d.getUTCMonth() === 5 && d.getUTCDate() === 2)) ferie++;
  }
  return { vo, vr, start: s(), end: e(), ferie, slitta: i, ok: i < 7 };
}
const notti = r => r.capitoli.reduce((o, c) => (o[c.s] = (o[c.s] || 0) + c.n, o), {});
function pioggia(r, w) {
  const n = notti(r); let a = 0, b = 0;
  for (const k in n) { a += CLIMA[k][w.id][2] * n[k]; b += n[k]; }
  return a / b;
}
