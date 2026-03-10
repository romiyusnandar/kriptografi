import { useState } from 'react';
import { Sidebar } from '@/components/Sidebar';
import { AlgorithmLayout } from '@/components/AlgorithmLayout';
import { PlayfairCipher } from '@/algorithms/PlayfairCipher';
import { ColumnarTransposition } from '@/algorithms/ColumnarTransposition';
import { ComingSoon } from '@/algorithms/ComingSoon';

// Definisi algoritma yang tersedia
const algorithmInfo: Record<string, { name: string; description: string }> = {
  playfair: {
    name: 'Playfair Cipher 6×6',
    description: 'Cipher substitusi digram dengan matriks 6×6 menggunakan A-Z dan 0-9'
  },
  columnar: {
    name: 'Columnar Transposition',
    description: 'Cipher transposisi berbasis kolom dengan kunci'
  },
  railfence: {
    name: 'Rail Fence Cipher',
    description: 'Cipher transposisi dengan pola zigzag'
  },
  caesar: {
    name: 'Caesar Cipher',
    description: 'Cipher substitusi dengan pergeseran karakter'
  },
  vigenere: {
    name: 'Vigenère Cipher',
    description: 'Cipher substitusi polialfabetik dengan kunci'
  }
};

function App() {
  const [selectedAlgorithm, setSelectedAlgorithm] = useState('playfair');
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen);

  // Render komponen berdasarkan algoritma yang dipilih
  const renderAlgorithm = () => {
    switch (selectedAlgorithm) {
      case 'playfair':
        return <PlayfairCipher />;
      case 'columnar':
        return <ColumnarTransposition />;
      case 'railfence':
        return (
          <ComingSoon 
            algorithmName="Rail Fence Cipher"
            description="Cipher transposisi dengan pola zigzag"
            onBack={() => setSelectedAlgorithm('playfair')}
          />
        );
      case 'caesar':
        return (
          <ComingSoon 
            algorithmName="Caesar Cipher"
            description="Cipher substitusi dengan pergeseran karakter"
            onBack={() => setSelectedAlgorithm('playfair')}
          />
        );
      case 'vigenere':
        return (
          <ComingSoon 
            algorithmName="Vigenère Cipher"
            description="Cipher substitusi polialfabetik dengan kunci"
            onBack={() => setSelectedAlgorithm('playfair')}
          />
        );
      default:
        return <PlayfairCipher />;
    }
  };

  const currentAlgo = algorithmInfo[selectedAlgorithm] || algorithmInfo.playfair;

  return (
    <div className="flex min-h-screen bg-slate-50">
      {/* Sidebar */}
      <Sidebar
        selectedAlgorithm={selectedAlgorithm}
        onSelectAlgorithm={setSelectedAlgorithm}
        isOpen={isSidebarOpen}
        onToggle={toggleSidebar}
      />

      {/* Main Content */}
      <AlgorithmLayout
        title={currentAlgo.name}
        description={currentAlgo.description}
        isSidebarOpen={isSidebarOpen}
        onToggleSidebar={toggleSidebar}
      >
        {renderAlgorithm()}
      </AlgorithmLayout>
    </div>
  );
}

export default App;
