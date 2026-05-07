import fetch from 'node-fetch';

export interface NewsArticleData {
  id: string;
  title: string;
  content: string;
  source: string;
  date: string;
  url: string;
  category: string;
}

const MOCK_ARTICLES: NewsArticleData[] = [
  {
    id: '1',
    title: 'OpenAI, 차세대 추론 모델 GPT-5 개발 가속화',
    content: 'OpenAI가 더욱 강력한 추론 능력을 가진 GPT-5 모델 개발에 박차를 가하고 있습니다. 새로운 모델은 복잡한 수학 문제와 프로그래밍 논리를 획기적으로 개선할 것으로 기대됩니다.',
    source: 'TechPulse',
    date: '2026-05-01',
    url: 'https://example.com/1',
    category: 'AI Research'
  },
  {
    id: '2',
    title: 'NVIDIA, AI 데이터센터용 차세대 Blackwell 칩 출하 시작',
    content: 'NVIDIA가 역사상 가장 강력한 AI 칩인 Blackwell 아키텍처 기반 제품의 대량 출하를 시작했습니다. 이는 전 세계 데이터센터의 AI 연산 능력을 5배 이상 끌어올릴 전망입니다.',
    source: 'HardwareTimes',
    date: '2026-05-02',
    url: 'https://example.com/2',
    category: 'Hardware'
  },
  {
    id: '3',
    title: 'Anthropic, Claude 4 출시와 함께 개인 비서 기능 강화',
    content: 'Anthropic이 새로운 Claude 4 모델을 공개했습니다. 이번 버전은 사용자의 업무 스타일을 학습하여 이메일 작성 및 일정 관리를 자율적으로 수행하는 에이전트 기능이 포함되었습니다.',
    source: 'AI Insider',
    date: '2026-05-03',
    url: 'https://example.com/3',
    category: 'LLM'
  }
];

export async function getNews(query: string): Promise<NewsArticleData[]> {
  const apiKey = process.env.NEWS_API_KEY;

  if (!apiKey || apiKey === 'your_news_api_key_here') {
    console.log('[NEWS] Using mock news data (no NEWS_API_KEY set)');
    return MOCK_ARTICLES.filter(a => a.title.includes(query) || a.content.includes(query) || query === 'AI');
  }

  try {
    const response = await fetch(`https://newsapi.org/v2/everything?q=${encodeURIComponent(query)}&apiKey=${apiKey}&pageSize=5`);
    const data: any = await response.json();

    if (data.status !== 'ok') throw new Error(data.message);

    return data.articles.map((a: any, i: number) => ({
      id: `news-${i}`,
      title: a.title,
      content: a.description || a.content || '본문 내용 없음',
      source: a.source.name,
      date: a.publishedAt.split('T')[0],
      url: a.url,
      category: 'News'
    }));
  } catch (error) {
    console.error('[NEWS] Error fetching news:', error);
    return MOCK_ARTICLES;
  }
}
