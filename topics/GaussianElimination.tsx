import React, { useState, useMemo } from 'react';
import { TopicContent, Section } from '../components/TopicContent';
import { CodeBlock } from '../components/CodeBlock';
import { MatrixDisplay } from '../components/MatrixDisplay';
import { useTranslation } from '../hooks/useTranslation';
import { EquationSystemDisplay } from '../components/EquationSystemDisplay';

interface EliminationStep {
    matrix: number[][];
    type: 'start' | 'pivot' | 'eliminate' | 'back-substitute' | 'final_solution';
    
    // For pivot
    row1?: number;
    row2?: number;

    // For eliminate
    pivotRow?: number;
    modifiedRow?: number;
    factor?: number;
    oldRow?: number[];
    pivotRowForCalc?: number[];

    // For back-substitute
    variableIndex?: number;
    equation?: number[];
    sum?: number;
    sumCalculations?: { coeff: number; val: number }[];
    solution?: number;
}

const formatNumber = (num: number) => {
    if (Math.abs(num) < 1e-10) return 0;
    const fixed = num.toFixed(4);
    return parseFloat(fixed);
}

const GaussianElimination: React.FC = () => {
    const { t } = useTranslation();
    const [matrixStr, setMatrixStr] = useState<string[][]>([
        ['2', '1', '-1', '8'],
        ['-3', '-1', '2', '-11'],
        ['-2', '1', '2', '-3'],
    ]);
    const [currentStep, setCurrentStep] = useState<number | null>(null);

    const handleMatrixChange = (val: string, r: number, c: number) => {
        const newMatrix = matrixStr.map(row => [...row]);
        newMatrix[r][c] = val;
        setMatrixStr(newMatrix);
        setCurrentStep(null);
    };

    const { steps, solution, error, parsedInput } = useMemo(() => {
        const M = matrixStr.map(row => row.map(cell => parseFloat(cell)));
        if (M.some(r => r.some(isNaN))) {
            return { steps: [], solution: null, error: t('common.errors.invalid_inputs'), parsedInput: null };
        }
        
        const n = M.length;
        const allSteps: EliminationStep[] = [{ 
            matrix: M.map(r => [...r]), 
            type: 'start',
        }];
        const A = M.map(row => [...row]);

        // Forward Elimination
        for (let i = 0; i < n; i++) {
            let maxEl = Math.abs(A[i][i]);
            let maxRow = i;
            for (let k = i + 1; k < n; k++) {
                if (Math.abs(A[k][i]) > maxEl) {
                    maxEl = Math.abs(A[k][i]);
                    maxRow = k;
                }
            }
            if (maxRow !== i) {
                [A[maxRow], A[i]] = [A[i], A[maxRow]];
                allSteps.push({ 
                    matrix: A.map(r => [...r]), 
                    type: 'pivot',
                    row1: i,
                    row2: maxRow,
                });
            }

            for (let k = i + 1; k < n; k++) {
                if(Math.abs(A[i][i]) < 1e-10) return { steps: allSteps, solution: null, error: t('gaussian.errors.pivot_zero', { row: i + 1 }), parsedInput: null };
                const factor = A[k][i] / A[i][i];
                const oldRow = [...A[k]];
                for (let j = i; j < n + 1; j++) {
                    A[k][j] -= factor * A[i][j];
                }
                allSteps.push({ matrix: A.map(r => [...r]), type: 'eliminate', pivotRow: i, modifiedRow: k, factor, oldRow, pivotRowForCalc: A[i] });
            }
        }

        // Back Substitution
        const x = new Array(n).fill(0);
        for (let i = n - 1; i > -1; i--) {
            let sum = 0;
            let sumCalculations: { coeff: number, val: number }[] = [];
            for (let j = i + 1; j < n; j++) {
                sum += A[i][j] * x[j];
                sumCalculations.push({ coeff: A[i][j], val: x[j] });
            }
            if(Math.abs(A[i][i]) < 1e-10) return { steps: allSteps, solution: null, error: t('gaussian.errors.no_unique_solution'), parsedInput: null };
            x[i] = (A[i][n] - sum) / A[i][i];
            
            allSteps.push({ 
                matrix: A.map(r => [...r]), 
                type: 'back-substitute',
                variableIndex: i,
                equation: A[i],
                sum,
                sumCalculations,
                solution: x[i],
            });
        }
        allSteps.push({ matrix: A.map(r => [...r]), type: 'final_solution' });

        const parsedA = M.map(row => row.slice(0, -1));
        const parsedB = M.map(row => row[row.length-1]);
        return { steps: allSteps, solution: x, error: null, parsedInput: {A: parsedA, b: parsedB} };
    }, [matrixStr, t]);

    const handleReset = () => setCurrentStep(null);
    const handleNextStep = () => setCurrentStep(prev => prev === null ? 0 : Math.min(prev + 1, steps.length - 1));
    const handlePrevStep = () => setCurrentStep(prev => (prev === null || prev === 0) ? null : prev - 1);

    const currentStepData = currentStep !== null ? steps[currentStep] : null;

    const matlabCode = `
function x = gaussianElimination(A, b)
% A: coefficient matrix
% b: vector of constants

n = length(b);
Ab = [A, b]; % Augmented matrix

% Forward Elimination
for i = 1:n-1
    [~, max_row_idx] = max(abs(Ab(i:n, i)));
    max_row_idx = max_row_idx + i - 1; 
    if max_row_idx ~= i
        Ab([i, max_row_idx], :) = Ab([max_row_idx, i], :);
    end
    
    for j = i+1:n
        factor = Ab(j, i) / Ab(i, i);
        Ab(j, :) = Ab(j, :) - factor * Ab(i, :);
    end
end

% Back Substitution
x = zeros(n, 1);
for i = n:-1:1
    x(i) = (Ab(i, n+1) - Ab(i, i+1:n) * x(i+1:n)) / Ab(i, i);
end
end

% Example usage:
% A = [2 1 -1; -3 -1 2; -2 1 2];
% b = [8; -11; -3];
% solution = gaussianElimination(A, b);
% disp('Solution:');
% disp(solution);
  `;
  
    return (
        <TopicContent title={t('topic.gaussian-elimination.title')}>
            <Section title={t('common.theoretical_explanation')}>
                <p>{t('gaussian.explanation.p1')}</p>
                <ol className="list-decimal ps-5 mt-2">
                    <li><strong>{t('gaussian.explanation.forward_elimination.title')}:</strong> {t('gaussian.explanation.forward_elimination.p1')}</li>
                    <li><strong>{t('gaussian.explanation.back_substitution.title')}:</strong> {t('gaussian.explanation.back_substitution.p1')}</li>
                </ol>
                <p className="mt-2">{t('gaussian.explanation.p2')}</p>
            </Section>
            
            <Section title={t('common.interactive_simulation')}>
                <p className="text-center mb-2">{t('gaussian.problem.p1')}:</p>
                {parsedInput && <EquationSystemDisplay matrix={parsedInput.A} vector={parsedInput.b} />}
                
                 <div className="mt-6 border-t pt-4">
                    <h3 className="text-xl font-semibold mb-2">1. {t('gaussian.enter_augmented_matrix')}</h3>
                    <div className="grid grid-cols-4 gap-2 mb-6 max-w-md mx-auto">
                        {matrixStr.map((row, rIdx) => 
                            row.map((cell, cIdx) => (
                                <input key={`${rIdx}-${cIdx}`} type="text" value={cell} onChange={e => handleMatrixChange(e.target.value, rIdx, cIdx)} className="w-full p-2 text-center border rounded-md dark:bg-gray-700 dark:border-gray-600 focus:ring-primary focus:border-primary" />
                            ))
                        )}
                    </div>
                </div>
                
                {error && <div className="p-3 my-4 text-red-800 bg-red-100 dark:bg-red-900 dark:text-red-200 rounded-lg">{error}</div>}
                
                <div className="mt-6">
                    <h3 className="text-2xl font-bold mb-4 text-center">{t('common.detailed_steps')}</h3>
                    <div className="flex space-x-2 rtl:space-x-reverse justify-center mt-4 mb-4">
                        <button onClick={handlePrevStep} disabled={currentStep === null || currentStep === 0} className="px-4 py-2 bg-gray-200 dark:bg-gray-600 rounded-md disabled:opacity-50">{t('common.previous')}</button>
                        <button onClick={handleReset} className="px-4 py-2 bg-red-500 text-white rounded-md">{t('common.reset')}</button>
                        <button onClick={handleNextStep} disabled={steps.length === 0 || currentStep === steps.length - 1} className="px-4 py-2 bg-primary text-white rounded-md disabled:opacity-50">{t('common.next')}</button>
                    </div>

                    {currentStepData && (
                        <div className="p-4 bg-amber-50 dark:bg-amber-900/40 rounded-lg border border-amber-300 dark:border-amber-700 transition-colors duration-300">
                             <div className="font-sans text-sm text-amber-900 dark:text-amber-200 space-y-2">
                                <StepDescription step={currentStepData} t={t} />
                             </div>
                             <div className="overflow-x-auto mt-4">
                                <MatrixDisplay 
                                    matrix={currentStepData.matrix} 
                                    isAugmented={true} 
                                    highlightRows={[
                                        currentStepData.type === 'back-substitute' ? currentStepData.variableIndex : undefined,
                                        currentStepData.type === 'eliminate' ? currentStepData.pivotRow : undefined,
                                        currentStepData.type === 'eliminate' ? currentStepData.modifiedRow : undefined,
                                        currentStepData.type === 'pivot' ? currentStepData.row1 : undefined,
                                        currentStepData.type === 'pivot' ? currentStepData.row2 : undefined,
                                    ].filter(r => r !== undefined) as number[]}
                                />
                            </div>
                        </div>
                    )}
                </div>
            </Section>

            {solution && (
              <Section title={t('common.final_solution')}>
                  <div className="p-4 bg-green-50 dark:bg-green-900 rounded-lg text-center">
                    <h4 className="font-bold text-lg text-green-800 dark:text-green-200">{t('common.solution_found')}:</h4>
                    <div className="mt-2 font-mono text-xl space-y-2">
                        {solution.map((s, i) => <p key={i}>x<sub>{i+1}</sub> = {formatNumber(s)}</p>)}
                    </div>
                  </div>
              </Section>
            )}

            <Section title={t('common.matlab_code')}>
                <p>{t('gaussian.matlab_code.p1')}</p>
                <CodeBlock code={matlabCode} language="matlab" />
            </Section>
        </TopicContent>
    );
};


const StepDescription: React.FC<{step: EliminationStep, t: (key: string, args?: object) => string}> = ({ step, t }) => {
    switch (step.type) {
        case 'start':
            return <p>{t('gaussian.steps.start')}</p>;
        case 'pivot':
            return <p>{t('gaussian.steps.pivot', { row1: (step.row1 ?? 0) + 1, row2: (step.row2 ?? 0) + 1 })}</p>;
        case 'eliminate':
            return (
                <div>
                    <p className='font-bold text-center'>{t('gaussian.steps.eliminate.title', { modifiedRow: (step.modifiedRow ?? 0) + 1, pivotRow: (step.pivotRow ?? 0) + 1 })}</p>
                    <p dir="ltr" className="text-center my-2 font-mono">R<sub>{ (step.modifiedRow ?? 0) + 1}</sub> ← R<sub>{(step.modifiedRow ?? 0) + 1}</sub> - ({formatNumber(step.factor ?? 0)}) × R<sub>{(step.pivotRow ?? 0) + 1}</sub></p>
                    <div className="p-2 mt-2 bg-gray-50 dark:bg-gray-800 rounded-md text-xs">
                        <p>1. {t('gaussian.steps.eliminate.calc_factor')}:</p>
                        <p dir="ltr" className="font-mono text-center">({formatNumber(step.oldRow?.[step.pivotRow ?? 0] ?? 0)}) / ({formatNumber(step.pivotRowForCalc?.[step.pivotRow ?? 0] ?? 0)}) = {formatNumber(step.factor ?? 0)}</p>
                        <p className="mt-2">2. {t('gaussian.steps.eliminate.apply_operation')}:</p>
                        <div className='font-mono text-center' dir='ltr'>
                            <div className="inline-block text-right">
                                {`[${step.oldRow?.map(n => formatNumber(n)).join(', ')}]`}
                                <br />
                                - ({formatNumber(step.factor ?? 0)}) * [{step.pivotRowForCalc?.map(n => formatNumber(n)).join(', ')}]
                            </div>
                             <hr className="my-1 border-t-amber-400"/>
                             = [{step.matrix[step.modifiedRow ?? 0]?.map(n => formatNumber(n)).join(', ')}]
                        </div>
                    </div>
                </div>
            );
        case 'back-substitute': {
             const varIndex = step.variableIndex ?? 0;
            return (
                <div>
                    <p className='font-bold text-center'>{t('gaussian.steps.back_sub.title', { varIndex: varIndex + 1})}</p>
                    <div className="mt-4 flex flex-col md:flex-row-reverse md:items-start md:justify-between gap-4">
                        <div className="flex-1 space-y-4 text-start md:text-end">
                            <p>1. {t('gaussian.steps.back_sub.calc_sum_label')}</p>
                            <p>2. {t('gaussian.steps.back_sub.substitute_label')}</p>
                            <p>3. {t('gaussian.steps.back_sub.solve_label')}</p>
                        </div>
                        <div className="flex-1 font-mono text-start space-y-2" dir="ltr">
                            <p className="p-2 bg-gray-50 dark:bg-gray-800 rounded">
                                Σ = {step.sumCalculations?.map(sc => `(${formatNumber(sc.coeff)} * ${formatNumber(sc.val)})`).join(' + ') || '0'} = {formatNumber(step.sum ?? 0)}
                            </p>
                            <p className="p-2 bg-gray-50 dark:bg-gray-800 rounded">
                               {formatNumber(step.equation?.[varIndex] ?? 0)}x<sub>{varIndex + 1}</sub> + ({formatNumber(step.sum ?? 0)}) = {formatNumber(step.equation?.[step.equation.length - 1] ?? 0)}
                            </p>
                             <p className="p-2 bg-gray-50 dark:bg-gray-800 rounded">
                               x<sub>{varIndex + 1}</sub> = ({formatNumber(step.equation?.[step.equation.length - 1] ?? 0)} - {formatNumber(step.sum ?? 0)}) / {formatNumber(step.equation?.[varIndex] ?? 0)} = <span className="font-bold">{formatNumber(step.solution ?? 0)}</span>
                            </p>
                        </div>
                    </div>
                </div>
            );
        }
        case 'final_solution':
             return <p className='font-bold text-center'>{t('gaussian.steps.final')}</p>;

        default: return null;
    }
}


export default GaussianElimination;