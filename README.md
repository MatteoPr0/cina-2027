# Cina 2027, Matteo & Linda

Cinque itinerari di due settimane in Cina con volo diretto da Milano Malpensa, tutti sotto i 2.000 € a testa, fra metà maggio e metà giugno 2027. Ogni percorso si adatta a quattro finestre di partenza: date, voli, meteo e conti cambiano insieme.

| Percorso | Tappe | Giorni | Stima a testa |
|---|---|---|---|
| L'Impero e il Futuro | Pechino, Xi'an, Chengdu, Shanghai | 14 | 1.950 € |
| Pietra, Nebbia e Neon | Chengdu, Chongqing, Fenghuang, Furong, Zhangjiajie, Pechino | 14 | 1.860 € |
| Sotto le Nuvole del Sud | Chengdu, Lijiang, Shangri-La, Dali | 13 | 1.710 € |
| I Laghi del Cielo | Chengdu, Jiuzhaigou, Huanglong, Emei, Leshan, Chongqing | 13 | 1.630 € |
| Carso, Terrazze e Giardini | Guilin, Yangshuo, Longji, Hangzhou, Huangshan, Shanghai | 13 | 1.910 € |

Stime in stile Comodo, senza extra. Ogni voce è elencata in `conto`, dentro `js/dati.js`: cambiando una cifra lì si aggiornano totali, tabella e abaco.

## Com'è fatto

Sito statico su GitHub Pages, senza build né servizi esterni.

- `index.html`: struttura della pagina
- `css/stile.css`: colori, caratteri, animazioni
- `js/dati.js`: percorsi, tappe, voli, finestre, prezzi, cambio. **È il file da modificare per cambiare il viaggio**
- `js/app.js`: interfaccia
- `js/terra.js`: i cinque paesaggi 3D di apertura (Muraglia, Zhangjiajie, Drago di Giada, Lago Lungo del Jiuzhaigou, fiume Li)
- `js/atlante.js`: la mappa in rilievo e il volo lungo la rotta
- `js/abaco.js`: l'abaco 3D del budget
- `js/lib/three.min.js`: three.js, solo le parti usate (licenza MIT)
- `js/clima-dati.js`, `js/muraglia-dati.js`: dati generati da NASA POWER (2016–2025) e OpenStreetMap
- `terre/`: quote (`-h`), colori dal satellite (`-c`) e immagini fisse di riserva (`-p`)
- `foto/`: fotografie, grandi e piccole (`-s`). Didascalie, autori e link sono in `FOTO`, dentro `js/dati.js`
- `font/`: caratteri ridotti ai soli glifi usati. Un carattere cinese nuovo, non presente nei file, appare con il font di sistema

Se il dispositivo non ha una scheda grafica adatta la pagina usa le immagini fisse. Per provarla così: `?gl=0`; per forzare il 3D: `?gl=1`.

## Fonti e licenze

- Fotografie: [Pexels](https://www.pexels.com/license/) e [Unsplash](https://unsplash.com/license), autori elencati in fondo alla pagina
- Quote: Copernicus DEM GLO-30 (© DLR e Airbus, distribuito da ESA) e [Terrain Tiles](https://registry.opendata.aws/terrain-tiles/)
- Colori del terreno: [Sentinel-2 cloudless 2024](https://s2maps.eu) di EOX IT Services GmbH, contiene dati Copernicus Sentinel 2024 modificati, **CC BY-NC-SA 4.0: solo uso non commerciale**
- Muraglia: © [contributori OpenStreetMap](https://www.openstreetmap.org/copyright), ODbL
- I pilastri di Zhangjiajie sono modellati, non rilevati; nella mappa il rilievo è accentuato

## Da ricontrollare prima di prenotare

Gli orari dei voli sono quelli dell'estate 2026: l'orario 2027 non è ancora uscito. I prezzi sono stime. La funivia principale del Monte Tianmen è chiusa dal 13 ottobre 2026 e quella grande dell'Emei è in rifacimento fino al 2027. Dati verificati il 25 dicembre 2026.
