import React from 'react';
import { motion } from 'motion/react';
import { Binary, Database, Cpu } from 'lucide-react';
import { Embedding } from '../../types/rag';

interface EmbeddingCardProps {
  embedding: Embedding;
  index: number;
}

export const EmbeddingCard: React.FC<EmbeddingCardProps> = ({ embedding, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: index * 0.05 }}
      className="bg-card/40 border border-border rounded-2xl p-5 hover:border-blue-500/30 transition-all duration-300 group"
    >
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="p-2.5 bg-blue-500/10 rounded-xl text-blue-400 group-hover:scale-110 transition-transform">
            <Cpu className="w-4 h-4" />
          </div>
          <div>
            <h4 className="text-[11px] font-bold text-muted-foreground uppercase tracking-widest leading-none mb-1">Vector Embedding</h4>
            <p className="text-xs font-mono font-bold text-blue-400">emb-{embedding.chunkId.slice(0, 8)}...</p>
          </div>
        </div>
        <div className="text-right">
          <span className="text-[10px] bg-muted px-2 py-1 rounded-lg text-muted-foreground font-mono">
            {embedding.dimensions} dims
          </span>
        </div>
      </div>

      <div className="bg-muted/30 rounded-xl p-4 mb-4 border border-border/40">
        <p className="text-[10px] text-muted-foreground/60 mb-2 uppercase font-bold flex items-center gap-1.5">
          <Binary className="w-3 h-3" />
          Visual Preview (First 8 Dims)
        </p>
        <div className="flex items-end gap-1.5 h-16">
          {embedding.previewVector.map((val, i) => {
            const height = Math.abs(val) * 100 + 10;
            return (
              <motion.div
                key={i}
                initial={{ height: 0 }}
                animate={{ height: `${Math.min(height, 100)}%` }}
                className={`flex-1 rounded-t-sm ${val > 0 ? 'bg-blue-500/60' : 'bg-purple-500/60'}`}
                title={val.toFixed(4)}
              />
            );
          })}
        </div>
        <div className="grid grid-cols-4 gap-1.5 mt-3">
          {embedding.previewVector.slice(0, 4).map((val, i) => (
            <div key={i} className="bg-card/60 p-1.5 rounded-lg border border-border/40 text-center">
              <span className="text-[9px] font-mono text-muted-foreground block mb-0.5">dim {i}</span>
              <span className="text-[10px] font-mono font-bold text-blue-400">
                {val > 0 ? '+' : ''}{val.toFixed(3)}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="flex items-center justify-between mt-4">
        <div className="flex items-center gap-1.5 text-[10px] text-muted-foreground">
          <Database className="w-3 h-3" />
          <span>Chunk: {embedding.chunkId.slice(0, 10)}...</span>
        </div>
        <button className="text-[10px] text-blue-400 font-bold hover:underline">RAW VECTOR</button>
      </div>
    </motion.div>
  );
};
