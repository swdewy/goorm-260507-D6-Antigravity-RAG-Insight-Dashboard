import axios from 'axios';
import { NewsArticle, Chunk, Embedding, SimilarityResult, ChatResponse, StorageStats } from '../types/rag';

const API_BASE = '/api';

const api = axios.create({
  baseURL: API_BASE,
  timeout: 60000
});

export async function fetchNews(query: string): Promise<NewsArticle[]> {
  const { data } = await api.get('/news', { params: { q: query } });
  if (!data.success) throw new Error(data.error);
  return data.articles;
}

export async function chunkArticle(
  text: string,
  articleId: string,
  chunkSize: number,
  chunkOverlap: number
): Promise<Chunk[]> {
  const { data } = await api.post('/chunk', { text, articleId, chunkSize, chunkOverlap });
  if (!data.success) throw new Error(data.error);
  return data.chunks;
}

export async function chunkAllArticles(
  articles: NewsArticle[],
  chunkSize: number,
  chunkOverlap: number
): Promise<Chunk[]> {
  const allChunks: Chunk[] = [];
  for (const article of articles) {
    const chunks = await chunkArticle(
      `${article.title}\n\n${article.content}`,
      article.id,
      chunkSize,
      chunkOverlap
    );
    allChunks.push(...chunks);
  }
  return allChunks;
}

export async function generateEmbeddings(chunks: Chunk[]): Promise<Embedding[]> {
  const { data } = await api.post('/embed', { chunks });
  if (!data.success) throw new Error(data.error);
  return data.embeddings;
}

export async function storeEmbeddings(embeddings: Embedding[]): Promise<{ stored: number; stats: StorageStats }> {
  const { data } = await api.post('/store', { embeddings });
  if (!data.success) throw new Error(data.error);
  return { stored: data.stored, stats: data.stats };
}

export async function getStorageStats(): Promise<StorageStats> {
  const { data } = await api.get('/store/stats');
  if (!data.success) throw new Error(data.error);
  return data.stats;
}

export async function searchSimilar(query: string, topK: number): Promise<{
  results: SimilarityResult[];
  queryVector: number[];
}> {
  const { data } = await api.post('/search', { query, topK });
  if (!data.success) throw new Error(data.error);
  return { results: data.results, queryVector: data.queryVector };
}

export async function generateAnswer(query: string, topK: number): Promise<ChatResponse> {
  const { data } = await api.post('/chat', { query, topK });
  if (!data.success) throw new Error(data.error);
  return {
    query: data.query,
    response: data.response,
    usedChunks: data.usedChunks,
    model: data.model
  };
}

export async function checkHealth(): Promise<boolean> {
  try {
    const { data } = await api.get('/health', { timeout: 3000 });
    return data.status === 'ok';
  } catch {
    return false;
  }
}
