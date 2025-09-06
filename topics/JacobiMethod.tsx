import React, { useState, useMemo } from 'react';
import { TopicContent, Section } from '../components/TopicContent';
import { CodeBlock } from '../components/CodeBlock';
import { MatrixDisplay } from '../components/MatrixDisplay';
import { useTranslation } from '../hooks/useTranslation';
import { EquationSystemDisplay } from '../components/EquationSystemDisplay';

interface JacobiCalculation {
    variableIndex: number;
    sigma: number;
    sigmaCalculations: { coeff: number, val: number }[];
    numerator: number;
    result: number;
}

interface JacobiIteration {
  k: number;
  x_prev: number[];
  x_curr: number[];
  error: number | null;
  calculations: JacobiCalculation[];
}

const JacobiMethod: React.FC = () => {
    const { t } = useTranslation();
    const [matrix, setMatrix] = useState<string[][]>([
        ['10', '-1', '2'],
        ['-1', '11', '-1'],
        ['2', '-1', '10'],
    ]);
    const [vector, setVector] = useState<string[]>(['6', '25', '-11']);
    const [initialGuess, setInitialGuess] = useState<string[]>(['0', '0', '0']);
    const [tolerance, setTolerance] = useState(0.0001);
    const [maxIterations] = useState(50);
    const [currentStep, setCurrentStep] = useState<number | null>(null);

    const handleMatrixChange = (val: string, r: number, c: number) => {
        const newMatrix = matrix.map(row => [...row]);
        newMatrix[r][c] = val;
        setMatrix(newMatrix);
        setCurrentStep(null);
    };

    const handleVectorChange = (val: string, i: number) => {
        const newVector = [...vector];
        newVector[i] = val;
        setVector(newVector);
        setCurrentStep(null);
    };
    
    const { iterations, solution, error, warning, parsedInput } = useMemo(() => {
        const A = matrix.map(row => row.map(cell => parseFloat(cell)));
        const b = vector.map(val => parseFloat(val));
        const x0 = initialGuess.map(val => parseFloat(val));
        
        if (A.some(r => r.some(isNaN)) || b.some(isNaN) || x0.some(isNaN)) {
            return { iterations: [], solution: null, error: t('common.errors.invalid_inputs'), warning: null, parsedInput: null };
        }
        
        const n = A.length;
        let isDiagonallyDominant = true;
        for (let i = 0; i < n; i++) {
            let sum = 0;
            for (let j = 0; j < n; j++) {
                if (i !== j) sum += Math.abs(A[i][j]);
            }
            if (Math.abs(A[i][i]) <= sum) { // Use <= for strict diagonal dominance check
                isDiagonallyDominant = false;
                break;
            }
        }
        
        const results: JacobiIteration[] = [];
        let x_curr = [...x0];
        let x_prev = [...x0];
        
        for (let k = 0; k < maxIterations; k++) {
            x_prev = [...x_curr];
            const calculations: JacobiCalculation[] = [];
            
            for (let i = 0; i < n; i++) {
                let sigma = 0;
                let sigmaCalculations: { coeff: number, val: number }[] = [];
                for (let j = 0; j < n; j++) {
                    if (i !== j) {
                        sigma += A[i][j] * x_prev[j];
                        sigmaCalculations.push({ coeff: A[i][j], val: x_prev[j] });
                    }
                }
                const numerator = b[i] - sigma;
                const result = numerator / A[i][i];
                x_curr[i] = result;
                calculations.push({ variableIndex: i, sigma, sigmaCalculations, numerator, result });
            }

            let err = 0;
            for(let i=0; i<n; i++){
                err = Math.max(err, Math.abs(x_curr[i] - x_prev[i]));
            }
            
            results.push({ k: k + 1, x_prev: [...x_prev], x_curr: [...x_curr], error: err, calculations });
            
            if (err < tolerance) {
                return { 
                    iterations: results, 
                    solution: x_curr, 
                    error: null, 
                    warning: !isDiagonallyDominant ? t('jacobi.warnings.not_diagonally_dominant_converged') : null,
                    parsedInput: { A, b }
                };
            }
        }
        
        return { 
            iterations: results, 
            solution: null, 
            error: t('jacobi.errors.no_convergence', { maxIterations }), 
            warning: !isDiagonallyDominant ? t('jacobi.warnings.not_diagonally_dominant_no_convergence') : null,
            parsedInput: { A, b }
        };
    }, [matrix, vector, initialGuess, tolerance, maxIterations, t]);

    const handleReset = () => setCurrentStep(null);
    const handleNextStep = () => {
        if(iterations.length > 0) {
            setCurrentStep(prev => prev === null ? 0 : Math.min(prev + 1, iterations.length - 1));
        }
    }
    const handlePrevStep = () => {
        setCurrentStep(prev => (prev === null || prev === 0) ? null : prev - 1);
    }
    
    const currentIterationData = (currentStep !== null && iterations[currentStep]) ? iterations[currentStep] : null;

    const matlabCode = `
function x = jacobi(A, b, x0, tol, max_iter)
% A: coefficient matrix
% b: vector of constants
% x0: initial guess vector
% tol: tolerance
% max_iter: maximum number of iterations

n = length(b);
x = x0;
D = diag(diag(A));
L_plus_U = A - D;

for k = 1:max_iter
    x_old = x;
    x = D \\ (b - L_plus_U * x_old);
    
    if norm(x - x_old, inf) < tol
        fprintf('Converged after %d iterations.\\n', k);
        return;
    end
end

warning('Jacobi method did not converge within %d iterations.', max_iter);
end

% Example usage:
% A = [10 -1 2; -1 11 -1; 2 -1 10];
% b = [6; 25; -11];
% x0 = [0; 0; 0];
% tol = 1e-4;
% max_iter = 50;
% solution = jacobi(A, b, x0, tol, max_iter);
% disp('Solution:');
% disp(solution);
`;

    return (
        <TopicContent title={t('topic.jacobi-method.title')}>
            <Section title={t('common.theoretical_explanation')}>
                <p>{t('jacobi.explanation.p1')}</p>
                <p>{t('jacobi.explanation.p2')}</p>
                <p className="my-4 text-center text-lg font-mono bg-gray-100 dark:bg-gray-700 p-4 rounded-md" dir="ltr">
                    xᵢ⁽ᵏ⁺¹⁾ = (1/aᵢᵢ) * [ bᵢ - Σ(j≠i) aᵢⱼ * xⱼ⁽ᵏ⁾ ]
                </p>
                <p>{t('jacobi.explanation.p3')}</p>
            </Section>

            <Section title={t('common.interactive_simulation')}>
                <p className="text-center mb-2">{t('jacobi.problem.p1')}:</p>
                 {parsedInput && <EquationSystemDisplay matrix={parsedInput.A} vector={parsedInput.b} />}
                 <p className="text-center">
                    {t('jacobi.problem.p2')} <code dir="ltr" className="font-mono">x(0) = [{initialGuess.join(', ')}]</code>
                </p>

                <div className="mt-6 border-t pt-4">
                    <h3 className="text-xl font-semibold mb-2">1. {t('jacobi.enter_system')}</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div>
                            <label className="block font-medium mb-2">{t('jacobi.matrix_a')}</label>
                            <div className="grid grid-cols-3 gap-2">
                                {matrix.map((row, rIdx) => 
                                    row.map((cell, cIdx) => (
                                        <input key={`${rIdx}-${cIdx}`} type="text" value={cell} onChange={e => handleMatrixChange(e.target.value, rIdx, cIdx)} className="w-full p-2 text-center border rounded-md dark:bg-gray-700 dark:border-gray-600 focus:ring-primary focus:border-primary" />
                                    ))
                                )}
                            </div>
                        </div>
                        <div>
                            <label className="block font-medium mb-2">{t('jacobi.vector_b')}</label>
                            <div className="grid grid-cols-1 gap-2">
                               {vector.map((val, idx) => (
                                   <input key={idx} type="text" value={val} onChange={e => handleVectorChange(e.target.value, idx)} className="w-full p-2 text-center border rounded-md dark:bg-gray-700 dark:border-gray-600 focus:ring-primary focus:border-primary" />
                               ))}
                            </div>
                        </div>
                    </div>
                     <div className="mt-4">
                        <label className="block font-medium mb-2">{t('jacobi.initial_guess')}</label>
                        <div className="grid grid-cols-3 gap-2 max-w-sm">
                           {initialGuess.map((val, idx) => (
                               <input key={idx} type="text" value={val} onChange={e => {const newGuess = [...initialGuess]; newGuess[idx] = e.target.value; setInitialGuess(newGuess); setCurrentStep(null);}} className="w-full p-2 text-center border rounded-md dark:bg-gray-700 dark:border-gray-600 focus:ring-primary focus:border-primary" />
                           ))}
                        </div>
                    </div>
                </div>
            </Section>
            
            {(iterations.length > 0 || error) && (
            <Section title={t('common.detailed_steps')}>
                {warning && <div className="p-3 mb-4 text-yellow-800 bg-yellow-100 dark:bg-yellow-900 dark:text-yellow-200 rounded-lg">{warning}</div>}
                {error && <div className="p-3 mb-4 text-red-800 bg-red-100 dark:bg-red-900 dark:text-red-200 rounded-lg">{error}</div>}
                
                <h4 className="font-bold mt-4 mb-2">1. {t('common.iterations_table')}:</h4>
                <div className="overflow-x-auto max-h-96">
                  <table className="w-full text-sm text-center">
                    <thead className="bg-gray-200 dark:bg-gray-700 sticky top-0">
                      <tr>
                        <th className="p-2">k</th>
                        {iterations[0]?.x_curr.map((_, i) => <th key={i} className="p-2">x<sub>{i+1}</sub></th>)}
                        <th className="p-2">Error</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr className='border-b dark:border-gray-600'>
                        <td className="p-2 font-mono">0</td>
                        {initialGuess.map((val, i) => <td key={i} className="p-2 font-mono">{parseFloat(val).toFixed(4)}</td>)}
                        <td className="p-2 font-mono">---</td>
                      </tr>
                      {iterations.map(it => (
                        <tr key={it.k} className={`border-b dark:border-gray-600 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors ${currentStep === it.k-1 ? 'bg-primary-light dark:bg-blue-800' : ''}`}>
                          <td className="p-2 font-mono">{it.k}</td>
                          {it.x_curr.map((val, i) => <td key={i} className="p-2 font-mono">{val.toFixed(4)}</td>)}
                          <td className="p-2 font-mono">{it.error !== null ? it.error.toExponential(2) : '---'}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                
                {iterations.length > 0 && (
                    <div className="mt-6">
                        <h4 className="font-bold text-center text-lg mb-2">2. {t('common.step_by_step_simulation')}</h4>
                        <div className="flex space-x-2 rtl:space-x-reverse justify-center mt-4">
                            <button onClick={handlePrevStep} disabled={currentStep === null || currentStep === 0} className="px-4 py-2 bg-gray-200 dark:bg-gray-600 rounded-md disabled:opacity-50">{t('common.previous')}</button>
                            <button onClick={handleReset} className="px-4 py-2 bg-red-500 text-white rounded-md">{t('common.reset')}</button>
                            <button onClick={handleNextStep} disabled={currentStep === iterations.length - 1} className="px-4 py-2 bg-primary text-white rounded-md disabled:opacity-50">{t('common.next')}</button>
                        </div>
                        {currentIterationData && parsedInput && (
                            <div className="mt-4 p-4 bg-amber-50 dark:bg-amber-900/40 rounded-lg border border-amber-300 dark:border-amber-700 font-sans text-sm transition-colors duration-300">
                                <p className="font-bold text-center text-base mb-2 text-amber-800 dark:text-amber-200">{t('jacobi.simulation.calculations_at_step', { step: currentIterationData.k })}</p>
                                {currentIterationData.calculations.map((calc, i) => {
                                    const { A, b } = parsedInput;
                                    const varIndex = calc.variableIndex;
                                    return (
                                        <div key={i} className="my-4 p-3 border-t border-amber-200 dark:border-amber-800">
                                            <p className='font-bold text-amber-900 dark:text-amber-100 text-center text-base'>{t('jacobi.simulation.calc_x', { varIndex: varIndex + 1, k: currentIterationData.k})}</p>
                                            <p dir="ltr" className="text-center my-2 font-mono text-xs">x<sub>{varIndex+1}</sub>⁽{currentIterationData.k}⁾ = (1/{A[varIndex][varIndex]}) * [ {b[varIndex]} - Σ(j≠{varIndex+1}) a<sub>{varIndex+1},j</sub> * x<sub>j</sub>⁽{currentIterationData.k-1}⁾ ]</p>
                                            
                                            <div className="flex justify-center items-start gap-4 flex-wrap my-4">
                                                <div>
                                                    <p className="text-center text-xs">{t('jacobi.matrix_a')}</p>
                                                    <MatrixDisplay matrix={A} highlightRows={[varIndex]} highlightCells={A[varIndex].map((_,j) => (j !== varIndex ? {row: varIndex, col: j} : null)).filter(Boolean) as any} />
                                                </div>
                                                <div>
                                                    <p className="text-center text-xs">{t('jacobi.vector_b')}</p>
                                                    <MatrixDisplay matrix={b.map(v => [v])} highlightRows={[varIndex]} />
                                                </div>
                                                <div>
                                                    <p className="text-center text-xs">x⁽{currentIterationData.k - 1}⁾</p>
                                                    <MatrixDisplay 
                                                        matrix={currentIterationData.x_prev.map(v => [v])} 
                                                        highlightCells={currentIterationData.x_prev.map((_, j) => (varIndex !== j ? { row: j, col: 0 } : null)).filter(Boolean) as any} 
                                                    />
                                                </div>
                                            </div>

                                            <div className="mt-4 flex flex-col md:flex-row-reverse md:items-start md:justify-between gap-4 font-sans">
                                                <div className="flex-1 space-y-4 text-start md:text-end text-sm">
                                                    <p>1. {t('gaussian.steps.back_sub.calc_sum_label')}</p>
                                                    <p>2. {t('jacobi.simulation.calc_numerator_label')}</p>
                                                    <p>3. {t('jacobi.simulation.divide_by_diagonal_label')}</p>
                                                </div>
                                                <div className="flex-1 font-mono text-start space-y-2 text-xs" dir="ltr">
                                                    <p className="p-2 bg-gray-200 dark:bg-gray-800 rounded-md">Σ = {calc.sigmaCalculations.map(sc => `(${sc.coeff})*(${sc.val.toFixed(4)})`).join(' + ')} = {calc.sigma.toFixed(4)}</p>
                                                    <p className="p-2 bg-gray-200 dark:bg-gray-800 rounded-md">{b[varIndex]} - {calc.sigma.toFixed(4)} = {calc.numerator.toFixed(4)}</p>
                                                    <p className="p-2 bg-gray-200 dark:bg-gray-800 rounded-md">x<sub>{varIndex+1}</sub>⁽{currentIterationData.k}⁾ = {calc.numerator.toFixed(4)} / {A[varIndex][varIndex]} = <span className="font-bold text-primary-dark">{calc.result.toFixed(4)}</span></p>
                                                </div>
                                            </div>
                                        </div>
                                    )
                                })}
                            </div>
                        )}
                    </div>
                )}

                {solution && (
                  <div className="mt-6 p-4 bg-green-50 dark:bg-green-900 rounded-lg text-center">
                    <h4 className="font-bold text-lg text-green-800 dark:text-green-200">{t('common.solution_found')}:</h4>
                     <div className="mt-2 font-mono text-xl space-y-2">
                        {solution.map((s, i) => <p key={i}>x<sub>{i+1}</sub> ≈ {s.toFixed(6)}</p>)}
                    </div>
                  </div>
                )}
            </Section>
            )}

            <Section title={t('common.matlab_code')}>
                <p>{t('jacobi.matlab_code.p1')}</p>
                <CodeBlock code={matlabCode} language="matlab" />
            </Section>
        </TopicContent>
    );
};

export default JacobiMethod;