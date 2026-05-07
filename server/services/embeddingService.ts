import OpenAI from 'openai';

const EMBEDDING_MODEL = 'text-embedding-3-small';
const EMBEDDING_DIMENSIONS = 1536;

function getOpenAI(): OpenAI {
  return new OpenAI({ apiKey: process.env.OPENAI_API_KEY || 'placeholder' });
}

export interface EmbeddingData {
  id: string;
  chunkId: string;
  articleId: string;
  text: string;
  vector: number[];
  dimensions: number;
  previewVector: number[];
}

export async function generateEmbeddings(chunks: any[]): Promise<EmbeddingData[]> {
  const apiKey = process.env.OPENAI_API_KEY;

  if (!apiKey || apiKey === 'your_openai_api_key_here') {
    console.log('[EMBED] Using mock embeddings');
    return chunks.map((c, i) => generateMockEmbedding(c, i));
  }

  const texts = chunks.map(c => c.text);
  const response = await getOpenAI().embeddings.create({
    model: EMBEDDING_MODEL,
    input: texts,
    dimensions: EMBEDDING_DIMENSIONS
  });

  return chunks.map((chunk, i) => {
    const vector = response.data[i].embedding;
    return {
      id: `emb-${chunk.id}`,
      chunkId: chunk.id,
      articleId: chunk.articleId,
      text: chunk.text,
      vector,
      dimensions: vector.length,
      previewVector: vector.slice(0, 8)
    };
  });
}

export async function generateQueryEmbedding(query: string): Promise<number[]> {
  const apiKey = process.env.OPENAI_API_KEY;

  if (!apiKey || apiKey === 'your_openai_api_key_here') {
    return Array.from({ length: EMBEDDING_DIMENSIONS }, () => Math.random() * 2 - 1);
  }

  const response = await getOpenAI().embeddings.create({
    model: EMBEDDING_MODEL,
    input: query,
    dimensions: EMBEDDING_DIMENSIONS
  });

  return response.data[0].embedding;
}

function generateMockEmbedding(chunk: any, index: number): EmbeddingData {
  const vector = Array.from({ length: EMBEDDING_DIMENSIONS }, (_, i) => 
    Math.sin(index + i * 0.1) * 0.5
  );
  return {
    id: `emb-${chunk.id}`,
    chunkId: chunk.id,
    articleId: chunk.articleId,
    text: chunk.text,
    vector,
    dimensions: EMBEDDING_DIMENSIONS,
    previewVector: vector.slice(0, 8)
  };
}
