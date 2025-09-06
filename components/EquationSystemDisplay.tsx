
import React from 'react';

interface EquationSystemDisplayProps {
  matrix: number[][]; 
  vector: number[];
}

export const EquationSystemDisplay: React.FC<EquationSystemDisplayProps> = ({ matrix, vector }) => {
  const formatCoeff = (coeff: number, isFirst: boolean) => {
    if (Math.abs(coeff) < 1e-9) return null;
    const sign = coeff > 0 ? (isFirst ? '' : '+ ') : '- ';
    const val = Math.abs(coeff) === 1 ? '' : Math.abs(coeff);
    return `${sign}${val}`;
  };

  return (
    <div className="p-4 bg-gray-100 dark:bg-gray-700 rounded-md font-mono text-center my-4 text-lg" dir="ltr">
      {matrix.map((row, rIdx) => (
        <p key={rIdx}>
          {row.map((coeff, cIdx) => {
            if (Math.abs(coeff) < 1e-9) return null;
            const isFirstTerm = row.slice(0, cIdx).every(c => Math.abs(c) < 1e-9);
            const term = formatCoeff(coeff, isFirstTerm);
            return term && <span key={cIdx}>{term}x<sub>{cIdx + 1}</sub>{' '}</span>;
          })}
          = {vector[rIdx]}
        </p>
      ))}
    </div>
  );
};
