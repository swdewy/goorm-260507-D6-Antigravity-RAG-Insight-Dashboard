export interface SearchResult {
  id: string;
  chunkId: string;
  text: string;
  score: number;
  source: string;
  articleId: string;
  rank: number;
}

// In-memory store fallback
let memoryStore: any[] = [];

export async function addEmbeddings(embeddings: any[]): Promise<number> {
  memoryStore = [...embeddings];
  return embeddings.length;
}

export async function getStats() {
  return {
    totalVectors: memoryStore.length,
    isChromaDB: false,
    storageType: 'In-Memory (Fallback)'
  };
}

export async function querySimilarity(queryVector: number[], topK: number): Promise<SearchResult[]> {
  // Simple cosine similarity in-memory
  const results = memoryStore.map(emb => {
    const score = dotProduct(queryVector, emb.vector) / (magnitude(queryVector) * magnitude(emb.vector));
    return {
      id: `res-${emb.id}`,
      chunkId: emb.chunkId,
      text: emb.text,
      score: isNaN(score) ? 0 : score,
      source: 'Internal Document',
      articleId: emb.articleId,
      rank: 0
    };
  });

  return results
    .sort((a, b) => b.score - a.score)
    .slice(0, topK)
    .map((r, i) => ({ ...r, rank: i + 1 }));
}

function dotProduct(a: number[], b: number[]) {
  return a.reduce((sum, val, i) => sum + val * b[i], 0);
}

function magnitude(a: number[]) {
  return Math.sqrt(a.reduce((sum, val) => sum + val * val, 0));
}
