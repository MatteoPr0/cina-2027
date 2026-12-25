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
  hkg: { t: 'Victoria Harbour al crepuscolo', a: 'Komod Ayal', d: 'Pexels', u: 'https://www.pexels.com/photo/18093534/', w: 1920, h: 1080 },
  hkg2: { t: 'I battelli nel porto di Hong Kong', a: 'Ana Benet', d: 'Pexels', u: 'https://www.pexels.com/photo/8243387/', w: 1920, h: 1321 },
  hkg3: { t: 'Neon a Hong Kong', a: 'lf.Franciz', d: 'Unsplash', u: 'https://unsplash.com/photos/wIZpOCdTb8I', w: 1300, h: 1949 }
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
  pvg: { f: ['pvg', 'pvg2'], n: 'Shanghai', h: '上海', q: 4, d: 'Platani e ville Art Déco nella Concessione Francese, le torri di Pudong accese al crepuscolo.', c: 'Xiaolongbao al granchio da Jia Jia Tang Bao e cena vista Huangpu.' },
  dyg: { f: ['dyg', 'dyg2', 'dyg3'], n: 'Zhangjiajie', h: '张家界', q: 330, d: 'Tremila pilastri di quarzite che escono dalle nuvole, e la porta naturale del Monte Tianmen.', c: 'Sanxiaguo, lo stufato Tujia in pentola di ferro, e pesce di fiume piccante.' },
  fhg: { f: ['fhg', 'fhg2'], n: 'Fenghuang', h: '凤凰', q: 350, d: 'La città della Fenice: palafitte di legno sul fiume Tuojiang, magiche all’alba prima dei gruppi.', c: 'Anatra in stile Miao e caramelle allo zenzero tirate a mano.' },
  ckg: { f: ['ckg', 'ckg2'], n: 'Chongqing', h: '重庆', q: 250, d: 'Una metropoli a strati sopra due fiumi: piazze al 22° piano, monorotaia dentro un palazzo, funivia sullo Yangtze.', c: 'Xiaomian a colazione e hotpot a nove scomparti la sera.' },
  ljg: { f: ['ljg', 'ljg2', 'ljg3'], n: 'Lijiang', h: '丽江', q: 2400, d: 'Canali d’acqua di ghiacciaio e cortili Naxi a Shuhe, più quieta del centro, sotto i 5.596 m del Drago di Giada.', c: 'Hotpot di funghi selvatici e formaggio rubing alla piastra.' },
  tlg: { f: ['tlg', 'tlg2'], n: 'Gola della Tigre', h: '虎跳峡', q: 1900, d: 'Lo Yangtze stretto fra due pareti di tremila metri. Si visita la gola superiore: il sentiero alto oggi è chiuso.', c: 'Pranzo semplice a Qiaotou, prima di salire a Shangri-La.' },
  dig: { f: ['dig', 'tlg2', 'dig2'], n: 'Shangri-La', h: '香格里拉', q: 3280, d: 'Il bordo dell’altopiano tibetano: il monastero di Songzanlin, ruote di preghiera, rododendri in fiore.', c: 'Hotpot di yak, focaccia d’orzo e tè al burro.' },
  dlu: { f: ['dlu', 'dlu2'], n: 'Dali', h: '大理', q: 1980, d: 'Il lago Erhai in bici elettrica, i borghi Bai imbiancati a calce e i monti Cangshan alle spalle.', c: 'Pesce del lago con prugne acide e rushan alla rosa.' },
  hsn: { f: ['hsn', 'hsn2'], n: 'Huangshan', h: '黄山', q: 1700, d: 'Il Monte Giallo di mille anni di pittura. Si dorme in vetta per vedere l’alba sopra le nuvole.', c: 'Pesce mandarino dell’Anhui e tè verde Maofeng.' },
  hgh: { f: ['hgh', 'hgh2'], n: 'Hangzhou', h: '杭州', q: 10, d: 'Il Lago dell’Ovest: ponti ad arco, salici, pagode e barche a remi. Il giardino di tutta la poesia cinese.', c: 'Maiale dongpo, gamberi al tè Longjing.' },
  kwl: { f: ['kwl', 'kwl2', 'kwl3'], n: 'Yangshuo', h: '阳朔', q: 150, d: 'Coni di calcare che spuntano dalle risaie, zattere di bambù sullo Yulong, chilometri in bici elettrica.', c: 'Guilin mifen e pesce alla birra.' },
  hkg: { f: ['hkg', 'hkg2', 'hkg3'], n: 'Hong Kong', h: '香港', q: 20, d: 'Star Ferry al tramonto, tram a due piani, il Peak e i sentieri sull’oceano a mezz’ora dai grattacieli.', c: 'Dim sum nei cestini di bambù e oca arrosto.' }
};

const ROTTE = [
  {
    id: 'classica', foto: 'muro2', luogo: 'La Muraglia a Jinshanling', nome: 'L’Impero e il Futuro', cjk: '京川沪', pregio: 'La prima volta ideale', acc: '#A62F22', acc2: '#F3DCD2',
    giorni: 14, out: 'pek', ret: 'pvg-ca', stops: ['pek', 'xiy', 'ctu', 'pvg'], ritmo: 'Equilibrato', max: 680,
    prezzo: '620–780 €', bigl: 'Un solo biglietto Air China multitratta: Milano–Pechino e Shanghai–Milano.',
    perche: 'Muraglia, Esercito di Terracotta, panda e Shanghai con quattro basi soltanto. I voli partono tutti i giorni, quindi funziona in qualsiasi finestra, ed è la rotta con meno pioggia.',
    contro: 'È il giro più battuto: Città Proibita, panda e Terracotta vogliono la sveglia presto e la prenotazione con il passaporto. A Pechino a fine maggio si toccano i 32 gradi.',
    tratte: [
      ['pek', 'xiy', 'treno', '4h 10–20', 'Treni G da Pechino Ovest, 587 ¥'],
      ['xiy', 'ctu', 'treno', '3h 30', 'Attraverso i monti Qinling, 263 ¥'],
      ['ctu', 'pvg', 'volo', 'circa 2h 45', 'Volo del mattino, circa 95 €']
    ],
    costi: { volo: 700, hotel: 490, treni: 240, cibo: 300, ingressi: 170 },
    extra: [['Driver privato per Jinshanling all’alba', 95], ['Prima classe sui treni veloci', 75], ['Cena d’anatra e casa da tè privata', 85], ['Camera fino a sera l’ultimo giorno', 55]],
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
        ['Pudong, Giardino Yu e museo', 'La vista dalla Shanghai Tower, il tè alla Huxinting e i bronzi del nuovo Museo di Shanghai Est.', 'Giornata in città'],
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
    prezzo: '620–780 €', bigl: 'Un solo biglietto Air China multitratta: Milano–Chengdu e Pechino–Milano.',
    perche: 'Panda, la metropoli verticale di Chongqing, le palafitte di Fenghuang, i pilastri di Zhangjiajie e la Muraglia. Si attraversa la Cina in treno, sempre in avanti, con un solo volo interno.',
    contro: 'È la rotta con più spostamenti e cinque basi. In Hunan e a Chongqing mettete in conto pioggia un giorno su tre: è la stessa umidità che crea il mare di nuvole.',
    tratte: [
      ['ctu', 'ckg', 'treno', '1h 15', 'Treni G per Chongqing Ovest, 125 ¥'],
      ['ckg', 'fhg', 'treno', 'circa 4h', 'Via Zhangjiajie, a volte con un cambio'],
      ['fhg', 'dyg', 'treno', 'circa 1h', 'Linea Huaihua–Jishou–Zhangjiajie'],
      ['dyg', 'pek', 'volo', 'circa 2h 35', 'Diretto della sera, circa 110 €']
    ],
    costi: { volo: 700, hotel: 460, treni: 230, cibo: 270, ingressi: 230 },
    extra: [['Salta-coda per funivie e ascensore Bailong', 70], ['Lodge panoramico a Wulingyuan', 115], ['Crociera notturna e hotpot a Chongqing', 60], ['Driver privato per Jinshanling', 95]],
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
        ['Alba sul fiume, poi verso i pilastri', 'Fenghuang all’alba, senza nessuno. Un’ora di treno, trasferimento a Wulingyuan e passeggiata nel Torrente della Frusta d’Oro.', 'Treno · 1h'],
        ['Yuanjiajie e i pilastri sospesi', 'Dentro alle 7:30: ascensore Bailong nella roccia, il primo ponte sotto il cielo e il pilastro diventato celebre con Avatar.', 'Biglietto valido 4 giorni'],
        ['Tianzi e Yangjiajie', 'Le terrazze di Tianzi al mattino, poi Yangjiajie, la parte più silenziosa. È anche il giorno di riserva se il primo è tutto nebbia.', '10–12 km a piedi'],
        ['Monte Tianmen e volo per Pechino', 'Sette chilometri di funivia dal centro città fino alla Porta del Cielo. L’aeroporto è lì sotto: volo diretto della sera.', 'Volo · 2h 35']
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
      ['15 giorni prima', 'Treni Chengdu–Chongqing–Fenghuang–Zhangjiajie', 'Da Chongqing a Fenghuang cercate prima il diretto, poi con cambio a Zhangjiajie Ovest.'],
      ['7 giorni prima', 'Città Proibita e fascia oraria del Tianmen', 'Per il Tianmen scegliete la salita in funivia dal centro.']
    ]
  },
  {
    id: 'yunnan', foto: 'ljg3', luogo: 'Il Drago di Giada, 5.596 m', nome: 'Sotto le Nuvole del Sud', cjk: '蜀滇藏', pregio: 'Montagna e aria fresca', acc: '#1B5D86', acc2: '#D5E6EF',
    giorni: 13, out: 'tfu', ret: 'tfu', stops: ['ctu', 'ljg', 'tlg', 'dig', 'dlu'], ritmo: 'Alpino', max: 3700,
    prezzo: '590–740 €', bigl: 'Andata e ritorno Air China su Chengdu, il biglietto più semplice dei quattro.',
    perche: 'Cortili Naxi, monasteri tibetani, laghi alpini e serate fresche. Dura 13 giorni perché il volo di ritorno da Chengdu non opera di venerdì: si perde un giorno di riempimento e si risparmia un giorno di ferie.',
    contro: 'Shangri-La è a 3.280 metri: tre notti a Lijiang servono anche ad acclimatarsi, e il salto di quota resta di quasi 900 metri. Il sentiero alto della Gola della Tigre nel 2026 è stato vietato: qui c’è la gola superiore, aperta.',
    tratte: [
      ['ctu', 'ljg', 'volo', 'circa 1h 25', 'Volo del mattino, circa 80 €'],
      ['ljg', 'tlg', 'auto', '1h 45', 'Con autista, valigie in macchina'],
      ['tlg', 'dig', 'auto', 'circa 2h', 'Stesso autista, si sale a 3.280 m'],
      ['dig', 'dlu', 'treno', '3h 15 – 4h', 'Cinque diretti al giorno, 130–150 ¥'],
      ['dlu', 'ctu', 'volo', 'circa 1h 30', 'Volo del pomeriggio, circa 100 €']
    ],
    costi: { volo: 650, hotel: 400, treni: 250, cibo: 235, ingressi: 150 },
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
    id: 'acque', foto: 'kwl2', luogo: 'Il fiume Li a Xingping', nome: 'Carso, Giardini e Fiumi', cjk: '沪徽桂港', pregio: 'La più poetica', acc: '#3D4A57', acc2: '#DEE4E4',
    giorni: 14, out: 'pvg-mu', ret: 'hkg', stops: ['pvg', 'hsn', 'hgh', 'kwl', 'hkg'], ritmo: 'Vario', max: 1860,
    prezzo: '750–950 €', bigl: 'Due compagnie diverse, quindi due biglietti di sola andata: confrontate il prezzo prima di innamorarvene.',
    perche: 'La Cina dei dipinti a inchiostro: i giardini di Suzhou, l’alba sopra le nuvole del Monte Giallo, il Lago dell’Ovest, i coni di calcare di Yangshuo e il porto di Hong Kong per finire.',
    contro: 'È la più bagnata. A Yangshuo fra fine maggio e giugno piove più di un giorno su due: se la scegliete, partite a metà maggio, o tenetela per un autunno.',
    tratte: [
      ['pvg', 'hsn', 'treno', '2h 20 – 3h', 'Per Huangshan Nord, circa 200 ¥'],
      ['hsn', 'hgh', 'treno', 'circa 1h 30', 'Per Hangzhou Ovest o Est, 105–120 ¥'],
      ['hgh', 'kwl', 'volo', 'circa 2h 25', 'Hangzhou–Guilin, poi un’ora d’auto'],
      ['kwl', 'hkg', 'treno', '3h 15', 'Tre diretti al giorno da Guilin Ovest, circa 440 ¥']
    ],
    costi: { volo: 850, hotel: 550, treni: 240, cibo: 320, ingressi: 180 },
    extra: [['Hotel in vetta a Huangshan', 140], ['Zattera privata sullo Yulong e bici', 60], ['Boutique hotel fra i picchi a Yangshuo', 115], ['Cena su un rooftop a Hong Kong', 100]],
    capitoli: [
      { s: 'pvg', n: 2, dove: 'Ex Concessione Francese, Xuhui', g: [
        ['Decollo da Malpensa', 'MU244 dal Terminal 1 alle 13:10, diretto su Shanghai. Notte a bordo.', 'Volo · 11h 15'],
        ['Platani e Bund', 'Si atterra alle 06:25. Concessione Francese con calma e Pudong che si accende al crepuscolo.', 'Ritmo lento, c’è il fuso'],
        ['Giardini e canali di Suzhou', 'Mezz’ora di treno: il Giardino del Maestro delle Reti e i vicoli sull’acqua di Pingjiang Road.', 'Treno · 25–35 min']
      ] },
      { s: 'hsn', n: 2, dove: 'Una notte a Hongcun, una in vetta', g: [
        ['Il villaggio sull’acqua', 'Treno per Huangshan e pomeriggio a Hongcun, fra lo Stagno della Luna e le case bianche dell’Anhui.', 'Treno · 2h 30'],
        ['Salita al Monte Giallo', 'Funivia con uno zaino leggero, sentieri fra pini e granito, tramonto e notte in vetta.', 'Si dorme a 1.700 m']
      ] },
      { s: 'hgh', n: 1, dove: 'Riva ovest del lago', g: [
        ['Alba sulle nuvole, sera sul lago', 'L’alba dalla vetta poco dopo le cinque, poi si scende e in un’ora e mezza di treno si è sul Lago dell’Ovest.', 'Treno · 1h 30']
      ] },
      { s: 'kwl', n: 3, dove: 'Valle dello Yulong, fuori da West Street', g: [
        ['Barca a remi e volo per Guilin', 'Mattina sul lago e fra le colline del tè Longjing. Nel pomeriggio volo per Guilin e un’ora d’auto fino a Yangshuo.', 'Volo · 2h 25'],
        ['Zattera sullo Yulong', 'La discesa in zattera di bambù e il pomeriggio in bici fra ponti e risaie.', '25 km in bici elettrica'],
        ['Xingping e il fiume Li', 'L’alba dalla collina di Xianggong se il cielo è pulito, poi il panorama della banconota da 20 yuan. È anche il giorno di riserva per la pioggia.', 'Flessibile']
      ] },
      { s: 'hkg', n: 3, dove: 'Sheung Wan o Wan Chai', g: [
        ['Treno per Hong Kong', 'Da Guilin Ovest a West Kowloon, dogana in stazione. La sera lo Star Ferry.', 'Treno · 3h 15'],
        ['Il Peak e Sheung Wan', 'Anello panoramico sul Peak, tram a due piani, templi e botteghe di Hollywood Road.', 'Hong Kong Island'],
        ['Dragon’s Back o Lamma', 'Il crinale sull’oceano, oppure l’isola senza auto e la cena di pesce.', '8 km a piedi'],
        ['Ultimo dim sum', 'Giornata libera, tramonto sul porto e Airport Express.', 'In aeroporto per le 22:00'],
        ['A casa per colazione', 'CX233 decolla alle 00:50 e atterra a Malpensa alle 07:55.', 'Volo · 13h 05']
      ] }
    ],
    lista: [
      ['Gennaio', 'Volo di andata MU244 e ritorno CX233', 'Confrontate anche un biglietto unico Cathay, con scalo a Hong Kong all’andata.'],
      ['Febbraio', 'Hotel in vetta a Huangshan', 'Le stanze in cima sono poche.'],
      ['Aprile', 'Volo Hangzhou–Guilin', 'Non esiste un treno diretto da Huangshan: con il cambio a Changsha servono otto ore.'],
      ['15 giorni prima', 'Treno diretto Guilin Ovest–Hong Kong', 'Tre al giorno, verso le 12:40, 13:45 e 15:45.']
    ]
  }
];

const KIT = [
  ['证', 'Niente visto', 'Con il passaporto ordinario si entra senza visto fino a 30 giorni, misura valida fino al 31 dicembre 2028. Compilate online la carta d’arrivo, con l’indirizzo del primo hotel. Hong Kong ha regole d’ingresso sue, anche lì senza visto.'],
  ['付', 'Alipay e WeChat Pay', 'Si paga tutto con il QR code. Installate le app, verificate il passaporto e collegate la carta prima di partire. Sotto i 200 yuan non ci sono commissioni.'],
  ['网', 'eSIM internazionale', 'Una eSIM di roaming fa passare il traffico fuori dalla Cina, quindi WhatsApp, Gmail e Google funzionano. Sul Wi-Fi degli hotel invece no.'],
  ['车', 'Il passaporto è il biglietto', 'I treni si comprano da 15 giorni prima. Ai varchi si passa con il passaporto. Arrivate 40 minuti prima, ci sono i controlli come in aeroporto.'],
  ['图', 'Mappe e taxi', 'Google Maps in Cina è impreciso. Usate Apple Maps o Amap in inglese e chiamate il taxi con DiDi, già dentro Alipay.'],
  ['票', 'Biglietti nominativi', 'Città Proibita, panda e parchi si prenotano con il numero di passaporto. Per la Città Proibita la vendita apre alle 14:00 italiane di sette giorni prima.']
];

const CAMBIO = 7.15; /* yuan per euro, 25 dicembre 2026 */
const STILI = [
  { n: 'Essenziale', hotel: .68, cibo: .72, treni: 1 },
  { n: 'Boutique', hotel: 1, cibo: 1, treni: 1 },
  { n: 'Charme', hotel: 1.65, cibo: 1.48, treni: 1.35 }
];
const VOCI = [['volo', 'Voli da Malpensa'], ['hotel', 'Hotel, metà doppia'], ['cibo', 'Mangiare e tè'], ['treni', 'Treni e voli interni'], ['ingressi', 'Ingressi e funivie']];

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
const notti = r => r.capitoli.reduce((o, c) => (o[c.s] = c.n, o), {});
function pioggia(r, w) {
  const n = notti(r); let a = 0, b = 0;
  for (const k in n) { a += CLIMA[k][w.id][2] * n[k]; b += n[k]; }
  return a / b;
}
