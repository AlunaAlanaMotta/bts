export interface TimelineMarker {
  id: string;
  year: string; // ex: '2013'
  title: string;
  description: string;
  accent: string; // hex color
}

export const timelineMarkers: TimelineMarker[] = [
  {
    id: '2013',
    year: '2013',
    title: 'Estreia',
    description: '"2 Cool 4 Skool" apresenta o grupo ao mundo, com crítica social e hip-hop cru.',
    accent: '#7c93ff',
  },
  {
    id: '2017',
    year: '2017',
    title: 'Discurso na ONU',
    description: 'RM fala na Assembleia Geral, e "Love Yourself: Her" projeta o grupo globalmente.',
    accent: '#ff8fb1',
  },
  {
    id: '2018',
    year: '2018',
    title: 'Topo da Billboard',
    description: '"Love Yourself: Tear" é o primeiro álbum coreano a liderar a Billboard 200.',
    accent: '#b48cff',
  },
  {
    id: '2020',
    year: '2020',
    title: '"Dynamite"',
    description: 'Primeiro single 100% em inglês, gravado durante a pandemia, número 1 mundial.',
    accent: '#ffb15a',
  },
  {
    id: '2022',
    year: '2022',
    title: 'Hiato e alistamento',
    description: 'O grupo pausa atividades conjuntas; cada integrante inicia o serviço militar obrigatório.',
    accent: '#62e0c4',
  },
  {
    id: '2025',
    year: '2025',
    title: 'Reencontro',
    description: 'Todos os sete concluem o serviço militar.',
    accent: '#e08cff',
  },
  {
    id: '2026',
    year: '2026',
    title: '"Arirang"',
    description: 'Retorno com álbum recorde de pré-vendas e nova turnê mundial.',
    accent: '#5fc9ff',
  },
];
