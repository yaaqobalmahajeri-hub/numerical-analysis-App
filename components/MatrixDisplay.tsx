import React from 'react';

interface MatrixDisplayProps {
  matrix: (number | string)[][];
  isAugmented?: boolean;
  highlightRows?: number[];
  highlightCells?: { row: number; col: number }[];
}

export const MatrixDisplay: React.FC<MatrixDisplayProps> = ({
  matrix,
  isAugmented = false,
  highlightRows = [],
  highlightCells = [],
}) => {
  const formatNumber = (num: number | string) => {
    if (typeof num === 'string') return num;
    if (Math.abs(num) < 1e-10) return 0;
    const fixed = num.toFixed(3);
    return parseFloat(fixed).toString(); 
  };

  const isCellHighlighted = (r: number, c: number) => {
    return highlightCells.some(cell => cell.row === r && cell.col === c);
  }

  return (
    <div className="flex items-center justify-center p-2 font-mono" dir="ltr">
      <div className="text-5xl font-thin text-gray-600 dark:text-gray-400 -mr-2">[</div>
      <div className="inline-block">
        <table className="table-auto border-collapse">
          <tbody>
            {matrix.map((row, rIdx) => (
              <tr 
                key={rIdx} 
                className={`
                  transition-colors duration-300
                  ${highlightRows.includes(rIdx) ? 'bg-amber-100 dark:bg-amber-900/50' : ''}
                `}
              >
                {row.map((cell, cIdx) => (
                  <td
                    key={cIdx}
                    className={`
                      px-3 py-1 text-center
                      ${isAugmented && cIdx === row.length - 2 ? 'border-r-2 border-dashed border-gray-400 dark:border-gray-500' : ''}
                      transition-colors duration-300
                      ${isCellHighlighted(rIdx, cIdx) ? 'bg-primary-light dark:bg-blue-800 rounded-md' : ''}
                    `}
                  >
                    {formatNumber(cell)}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="text-5xl font-thin text-gray-600 dark:text-gray-400 -ml-2">]</div>
    </div>
  );
};
