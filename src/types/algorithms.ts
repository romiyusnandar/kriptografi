export interface Algorithm {
  id: string;
  name: string;
  description: string;
  category: 'substitution' | 'transposition' | 'modern';
  icon: string;
  component: React.ComponentType;
}

export interface AlgorithmCategory {
  id: string;
  name: string;
  description: string;
}

export const categories: AlgorithmCategory[] = [
  {
    id: 'substitution',
    name: 'Cipher Substitusi',
    description: 'Algoritma yang mengganti karakter dengan karakter lain'
  },
  {
    id: 'transposition',
    name: 'Cipher Transposisi',
    description: 'Algoritma yang mengubah urutan karakter'
  },
  {
    id: 'modern',
    name: 'Cipher Modern',
    description: 'Algoritma kriptografi modern'
  }
];
