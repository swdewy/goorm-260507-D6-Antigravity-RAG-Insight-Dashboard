export interface ChunkData {
  id: string;
  articleId: string;
  text: string;
  index: number;
  tokenCount: number;
  startChar: number;
  endChar: number;
}

export async function splitText(
  text: string, 
  articleId: string, 
  options: { chunkSize: number, chunkOverlap: number }
): Promise<ChunkData[]> {
  const { chunkSize, chunkOverlap } = options;
  const chunks: ChunkData[] = [];
  
  // Simple character-based recursive splitter simulation
  let start = 0;
  let index = 0;

  while (start < text.length) {
    let end = start + chunkSize;
    
    // Look for a good split point (period or newline) if not at end
    if (end < text.length) {
      const lastPeriod = text.lastIndexOf('. ', end);
      const lastNewline = text.lastIndexOf('\n', end);
      const bestSplit = Math.max(lastPeriod, lastNewline);
      
      if (bestSplit > start + chunkSize * 0.5) {
        end = bestSplit + 1;
      }
    } else {
      end = text.length;
    }

    const chunkText = text.substring(start, end).trim();
    
    if (chunkText.length > 0) {
      chunks.push({
        id: `chunk-${articleId}-${index}`,
        articleId,
        text: chunkText,
        index,
        tokenCount: Math.ceil(chunkText.length / 4), // Rough estimate
        startChar: start,
        endChar: end
      });
      index++;
    }

    start = end - chunkOverlap;
    if (start < 0) start = 0;
    if (end >= text.length) break;
  }

  return chunks;
}
