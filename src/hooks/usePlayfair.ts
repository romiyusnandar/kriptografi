import { useState, useCallback, useMemo } from 'react';

// Karakter yang digunakan: A-Z dan 0-9 (36 karakter total)
const CHARACTERS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
const MOD = 36;
const SIZE = 6;

export interface Position {
  row: number;
  col: number;
}

export interface StepDetail {
  step: number;
  description: string;
  pair: string;
  pos1: Position;
  pos2: Position;
  encryptedPair: string;
  rule: 'same_row' | 'same_col' | 'rectangle';
}

export interface PlayfairResult {
  matrix: string[][];
  encryptedText: string;
  decryptedText: string;
  steps: StepDetail[];
}

export function usePlayfair() {
  const [key, setKey] = useState<string>('');
  const [plainText, setPlainText] = useState<string>('');
  const [cipherText, setCipherText] = useState<string>('');
  const [result, setResult] = useState<PlayfairResult | null>(null);

  // Generate matriks 6x6 dari key
  const generateMatrix = useCallback((inputKey: string): string[][] => {
    const normalizedKey = inputKey
      .toUpperCase()
      .replace(/[^A-Z0-9]/g, '')
      .split('')
      .filter((char, index, self) => self.indexOf(char) === index);
    
    const remainingChars = CHARACTERS.split('').filter(
      char => !normalizedKey.includes(char)
    );
    
    const matrixChars = [...normalizedKey, ...remainingChars];
    const matrix: string[][] = [];
    
    for (let i = 0; i < SIZE; i++) {
      matrix.push(matrixChars.slice(i * SIZE, (i + 1) * SIZE));
    }
    
    return matrix;
  }, []);

  // Cari posisi karakter dalam matriks
  const findPosition = useCallback((matrix: string[][], char: string): Position | null => {
    for (let row = 0; row < SIZE; row++) {
      for (let col = 0; col < SIZE; col++) {
        if (matrix[row][col] === char) {
          return { row, col };
        }
      }
    }
    return null;
  }, []);

  // Preprocess teks: hapus karakter non-valid, ubah ke uppercase
  const preprocessText = useCallback((text: string): string => {
    return text.toUpperCase().replace(/[^A-Z0-9]/g, '');
  }, []);

  // Format teks menjadi pasangan (digram)
  const formatToPairs = useCallback((text: string): string[] => {
    const processed = preprocessText(text);
    const pairs: string[] = [];
    
    for (let i = 0; i < processed.length; i += 2) {
      if (i + 1 < processed.length) {
        // Jika pasangan sama, sisipkan 'X'
        if (processed[i] === processed[i + 1]) {
          pairs.push(processed[i] + 'X');
          i--; // Mundur satu langkah untuk memproses karakter kedua lagi
        } else {
          pairs.push(processed[i] + processed[i + 1]);
        }
      } else {
        // Jika ganjil, tambahkan 'X' di akhir
        pairs.push(processed[i] + 'X');
      }
    }
    
    return pairs;
  }, [preprocessText]);

  // Enkripsi satu pasangan
  const encryptPair = useCallback((
    matrix: string[][], 
    _pair: string, 
    pos1: Position, 
    pos2: Position
  ): { encrypted: string; rule: 'same_row' | 'same_col' | 'rectangle' } => {
    let encrypted = '';
    let rule: 'same_row' | 'same_col' | 'rectangle';
    
    if (pos1.row === pos2.row) {
      // Baris sama: geser ke kanan (mod 6)
      rule = 'same_row';
      const newCol1 = (pos1.col + 1) % SIZE;
      const newCol2 = (pos2.col + 1) % SIZE;
      encrypted = matrix[pos1.row][newCol1] + matrix[pos2.row][newCol2];
    } else if (pos1.col === pos2.col) {
      // Kolom sama: geser ke bawah (mod 6)
      rule = 'same_col';
      const newRow1 = (pos1.row + 1) % SIZE;
      const newRow2 = (pos2.row + 1) % SIZE;
      encrypted = matrix[newRow1][pos1.col] + matrix[newRow2][pos2.col];
    } else {
      // Membentuk persegi panjang: tukar kolom
      rule = 'rectangle';
      encrypted = matrix[pos1.row][pos2.col] + matrix[pos2.row][pos1.col];
    }
    
    return { encrypted, rule };
  }, []);

  // Dekripsi satu pasangan
  const decryptPair = useCallback((
    matrix: string[][], 
    _pair: string, 
    pos1: Position, 
    pos2: Position
  ): string => {
    let decrypted = '';
    
    if (pos1.row === pos2.row) {
      // Baris sama: geser ke kiri (mod 6)
      const newCol1 = (pos1.col - 1 + SIZE) % SIZE;
      const newCol2 = (pos2.col - 1 + SIZE) % SIZE;
      decrypted = matrix[pos1.row][newCol1] + matrix[pos2.row][newCol2];
    } else if (pos1.col === pos2.col) {
      // Kolom sama: geser ke atas (mod 6)
      const newRow1 = (pos1.row - 1 + SIZE) % SIZE;
      const newRow2 = (pos2.row - 1 + SIZE) % SIZE;
      decrypted = matrix[newRow1][pos1.col] + matrix[newRow2][pos2.col];
    } else {
      // Membentuk persegi panjang: tukar kolom
      decrypted = matrix[pos1.row][pos2.col] + matrix[pos2.row][pos1.col];
    }
    
    return decrypted;
  }, []);

  // Enkripsi teks lengkap
  const encrypt = useCallback((inputText: string, inputKey: string): PlayfairResult => {
    const matrix = generateMatrix(inputKey);
    const pairs = formatToPairs(inputText);
    const steps: StepDetail[] = [];
    let encryptedText = '';
    
    pairs.forEach((pair, index) => {
      const pos1 = findPosition(matrix, pair[0])!;
      const pos2 = findPosition(matrix, pair[1])!;
      const { encrypted, rule } = encryptPair(matrix, pair, pos1, pos2);
      
      steps.push({
        step: index + 1,
        description: getStepDescription(pair, pos1, pos2, encrypted, rule, matrix),
        pair,
        pos1,
        pos2,
        encryptedPair: encrypted,
        rule
      });
      
      encryptedText += encrypted;
    });
    
    return {
      matrix,
      encryptedText,
      decryptedText: inputText,
      steps
    };
  }, [generateMatrix, formatToPairs, findPosition, encryptPair]);

  // Dekripsi teks lengkap
  const decrypt = useCallback((inputText: string, inputKey: string): PlayfairResult => {
    const matrix = generateMatrix(inputKey);
    const processed = preprocessText(inputText);
    const pairs: string[] = [];
    
    // Bagi menjadi pasangan
    for (let i = 0; i < processed.length; i += 2) {
      if (i + 1 < processed.length) {
        pairs.push(processed[i] + processed[i + 1]);
      }
    }
    
    const steps: StepDetail[] = [];
    let decryptedText = '';
    
    pairs.forEach((pair, index) => {
      const pos1 = findPosition(matrix, pair[0])!;
      const pos2 = findPosition(matrix, pair[1])!;
      const decrypted = decryptPair(matrix, pair, pos1, pos2);
      
      steps.push({
        step: index + 1,
        description: getStepDescription(pair, pos1, pos2, decrypted, 'rectangle', matrix, true),
        pair,
        pos1,
        pos2,
        encryptedPair: decrypted,
        rule: 'rectangle'
      });
      
      decryptedText += decrypted;
    });
    
    // Hapus 'X' padding di akhir jika ada
    if (decryptedText.endsWith('X')) {
      decryptedText = decryptedText.slice(0, -1);
    }
    
    return {
      matrix,
      encryptedText: inputText,
      decryptedText,
      steps
    };
  }, [generateMatrix, preprocessText, findPosition, decryptPair]);

  // Generate deskripsi langkah
  const getStepDescription = (
    pair: string, 
    pos1: Position, 
    pos2: Position, 
    result: string, 
    rule: 'same_row' | 'same_col' | 'rectangle',
    _matrix: string[][],
    isDecrypt: boolean = false
  ): string => {
    const action = isDecrypt ? 'Dekripsi' : 'Enkripsi';
    const direction = isDecrypt ? 'kiri' : 'kanan';
    const directionVert = isDecrypt ? 'atas' : 'bawah';
    
    switch (rule) {
      case 'same_row':
        return `${action} pasangan "${pair}": Kedua huruf berada pada baris ${pos1.row + 1}. ` +
               `Geser ke ${direction}: "${pair[0]}" → "${result[0]}" (kolom ${pos1.col + 1} → ${(pos1.col + (isDecrypt ? -1 + SIZE : 1)) % SIZE + 1}), ` +
               `"${pair[1]}" → "${result[1]}" (kolom ${pos2.col + 1} → ${(pos2.col + (isDecrypt ? -1 + SIZE : 1)) % SIZE + 1}). ` +
               `Hasil: "${result}"`;
      case 'same_col':
        return `${action} pasangan "${pair}": Kedua huruf berada pada kolom ${pos1.col + 1}. ` +
               `Geser ke ${directionVert}: "${pair[0]}" → "${result[0]}" (baris ${pos1.row + 1} → ${(pos1.row + (isDecrypt ? -1 + SIZE : 1)) % SIZE + 1}), ` +
               `"${pair[1]}" → "${result[1]}" (baris ${pos2.row + 1} → ${(pos2.row + (isDecrypt ? -1 + SIZE : 1)) % SIZE + 1}). ` +
               `Hasil: "${result}"`;
      case 'rectangle':
        return `${action} pasangan "${pair}": Membentuk persegi panjang. ` +
               `Tukar kolom: "${pair[0]}" (baris ${pos1.row + 1}, kolom ${pos1.col + 1}) → "${result[0]}" (baris ${pos1.row + 1}, kolom ${pos2.col + 1}), ` +
               `"${pair[1]}" (baris ${pos2.row + 1}, kolom ${pos2.col + 1}) → "${result[1]}" (baris ${pos2.row + 1}, kolom ${pos1.col + 1}). ` +
               `Hasil: "${result}"`;
    }
  };

  // Handler untuk enkripsi
  const handleEncrypt = useCallback(() => {
    if (key && plainText) {
      const result = encrypt(plainText, key);
      setResult(result);
      setCipherText(result.encryptedText);
    }
  }, [key, plainText, encrypt]);

  // Handler untuk dekripsi
  const handleDecrypt = useCallback(() => {
    if (key && cipherText) {
      const result = decrypt(cipherText, key);
      setResult(result);
      setPlainText(result.decryptedText);
    }
  }, [key, cipherText, decrypt]);

  // Reset semua state
  const reset = useCallback(() => {
    setKey('');
    setPlainText('');
    setCipherText('');
    setResult(null);
  }, []);

  // Matrix yang di-generate dari key saat ini
  const currentMatrix = useMemo(() => {
    if (key) {
      return generateMatrix(key);
    }
    return generateMatrix('');
  }, [key, generateMatrix]);

  return {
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
    reset,
    CHARACTERS,
    MOD,
    SIZE
  };
}
