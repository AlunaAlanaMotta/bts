export interface AwardStat {
  id: string;
  kind: 'count' | 'text';
  value?: number; // usado quando kind === 'count'
  suffix?: string; // ex: '+', só quando o número pode crescer
  label: string;
  sublabel?: string; // usado quando kind === 'text', ex: 'MAMA • MMA • Golden Disc'
}

// Números verificados em 2026 — mudam a cada ano, revisar antes de publicar
// se uma nova edição das cerimônias tiver acontecido.
export const awards: AwardStat[] = [
  {
    id: 'bbma',
    kind: 'count',
    value: 12,
    label: 'Billboard Music Awards',
    sublabel: 'Grupo mais premiado da história do BBMA',
  },
  {
    id: 'ama',
    kind: 'count',
    value: 14,
    label: 'American Music Awards',
    sublabel: '2º lugar entre grupos/duplas na história do prêmio',
  },
  {
    id: 'vma',
    kind: 'count',
    value: 16,
    label: 'MTV Video Music Awards',
  },
  {
    id: 'kr',
    kind: 'text',
    label: 'Múltiplas vitórias',
    sublabel: 'MAMA • MMA • Golden Disc',
  },
];
