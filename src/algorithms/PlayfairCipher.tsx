import { useState } from 'react';
import { usePlayfair, type Position } from '@/hooks/usePlayfair';
import { Matrix6x6 } from '@/components/Matrix6x6';
import { StepByStepGuide } from '@/components/StepByStepGuide';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { ScrollArea } from '@/components/ui/scroll-area';
import { 
  Lock, 
  Unlock, 
  RefreshCw, 
  Key, 
  FileText, 
  Shield, 
  Info,
  ChevronLeft,
  ChevronRight,
  BookOpen,
  Grid3X3
} from 'lucide-react';

export function PlayfairCipher() {
  const {
    key,
    setKey,
    plainText,
    setPlainText,
    cipherText,
    setCipherText,
    result,
    currentMatrix,
    handleEncrypt,
    handleDecrypt,
    reset
  } = usePlayfair();

  const [currentStep, setCurrentStep] = useState(0);
  const [activeTab, setActiveTab] = useState('encrypt');

  // Dapatkan posisi yang di-highlight berdasarkan langkah saat ini
  const getHighlightPair = (): { pos1: Position; pos2: Position } | null => {
    if (!result || result.steps.length === 0) return null;
    const step = result.steps[currentStep];
    if (!step) return null;
    return { pos1: step.pos1, pos2: step.pos2 };
  };

  // Navigasi langkah
  const goToStep = (step: number) => {
    if (result && step >= 0 && step < result.steps.length) {
      setCurrentStep(step);
    }
  };

  const nextStep = () => goToStep(currentStep + 1);
  const prevStep = () => goToStep(currentStep - 1);

  return (
    <div className="space-y-6">
      {/* Header Info */}
      <div className="text-center mb-6">
        <div className="flex items-center justify-center gap-3 mb-2">
          <Grid3X3 className="w-8 h-8 text-indigo-600" />
          <h2 className="text-3xl font-bold text-slate-900">Playfair Cipher 6×6</h2>
        </div>
        <p className="text-slate-600 max-w-2xl mx-auto">
          Implementasi algoritma kriptografi Playfair Cipher dengan matriks 6×6 
          menggunakan karakter A-Z dan 0-9 (mod 36)
        </p>
        <div className="flex justify-center gap-2 mt-4">
          <Badge variant="outline" className="bg-indigo-50 text-indigo-700 border-indigo-200">
            Matriks 6×6
          </Badge>
          <Badge variant="outline" className="bg-emerald-50 text-emerald-700 border-emerald-200">
            A-Z + 0-9
          </Badge>
          <Badge variant="outline" className="bg-amber-50 text-amber-700 border-amber-200">
            Mod 36
          </Badge>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        {/* Panel Kiri: Input dan Kontrol */}
        <div className="space-y-6">
          {/* Input Key */}
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-lg flex items-center gap-2">
                <Key className="w-5 h-5" />
                Kunci Enkripsi
              </CardTitle>
              <CardDescription>
                Masukkan kunci untuk menghasilkan matriks 6×6
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <Label htmlFor="key">Kunci (A-Z, 0-9)</Label>
                <Input
                  id="key"
                  value={key}
                  onChange={(e) => setKey(e.target.value.toUpperCase())}
                  placeholder="Contoh: SECURITY2024"
                  className="font-mono"
                />
                <p className="text-xs text-slate-500">
                  Karakter unik: {new Set(key.toUpperCase().replace(/[^A-Z0-9]/g, '').split('')).size} / 36
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Tabs Enkripsi/Dekripsi */}
          <Tabs value={activeTab} onValueChange={setActiveTab}>
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="encrypt" className="flex items-center gap-2">
                <Lock className="w-4 h-4" />
                Enkripsi
              </TabsTrigger>
              <TabsTrigger value="decrypt" className="flex items-center gap-2">
                <Unlock className="w-4 h-4" />
                Dekripsi
              </TabsTrigger>
            </TabsList>

            <TabsContent value="encrypt" className="mt-4">
              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="text-lg flex items-center gap-2">
                    <FileText className="w-5 h-5" />
                    Plaintext
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="plaintext">Teks yang akan dienkripsi</Label>
                    <textarea
                      id="plaintext"
                      value={plainText}
                      onChange={(e) => setPlainText(e.target.value.toUpperCase())}
                      placeholder="Masukkan teks..."
                      className="w-full min-h-[100px] p-3 rounded-md border border-slate-200 font-mono text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 resize-y"
                    />
                  </div>
                  <Button 
                    onClick={handleEncrypt} 
                    className="w-full"
                    disabled={!key || !plainText}
                  >
                    <Lock className="w-4 h-4 mr-2" />
                    Enkripsi
                  </Button>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="decrypt" className="mt-4">
              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="text-lg flex items-center gap-2">
                    <Shield className="w-5 h-5" />
                    Ciphertext
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="ciphertext">Teks yang akan didekripsi</Label>
                    <textarea
                      id="ciphertext"
                      value={cipherText}
                      onChange={(e) => setCipherText(e.target.value.toUpperCase())}
                      placeholder="Masukkan ciphertext..."
                      className="w-full min-h-[100px] p-3 rounded-md border border-slate-200 font-mono text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 resize-y"
                    />
                  </div>
                  <Button 
                    onClick={handleDecrypt} 
                    className="w-full"
                    variant="secondary"
                    disabled={!key || !cipherText}
                  >
                    <Unlock className="w-4 h-4 mr-2" />
                    Dekripsi
                  </Button>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>

          {/* Hasil */}
          {result && (
            <Card className="border-indigo-200 bg-indigo-50/50">
              <CardHeader className="pb-3">
                <CardTitle className="text-lg text-indigo-900">
                  Hasil {activeTab === 'encrypt' ? 'Enkripsi' : 'Dekripsi'}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label className="text-indigo-700">Input:</Label>
                  <div className="p-3 bg-white rounded-md border border-indigo-100 font-mono text-sm break-all">
                    {activeTab === 'encrypt' ? plainText : cipherText}
                  </div>
                </div>
                <div>
                  <Label className="text-indigo-700">Output:</Label>
                  <div className="p-3 bg-white rounded-md border border-indigo-100 font-mono text-sm font-bold text-indigo-700 break-all">
                    {activeTab === 'encrypt' ? result.encryptedText : result.decryptedText}
                  </div>
                </div>
                <Button onClick={reset} variant="outline" className="w-full">
                  <RefreshCw className="w-4 h-4 mr-2" />
                  Reset
                </Button>
              </CardContent>
            </Card>
          )}

          {/* Informasi */}
          <Alert>
            <Info className="w-4 h-4" />
            <AlertDescription>
              <p className="text-sm">
                <strong>Karakter yang didukung:</strong> A-Z dan 0-9 (36 karakter)
              </p>
              <p className="text-sm mt-1">
                <strong>Aturan:</strong> Pasangan huruf yang sama akan dipisahkan dengan 'X'. 
                Jika panjang ganjil, ditambahkan 'X' di akhir.
              </p>
            </AlertDescription>
          </Alert>
        </div>

        {/* Panel Kanan: Matriks dan Langkah */}
        <div className="space-y-6">
          {/* Matriks */}
          <Card>
            <CardContent className="p-6">
              <Matrix6x6 
                matrix={currentMatrix}
                highlightPair={getHighlightPair()}
              />
            </CardContent>
          </Card>

          {/* Langkah Demi Langkah */}
          {result && result.steps.length > 0 && (
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-lg flex items-center gap-2">
                  <BookOpen className="w-5 h-5" />
                  Studi Kasus Manual
                </CardTitle>
                <CardDescription>
                  Klik langkah untuk melihat detail dalam matriks
                </CardDescription>
              </CardHeader>
              <CardContent>
                {/* Navigasi Langkah */}
                <div className="flex items-center justify-between mb-4">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={prevStep}
                    disabled={currentStep === 0}
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </Button>
                  <span className="text-sm font-medium">
                    Langkah {currentStep + 1} dari {result.steps.length}
                  </span>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={nextStep}
                    disabled={currentStep === result.steps.length - 1}
                  >
                    <ChevronRight className="w-4 h-4" />
                  </Button>
                </div>

                {/* Detail Langkah Saat Ini */}
                <div className="mb-4 p-4 bg-slate-50 rounded-lg border border-slate-200">
                  <div className="flex items-center gap-2 mb-2">
                    <Badge variant="default">Langkah {result.steps[currentStep].step}</Badge>
                    <span className="font-mono font-bold text-lg">
                      {result.steps[currentStep].pair}
                    </span>
                    <span className="text-slate-400">→</span>
                    <span className="font-mono font-bold text-lg text-emerald-600">
                      {result.steps[currentStep].encryptedPair}
                    </span>
                  </div>
                  <p className="text-sm text-slate-600">
                    {result.steps[currentStep].description}
                  </p>
                </div>

                {/* Daftar Semua Langkah */}
                <StepByStepGuide
                  steps={result.steps}
                  currentStep={currentStep}
                  onStepClick={setCurrentStep}
                />
              </CardContent>
            </Card>
          )}

          {/* Penjelasan Algoritma */}
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-lg">Penjelasan Algoritma</CardTitle>
            </CardHeader>
            <CardContent>
              <ScrollArea className="h-[250px]">
                <div className="space-y-4 text-sm text-slate-600">
                  <div>
                    <h4 className="font-semibold text-slate-800 mb-1">1. Pembentukan Matriks</h4>
                    <p>
                      Matriks 6×6 dibentuk dari kunci yang dimasukkan. Karakter-karakter unik dari kunci 
                      diletakkan pertama, diikuti oleh sisa karakter A-Z dan 0-9 yang belum ada.
                    </p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-slate-800 mb-1">2. Preprocessing Teks</h4>
                    <p>
                      Teks diubah ke huruf besar dan dihapus karakter non-valid. Jika ada pasangan 
                      huruf yang sama, disisipkan 'X' di antaranya. Jika panjang ganjil, ditambahkan 'X' di akhir.
                    </p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-slate-800 mb-1">3. Aturan Enkripsi</h4>
                    <ul className="list-disc list-inside space-y-1 ml-2">
                      <li><strong>Baris Sama:</strong> Geser ke kanan (mod 6)</li>
                      <li><strong>Kolom Sama:</strong> Geser ke bawah (mod 6)</li>
                      <li><strong>Persegi Panjang:</strong> Tukar kolom</li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-semibold text-slate-800 mb-1">4. Aturan Dekripsi</h4>
                    <ul className="list-disc list-inside space-y-1 ml-2">
                      <li><strong>Baris Sama:</strong> Geser ke kiri (mod 6)</li>
                      <li><strong>Kolom Sama:</strong> Geser ke atas (mod 6)</li>
                      <li><strong>Persegi Panjang:</strong> Tukar kolom</li>
                    </ul>
                  </div>
                </div>
              </ScrollArea>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
