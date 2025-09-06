
import React, { useState, useMemo } from 'react';
import { TopicContent, Section } from '../components/TopicContent';
import { CodeBlock } from '../components/CodeBlock';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, ReferenceLine, Brush } from 'recharts';
import { useTranslation } from '../hooks/useTranslation';

interface IterationResult {
  n: number;
  x0: number;
  x1: number;
  fx0: number;
  fx1: number;
  x2: number;
  error: number;
}

const SecantMethod: React.FC = () => {
  const { t } = useTranslation();
  const [funcStr, setFuncStr] = useState('x**3 - x - 2');
  const [x0, setX0] = useState(1);
  const [x1, setX1] = useState(2);
  const [tolerance, setTolerance] = useState(0.001);
  const [maxIterations] = useState(20);
  const [currentStep, setCurrentStep] = useState<number | null>(null);
  
  const { iterations, error, root, f } = useMemo(() => {
    let f: (x: number) => number;
     try {
      const sanitizedFuncStr = funcStr.replace(/\^/g, '**');
      f = new Function('x', `
        with (Math) {
          try {
            return ${sanitizedFuncStr};
          } catch(e) {
            return NaN;
          }
        }
      `) as (x: number) => number;
      
      if (isNaN(f(1)) && isNaN(f(0))) {
         throw new Error("Invalid function execution");
      }
    } catch (e) {
      return { 
        iterations: [], 
        error: t('common.errors.invalid_function_syntax'), 
        root: null, 
        f: () => NaN 
      };
    }

    let currentX0 = x0;
    let currentX1 = x1;

    if (isNaN(currentX0) || isNaN(currentX1) || isNaN(tolerance)) {
         return { iterations: [], error: t('common.errors.invalid_inputs'), root: null, f };
    }

    const results: IterationResult[] = [];
    let n = 1;
    let currentError = Math.abs(currentX1 - currentX0);

    while (n <= maxIterations && currentError > tolerance) {
      const fx0 = f(currentX0);
      const fx1 = f(currentX1);
      
      if (isNaN(fx0) || isNaN(fx1)) {
        return { iterations: results, error: t('secant.errors.function_fail'), root: null, f };
      }

      if (Math.abs(fx1 - fx0) < 1e-15) {
        return { iterations: results, error: t('secant.errors.division_by_zero'), root: currentX1, f };
      }

      const x2 = currentX1 - fx1 * (currentX1 - currentX0) / (fx1 - fx0);
      currentError = Math.abs(x2 - currentX1);
      
      results.push({ n, x0: currentX0, x1: currentX1, fx0, fx1, x2, error: currentError });

      currentX0 = currentX1;
      currentX1 = x2;
      n++;
    }

    return { iterations: results, error: null, root: currentX1, f };
  }, [x0, x1, tolerance, maxIterations, funcStr, t]);
  
  const handleReset = () => setCurrentStep(null);
  const handleNextStep = () => {
      if(iterations.length > 0) {
          setCurrentStep(prev => prev === null ? 1 : Math.min(prev + 1, iterations.length));
      }
  }
  const handlePrevStep = () => {
      setCurrentStep(prev => (prev === null || prev === 1) ? null : prev - 1);
  }

  const chartData = useMemo(() => {
      if (!f) return [];
      const allX = iterations.flatMap(i => [i.x0, i.x1, i.x2]).concat([x0, x1]);
      if (allX.some(isNaN)) return [];
      const minX = Math.min(...allX) - 1;
      const maxX = Math.max(...allX) + 1;
      const data = [];
      const step = (maxX - minX) / 200;
      for (let x = minX; x <= maxX; x += step) {
          const y = f(x);
          if (isFinite(y)) {
            data.push({x: x, y: y});
          }
      }
      return data;
  }, [iterations, x0, x1, f]);
  
  const currentIterationData = currentStep ? iterations[currentStep - 1] : null;

  const secantLineData = currentIterationData ? [
      {x: currentIterationData.x0, y: currentIterationData.fx0},
      {x: currentIterationData.x1, y: currentIterationData.fx1}
  ] : [];

  const matlabCode = `
function root = secant(f, x0, x1, tol, max_iter)
% f: a function handle
% x0, x1: initial guesses
% tol: tolerance
% max_iter: maximum number of iterations

for i = 1:max_iter
    fx0 = f(x0);
    fx1 = f(x1);
    
    if abs(fx1 - fx0) < 1e-15
        error('Division by zero possible.');
    end
    
    x_new = x1 - fx1 * (x1 - x0) / (fx1 - fx0);
    
    if abs(x_new - x1) < tol
        root = x_new;
        fprintf('Converged after %d iterations.\\n', i);
        return;
    end
    
    x0 = x1;
    x1 = x_new;
end

error('Secant method did not converge within %d iterations.', max_iter);
end

% Example usage:
% my_func = @(x) x^3 - x - 2;
% root = secant(my_func, 1, 2, 0.001, 20);
% disp(root);
  `;

  return (
    <TopicContent title={t('topic.secant-method.title')}>
      <Section title={t('common.theoretical_explanation')}>
        <p>{t('secant.explanation.p1')}</p>
        <p>{t('secant.explanation.p2')}</p>
        <p className="my-4 text-center text-lg font-mono bg-gray-100 dark:bg-gray-700 p-4 rounded-md" dir="ltr">
          x&#x208A;₊₁ = x&#x208A; - f(x&#x208A;) * (x&#x208A; - x&#x208A;₋₁) / (f(x&#x208A;) - f(x&#x208A;₋₁))
        </p>
      </Section>

      <Section title={t('common.interactive_simulation')}>
         <div className="mb-4">
          <label htmlFor="func_input" className="block text-sm font-medium">{t('common.enter_function')}</label>
          <input 
            type="text" 
            id="func_input" 
            value={funcStr} 
            onChange={e => setFuncStr(e.target.value)} 
            className="mt-1 block w-full p-2 border rounded-md dark:bg-gray-700 dark:border-gray-600 focus:ring-primary focus:border-primary font-mono" 
            dir="ltr" 
            placeholder="e.g., x**3 - x - 2"
          />
          <p className="text-xs text-gray-500 mt-1 text-start" dir="ltr">
             {t('common.function_syntax_hint')}
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <div>
            <label className="block text-sm font-medium">{t('common.initial_guess_x0')}</label>
            <input type="number" value={x0} onChange={e => setX0(parseFloat(e.target.value))} className="mt-1 block w-full p-2 border rounded-md dark:bg-gray-700 dark:border-gray-600 focus:ring-primary focus:border-primary" />
          </div>
          <div>
            <label className="block text-sm font-medium">{t('common.initial_guess_x1')}</label>
            <input type="number" value={x1} onChange={e => setX1(parseFloat(e.target.value))} className="mt-1 block w-full p-2 border rounded-md dark:bg-gray-700 dark:border-gray-600 focus:ring-primary focus:border-primary" />
          </div>
          <div>
            <label className="block text-sm font-medium">{t('common.tolerance')}</label>
            <input type="number" step="0.0001" value={tolerance} onChange={e => setTolerance(parseFloat(e.target.value))} className="mt-1 block w-full p-2 border rounded-md dark:bg-gray-700 dark:border-gray-600 focus:ring-primary focus:border-primary" />
          </div>
        </div>

        <div className="mt-6 p-4 border-t-2 border-dashed border-gray-200 dark:border-gray-700">
          <h3 className="text-xl font-semibold mb-2 text-center text-primary-dark dark:text-primary">{t('common.problem_statement')}</h3>
          <div className="p-4 bg-gray-100 dark:bg-gray-700 rounded-md text-center">
            <p className="text-lg" dangerouslySetInnerHTML={{ __html: t('secant.problem.p1', { funcStr: `<code class="font-mono" dir="ltr">f(x) = ${funcStr}</code>` }) }}></p>
            <p className="text-lg mt-1" dangerouslySetInnerHTML={{ __html: t('secant.problem.p2', { x0: `<code class="font-mono" dir="ltr">x₀ = ${x0}</code>`, x1: `<code class="font-mono" dir="ltr">x₁ = ${x1}</code>`, tol: `<code class="font-mono" dir="ltr">${tolerance}</code>` }) }}></p>
          </div>
        </div>
        
        {error && <div className="p-4 my-4 text-red-800 bg-red-100 dark:bg-red-900 dark:text-red-200 rounded-lg">{error}</div>}

        {!error && iterations.length > 0 && (
        <div className="mt-6">
          <h3 className="text-2xl font-bold mb-4 text-center">{t('common.detailed_steps')}</h3>
          
          <div className="mb-6">
              <h4 className="font-bold mb-2">1. {t('secant.plot_title')}</h4>
              <ResponsiveContainer width="100%" height={400}>
                  <LineChart data={chartData} margin={{ top: 20, right: 30, left: 20, bottom: 25 }}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="x" type="number" domain={['dataMin', 'dataMax']} allowDataOverflow={true}/>
                      <YAxis />
                      <Tooltip 
                        formatter={(value: number) => value.toFixed(4)}
                        labelFormatter={(label: number) => `x = ${label.toFixed(4)}`}
                        contentStyle={{
                          backgroundColor: 'rgba(255, 255, 255, 0.9)',
                          border: '1px solid #ccc',
                          borderRadius: '0.5rem',
                          boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
                        }}
                        labelStyle={{ fontWeight: 'bold', color: '#333' }}
                      />
                      <Legend />
                      <ReferenceLine y={0} stroke="#000" strokeWidth={2} />
                      <Line type="monotone" dataKey="y" stroke="#3b82f6" dot={false} name="f(x)" />
                      {root !== null && !error && <ReferenceLine x={root} stroke="red" label={{ value: `${t('common.root')} ≈ ${root.toFixed(4)}`, position: 'top' }} />}
                      {currentIterationData && <Line data={secantLineData} dataKey="y" stroke="orange" strokeWidth={2} dot={{r: 5}} activeDot={{r: 7}} name={t('secant.secant_line')} />}
                      <Brush dataKey="x" height={30} stroke="#3b82f6" />
                  </LineChart>
              </ResponsiveContainer>
          </div>

          <h4 className="font-bold mt-6 mb-2">2. {t('common.iterations_table')}:</h4>
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-center">
              <thead className="bg-gray-200 dark:bg-gray-700">
                <tr>
                  {['n', 'xₙ₋₁', 'xₙ', 'xₙ₊₁', 'Error'].map(h => <th key={h} className="p-2">{h}</th>)}
                </tr>
              </thead>
              <tbody>
                {iterations.map(it => (
                  <tr key={it.n} className={`border-b dark:border-gray-600 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors ${currentStep === it.n ? 'bg-primary-light dark:bg-blue-800' : ''}`}>
                    <td className="p-2 font-mono">{it.n}</td>
                    <td className="p-2 font-mono">{it.x0.toFixed(4)}</td>
                    <td className="p-2 font-mono">{it.x1.toFixed(4)}</td>
                    <td className="p-2 font-mono">{it.x2.toFixed(4)}</td>
                    <td className="p-2 font-mono">{it.error.toExponential(2)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          
          <div className="mt-6">
              <h4 className="font-bold text-center text-lg mb-2">3. {t('common.step_by_step_simulation')}</h4>
              <div className="flex space-x-2 rtl:space-x-reverse justify-center mt-4">
                  <button onClick={handlePrevStep} disabled={currentStep === null || currentStep === 1} className="px-4 py-2 bg-gray-200 dark:bg-gray-600 rounded-md disabled:opacity-50">{t('common.previous')}</button>
                  <button onClick={handleReset} className="px-4 py-2 bg-red-500 text-white rounded-md">{t('common.reset')}</button>
                  <button onClick={handleNextStep} disabled={currentStep === iterations.length} className="px-4 py-2 bg-primary text-white rounded-md disabled:opacity-50">{t('common.next')}</button>
              </div>
              {currentIterationData && (
                  <div className="mt-4 p-4 bg-amber-50 dark:bg-amber-900/40 rounded-lg border border-amber-300 dark:border-amber-700 font-mono text-sm transition-colors duration-300">
                      <p className="font-bold text-center text-base mb-2 text-amber-800 dark:text-amber-200">{t('secant.simulation.calculations_at_step', { step: currentStep })}</p>
                      <p className="text-start">1. {t('secant.simulation.calc_f_values')}:</p>
                      <p dir="ltr" className="p-2 bg-gray-200 dark:bg-gray-800 rounded-md my-1 text-left">f(xₙ₋₁) = f({currentIterationData.x0.toFixed(4)}) = {currentIterationData.fx0.toExponential(4)}</p>
                      <p dir="ltr" className="p-2 bg-gray-200 dark:bg-gray-800 rounded-md my-1 text-left">f(xₙ) = f({currentIterationData.x1.toFixed(4)}) = {currentIterationData.fx1.toExponential(4)}</p>
                      
                      <p className="mt-2 text-start">2. {t('secant.simulation.breakdown_formula')}:</p>
                      <p dir="ltr" className="p-2 bg-gray-200 dark:bg-gray-800 rounded-md my-1 text-left">Numerator = f(xₙ) * (xₙ - xₙ₋₁) = {currentIterationData.fx1.toExponential(2)} * ({currentIterationData.x1.toFixed(4)} - {currentIterationData.x0.toFixed(4)}) = {(currentIterationData.fx1 * (currentIterationData.x1 - currentIterationData.x0)).toExponential(4)}</p>
                      <p dir="ltr" className="p-2 bg-gray-200 dark:bg-gray-800 rounded-md my-1 text-left">Denominator = f(xₙ) - f(xₙ₋₁) = {currentIterationData.fx1.toExponential(2)} - {currentIterationData.fx0.toExponential(2)} = {(currentIterationData.fx1 - currentIterationData.fx0).toExponential(4)}</p>

                      <p className="mt-2 text-start">3. {t('secant.simulation.apply_formula')}:</p>
                      <p dir="ltr" className="p-2 bg-gray-200 dark:bg-gray-800 rounded-md my-1 text-left">xₙ₊₁ = xₙ - (Numerator / Denominator)</p>
                      <p dir="ltr" className="p-2 bg-gray-200 dark:bg-gray-800 rounded-md my-1 text-left">xₙ₊₁ = {currentIterationData.x1.toFixed(4)} - ({(currentIterationData.fx1 * (currentIterationData.x1 - currentIterationData.x0)).toExponential(4)}) / ({(currentIterationData.fx1 - currentIterationData.fx0).toExponential(4)})</p>
                      <p dir="ltr" className="text-center font-bold text-primary-dark text-lg">= {currentIterationData.x2.toFixed(4)}</p>
                  </div>
              )}
            </div>
          
          {root !== null && !error && (
            <div className="mt-6 p-4 bg-green-50 dark:bg-green-900 rounded-lg text-center">
              <h4 className="font-bold text-lg text-green-800 dark:text-green-200">{t('common.approximate_root_found')}:</h4>
              <p className="mt-2 font-mono text-xl">{root.toFixed(6)}</p>
            </div>
          )}
        </div>
        )}

      </Section>
      
      <Section title={t('common.matlab_code')}>
        <p>{t('secant.matlab_code.p1')}</p>
        <CodeBlock code={matlabCode} language="matlab" />
      </Section>
    </TopicContent>
  );
};

export default SecantMethod;
