import React from 'react';
import { motion } from 'motion/react';
import { MessageSquareQuote, Cpu, Sparkles, BookOpen, Loader2 } from 'lucide-react';
import { ChatResponse } from '../../types/rag';

interface GPTResponseCardProps {
  chatResponse: ChatResponse | null;
  isLoading: boolean;
}

export const GPTResponseCard: React.FC<GPTResponseCardProps> = ({ chatResponse, isLoading }) => {
  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center py-24 text-center">
        <motion.div 
          animate={{ rotate: 360, scale: [1, 1.1, 1] }} 
          transition={{ rotate: { duration: 2, repeat: Infinity, ease: 'linear' }, scale: { duration: 1.5, repeat: Infinity } }}
          className="mb-6 p-4 bg-blue-500/10 rounded-full"
        >
          <Sparkles className="w-10 h-10 text-blue-400" />
        </motion.div>
        <h4 className="text-lg font-bold mb-2">GPT 응답 생성 중...</h4>
        <p className="text-sm text-muted-foreground">검색된 컨텍스트를 바탕으로 답변을 구성하고 있습니다</p>
        <div className="mt-8 flex gap-2">
          <Loader2 className="w-4 h-4 animate-spin text-blue-500" />
          <span className="text-xs font-mono text-muted-foreground">gpt-4o-mini is thinking</span>
        </div>
      </div>
    );
  }

  if (!chatResponse) return null;

  return (
    <div className="space-y-6">
      {/* Response Panel */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-blue-600/5 border-2 border-blue-500/30 rounded-2xl overflow-hidden"
      >
        <div className="px-6 py-4 border-b border-blue-500/20 bg-blue-500/10 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-blue-500 text-white rounded-lg">
              <MessageSquareQuote className="w-4 h-4" />
            </div>
            <div>
              <h4 className="text-[11px] font-bold text-blue-400 uppercase tracking-widest">Final Answer</h4>
              <p className="text-xs font-bold">RAG 기반 생성 결과</p>
            </div>
          </div>
          <div className="flex items-center gap-1.5 px-3 py-1 bg-card/80 border border-blue-500/20 rounded-full">
            <Cpu className="w-3 h-3 text-blue-400" />
            <span className="text-[10px] font-mono font-bold text-muted-foreground">{chatResponse.model}</span>
          </div>
        </div>

        <div className="p-6">
          <div className="prose prose-invert prose-sm max-w-none">
            <p className="text-sm leading-relaxed text-foreground/90 whitespace-pre-wrap">
              {chatResponse.response}
            </p>
          </div>
          
          <div className="mt-8 pt-6 border-t border-blue-500/10 flex items-center justify-between">
            <div className="flex items-center gap-4">
               <div className="flex -space-x-2">
                 {chatResponse.usedChunks.map((_, i) => (
                   <div key={i} className="w-6 h-6 rounded-full border-2 border-card bg-emerald-500/20 flex items-center justify-center">
                     <span className="text-[9px] font-bold text-emerald-400">{i+1}</span>
                   </div>
                 ))}
               </div>
               <span className="text-[10px] text-muted-foreground font-medium">{chatResponse.usedChunks.length}개의 컨텍스트 기사 참고됨</span>
            </div>
            <span className="text-[10px] text-muted-foreground italic">Fact-checked by RAG Pipeline</span>
          </div>
        </div>
      </motion.div>

      {/* Used Chunks Reference */}
      <div className="space-y-3">
        <div className="flex items-center gap-2 mb-2 px-1">
          <BookOpen className="w-4 h-4 text-emerald-400" />
          <h5 className="text-[11px] font-bold uppercase tracking-widest text-muted-foreground">Reference Chunks</h5>
        </div>
        
        {chatResponse.usedChunks.map((chunk, i) => (
          <motion.div
            key={chunk.id}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.1 }}
            className="bg-card/20 border border-border/40 rounded-xl p-4 flex gap-4"
          >
            <div className="flex-shrink-0 w-8 h-8 rounded-lg bg-muted flex items-center justify-center font-mono font-bold text-xs">
              {i + 1}
            </div>
            <div>
               <p className="text-xs font-bold text-muted-foreground mb-1 underline decoration-emerald-500/30 underline-offset-4">{chunk.source}</p>
               <p className="text-[11px] text-muted-foreground leading-relaxed line-clamp-2 italic">
                 "{chunk.text}"
               </p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};
