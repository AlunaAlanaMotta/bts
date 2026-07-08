export interface GalleryItem {
  id: string;
  aspect: 'square' | 'portrait' | 'wide' | 'tall'; // controla a altura do placeholder
  caption: string; // legenda curta, ex: 'Turnê 2026 — Goyang'
  accent: string;
  tag?: string; // ex: 'Show', 'Bastidores', 'Retrato'
}

// Legendas ilustrativas — placeholders de exemplo para compor o layout,
// não são registros de eventos reais.
export const galleryItems: GalleryItem[] = [
  { id: 'g1', aspect: 'tall', caption: 'Turnê 2026 — Goyang, noite de abertura', accent: '#7c93ff', tag: 'Show' },
  { id: 'g2', aspect: 'square', caption: 'Bastidores do ensaio geral', accent: '#ff8fb1', tag: 'Bastidores' },
  { id: 'g3', aspect: 'wide', caption: 'Set list revelado no soundcheck', accent: '#b48cff', tag: 'Bastidores' },
  { id: 'g4', aspect: 'portrait', caption: 'Capa alternativa de "Arirang"', accent: '#ffb15a', tag: 'Lançamento' },
  { id: 'g5', aspect: 'square', caption: 'Reencontro dos sete no estúdio', accent: '#62e0c4', tag: 'Retrato' },
  { id: 'g6', aspect: 'tall', caption: 'Figurino da turnê mundial', accent: '#e08cff', tag: 'Show' },
  { id: 'g7', aspect: 'wide', caption: 'Plateia durante "Dynamite"', accent: '#5fc9ff', tag: 'Show' },
  { id: 'g8', aspect: 'portrait', caption: 'Sessão de fotos do encarte', accent: '#7c93ff', tag: 'Retrato' },
  { id: 'g9', aspect: 'square', caption: 'Coletiva de imprensa do lançamento', accent: '#ff8fb1', tag: 'Lançamento' },
  { id: 'g10', aspect: 'tall', caption: 'Making of do clipe de "Swim"', accent: '#b48cff', tag: 'Bastidores' },
  { id: 'g11', aspect: 'wide', caption: 'Palco montado em Goyang', accent: '#ffb15a', tag: 'Show' },
  { id: 'g12', aspect: 'portrait', caption: 'Últimos ajustes antes de subir ao palco', accent: '#62e0c4', tag: 'Bastidores' },
];
