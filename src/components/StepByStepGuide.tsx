import type { StepDetail } from '@/hooks/usePlayfair';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import { ArrowRight, ArrowDown, MoveDiagonal } from 'lucide-react';

interface StepByStepGuideProps {
  steps: StepDetail[];
  currentStep: number;
  onStepClick: (step: number) => void;
}

export function StepByStepGuide({ steps, currentStep, onStepClick }: StepByStepGuideProps) {
  const getRuleIcon = (rule: 'same_row' | 'same_col' | 'rectangle') => {
    switch (rule) {
      case 'same_row':
        return <ArrowRight className="w-4 h-4" />;
      case 'same_col':
        return <ArrowDown className="w-4 h-4" />;
      case 'rectangle':
        return <MoveDiagonal className="w-4 h-4" />;
    }
  };

  const getRuleLabel = (rule: 'same_row' | 'same_col' | 'rectangle') => {
    switch (rule) {
      case 'same_row':
        return 'Baris Sama';
      case 'same_col':
        return 'Kolom Sama';
      case 'rectangle':
        return 'Persegi Panjang';
    }
  };

  const getRuleColor = (rule: 'same_row' | 'same_col' | 'rectangle') => {
    switch (rule) {
      case 'same_row':
        return 'bg-blue-100 text-blue-700 border-blue-200';
      case 'same_col':
        return 'bg-purple-100 text-purple-700 border-purple-200';
      case 'rectangle':
        return 'bg-amber-100 text-amber-700 border-amber-200';
    }
  };

  return (
    <Card className="h-full">
      <CardHeader className="pb-3">
        <CardTitle className="text-lg flex items-center gap-2">
          Langkah Demi Langkah
          <Badge variant="secondary" className="font-mono">
            {steps.length} langkah
          </Badge>
        </CardTitle>
      </CardHeader>
      <CardContent className="p-0">
        <ScrollArea className="h-[400px] px-4">
          <div className="space-y-3 pb-4">
            {steps.map((step, index) => (
              <div
                key={step.step}
                onClick={() => onStepClick(index)}
                className={`
                  p-4 rounded-lg border-2 cursor-pointer transition-all duration-200
                  ${currentStep === index 
                    ? 'border-indigo-500 bg-indigo-50 shadow-md' 
                    : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50'
                  }
                `}
              >
                <div className="flex items-start gap-3">
                  <div className={`
                    w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold shrink-0
                    ${currentStep === index 
                      ? 'bg-indigo-500 text-white' 
                      : 'bg-slate-200 text-slate-600'
                    }
                  `}>
                    {step.step}
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-2">
                      <Badge variant="outline" className={`${getRuleColor(step.rule)} flex items-center gap-1`}>
                        {getRuleIcon(step.rule)}
                        {getRuleLabel(step.rule)}
                      </Badge>
                    </div>
                    
                    <div className="flex items-center gap-2 mb-2">
                      <span className="px-2 py-1 bg-slate-100 rounded font-mono text-sm font-bold text-slate-700">
                        {step.pair}
                      </span>
                      <ArrowRight className="w-4 h-4 text-slate-400" />
                      <span className="px-2 py-1 bg-emerald-100 rounded font-mono text-sm font-bold text-emerald-700">
                        {step.encryptedPair}
                      </span>
                    </div>
                    
                    <p className="text-sm text-slate-600 leading-relaxed">
                      {step.description}
                    </p>
                    
                    <div className="mt-2 text-xs text-slate-500">
                      Posisi: ({step.pos1.row + 1}, {step.pos1.col + 1}) & ({step.pos2.row + 1}, {step.pos2.col + 1})
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </ScrollArea>
      </CardContent>
    </Card>
  );
}
