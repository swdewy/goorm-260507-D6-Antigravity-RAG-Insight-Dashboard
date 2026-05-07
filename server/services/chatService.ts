import OpenAI from 'openai';
import * as chromaService from './chromaService';

function getOpenAI(): OpenAI {
  return new OpenAI({ apiKey: process.env.OPENAI_API_KEY || 'placeholder' });
}

export async function generateRAGResponse(query: string, topK: number) {
  const results = await chromaService.querySimilarity([], topK); // Vector omitted for simplicity in mock
  
  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey || apiKey === 'your_openai_api_key_here') {
    return {
      query,
      response: `[MOCK RESPONSE] 검색된 ${results.length}개의 컨텍스트를 바탕으로 답변을 생성했습니다. 현재는 API 키가 설정되지 않아 데모 모드로 작동 중입니다.`,
      usedChunks: results,
      model: 'gpt-4o-mini (Mock)'
    };
  }

  const contextText = results.map(r => `[Source: ${r.source}]\n${r.text}`).join('\n\n');
  const response = await getOpenAI().chat.completions.create({
    model: 'gpt-4o-mini',
    messages: [
      { role: 'system', content: '너는 뉴스 데이터를 기반으로 답변하는 AI 어시스턴트야. 제공된 컨텍스트만 사용해서 답변해.' },
      { role: 'user', content: `Context:\n${contextText}\n\nQuestion: ${query}` }
    ]
  });

  return {
    query,
    response: response.choices[0].message.content,
    usedChunks: results,
    model: 'gpt-4o-mini'
  };
}
