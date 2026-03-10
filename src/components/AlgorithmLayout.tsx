import type { ReactNode } from 'react';
import { Button } from '@/components/ui/button';
import { Menu, X } from 'lucide-react';

interface AlgorithmLayoutProps {
  children: ReactNode;
  title: string;
  description: string;
  isSidebarOpen: boolean;
  onToggleSidebar: () => void;
}

export function AlgorithmLayout({ 
  children, 
  title, 
  description, 
  isSidebarOpen, 
  onToggleSidebar 
}: AlgorithmLayoutProps) {
  return (
    <div className="flex-1 flex flex-col min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 px-4 py-4 lg:px-8">
        <div className="flex items-center gap-4">
          <Button
            variant="outline"
            size="icon"
            onClick={onToggleSidebar}
            className="shrink-0"
          >
            {isSidebarOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </Button>
          
          <div className="flex-1 min-w-0">
            <h1 className="text-xl lg:text-2xl font-bold text-slate-900 truncate">{title}</h1>
            <p className="text-sm text-slate-600 hidden sm:block">{description}</p>
          </div>
        </div>
      </header>

      {/* Content */}
      <main className="flex-1 p-4 lg:p-8 overflow-auto">
        <div className="max-w-7xl mx-auto">
          {children}
        </div>
      </main>
    </div>
  );
}
