import React from 'react';
import { motion } from 'motion/react';
import { Search, Quote, Trophy } from 'lucide-react';
import { SimilarityResult } from '../../types/rag';

interface SimilarityResultCardProps {
  result: SimilarityResult;
}

export const SimilarityResultCard: React.FC<SimilarityResultCardProps> = ({ result }) => {
  // Convert score (0-1 usually, higher better) to percentage for Cosine Similarity
  // Note: Chroma/VectorDB scores might be distances (lower better), 
  // but we usually normalize for visualization
  const similarityPercent = Math.round(result.score * 100);

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      className="bg-card/40 border border-border rounded-2xl overflow-hidden group hover:border-emerald-500/30 transition-all duration-300"
    >
      <div className="p-5">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className={`p-2 rounded-xl flex items-center justify-center ${
              result.rank === 1 ? 'bg-emerald-500/20 text-emerald-400' : 'bg-muted text-muted-foreground'
            }`}>
              {result.rank === 1 ? <Trophy className="w-4 h-4" /> : <span className="text-xs font-bold font-mono">#{result.rank}</span>}
            </div>
            <div>
              <h4 className="text-[11px] font-bold text-muted-foreground uppercase tracking-widest">Similarity Match</h4>
              <p className="text-xs font-medium text-muted-foreground">{result.source}</p>
            </div>
          </div>
          
          <div className="text-right">
            <p className="text-[10px] font-bold text-emerald-400 uppercase tracking-tighter mb-1">Cosine Similarity</p>
            <div className="flex items-center gap-2">
              <div className="w-24 h-1.5 bg-muted rounded-full overflow-hidden">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: `${similarityPercent}%` }}
                  className="h-full bg-emerald-500"
                />
              </div>
              <span className="text-xs font-mono font-bold text-emerald-400">{result.score.toFixed(4)}</span>
            </div>
          </div>
        </div>

        <div className="relative">
          <Quote className="absolute -top-1 -left-1 w-8 h-8 text-muted-foreground/10" />
          <p className="text-xs leading-relaxed text-foreground/90 font-medium pl-5 italic">
            {result.text}
          </p>
        </div>
      </div>
      
      <div className="px-5 py-2.5 border-t border-border/40 bg-muted/20 flex items-center justify-between">
        <span className="text-[9px] font-mono text-muted-foreground uppercase tracking-widest">
          Rank {result.rank} · chunk-id: {result.chunkId.slice(0, 10)}...
        </span>
        <div className="flex items-center gap-2">
           <Search className="w-3 h-3 text-muted-foreground/40" />
        </div>
      </div>
    </motion.div>
  );
};
