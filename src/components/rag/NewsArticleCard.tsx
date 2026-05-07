import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Calendar, Globe, ExternalLink, ChevronDown, ChevronUp } from 'lucide-react';
import { NewsArticle } from '../../types/rag';

interface NewsArticleCardProps {
  article: NewsArticle;
  isSelected?: boolean;
  onSelect?: () => void;
}

export const NewsArticleCard: React.FC<NewsArticleCardProps> = ({ article, isSelected, onSelect }) => {
  const [expanded, setExpanded] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className={`rounded-xl border-2 transition-all duration-300 overflow-hidden cursor-pointer ${
        isSelected
          ? 'border-blue-500 bg-blue-500/5'
          : 'border-border bg-card/50 hover:border-blue-500/40'
      }`}
      onClick={onSelect}
    >
      <div className="p-4">
        <div className="flex items-center justify-between mb-2">
          <span className="text-[10px] font-bold uppercase tracking-wider bg-blue-500/10 text-blue-400 px-2 py-0.5 rounded-full border border-blue-500/20">
            {article.category}
          </span>
          <div className="flex items-center gap-1 text-[10px] text-muted-foreground">
            <Calendar className="w-3 h-3" />
            {article.date}
          </div>
        </div>

        <h4 className="text-sm font-bold leading-tight mb-2 line-clamp-2">{article.title}</h4>

        <div className={`text-xs text-muted-foreground leading-relaxed transition-all ${expanded ? '' : 'line-clamp-2'}`}>
          {article.content}
        </div>

        <button
          className="mt-2 text-[10px] text-blue-400 flex items-center gap-0.5 hover:text-blue-300 transition-colors"
          onClick={(e) => { e.stopPropagation(); setExpanded(!expanded); }}
        >
          {expanded ? <><ChevronUp className="w-3 h-3" />접기</> : <><ChevronDown className="w-3 h-3" />전체 보기</>}
        </button>
      </div>

      <div className="px-4 py-2.5 border-t border-border/50 bg-muted/10 flex items-center justify-between">
        <div className="flex items-center gap-1.5 text-[10px] text-muted-foreground">
          <Globe className="w-3 h-3" />
          <span className="font-medium">{article.source}</span>
          {article.author && <span>· {article.author}</span>}
        </div>
        {article.url && (
          <a
            href={article.url}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[10px] text-blue-400 flex items-center gap-0.5 hover:underline"
            onClick={(e) => e.stopPropagation()}
          >
            <ExternalLink className="w-3 h-3" />
          </a>
        )}
      </div>
    </motion.div>
  );
};
