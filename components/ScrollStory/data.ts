export interface SoloHighlight {
  year: string;
  title: string;
  note: string;
}

export interface StoryItem {
  id: string;
  slug: string; // usado na rota /integrantes/[slug]
  side: 'left' | 'right';
  accent: string; // hex color
  stage: string; // nome artístico
  hangul: string;
  real: string; // nome real
  role: string;
  bio: string; // bio curta, usada no ScrollStory
  meta: [string, string]; // ex: ['31 anos', 'Ilsan, Coreia do Sul']
  image?: string; // caminho em /public para o retrato real
  // campos usados só na página individual do integrante:
  fullBio: string[];
  birthDate: string; // 'DD/MM/AAAA'
  hometown: string;
  soloHighlights: SoloHighlight[];
}

// alias com o nome usado ao gerar as páginas individuais dos integrantes
export type MemberProfile = StoryItem;

export const storyItems: StoryItem[] = [
  {
    id: 'rm',
    slug: 'rm',
    side: 'left',
    accent: '#7c93ff',
    stage: 'RM',
    hangul: '김남준',
    real: 'Kim Namjoon',
    role: 'Líder / Rapper principal',
    bio: 'O líder que costura os sonhos do grupo em palavras. Estudioso e curioso, sempre em busca da próxima ideia que muda tudo.',
    meta: ['31 anos', 'Ilsan, Coreia do Sul'],
    image: '/images/members/rm.png',
    birthDate: '12/09/1994',
    hometown: 'Ilsan, Coreia do Sul',
    fullBio: [
      'Líder desde a formação do grupo, RM é quem costuma dar forma às ideias que orientam cada era do BTS — do conceito de um álbum ao tom de um discurso. Estudioso e curioso por natureza, é comum vê-lo citando livros, arte e filosofia nas entrevistas.',
      'Como rapper e letrista, assina parte significativa das composições do grupo, sempre em busca da próxima ideia que muda tudo — uma inquietação criativa que também o levou a explorar projetos musicais fora do BTS.',
    ],
    soloHighlights: [
      { year: '2018', title: 'mono.', note: 'Mixtape solo, lançada de forma independente.' },
      { year: '2022', title: 'Indigo', note: 'Álbum solo de estúdio, com participações convidadas.' },
    ],
  },
  {
    id: 'jin',
    slug: 'jin',
    side: 'right',
    accent: '#ff8fb1',
    stage: 'Jin',
    hangul: '김석진',
    real: 'Kim Seokjin',
    role: 'Vocalista / Visual',
    bio: 'O irmão mais velho que transforma qualquer sala em risada. Sensibilidade e bom humor na medida certa.',
    meta: ['33 anos', 'Gwacheon, Coreia do Sul'],
    image: '/images/members/jin.png',
    birthDate: '04/12/1992',
    hometown: 'Gwacheon, Coreia do Sul',
    fullBio: [
      'O irmão mais velho do grupo carrega um jeito leve de ser, capaz de transformar qualquer sala em risada — algo que o tornou tão querido em variedades e transmissões ao vivo quanto no palco.',
      'Sua sensibilidade vocal aparece nas baladas mais emotivas do grupo, e o bom humor que o define nunca tira o peso das apresentações mais sérias, na medida certa entre leveza e entrega.',
    ],
    soloHighlights: [
      { year: '2022', title: 'The Astronaut', note: 'Single solo, co-escrito com a banda Coldplay.' },
      { year: '2024', title: 'Happy', note: 'EP solo de estreia.' },
    ],
  },
  {
    id: 'suga',
    slug: 'suga',
    side: 'left',
    accent: '#b48cff',
    stage: 'SUGA',
    hangul: '민윤기',
    real: 'Min Yoongi',
    role: 'Rapper / Produtor',
    bio: 'Constrói mundos inteiros a partir do silêncio. Sob o nome Agust D, expõe cicatrizes que viram arte.',
    meta: ['33 anos', 'Daegu, Coreia do Sul'],
    image: '/images/members/suga.png',
    birthDate: '09/03/1993',
    hometown: 'Daegu, Coreia do Sul',
    fullBio: [
      'Rapper e produtor, constrói mundos inteiros a partir do silêncio — trabalha tanto nos bastidores, produzindo e compondo para o grupo, quanto à frente do microfone.',
      'Sob o alter ego Agust D, expõe cicatrizes que viram arte: um espaço mais cru e autobiográfico para tratar de temas que nem sempre cabem no repertório do BTS.',
    ],
    soloHighlights: [
      { year: '2016', title: 'Agust D', note: 'Mixtape solo de estreia como Agust D.' },
      { year: '2023', title: 'D-Day', note: 'Terceiro capítulo da trilogia solo como Agust D.' },
    ],
  },
  {
    id: 'jhope',
    slug: 'j-hope',
    side: 'right',
    accent: '#ffb15a',
    stage: 'j-hope',
    hangul: '정호석',
    real: 'Jung Hoseok',
    role: 'Rapper / Dançarino principal',
    bio: 'Carrega luz própria onde quer que pise. O otimismo do grupo transformado em movimento.',
    meta: ['32 anos', 'Gwangju, Coreia do Sul'],
    image: '/images/members/jhope.png',
    birthDate: '18/02/1994',
    hometown: 'Gwangju, Coreia do Sul',
    fullBio: [
      'Dançarino principal e rapper, carrega luz própria onde quer que pise — o otimismo do grupo transformado em movimento, seja no palco ou fora dele.',
      'Sua base sólida em dança contribuiu diretamente pras coreografias do BTS, e essa mesma energia o levou a assinar projetos musicais próprios, sempre com a mesma disposição contagiante.',
    ],
    soloHighlights: [
      { year: '2018', title: 'Hope World', note: 'Mixtape solo de estreia.' },
      { year: '2022', title: 'Jack In The Box', note: 'Primeiro álbum de estúdio solo.' },
    ],
  },
  {
    id: 'jimin',
    slug: 'jimin',
    side: 'left',
    accent: '#62e0c4',
    stage: 'Jimin',
    hangul: '박지민',
    real: 'Park Jimin',
    role: 'Vocalista / Dançarino',
    bio: 'Precisão quase impossível em cada gesto. Anos de disciplina escondidos atrás de um coração aberto.',
    meta: ['30 anos', 'Busan, Coreia do Sul'],
    image: '/images/members/jimin.png',
    birthDate: '13/10/1995',
    hometown: 'Busan, Coreia do Sul',
    fullBio: [
      'Vocalista e dançarino, executa cada gesto com uma precisão quase impossível — resultado de anos de disciplina que ficam escondidos atrás de um coração aberto nas entrevistas e aparições.',
      'Sua voz tem um timbre reconhecível mesmo nos vocais mais agudos, e essa mesma entrega técnica moldou também os projetos que lançou fora do grupo.',
    ],
    soloHighlights: [
      { year: '2023', title: 'Face', note: 'EP solo de estreia.' },
      { year: '2024', title: 'Muse', note: 'Segundo álbum de estúdio solo.' },
    ],
  },
  {
    id: 'v',
    slug: 'v',
    side: 'right',
    accent: '#e08cff',
    stage: 'V',
    hangul: '김태형',
    real: 'Kim Taehyung',
    role: 'Vocalista',
    bio: 'Timbre grave e presença rara. Vive entre a arte, a fotografia e uma sinceridade desarmante.',
    meta: ['30 anos', 'Daegu, Coreia do Sul'],
    image: '/images/members/taehyung.png',
    birthDate: '30/12/1995',
    hometown: 'Daegu, Coreia do Sul',
    fullBio: [
      'Vocalista de timbre grave e presença rara, vive entre a arte, a fotografia e uma sinceridade desarmante que costuma surpreender em entrevistas e transmissões.',
      'Esse mesmo interesse por outras linguagens artísticas se reflete no tom mais intimista dos projetos solo que já lançou, explorando texturas vocais diferentes das ouvidas no grupo.',
    ],
    soloHighlights: [{ year: '2023', title: 'Layover', note: 'EP solo de estreia, com influência de R&B e jazz.' }],
  },
  {
    id: 'jungkook',
    slug: 'jungkook',
    side: 'left',
    accent: '#5fc9ff',
    stage: 'Jung Kook',
    hangul: '전정국',
    real: 'Jeon Jungkook',
    role: 'Vocalista principal / Maknae',
    bio: 'O caçula que cresceu carregando o grupo nas costas. Talento múltiplo, ambição tranquila.',
    meta: ['28 anos', 'Busan, Coreia do Sul'],
    image: '/images/members/jungkook.png',
    birthDate: '01/09/1997',
    hometown: 'Busan, Coreia do Sul',
    fullBio: [
      'O caçula do grupo cresceu carregando o BTS nas costas — vocalista principal, também transita por dança, produção e composição com uma ambição tranquila, sem alarde.',
      'Esse talento múltiplo, cultivado desde os primeiros anos de trainee, é o que sustenta tanto os vocais de destaque do grupo quanto os projetos que já assinou sozinho.',
    ],
    soloHighlights: [{ year: '2023', title: 'Golden', note: 'Primeiro álbum de estúdio solo.' }],
  },
];

export const groupPhoto = '/images/members/bts.jpg';
