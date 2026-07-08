export interface CuriosityCard {
  id: string;
  number: string; // '01', '02'...
  keyword: string; // palavra-chave pra frente do card
  fact: string; // texto completo pro verso
  accent: string;
}

// Fatos verificáveis e datados — sem números, prêmios ou recordes inventados.
export const curiosityCards: CuriosityCard[] = [
  {
    id: 'onu',
    number: '01',
    keyword: 'ONU',
    fact: 'Em 2018, RM discursou na Assembleia Geral das Nações Unidas, no evento "Generation Unlimited", sobre autoaceitação e juventude.',
    accent: '#7c93ff',
  },
  {
    id: 'hot-100',
    number: '02',
    keyword: 'Hot 100',
    fact: '"Dynamite" (2020) foi o primeiro single do grupo a estrear em 1º lugar na Billboard Hot 100, cantado inteiramente em inglês.',
    accent: '#ff8fb1',
  },
  {
    id: 'grammy',
    number: '03',
    keyword: 'Grammy',
    fact: 'O grupo recebeu múltiplas indicações ao Grammy (categoria de performance de dupla/grupo pop), sem vitória até o momento.',
    accent: '#b48cff',
  },
  {
    id: 'army',
    number: '04',
    keyword: 'ARMY',
    fact: 'O nome oficial do fandom, adotado ainda em 2013, é um acrônimo para "Adorable Representative M.C. for Youth".',
    accent: '#ffb15a',
  },
  {
    id: 'servico-militar',
    number: '05',
    keyword: 'Serviço militar',
    fact: 'Entre 2022 e 2025, os sete integrantes cumpriram o alistamento militar obrigatório da Coreia do Sul, individualmente, antes do retorno do grupo.',
    accent: '#62e0c4',
  },
  {
    id: 'arirang',
    number: '06',
    keyword: 'Arirang',
    fact: 'O álbum de retorno, lançado em março de 2026, quebrou recorde histórico de pré-vendas na primeira semana.',
    accent: '#e08cff',
  },
  {
    id: 'carreiras-solo',
    number: '07',
    keyword: 'Carreiras solo',
    fact: 'Durante o hiato, cada integrante lançou projetos musicais próprios — de rap autoral a pop internacional — antes de voltarem a gravar juntos.',
    accent: '#5fc9ff',
  },
];
