import { create } from 'zustand';
import { 
  NewsArticle, 
  Chunk, 
  Embedding, 
  SimilarityResult, 
  ChatResponse, 
  StorageStats,
  StepStatus 
} from '../types/rag';

interface RAGState {
  articles: NewsArticle[];
  chunks: Chunk[];
  embeddings: Embedding[];
  searchResults: SimilarityResult[];
  chatResponse: ChatResponse | null;
  storageStats: StorageStats | null;
  activeStep: string;
  searchQuery: string;
  newsQuery: string;
  chunkSize: number;
  chunkOverlap: number;
  topK: number;
  selectedArticleId: string | null;
  stepStatuses: Record<string, StepStatus>;
  stepErrors: Record<string, string | undefined>;
  setActiveStep: (step: string) => void;
  setSearchQuery: (q: string) => void;
  setNewsQuery: (q: string) => void;
  setChunkSize: (size: number) => void;
  setChunkOverlap: (overlap: number) => void;
  setTopK: (k: number) => void;
  setSelectedArticleId: (id: string | null) => void;
  setArticles: (articles: NewsArticle[]) => void;
  setChunks: (chunks: Chunk[]) => void;
  setEmbeddings: (embeddings: Embedding[]) => void;
  setSearchResults: (results: SimilarityResult[]) => void;
  setChatResponse: (response: ChatResponse | null) => void;
  setStorageStats: (stats: StorageStats) => void;
  setStepStatus: (step: string, status: StepStatus, error?: string) => void;
  resetStep: (step: string) => void;
}

export const useRAGStore = create<RAGState>((set) => ({
  articles: [],
  chunks: [],
  embeddings: [],
  searchResults: [],
  chatResponse: null,
  storageStats: null,
  activeStep: 'collection',
  searchQuery: '2026년 AI 트렌드',
  newsQuery: 'artificial intelligence OpenAI',
  chunkSize: 500,
  chunkOverlap: 100,
  topK: 3,
  selectedArticleId: null,
  stepStatuses: {
    collection: 'idle',
    chunking: 'idle',
    embedding: 'idle',
    storage: 'idle',
    search: 'idle',
    generation: 'idle',
  },
  stepErrors: {},
  setActiveStep: (step) => set({ activeStep: step }),
  setSearchQuery: (searchQuery) => set({ searchQuery }),
  setNewsQuery: (newsQuery) => set({ newsQuery }),
  setChunkSize: (chunkSize) => set({ chunkSize }),
  setChunkOverlap: (chunkOverlap) => set({ chunkOverlap }),
  setTopK: (topK) => set({ topK }),
  setSelectedArticleId: (selectedArticleId) => set({ selectedArticleId }),
  setArticles: (articles) => set({ articles }),
  setChunks: (chunks) => set({ chunks }),
  setEmbeddings: (embeddings) => set({ embeddings }),
  setSearchResults: (searchResults) => set({ searchResults }),
  setChatResponse: (chatResponse) => set({ chatResponse }),
  setStorageStats: (storageStats) => set({ storageStats }),
  setStepStatus: (step, status, error) =>
    set((state) => ({
      stepStatuses: { ...state.stepStatuses, [step]: status },
      stepErrors: { ...state.stepErrors, [step]: error },
    })),
  resetStep: (step) =>
    set((state) => ({
      stepStatuses: { ...state.stepStatuses, [step]: 'idle' },
      stepErrors: { ...state.stepErrors, [step]: undefined },
    })),
}));
