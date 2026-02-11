
import { Category, NewsArticle } from './types';

export const MOCK_NEWS: NewsArticle[] = [
  {
    id: '1',
    title: 'Operação policial desarticula quadrilha em Marília',
    subtitle: 'Ação ocorreu na manhã desta terça-feira em diversos bairros da cidade.',
    category: Category.POLICIA,
    thumbnail: 'https://picsum.photos/800/600?random=1',
    author: 'Redação MJ',
    date: '2024-05-20T10:00:00Z',
    isFeatured: true,
    views: 1250,
    content: [
      { type: 'text', value: 'A Polícia Civil de Marília deflagrou hoje uma grande operação...' },
      { type: 'image', value: 'https://picsum.photos/800/400?random=11' }
    ]
  },
  {
    id: '2',
    title: 'Câmara Municipal vota novo projeto de mobilidade urbana',
    subtitle: 'Vereadores discutem mudanças no trânsito da região central.',
    category: Category.POLITICA,
    thumbnail: 'https://picsum.photos/800/600?random=2',
    author: 'Equipe Política',
    date: '2024-05-20T11:30:00Z',
    isFeatured: true,
    views: 890,
    content: [
      { type: 'text', value: 'O projeto visa melhorar o fluxo de veículos...' }
    ]
  },
  {
    id: '3',
    title: 'Conflitos internacionais afetam preços de commodities',
    subtitle: 'Entenda como a situação global impacta a economia local.',
    category: Category.MUNDO,
    thumbnail: 'https://picsum.photos/800/600?random=3',
    author: 'Agência Internacional',
    date: '2024-05-20T09:00:00Z',
    isFeatured: true,
    views: 2400,
    content: [
      { type: 'text', value: 'As bolsas de valores ao redor do mundo operam em queda...' }
    ]
  },
  {
    id: '4',
    title: 'Novo parque ecológico é inaugurado na zona norte',
    subtitle: 'Espaço de lazer conta com ciclovia e playground.',
    category: Category.CIDADE,
    thumbnail: 'https://picsum.photos/800/600?random=4',
    author: 'Redação MJ',
    date: '2024-05-19T16:00:00Z',
    views: 560,
    content: [
      { type: 'text', value: 'A prefeitura entregou as chaves do novo parque...' }
    ]
  },
  {
    id: '5',
    title: 'Acidente na rodovia SP-294 mobiliza bombeiros',
    subtitle: 'Trânsito ficou interrompido por duas horas para resgate.',
    category: Category.POLICIA,
    thumbnail: 'https://picsum.photos/800/600?random=5',
    author: 'Plantão Policial',
    date: '2024-05-19T14:20:00Z',
    views: 3100,
    content: [
      { type: 'text', value: 'Um engavetamento envolvendo três veículos...' }
    ]
  },
  {
    id: '6',
    title: 'Eleições 2024: Candidatos iniciam pré-campanha',
    subtitle: 'Movimentações políticas crescem nos bastidores de Marília.',
    category: Category.POLITICA,
    thumbnail: 'https://picsum.photos/800/600?random=6',
    author: 'Análise Política',
    date: '2024-05-18T08:00:00Z',
    views: 1100,
    content: [
      { type: 'text', value: 'Os partidos começam a definir coligações...' }
    ]
  }
];
