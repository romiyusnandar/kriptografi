import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Construction, Clock, ArrowLeft } from 'lucide-react';

interface ComingSoonProps {
  algorithmName: string;
  description: string;
  onBack?: () => void;
}

export function ComingSoon({ algorithmName, description, onBack }: ComingSoonProps) {
  return (
    <div className="flex items-center justify-center min-h-[60vh]">
      <Card className="max-w-lg w-full text-center">
        <CardHeader>
          <div className="flex justify-center mb-4">
            <div className="w-20 h-20 bg-amber-100 rounded-full flex items-center justify-center">
              <Construction className="w-10 h-10 text-amber-600" />
            </div>
          </div>
          <CardTitle className="text-2xl">{algorithmName}</CardTitle>
          <CardDescription>{description}</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <Badge variant="secondary" className="text-lg px-4 py-2">
            <Clock className="w-4 h-4 mr-2" />
            Coming Soon
          </Badge>
          
          <p className="text-slate-600">
            Algoritma ini sedang dalam pengembangan. Silakan gunakan algoritma lain yang tersedia.
          </p>

          {onBack && (
            <Button onClick={onBack} variant="outline">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Kembali ke Playfair Cipher
            </Button>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
