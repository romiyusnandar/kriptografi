import { useState } from 'react';
import { useColumnar } from '@/hooks/useColumnar';
import { ColumnarGrid } from '@/components/ColumnarGrid';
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
  Table2,
} from 'lucide-react';

export function ColumnarTransposition() {
  const {
    key,
    setKey,
    plainText,
    setPlainText,
    cipherText,
    setCipherText,
    result,
    processedKey,
    columnOrder,
    handleEncrypt,
    handleDecrypt,
    reset,
  } = useColumnar();

  const [currentStep, setCurrentStep] = useState(0);
  const [activeTab, setActiveTab] = useState('encrypt');
  const [highlightedColumn, setHighlightedColumn] = useState<number | null>(null);

  const goToStep = (step: number) => {
    if (result && step >= 0 && step < result.steps.length) {
      setCurrentStep(step);
      if (result.steps[step].columnOrder.length > 0) {
        const lastCol = result.steps[step].columnOrder[result.steps[step].columnOrder.length - 1];
        setHighlightedColumn(lastCol);
      } else {
        setHighlightedColumn(null);
      }
    }
  };

  const nextStep = () => goToStep(currentStep + 1);
  const prevStep = () => goToStep(currentStep - 1);

  return (
    <div className="space-y-6">
      <div className="text-center mb-6">
        <div className="flex items-center justify-center gap-3 mb-2">
          <Table2 className="w-8 h-8 text-emerald-600" />
          <h2 className="text-3xl font-bold text-slate-900">Columnar Transposition</h2>
        </div>
        <p className="text-slate-600 max-w-2xl mx-auto">
          Cipher transposisi yang mengubah urutan karakter berdasarkan kunci kolom. Karakter diatur
          dalam grid dan dibaca kolom per kolom sesuai urutan alfabet kunci.
        </p>
        <div className="flex justify-center gap-2 mt-4">
          <Badge variant="outline" className="bg-emerald-50 text-emerald-700 border-emerald-200">
            Transposisi
          </Badge>
          <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-200">
            Berbasis Kunci
          </Badge>
          <Badge variant="outline" className="bg-amber-50 text-amber-700 border-amber-200">
            Grid/Table
          </Badge>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        <div className="space-y-6">
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-lg flex items-center gap-2">
                <Key className="w-5 h-5" />
                Kunci Enkripsi
              </CardTitle>
              <CardDescription>
                Masukkan kunci untuk menentukan urutan kolom (A-Z dan 0-9)
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <Label htmlFor="key">Kunci (A-Z, 0-9, tanpa spasi)</Label>
                <Input
                  id="key"
                  value={key}
                  onChange={(e) => setKey(e.target.value.toUpperCase())}
                  placeholder="Contoh: SECURE123"
                  className="font-mono"
                />
                {processedKey && (
                  <div className="mt-3 p-3 bg-slate-50 rounded-lg">
                    <p className="text-sm text-slate-600 mb-1">Kunci diproses:</p>
                    <p className="font-mono font-bold text-lg tracking-wider">{processedKey}</p>
                    {columnOrder.length > 0 && (
                      <div className="mt-2 text-sm">
                        <span className="text-slate-500">Urutan kolom (indeks 0): </span>
                        <span className="font-mono text-emerald-600">
                          {columnOrder
                            .map((idx, i) => `${idx}${i < columnOrder.length - 1 ? ' -> ' : ''}`)
                            .join('')}
                        </span>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </CardContent>
          </Card>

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
                      className="w-full min-h-[100px] p-3 rounded-md border border-slate-200 font-mono text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 resize-y"
                    />
                  </div>
                  <Button
                    onClick={handleEncrypt}
                    className="w-full bg-emerald-600 hover:bg-emerald-700"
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
                      className="w-full min-h-[100px] p-3 rounded-md border border-slate-200 font-mono text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 resize-y"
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

          {result && (
            <Card className="border-emerald-200 bg-emerald-50/50">
              <CardHeader className="pb-3">
                <CardTitle className="text-lg text-emerald-900">
                  Hasil {activeTab === 'encrypt' ? 'Enkripsi' : 'Dekripsi'}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label className="text-emerald-700">Input:</Label>
                  <div className="p-3 bg-white rounded-md border border-emerald-100 font-mono text-sm break-all">
                    {activeTab === 'encrypt' ? plainText : cipherText}
                  </div>
                </div>
                <div>
                  <Label className="text-emerald-700">Output:</Label>
                  <div className="p-3 bg-white rounded-md border border-emerald-100 font-mono text-sm font-bold text-emerald-700 break-all">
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

          <Alert>
            <Info className="w-4 h-4" />
            <AlertDescription>
              <p className="text-sm">
                <strong>Cara kerja:</strong> Teks diisi ke dalam grid baris per baris, kemudian
                dibaca kolom per kolom sesuai urutan alfabet kunci.
              </p>
              <p className="text-sm mt-1">
                <strong>Contoh:</strong> Kunci "CAB" berarti baca kolom 2 (A), lalu 1 (B), lalu 3
                (C).
              </p>
            </AlertDescription>
          </Alert>
        </div>

        <div className="space-y-6">
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-lg flex items-center gap-2">
                <Table2 className="w-5 h-5" />
                Visualisasi Grid
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <ColumnarGrid
                grid={result?.grid || []}
                cipherKey={processedKey}
                columnOrder={columnOrder}
                highlightedColumn={highlightedColumn}
                showReadOrder={true}
                isDecrypt={activeTab === 'decrypt'}
              />
            </CardContent>
          </Card>

          {result && result.steps.length > 0 && (
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-lg flex items-center gap-2">
                  <BookOpen className="w-5 h-5" />
                  Studi Kasus Manual
                </CardTitle>
                <CardDescription>Klik langkah untuk melihat detail dalam grid</CardDescription>
              </CardHeader>
              <CardContent>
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

                <div className="mb-4 p-4 bg-slate-50 rounded-lg border border-slate-200">
                  <div className="flex items-center gap-2 mb-2">
                    <Badge
                      variant="default"
                      className={activeTab === 'encrypt' ? 'bg-emerald-600' : 'bg-blue-600'}
                    >
                      Langkah {result.steps[currentStep].step}
                    </Badge>
                    {result.steps[currentStep].action === 'fill' && (
                      <Badge variant="outline">Mengisi Grid</Badge>
                    )}
                    {result.steps[currentStep].action === 'read' && (
                      <Badge variant="outline" className="border-emerald-200 text-emerald-700">
                        Membaca Kolom
                      </Badge>
                    )}
                    {result.steps[currentStep].action === 'reconstruct' && (
                      <Badge variant="outline" className="border-blue-200 text-blue-700">
                        Rekonstruksi
                      </Badge>
                    )}
                  </div>
                  <p className="text-sm text-slate-600">{result.steps[currentStep].description}</p>
                </div>

                <ScrollArea className="h-[250px]">
                  <div className="space-y-2">
                    {result.steps.map((step, index) => (
                      <div
                        key={step.step}
                        onClick={() => goToStep(index)}
                        className={`
                          p-3 rounded-lg border-2 cursor-pointer transition-all duration-200
                          ${
                            currentStep === index
                              ? activeTab === 'encrypt'
                                ? 'border-emerald-500 bg-emerald-50'
                                : 'border-blue-500 bg-blue-50'
                              : 'border-slate-200 bg-white hover:border-slate-300'
                          }
                        `}
                      >
                        <div className="flex items-center gap-2">
                          <div
                            className={`
                              w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold
                              ${
                                currentStep === index
                                  ? activeTab === 'encrypt'
                                    ? 'bg-emerald-500 text-white'
                                    : 'bg-blue-500 text-white'
                                  : 'bg-slate-200 text-slate-600'
                              }
                            `}
                          >
                            {step.step}
                          </div>
                          <p className="text-sm text-slate-700 line-clamp-2">{step.description}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </ScrollArea>
              </CardContent>
            </Card>
          )}

          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-lg">Penjelasan Algoritma</CardTitle>
            </CardHeader>
            <CardContent>
              <ScrollArea className="h-[280px]">
                <div className="space-y-4 text-sm text-slate-600">
                  <div>
                    <h4 className="font-semibold text-slate-800 mb-1">1. Pembentukan Grid</h4>
                    <p>
                      Plaintext diisi ke dalam grid baris per baris. Jumlah kolom sesuai dengan
                      panjang kunci. Jika sel terakhir kosong, diisi dengan 'X'.
                    </p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-slate-800 mb-1">2. Urutan Kunci</h4>
                    <p>
                      Karakter-karakter kunci diurutkan secara alfabetis untuk menentukan urutan
                      pembacaan kolom. Contoh: kunci "ZEBRA" diurutkan menjadi "ABERZ", sehingga
                      kolom dibaca: 2, 3, 4, 5, 1.
                    </p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-slate-800 mb-1">3. Enkripsi</h4>
                    <p>
                      Ciphertext dihasilkan dengan membaca grid kolom per kolom sesuai urutan kunci
                      yang sudah diurutkan. Setiap kolom dibaca dari atas ke bawah.
                    </p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-slate-800 mb-1">4. Dekripsi</h4>
                    <p>
                      Untuk dekripsi, ciphertext dibagi sesuai panjang kolom, lalu kolom-kolom
                      diisi ke grid sesuai urutan kunci. Plaintext dibaca baris per baris.
                    </p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-slate-800 mb-1">5. Keamanan</h4>
                    <p>
                      Columnar Transposition lebih aman dari Caesar Cipher karena tidak mengubah
                      karakter, hanya mengubah urutannya. Namun, masih bisa dipecahkan dengan
                      analisis frekuensi pola.
                    </p>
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
