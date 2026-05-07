import React from 'react';
import { motion } from 'motion/react';
import { Scissors, Hash } from 'lucide-react';
import { Chunk } from '../../types/rag';

interface ChunkCardProps {
  chunk: Chunk;
  index: number;
  isHighlighted?: boolean;
}

const colorPalette = [
  { border: 'border-blue-500/40', bg: 'bg-blue-500/5', badge: 'bg-blue-500/10 text-blue-400 border-blue-500/20', label: 'text-blue-400' },
  { border: 'border-purple-500/40', bg: 'bg-purple-500/5', badge: 'bg-purple-500/10 text-purple-400 border-purple-500/20', label: 'text-purple-400' },
  { border: 'border-emerald-500/40', bg: 'bg-emerald-500/5', badge: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20', label: 'text-emerald-400' },
  { border: 'border-amber-500/40', bg: 'bg-amber-500/5', badge: 'bg-amber-500/10 text-amber-400 border-amber-500/20', label: 'text-amber-400' },
  { border: 'border-rose-500/40', bg: 'bg-rose-500/5', badge: 'bg-rose-500/10 text-rose-400 border-rose-500/20', label: 'text-rose-400' },
];

export const ChunkCard: React.FC<ChunkCardProps> = ({ chunk, index, isHighlighted }) => {
  const colors = colorPalette[index % colorPalette.length];

  return (
    <motion.div
      initial={{ opacity: 0, x: -10 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: index * 0.05 }}
      className={`rounded-xl border-2 p-4 transition-all duration-200 ${colors.border} ${colors.bg} ${
        isHighlighted ? 'ring-2 ring-blue-500/50 scale-[1.01]' : ''
      }`}
    >
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <div className="bg-muted/50 p-1.5 rounded-md">
            <Scissors className={`w-3.5 h-3.5 ${colors.label}`} />
          </div>
          <span className={`text-[10px] font-mono font-bold uppercase tracking-wider ${colors.label}`}>
            Chunk #{index + 1}
          </span>
          <span className="text-[10px] text-muted-foreground font-mono">[{chunk.articleId}]</span>
        </div>

        <div className="flex items-center gap-2">
          <span className={`text-[10px] font-mono border px-2 py-0.5 rounded-full ${colors.badge}`}>{chunk.tokenCount} tokens</span>
          <span className="text-[10px] text-muted-foreground font-mono bg-muted/30 px-2 py-0.5 rounded-full">{chunk.text.length} chars</span>
        </div>
      </div>

      <p className="text-xs leading-relaxed text-foreground/85 font-medium italic border-l-2 border-muted pl-3">
        "{chunk.text}"
      </p>

      <div className="mt-3 flex items-center gap-2 text-[9px] text-muted-foreground/60 font-mono">
        <Hash className="w-2.5 h-2.5" />
        <span>pos [{chunk.startChar}:{chunk.endChar}]</span>
      </div>
    </motion.div>
  );
};
