import { useState, useCallback } from 'react';

export interface ColumnarStep {
  step: number;
  description: string;
  grid: string[][];
  columnOrder: number[];
  action: 'fill' | 'read' | 'reconstruct';
}

export interface ColumnarResult {
  grid: string[][];
  encryptedText: string;
  decryptedText: string;
  steps: ColumnarStep[];
  columnOrder: number[];
  keyIndices: number[];
}

export function useColumnar() {
  const [key, setKey] = useState<string>('');
  const [plainText, setPlainText] = useState<string>('');
  const [cipherText, setCipherText] = useState<string>('');
  const [result, setResult] = useState<ColumnarResult | null>(null);

  // Preprocess teks: hapus spasi, ubah ke uppercase
  const preprocessText = useCallback((text: string): string => {
    return text.toUpperCase().replace(/\s/g, '');
  }, []);

  // Preprocess key: simpan huruf/angka saja, lalu hapus duplikat karakter
  const preprocessKey = useCallback((inputKey: string): string => {
    const upperKey = inputKey.toUpperCase().replace(/[^A-Z0-9]/g, '');
    const uniqueChars: string[] = [];
    for (const char of upperKey) {
      if (!uniqueChars.includes(char)) {
        uniqueChars.push(char);
      }
    }
    return uniqueChars.join('');
  }, []);

  // Dapatkan urutan kolom berdasarkan key (alphabetical order)
  const getColumnOrder = useCallback((inputKey: string): number[] => {
    const processedKey = preprocessKey(inputKey);
    if (processedKey.length === 0) return [];

    // Buat array of { char, originalIndex }
    const charIndices = processedKey.split('').map((char, index) => ({
      char,
      originalIndex: index
    }));

    // Sort berdasarkan karakter
    charIndices.sort((a, b) => a.char.localeCompare(b.char));

    // Return array of original indices in sorted order
    return charIndices.map(item => item.originalIndex);
  }, [preprocessKey]);

  // Buat grid dari plaintext
  const createGrid = useCallback((text: string, numCols: number): string[][] => {
    const processed = preprocessText(text);
    const grid: string[][] = [];
    let row: string[] = [];

    for (let i = 0; i < processed.length; i++) {
      row.push(processed[i]);
      if (row.length === numCols) {
        grid.push([...row]);
        row = [];
      }
    }

    // Fill remaining cells with 'X' if needed
    if (row.length > 0) {
      while (row.length < numCols) {
        row.push('X');
      }
      grid.push(row);
    }

    return grid;
  }, [preprocessText]);

  // Enkripsi
  const encrypt = useCallback((inputText: string, inputKey: string): ColumnarResult => {
    const processedKey = preprocessKey(inputKey);
    const processedText = preprocessText(inputText);
    const numCols = processedKey.length;
    
    if (numCols === 0) {
      return {
        grid: [],
        encryptedText: '',
        decryptedText: inputText,
        steps: [],
        columnOrder: [],
        keyIndices: []
      };
    }

    const grid = createGrid(processedText, numCols);
    const columnOrder = getColumnOrder(inputKey);
    const steps: ColumnarStep[] = [];

    // Step 1: Fill the grid
    steps.push({
      step: 1,
      description: `Isi grid dengan plaintext. Grid memiliki ${grid.length} baris dan ${numCols} kolom sesuai panjang kunci "${processedKey}".`,
      grid: grid.map(row => [...row]),
      columnOrder: [],
      action: 'fill'
    });

    // Step 2: Read columns in key order
    let encryptedText = '';
    const sortedColumns: string[][] = [];

    columnOrder.forEach((colIndex, i) => {
      const column: string[] = [];
      for (let row = 0; row < grid.length; row++) {
        column.push(grid[row][colIndex]);
      }
      sortedColumns.push(column);
      encryptedText += column.join('');

      steps.push({
        step: i + 2,
        description: `Baca kolom ${colIndex + 1} (karakter kunci "${processedKey[colIndex]}" urut ke-${i + 1}): "${column.join('')}"`,
        grid: grid.map(row => [...row]),
        columnOrder: columnOrder.slice(0, i + 1),
        action: 'read'
      });
    });

    return {
      grid,
      encryptedText,
      decryptedText: inputText,
      steps,
      columnOrder,
      keyIndices: columnOrder
    };
  }, [preprocessKey, preprocessText, createGrid, getColumnOrder]);

  // Dekripsi
  const decrypt = useCallback((inputText: string, inputKey: string): ColumnarResult => {
    const processedKey = preprocessKey(inputKey);
    const processedText = preprocessText(inputText);
    const numCols = processedKey.length;

    if (numCols === 0) {
      return {
        grid: [],
        encryptedText: inputText,
        decryptedText: '',
        steps: [],
        columnOrder: [],
        keyIndices: []
      };
    }

    const columnOrder = getColumnOrder(inputKey);
    
    // Calculate number of rows
    const numRows = Math.ceil(processedText.length / numCols);
    
    // Calculate column lengths (some columns might have one less character if not perfectly divisible)
    const fullColumns = processedText.length % numCols;
    const colLengths: number[] = [];
    
    for (let i = 0; i < numCols; i++) {
      // Find position of this column in the sorted order
      const sortedPos = columnOrder.indexOf(i);
      if (fullColumns === 0) {
        colLengths.push(numRows);
      } else if (sortedPos < fullColumns) {
        colLengths.push(numRows);
      } else {
        colLengths.push(numRows - 1);
      }
    }

    // Actually, let's recalculate properly
    const actualColLengths: number[] = new Array(numCols).fill(0);
    let remainingChars = processedText.length;
    
    // Distribute characters to columns based on key order
    for (let i = 0; i < numCols; i++) {
      const colIdx = columnOrder[i];
      const colLen = Math.ceil(remainingChars / (numCols - i));
      actualColLengths[colIdx] = colLen;
      remainingChars -= colLen;
    }

    // Reconstruct grid
    const grid: string[][] = Array(numRows).fill(null).map(() => Array(numCols).fill(''));
    let textIndex = 0;
    const steps: ColumnarStep[] = [];

    // Fill columns in key order
    columnOrder.forEach((colIndex, i) => {
      const colLen = actualColLengths[colIndex];
      const column: string[] = [];
      
      for (let row = 0; row < colLen; row++) {
        if (textIndex < processedText.length) {
          grid[row][colIndex] = processedText[textIndex];
          column.push(processedText[textIndex]);
          textIndex++;
        }
      }

      steps.push({
        step: i + 1,
        description: `Isi kolom ${colIndex + 1} (karakter kunci "${processedKey[colIndex]}" urut ke-${i + 1}) dengan "${column.join('')}"`,
        grid: grid.map(row => [...row]),
        columnOrder: columnOrder.slice(0, i + 1),
        action: 'reconstruct'
      });
    });

    // Read plaintext row by row
    let decryptedText = '';
    for (let row = 0; row < numRows; row++) {
      for (let col = 0; col < numCols; col++) {
        if (grid[row][col]) {
          decryptedText += grid[row][col];
        }
      }
    }

    // Remove trailing X's
    decryptedText = decryptedText.replace(/X+$/g, '');

    steps.push({
      step: steps.length + 1,
      description: `Baca plaintext baris per baris: "${decryptedText}"`,
      grid: grid.map(row => [...row]),
      columnOrder: columnOrder,
      action: 'read'
    });

    return {
      grid,
      encryptedText: inputText,
      decryptedText,
      steps,
      columnOrder,
      keyIndices: columnOrder
    };
  }, [preprocessKey, preprocessText, getColumnOrder]);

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

  return {
    key,
    setKey,
    plainText,
    setPlainText,
    cipherText,
    setCipherText,
    result,
    processedKey: preprocessKey(key),
    columnOrder: getColumnOrder(key),
    handleEncrypt,
    handleDecrypt,
    reset
  };
}
