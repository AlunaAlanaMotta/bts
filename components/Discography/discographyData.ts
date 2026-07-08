export interface VinylAlbum {
  id: string;
  year: string;
  title: string;
  shortLabel: string; // versão curta pro label do disco, ex: 'LY:HER'
  accent: string;
  highlightTrack: string; // faixa de destaque
}

export const discographyAlbums: VinylAlbum[] = [
  {
    id: '2013-2-cool-4-skool',
    year: '2013',
    title: '2 Cool 4 Skool',
    shortLabel: '2COOL4SKOOL',
    accent: '#7c93ff',
    highlightTrack: 'No More Dream',
  },
  {
    id: '2014-dark-wild',
    year: '2014',
    title: 'Dark & Wild',
    shortLabel: 'D&W',
    accent: '#ff8fb1',
    highlightTrack: 'Danger',
  },
  {
    id: '2016-wings',
    year: '2016',
    title: 'Wings',
    shortLabel: 'WINGS',
    accent: '#b48cff',
    highlightTrack: 'Blood Sweat & Tears',
  },
  {
    id: '2017-love-yourself-her',
    year: '2017',
    title: 'Love Yourself: Her',
    shortLabel: 'LY:HER',
    accent: '#ffb15a',
    highlightTrack: 'DNA',
  },
  {
    id: '2018-love-yourself-answer',
    year: '2018',
    title: 'Love Yourself: Answer',
    shortLabel: 'LY:ANSWER',
    accent: '#62e0c4',
    highlightTrack: 'IDOL',
  },
  {
    id: '2019-map-of-the-soul-persona',
    year: '2019',
    title: 'Map of the Soul: Persona',
    shortLabel: 'MOTS:P',
    accent: '#e08cff',
    highlightTrack: 'Boy With Luv',
  },
  {
    id: '2020-map-of-the-soul-7',
    year: '2020',
    title: 'Map of the Soul: 7',
    shortLabel: 'MOTS:7',
    accent: '#5fc9ff',
    highlightTrack: 'ON',
  },
  {
    id: '2020-be',
    year: '2020',
    title: 'BE',
    shortLabel: 'BE',
    accent: '#7c93ff',
    highlightTrack: 'Dynamite',
  },
  {
    id: '2022-proof',
    year: '2022',
    title: 'Proof',
    shortLabel: 'PROOF',
    accent: '#ff8fb1',
    highlightTrack: 'Yet To Come',
  },
  {
    id: '2026-arirang',
    year: '2026',
    title: 'Arirang',
    shortLabel: 'ARIRANG',
    accent: '#b48cff',
    highlightTrack: 'Swim',
  },
];
