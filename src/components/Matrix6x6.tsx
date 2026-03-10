import type { Position } from '@/hooks/usePlayfair';
import { cn } from '@/lib/utils';

interface Matrix6x6Props {
  matrix: string[][];
  highlightPositions?: Position[];
  highlightPair?: { pos1: Position; pos2: Position } | null;
  title?: string;
}

export function Matrix6x6({ 
  matrix, 
  highlightPositions = [], 
  highlightPair = null,
  title = 'Matriks Kunci 6×6'
}: Matrix6x6Props) {
  const isHighlighted = (row: number, col: number): boolean => {
    return highlightPositions.some(pos => pos.row === row && pos.col === col);
  };

  const isPairHighlighted = (row: number, col: number): 'first' | 'second' | null => {
    if (!highlightPair) return null;
    if (highlightPair.pos1.row === row && highlightPair.pos1.col === col) return 'first';
    if (highlightPair.pos2.row === row && highlightPair.pos2.col === col) return 'second';
    return null;
  };

  return (
    <div className="flex flex-col items-center">
      <h3 className="text-lg font-semibold mb-3 text-slate-800">{title}</h3>
      
      {/* Header kolom */}
      <div className="flex mb-1">
        <div className="w-8"></div>
        {[1, 2, 3, 4, 5, 6].map(col => (
          <div key={col} className="w-10 h-8 flex items-center justify-center text-xs font-medium text-slate-500">
            {col}
          </div>
        ))}
      </div>
      
      {/* Matriks */}
      <div className="flex flex-col gap-1">
        {matrix.map((row, rowIndex) => (
          <div key={rowIndex} className="flex gap-1">
            {/* Header baris */}
            <div className="w-8 flex items-center justify-center text-xs font-medium text-slate-500">
              {rowIndex + 1}
            </div>
            
            {row.map((char, colIndex) => {
              const pairHighlight = isPairHighlighted(rowIndex, colIndex);
              const isPosHighlighted = isHighlighted(rowIndex, colIndex);
              
              return (
                <div
                  key={`${rowIndex}-${colIndex}`}
                  className={cn(
                    'w-10 h-10 flex items-center justify-center text-sm font-bold rounded-md border-2 transition-all duration-200',
                    pairHighlight === 'first' && 'bg-blue-500 text-white border-blue-600 scale-110 shadow-lg z-10',
                    pairHighlight === 'second' && 'bg-emerald-500 text-white border-emerald-600 scale-110 shadow-lg z-10',
                    isPosHighlighted && !pairHighlight && 'bg-amber-400 text-slate-900 border-amber-500',
                    !pairHighlight && !isPosHighlighted && 'bg-white text-slate-700 border-slate-200 hover:border-slate-300'
                  )}
                >
                  {char}
                </div>
              );
            })}
          </div>
        ))}
      </div>
      
      {/* Legenda */}
      <div className="flex gap-4 mt-4 text-xs">
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-blue-500 rounded border border-blue-600"></div>
          <span className="text-slate-600">Karakter 1</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-emerald-500 rounded border border-emerald-600"></div>
          <span className="text-slate-600">Karakter 2</span>
        </div>
      </div>
    </div>
  );
}
