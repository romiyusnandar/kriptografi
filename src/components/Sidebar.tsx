import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Badge } from '@/components/ui/badge';
import { 
  Shield, 
  Lock, 
  ArrowRightLeft, 
  Grid3X3, 
  Table2, 
  Code2,
  ChevronRight,
  BookOpen
} from 'lucide-react';

export interface AlgorithmInfo {
  id: string;
  name: string;
  description: string;
  category: 'substitution' | 'transposition' | 'modern';
  icon: React.ReactNode;
  isAvailable: boolean;
}

interface SidebarProps {
  selectedAlgorithm: string;
  onSelectAlgorithm: (id: string) => void;
  isOpen: boolean;
  onToggle: () => void;
}

const algorithms: AlgorithmInfo[] = [
  {
    id: 'playfair',
    name: 'Playfair Cipher',
    description: 'Cipher substitusi digram dengan matriks 5×5 atau 6×6',
    category: 'substitution',
    icon: <Grid3X3 className="w-5 h-5" />,
    isAvailable: true
  },
  {
    id: 'columnar',
    name: 'Columnar Transposition',
    description: 'Cipher transposisi berbasis kolom dengan kunci',
    category: 'transposition',
    icon: <Table2 className="w-5 h-5" />,
    isAvailable: true
  },
  {
    id: 'railfence',
    name: 'Rail Fence Cipher',
    description: 'Cipher transposisi dengan pola zigzag',
    category: 'transposition',
    icon: <ArrowRightLeft className="w-5 h-5" />,
    isAvailable: false
  },
  {
    id: 'caesar',
    name: 'Caesar Cipher',
    description: 'Cipher substitusi dengan pergeseran karakter',
    category: 'substitution',
    icon: <Lock className="w-5 h-5" />,
    isAvailable: false
  },
  {
    id: 'vigenere',
    name: 'Vigenère Cipher',
    description: 'Cipher substitusi polialfabetik dengan kunci',
    category: 'substitution',
    icon: <Code2 className="w-5 h-5" />,
    isAvailable: false
  }
];

const groupedAlgorithms = algorithms.reduce((acc, algo) => {
  if (!acc[algo.category]) {
    acc[algo.category] = [];
  }
  acc[algo.category].push(algo);
  return acc;
}, {} as Record<string, AlgorithmInfo[]>);

const categoryLabels: Record<string, { name: string; color: string }> = {
  substitution: { name: 'Cipher Substitusi', color: 'bg-blue-100 text-blue-700 border-blue-200' },
  transposition: { name: 'Cipher Transposisi', color: 'bg-emerald-100 text-emerald-700 border-emerald-200' },
  modern: { name: 'Cipher Modern', color: 'bg-purple-100 text-purple-700 border-purple-200' }
};

export function Sidebar({ selectedAlgorithm, onSelectAlgorithm, isOpen, onToggle }: SidebarProps) {
  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={onToggle}
        />
      )}

      {/* Sidebar */}
      <aside 
        className={cn(
          'fixed lg:static inset-y-0 left-0 z-50 w-72 bg-white border-r border-slate-200 transition-transform duration-300 ease-in-out',
          isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0 lg:w-72',
          !isOpen && 'lg:w-0 lg:overflow-hidden lg:border-r-0'
        )}
      >
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="p-4 border-b border-slate-200">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-indigo-600 rounded-lg flex items-center justify-center">
                <Shield className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="font-bold text-slate-900">KriptoLab</h1>
                <p className="text-xs text-slate-500">Algoritma Kriptografi</p>
              </div>
            </div>
          </div>

          {/* Algorithm List */}
          <ScrollArea className="flex-1">
            <div className="p-4 space-y-6">
              {Object.entries(groupedAlgorithms).map(([category, algos]) => (
                <div key={category}>
                  <Badge 
                    variant="outline" 
                    className={`mb-3 ${categoryLabels[category]?.color || ''}`}
                  >
                    {categoryLabels[category]?.name || category}
                  </Badge>
                  
                  <div className="space-y-1">
                    {algos.map((algo) => (
                      <button
                        key={algo.id}
                        onClick={() => algo.isAvailable && onSelectAlgorithm(algo.id)}
                        disabled={!algo.isAvailable}
                        className={cn(
                          'w-full flex items-start gap-3 p-3 rounded-lg text-left transition-all duration-200',
                          selectedAlgorithm === algo.id 
                            ? 'bg-indigo-50 border-2 border-indigo-500' 
                            : 'bg-white border-2 border-transparent hover:bg-slate-50',
                          !algo.isAvailable && 'opacity-50 cursor-not-allowed'
                        )}
                      >
                        <div className={cn(
                          'p-2 rounded-md shrink-0',
                          selectedAlgorithm === algo.id 
                            ? 'bg-indigo-100 text-indigo-600' 
                            : 'bg-slate-100 text-slate-600'
                        )}>
                          {algo.icon}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2">
                            <span className={cn(
                              'font-medium text-sm',
                              selectedAlgorithm === algo.id ? 'text-indigo-900' : 'text-slate-700'
                            )}>
                              {algo.name}
                            </span>
                            {!algo.isAvailable && (
                              <Badge variant="secondary" className="text-[10px]">Soon</Badge>
                            )}
                          </div>
                          <p className="text-xs text-slate-500 mt-0.5 line-clamp-2">
                            {algo.description}
                          </p>
                        </div>
                        {selectedAlgorithm === algo.id && (
                          <ChevronRight className="w-4 h-4 text-indigo-500 shrink-0 self-center" />
                        )}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </ScrollArea>

          {/* Footer */}
          <div className="p-4 border-t border-slate-200">
            <div className="flex items-center gap-2 text-xs text-slate-500">
              <BookOpen className="w-4 h-4" />
              <span>{algorithms.filter(a => a.isAvailable).length} algoritma tersedia</span>
            </div>
          </div>
        </div>
      </aside>

      {/* Toggle Button (when sidebar is closed) */}
      {!isOpen && (
        <Button
          variant="outline"
          size="icon"
          onClick={onToggle}
          className="fixed left-4 top-4 z-30 lg:flex hidden"
        >
          <ChevronRight className="w-4 h-4" />
        </Button>
      )}
    </>
  );
}
