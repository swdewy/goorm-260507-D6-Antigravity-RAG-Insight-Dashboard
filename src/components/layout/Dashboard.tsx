import React, { useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Database, Layers, Cpu, Search, MessageSquareQuote, Newspaper,
  BrainCircuit, PlayCircle, ChevronRight, Loader2, AlertCircle, CheckCircle2
} from 'lucide-react';
import { Header } from './Header';
import { PipelineStepCard } from '../rag/PipelineStepCard';
import { NewsArticleCard } from '../rag/NewsArticleCard';
import { ChunkCard } from '../rag/ChunkCard';
import { EmbeddingCard } from '../rag/EmbeddingCard';
import { SimilarityResultCard } from '../rag/SimilarityResultCard';
import { GPTResponseCard } from '../rag/GPTResponseCard';
import { useRAGStore } from '../../store/ragStore';
import * as api from '../../services/ragApi';

export const Dashboard: React.FC = () => {
  const store = useRAGStore();

  const steps = [
    { id: 'collection', title: '뉴스 수집', description: 'NewsAPI로 최신 기사 수집', icon: <Newspaper size={18} /> },
    { id: 'chunking', title: 'Chunking', description: '텍스트를 검색 단위로 분할', icon: <Layers size={18} /> },
    { id: 'embedding', title: 'Embedding', description: '벡터로 변환 (text-embedding-3-small)', icon: <Cpu size={18} /> },
    { id: 'storage', title: 'VectorDB 저장', description: 'ChromaDB에 임베딩 저장', icon: <Database size={18} /> },
    { id: 'search', title: '유사도 검색', description: 'Cosine Similarity Top-K', icon: <Search size={18} /> },
    { id: 'generation', title: 'GPT 응답', description: 'GPT-4o-mini 컨텍스트 생성', icon: <MessageSquareQuote size={18} /> },
  ];

  // Step 1: Fetch news
  const handleFetchNews = useCallback(async () => {
    store.setStepStatus('collection', 'loading');
    try {
      const articles = await api.fetchNews(store.newsQuery);
      store.setArticles(articles);
      store.setStepStatus('collection', 'success');
      store.setActiveStep('collection');
    } catch (e: any) {
      store.setStepStatus('collection', 'error', e.message);
    }
  }, [store.newsQuery]);

  // Step 2: Chunk articles
  const handleChunk = useCallback(async () => {
    if (!store.articles.length) return;
    store.setStepStatus('chunking', 'loading');
    try {
      const chunks = await api.chunkAllArticles(store.articles, store.chunkSize, store.chunkOverlap);
      store.setChunks(chunks);
      store.setStepStatus('chunking', 'success');
      store.setActiveStep('chunking');
    } catch (e: any) {
      store.setStepStatus('chunking', 'error', e.message);
    }
  }, [store.articles, store.chunkSize, store.chunkOverlap]);

  // Step 3: Generate embeddings
  const handleEmbed = useCallback(async () => {
    if (!store.chunks.length) return;
    store.setStepStatus('embedding', 'loading');
    try {
      const embeddings = await api.generateEmbeddings(store.chunks);
      store.setEmbeddings(embeddings);
      store.setStepStatus('embedding', 'success');
      store.setActiveStep('embedding');
    } catch (e: any) {
      store.setStepStatus('embedding', 'error', e.message);
    }
  }, [store.chunks]);

  // Step 4: Store in ChromaDB
  const handleStore = useCallback(async () => {
    if (!store.embeddings.length) return;
    store.setStepStatus('storage', 'loading');
    try {
      const { stats } = await api.storeEmbeddings(store.embeddings);
      store.setStorageStats(stats);
      store.setStepStatus('storage', 'success');
      store.setActiveStep('storage');
    } catch (e: any) {
      store.setStepStatus('storage', 'error', e.message);
    }
  }, [store.embeddings]);

  // Step 5: Similarity search
  const handleSearch = useCallback(async () => {
    if (!store.searchQuery) return;
    store.setStepStatus('search', 'loading');
    try {
      const { results } = await api.searchSimilar(store.searchQuery, store.topK);
      store.setSearchResults(results);
      store.setStepStatus('search', 'success');
      store.setActiveStep('search');
    } catch (e: any) {
      store.setStepStatus('search', 'error', e.message);
    }
  }, [store.searchQuery, store.topK]);

  // Step 6: Chat / GPT response
  const handleChat = useCallback(async () => {
    if (!store.searchQuery) return;
    store.setStepStatus('generation', 'loading');
    try {
      const response = await api.generateAnswer(store.searchQuery, store.topK);
      store.setChatResponse(response);
      store.setStepStatus('generation', 'success');
      store.setActiveStep('generation');
    } catch (e: any) {
      store.setStepStatus('generation', 'error', e.message);
    }
  }, [store.searchQuery, store.topK]);

  // Run full pipeline
  const handleRunAll = useCallback(async () => {
    await handleFetchNews();
    await handleChunk();
    await handleEmbed();
    await handleStore();
    await handleSearch();
    await handleChat();
  }, [handleFetchNews, handleChunk, handleEmbed, handleStore, handleSearch, handleChat]);

  const getStepStatusForCard = (id: string): 'pending' | 'processing' | 'completed' => {
    const s = store.stepStatuses[id];
    if (s === 'loading') return 'processing';
    if (s === 'success') return 'completed';
    return 'pending';
  };

  const completedCount = Object.values(store.stepStatuses).filter(s => s === 'success').length;
  const isAnyLoading = Object.values(store.stepStatuses).some(s => s === 'loading');

  return (
    <div className="min-h-screen bg-[#09090b] text-foreground font-sans">
      <Header />
      <main className="max-w-screen-2xl mx-auto px-4 py-6">

        {/* Pipeline overview */}
        <section className="mb-8">
          <div className="flex items-center justify-between mb-5">
            <div>
              <h2 className="text-lg font-bold flex items-center gap-2">
                <BrainCircuit className="w-5 h-5 text-blue-400" />
                RAG 파이프라인
              </h2>
              <p className="text-xs text-muted-foreground mt-0.5">
                각 단계를 클릭하거나 전체 실행 버튼으로 파이프라인을 구동하세요
              </p>
            </div>
            <div className="flex items-center gap-3">
              <div className="text-xs text-muted-foreground font-mono bg-muted/30 px-3 py-1.5 rounded-full">
                {completedCount}/6 단계 완료
              </div>
              <button
                onClick={handleRunAll}
                disabled={isAnyLoading}
                className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-500 disabled:opacity-50 text-white text-xs font-bold rounded-full transition-all shadow-lg shadow-blue-500/20"
              >
                {isAnyLoading ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <PlayCircle className="w-3.5 h-3.5" />}
                전체 실행
              </button>
            </div>
          </div>

          {/* Step cards */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
            {steps.map((step, i) => (
              <div key={step.id} className="relative">
                <PipelineStepCard
                  id={step.id}
                  title={step.title}
                  description={step.description}
                  icon={step.icon}
                  status={getStepStatusForCard(step.id)}
                  isActive={store.activeStep === step.id}
                  onClick={() => store.setActiveStep(step.id)}
                />
                {i < steps.length - 1 && (
                  <ChevronRight className="absolute -right-2 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground/30 hidden lg:block z-10" />
                )}
              </div>
            ))}
          </div>
        </section>

        {/* Main content area */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">

          {/* Left: Controls panel */}
          <aside className="lg:col-span-3 space-y-4">
            {/* News query */}
            <ControlCard title="뉴스 검색 키워드">
              <input
                value={store.newsQuery}
                onChange={(e) => store.setNewsQuery(e.target.value)}
                className="w-full bg-muted/30 border border-border rounded-lg px-3 py-2 text-xs focus:outline-none focus:ring-1 focus:ring-blue-500 mb-2"
                placeholder="OpenAI, NVIDIA, AI..."
              />
              <ActionButton
                onClick={handleFetchNews}
                loading={store.stepStatuses.collection === 'loading'}
                done={store.stepStatuses.collection === 'success'}
                label="뉴스 수집"
                icon={<Newspaper className="w-3 h-3" />}
              />
            </ControlCard>

            {/* Chunk settings */}
            <ControlCard title="Chunking 설정">
              <label className="text-[10px] text-muted-foreground">Chunk Size: {store.chunkSize}</label>
              <input type="range" min={200} max={1000} step={50} value={store.chunkSize}
                onChange={(e) => store.setChunkSize(Number(e.target.value))}
                className="w-full h-1 accent-blue-500 mb-2" />
              <label className="text-[10px] text-muted-foreground">Overlap: {store.chunkOverlap}</label>
              <input type="range" min={0} max={300} step={50} value={store.chunkOverlap}
                onChange={(e) => store.setChunkOverlap(Number(e.target.value))}
                className="w-full h-1 accent-purple-500 mb-3" />
              <ActionButton
                onClick={handleChunk}
                loading={store.stepStatuses.chunking === 'loading'}
                done={store.stepStatuses.chunking === 'success'}
                disabled={!store.articles.length}
                label={`청킹 실행 (${store.articles.length}개 기사)`}
                icon={<Layers className="w-3 h-3" />}
              />
            </ControlCard>

            {/* Embed + Store */}
            <ControlCard title="Embedding & 저장">
              <ActionButton
                onClick={handleEmbed}
                loading={store.stepStatuses.embedding === 'loading'}
                done={store.stepStatuses.embedding === 'success'}
                disabled={!store.chunks.length}
                label={`임베딩 생성 (${store.chunks.length} chunks)`}
                icon={<Cpu className="w-3 h-3" />}
                className="mb-2"
              />
              <ActionButton
                onClick={handleStore}
                loading={store.stepStatuses.storage === 'loading'}
                done={store.stepStatuses.storage === 'success'}
                disabled={!store.embeddings.length}
                label="ChromaDB 저장"
                icon={<Database className="w-3 h-3" />}
                variant="purple"
              />
            </ControlCard>

            {/* Query + Chat */}
            <ControlCard title="질문 & 검색">
              <textarea
                value={store.searchQuery}
                onChange={(e) => store.setSearchQuery(e.target.value)}
                rows={3}
                className="w-full bg-muted/30 border border-border rounded-lg px-3 py-2 text-xs focus:outline-none focus:ring-1 focus:ring-blue-500 mb-2 resize-none"
                placeholder="질문을 입력하세요..."
              />
              <label className="text-[10px] text-muted-foreground">Top-K: {store.topK}</label>
              <input type="range" min={1} max={5} step={1} value={store.topK}
                onChange={(e) => store.setTopK(Number(e.target.value))}
                className="w-full h-1 accent-emerald-500 mb-3" />
              <ActionButton
                onClick={handleSearch}
                loading={store.stepStatuses.search === 'loading'}
                done={store.stepStatuses.search === 'success'}
                disabled={store.stepStatuses.storage !== 'success'}
                label="유사도 검색"
                icon={<Search className="w-3 h-3" />}
                className="mb-2"
              />
              <ActionButton
                onClick={handleChat}
                loading={store.stepStatuses.generation === 'loading'}
                done={store.stepStatuses.generation === 'success'}
                disabled={store.stepStatuses.storage !== 'success'}
                label="GPT 답변 생성"
                icon={<MessageSquareQuote className="w-3 h-3" />}
                variant="gradient"
              />
            </ControlCard>

            {/* Storage stats */}
            {store.storageStats && (
              <ControlCard title="Vector DB 통계">
                <div className="space-y-2">
                  <StatRow label="총 벡터 수" value={String(store.storageStats.totalVectors)} />
                  <StatRow label="저장 방식" value={store.storageStats.storageType} />
                  <StatRow label="ChromaDB" value={store.storageStats.isChromaDB ? '연결됨' : '비활성 (In-Memory)'} />
                </div>
              </ControlCard>
            )}
          </aside>

          {/* Right: Detail view */}
          <div className="lg:col-span-9">
            <AnimatePresence mode="wait">
              <motion.div
                key={store.activeStep}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25 }}
                className="bg-card/40 border border-border rounded-2xl overflow-hidden min-h-[600px]"
              >
                {/* Panel header */}
                <div className="flex items-center gap-3 px-5 py-4 border-b border-border bg-card/60">
                  <div className="p-2 bg-blue-500/10 rounded-lg text-blue-400">
                    {steps.find(s => s.id === store.activeStep)?.icon}
                  </div>
                  <div>
                    <h3 className="text-sm font-bold">{steps.find(s => s.id === store.activeStep)?.title}</h3>
                    <p className="text-[10px] text-muted-foreground uppercase tracking-widest">Detailed Visualization</p>
                  </div>
                  <StepError error={store.stepErrors[store.activeStep]} />
                </div>

                {/* Panel body */}
                <div className="p-5 overflow-y-auto max-h-[700px]">
                  {store.activeStep === 'collection' && (
                    <div>
                      {store.articles.length === 0 ? (
                        <EmptyState icon={<Newspaper />} message="좌측에서 뉴스를 수집하세요" />
                      ) : (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          {store.articles.map(a => (
                            <NewsArticleCard
                              key={a.id}
                              article={a}
                              isSelected={store.selectedArticleId === a.id}
                              onSelect={() => store.setSelectedArticleId(a.id)}
                            />
                          ))}
                        </div>
                      )}
                    </div>
                  )}

                  {store.activeStep === 'chunking' && (
                    <div>
                      <div className="bg-blue-500/5 border border-blue-500/20 p-4 rounded-xl mb-5">
                        <h4 className="text-[11px] font-bold text-blue-400 uppercase mb-1">Recursive Character Text Splitter</h4>
                        <p className="text-xs text-muted-foreground">
                          Chunk Size: {store.chunkSize} · Overlap: {store.chunkOverlap} · 총 {store.chunks.length}개 청크 생성됨
                        </p>
                      </div>
                      {store.chunks.length === 0 ? (
                        <EmptyState icon={<Layers />} message="뉴스 수집 후 청킹을 실행하세요" />
                      ) : (
                        <div className="space-y-3">
                          {store.chunks.map((c, i) => <ChunkCard key={c.id} chunk={c} index={i} />)}
                        </div>
                      )}
                    </div>
                  )}

                  {store.activeStep === 'embedding' && (
                    <div>
                      <div className="grid grid-cols-3 gap-3 mb-5">
                        <InfoPill label="모델" value="text-embedding-3-small" />
                        <InfoPill label="Dimensions" value="1,536" />
                        <InfoPill label="생성된 임베딩" value={String(store.embeddings.length)} />
                      </div>
                      {store.embeddings.length === 0 ? (
                        <EmptyState icon={<Cpu />} message="청킹 후 임베딩을 생성하세요" />
                      ) : (
                        <div className="space-y-4">
                          {store.embeddings.map((e, i) => <EmbeddingCard key={e.id} embedding={e} index={i} />)}
                        </div>
                      )}
                    </div>
                  )}

                  {store.activeStep === 'storage' && (
                    <div className="flex flex-col items-center justify-center py-16 text-center">
                      <div className="relative w-40 h-40 mb-8">
                        <motion.div animate={{ rotate: 360 }} transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
                          className="absolute inset-0 border-2 border-dashed border-blue-500/30 rounded-full" />
                        <motion.div animate={{ rotate: -360 }} transition={{ duration: 15, repeat: Infinity, ease: 'linear' }}
                          className="absolute inset-5 border-2 border-dashed border-purple-500/30 rounded-full" />
                        <div className="absolute inset-0 flex items-center justify-center">
                          <Database className="w-10 h-10 text-blue-400" />
                        </div>
                      </div>
                      {store.storageStats ? (
                        <>
                          <h4 className="text-lg font-bold mb-2 text-emerald-400">인덱싱 완료!</h4>
                          <p className="text-sm text-muted-foreground mb-4">
                            {store.storageStats.totalVectors}개의 벡터가 {store.storageStats.storageType}에 저장되었습니다
                          </p>
                          <p className="text-xs text-muted-foreground/60 max-w-xs">
                            HNSW 알고리즘을 통한 빠른 유사도 검색이 가능합니다
                          </p>
                        </>
                      ) : (
                        <EmptyState icon={<Database />} message="임베딩 생성 후 저장을 실행하세요" />
                      )}
                    </div>
                  )}

                  {store.activeStep === 'search' && (
                    <div>
                      <div className="flex items-center gap-3 p-3 bg-blue-500/10 rounded-xl mb-5 border border-blue-500/20">
                        <Search className="w-4 h-4 text-blue-400 flex-shrink-0" />
                        <p className="text-xs text-blue-300 italic">"{store.searchQuery}"</p>
                      </div>
                      {store.searchResults.length === 0 ? (
                        <EmptyState icon={<Search />} message="질문을 입력하고 유사도 검색을 실행하세요" />
                      ) : (
                        <div className="space-y-3">
                          <p className="text-[10px] text-muted-foreground uppercase font-bold">Top-{store.searchResults.length} 유사 청크</p>
                          {store.searchResults.map(r => <SimilarityResultCard key={r.id} result={r} />)}
                        </div>
                      )}
                    </div>
                  )}

                  {store.activeStep === 'generation' && (
                    <GPTResponseCard
                      chatResponse={store.chatResponse}
                      isLoading={store.stepStatuses.generation === 'loading'}
                    />
                  )}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </section>
      </main>
    </div>
  );
};

// ── Small helper components ───────────────────────────────────────────────────

const ControlCard: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => (
  <div className="bg-card/40 border border-border rounded-xl p-4">
    <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider mb-3">{title}</p>
    {children}
  </div>
);

interface ActionButtonProps {
  onClick: () => void;
  loading: boolean;
  done: boolean;
  label: string;
  icon: React.ReactNode;
  disabled?: boolean;
  className?: string;
  variant?: 'default' | 'purple' | 'gradient';
}

const ActionButton: React.FC<ActionButtonProps> = ({
  onClick, loading, done, label, icon, disabled, className = '', variant = 'default'
}) => {
  const base = 'w-full flex items-center justify-center gap-2 px-3 py-2 text-xs font-bold rounded-lg transition-all disabled:opacity-40';
  const styles = {
    default: 'bg-blue-600 hover:bg-blue-500 text-white',
    purple: 'bg-purple-600 hover:bg-purple-500 text-white',
    gradient: 'bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white',
  };

  return (
    <button onClick={onClick} disabled={disabled || loading} className={`${base} ${styles[variant]} ${className}`}>
      {loading ? <Loader2 className="w-3 h-3 animate-spin" /> : done ? <CheckCircle2 className="w-3 h-3 text-emerald-300" /> : icon}
      {label}
    </button>
  );
};

const StatRow: React.FC<{ label: string; value: string }> = ({ label, value }) => (
  <div className="flex justify-between items-center">
    <span className="text-[10px] text-muted-foreground">{label}</span>
    <span className="text-[10px] font-mono font-bold">{value}</span>
  </div>
);

const InfoPill: React.FC<{ label: string; value: string }> = ({ label, value }) => (
  <div className="bg-muted/20 rounded-xl p-3 text-center">
    <p className="text-[10px] text-muted-foreground uppercase mb-1">{label}</p>
    <p className="text-xs font-mono font-bold">{value}</p>
  </div>
);

const StepError: React.FC<{ error?: string }> = ({ error }) => {
  if (!error) return null;
  return (
    <div className="ml-auto flex items-center gap-1.5 text-xs text-red-400 bg-red-500/10 border border-red-500/20 px-3 py-1.5 rounded-full">
      <AlertCircle className="w-3 h-3" />
      {error.slice(0, 60)}
    </div>
  );
};

const EmptyState: React.FC<{ icon: React.ReactNode; message: string }> = ({ icon, message }) => (
  <div className="flex flex-col items-center justify-center py-20 text-center text-muted-foreground/40">
    <div className="mb-4 opacity-30 scale-150">{icon}</div>
    <p className="text-sm">{message}</p>
  </div>
);
