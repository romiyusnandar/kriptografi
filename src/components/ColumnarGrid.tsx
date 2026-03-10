import { cn } from '@/lib/utils';

interface ColumnarGridProps {
  grid: string[][];
  cipherKey: string;
  columnOrder: number[];
  highlightedColumn?: number | null;
  showReadOrder?: boolean;
  isDecrypt?: boolean;
}

export function ColumnarGrid({ 
  grid, 
  cipherKey, 
  highlightedColumn = null,
  showReadOrder = false,
  isDecrypt = false
}: ColumnarGridProps) {
  if (!grid || grid.length === 0 || !cipherKey || cipherKey.length === 0) {
    return (
      <div className="text-center text-slate-500 py-8">
        Masukkan kunci dan teks untuk melihat grid
      </div>
    );
  }

  const numCols = cipherKey.length;

  // Get sorted key with indices
  const keyWithIndices = cipherKey.split('').map((char, idx) => ({ char, idx }));
  const sortedKey = [...keyWithIndices].sort((a, b) => a.char.localeCompare(b.char));

  return (
    <div className="flex flex-col items-center">
      <div className="space-y-2">
        {/* Header: Key Characters */}
        <div className="flex">
          <div className="w-10"></div>
          {cipherKey.split('').map((char, idx) => (
            <div 
              key={`key-${idx}`} 
              className={cn(
                'w-12 h-10 flex items-center justify-center font-bold text-sm border-2 rounded-md mx-0.5',
                highlightedColumn === idx 
                  ? 'bg-indigo-500 text-white border-indigo-600' 
                  : 'bg-slate-100 text-slate-700 border-slate-200'
              )}
            >
              {char}
            </div>
          ))}
        </div>

        {/* Header: Column Numbers */}
        <div className="flex">
          <div className="w-10"></div>
          {Array.from({ length: numCols }, (_, idx) => (
            <div 
              key={`col-${idx}`} 
              className="w-12 h-6 flex items-center justify-center text-xs text-slate-500 mx-0.5"
            >
              {idx}
            </div>
          ))}
        </div>

        {/* Read Order Indicator */}
        {showReadOrder && (
          <div className="flex">
            <div className="w-10 flex items-center justify-center text-xs text-slate-500">
              Urut
            </div>
            {sortedKey.map((item, sortedIdx) => (
              <div 
                key={`order-${item.idx}`} 
                className={cn(
                  'w-12 h-8 flex items-center justify-center text-sm font-bold rounded-md mx-0.5',
                  highlightedColumn === item.idx 
                    ? 'bg-emerald-500 text-white' 
                    : 'bg-emerald-100 text-emerald-700'
                )}
              >
                {sortedIdx + 1}
              </div>
            ))}
          </div>
        )}

        {/* Grid Content */}
        <div className="space-y-1">
          {grid.map((row, rowIdx) => (
            <div key={`row-${rowIdx}`} className="flex">
              <div className="w-10 flex items-center justify-center text-xs font-medium text-slate-500">
                {rowIdx + 1}
              </div>
              {row.map((cell, colIdx) => (
                <div
                  key={`cell-${rowIdx}-${colIdx}`}
                  className={cn(
                    'w-12 h-12 flex items-center justify-center text-lg font-mono font-bold border-2 rounded-md mx-0.5 transition-all duration-200',
                    highlightedColumn === colIdx 
                      ? isDecrypt 
                        ? 'bg-blue-500 text-white border-blue-600 scale-105 shadow-lg' 
                        : 'bg-emerald-500 text-white border-emerald-600 scale-105 shadow-lg'
                      : cell 
                        ? 'bg-white text-slate-700 border-slate-200' 
                        : 'bg-slate-50 text-slate-300 border-slate-100'
                  )}
                >
                  {cell || (isDecrypt ? '' : 'X')}
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* Legend */}
      <div className="flex gap-4 mt-4 text-xs">
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-indigo-500 rounded border border-indigo-600"></div>
          <span className="text-slate-600">Kunci/Kolom</span>
        </div>
        {showReadOrder && (
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-emerald-500 rounded border border-emerald-600"></div>
            <span className="text-slate-600">Urutan Baca</span>
          </div>
        )}
      </div>
    </div>
  );
}
