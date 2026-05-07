export interface NewsArticle {
  id: string;
  title: string;
  content: string;
  source: string;
  date: string;
  url?: string;
  category: string;
  author?: string;
  urlToImage?: string;
}

export interface Chunk {
  id: string;
  articleId: string;
  text: string;
  index: number;
  tokenCount: number;
  startChar: number;
  endChar: number;
}

export interface Embedding {
  id: string;
  chunkId: string;
  articleId: string;
  text: string;
  vector: number[];
  dimensions: number;
  previewVector: number[];
}

export interface SimilarityResult {
  id: string;
  chunkId: string;
  text: string;
  score: number;
  source: string;
  articleId: string;
  rank: number;
}

export interface ChatResponse {
  query: string;
  response: string;
  usedChunks: SimilarityResult[];
  model: string;
}

export interface StorageStats {
  totalVectors: number;
  isChromaDB: boolean;
  storageType: string;
}

export type PipelineStepId = 
  | 'collection'
  | 'chunking'
  | 'embedding'
  | 'storage'
  | 'search'
  | 'generation';

export type StepStatus = 'idle' | 'loading' | 'success' | 'error';

export interface PipelineStep {
  id: PipelineStepId;
  title: string;
  description: string;
  icon: React.ReactNode;
}
