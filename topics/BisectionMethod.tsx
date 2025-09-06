
import React, { useState, useMemo } from 'react';
import { TopicContent, Section } from '../components/TopicContent';
import { CodeBlock } from '../components/CodeBlock';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, ReferenceLine, Brush } from 'recharts';
import { useTranslation } from '../hooks/useTranslation';

interface IterationResult {
  n: number;
  a: number;
  b: number;
  c: number;
  fa: number;
  fb: number;
  fc: number;
  error: number;
}

const BisectionMethod: React.FC = () => {
  const { t } = useTranslation();
  const [funcStr, setFuncStr] = useState('x**3 - x - 2');
  const [a, setA] = useState(1);
  const [b, setB] = useState(2);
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
    
    let currentA = a;
    let currentB = b;
    let fa = f(currentA);
    let fb = f(currentB);

    if (isNaN(fa) || isNaN(fb)) {
         return { iterations: [], error: t('common.errors.invalid_interval_or_domain'), root: null, f };
    }

    if (fa * fb >= 0) {
      return { iterations: [], error: t('bisection.errors.different_signs'), root: null, f };
    }

    const results: IterationResult[] = [];
    let n = 1;
    let currentError = Math.abs(currentB - currentA);
    let c = (currentA + currentB) / 2;

    while (n <= maxIterations && currentError > tolerance) {
      c = (currentA + currentB) / 2;
      const fc = f(c);
      if (isNaN(fc)) {
        return { iterations: results, error: t('common.errors.function_calculation_failed_at', { c }), root: null, f };
      }
      
      results.push({
        n,
        a: currentA,
        b: currentB,
        c,
        fa,
        fb,
        fc,
        error: currentError,
      });

      if (fc === 0) break;

      if (fa * fc < 0) {
        currentB = c;
        fb = fc;
      } else {
        currentA = c;
        fa = fc;
      }
      
      currentError = Math.abs(currentB - currentA);
      n++;
    }

    if (results.length > 0) {
      c = results[results.length - 1].c;
    }

    return { iterations: results, error: null, root: c, f };
  }, [a, b, tolerance, maxIterations, funcStr, t]);
  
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
      if (isNaN(a) || isNaN(b) || !f) return [];
      const data = [];
      const range = Math.abs(b - a);
      const step = range > 0 ? range / 100 : 0.1;
      const start = Math.min(a,b) - 0.5;
      const end = Math.max(a,b) + 0.5;
      for (let x = start; x <= end; x += step) {
          const y = f(x);
          if (isFinite(y)) {
            data.push({x: x, y: y});
          }
      }
      return data;
  }, [a, b, f]);

  const matlabCode = `
function root = bisection(f, a, b, tol)
% f: a function handle for the equation f(x) = 0
% a, b: the interval [a, b]
% tol: the tolerance

if f(a) * f(b) >= 0
    error('f(a) and f(b) must have different signs');
end

c = (a + b) / 2;
while abs(b - a) / 2 > tol
    if f(c) == 0
        break;
    elseif f(a) * f(c) < 0
        b = c;
    else
        a = c;
    end
    c = (a + b) / 2;
end
root = c;
end

% Example usage:
% my_func = @(x) x^3 - x - 2;
% root = bisection(my_func, 1, 2, 0.001);
% disp(root);
  `;
  
  const currentIterationData = currentStep ? iterations[currentStep - 1] : null;

  return (
    <TopicContent title={t('topic.bisection-method.title')}>
      <Section title={t('common.theoretical_explanation')}>
        <p>{t('bisection.explanation.p1')}</p>
        <p>{t('bisection.explanation.p2')}</p>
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
            <label htmlFor="a_input" className="block text-sm font-medium">{t('common.start_point_a')}</label>
            <input type="number" id="a_input" value={a} onChange={e => setA(parseFloat(e.target.value))} className="mt-1 block w-full p-2 border rounded-md dark:bg-gray-700 dark:border-gray-600 focus:ring-primary focus:border-primary" />
          </div>
          <div>
            <label htmlFor="b_input" className="block text-sm font-medium">{t('common.end_point_b')}</label>
            <input type="number" id="b_input" value={b} onChange={e => setB(parseFloat(e.target.value))} className="mt-1 block w-full p-2 border rounded-md dark:bg-gray-700 dark:border-gray-600 focus:ring-primary focus:border-primary" />
          </div>
          <div>
            <label htmlFor="tol_input" className="block text-sm font-medium">{t('common.tolerance')}</label>
            <input type="number" id="tol_input" step="0.0001" value={tolerance} onChange={e => setTolerance(parseFloat(e.target.value))} className="mt-1 block w-full p-2 border rounded-md dark:bg-gray-700 dark:border-gray-600 focus:ring-primary focus:border-primary" />
          </div>
        </div>

        <div className="mt-6 p-4 border-t-2 border-dashed border-gray-200 dark:border-gray-700">
          <h3 className="text-xl font-semibold mb-2 text-center text-primary-dark dark:text-primary">{t('common.problem_statement')}</h3>
          <div className="p-4 bg-gray-100 dark:bg-gray-700 rounded-md text-center">
            <p className="text-lg" dangerouslySetInnerHTML={{ __html: t('bisection.problem.p1', { funcStr: `<code class="font-mono" dir="ltr">f(x) = ${funcStr}</code>` }) }}></p>
            <p className="text-lg mt-1" dangerouslySetInnerHTML={{ __html: t('bisection.problem.p2', { a: `<code class="font-mono" dir="ltr">[${a}, ${b}]</code>`, tol: `<code class="font-mono" dir="ltr">${tolerance}</code>` }) }}></p>
          </div>
        </div>
        
        {error && <div className="p-4 my-4 text-red-800 bg-red-100 dark:bg-red-900 dark:text-red-200 rounded-lg">{error}</div>}

        {!error && iterations.length > 0 && (
        <div className="mt-6">
            <h3 className="text-2xl font-bold mb-4 text-center">{t('common.detailed_steps')}</h3>

            <h4 className="font-bold mb-2">1. {t('common.function_plot')}</h4>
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
                    {currentIterationData && (
                      <>
                        <ReferenceLine x={currentIterationData.a} stroke="orange" label={{ value: `a=${currentIterationData.a.toFixed(2)}`, position: 'top' }} />
                        <ReferenceLine x={currentIterationData.b} stroke="orange" label={{ value: `b=${currentIterationData.b.toFixed(2)}`, position: 'top' }} />
                        <ReferenceLine x={currentIterationData.c} stroke="green" strokeDasharray="3 3" label={{ value: `c=${currentIterationData.c.toFixed(2)}`, position: 'insideTop' }} />
                      </>
                    )}
                    <Brush dataKey="x" height={30} stroke="#3b82f6" />
                </LineChart>
            </ResponsiveContainer>

            <h4 className="font-bold mt-6 mb-2">2. {t('common.iterations_table')}:</h4>
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-center">
                <thead className="bg-gray-200 dark:bg-gray-700">
                  <tr>
                    {['n', 'a', 'b', 'c=(a+b)/2', 'f(c)', '|b-a|'].map(h => <th key={h} className="p-2">{h}</th>)}
                  </tr>
                </thead>
                <tbody>
                  {iterations.map(it => (
                    <tr key={it.n} className={`border-b dark:border-gray-600 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors ${currentStep === it.n ? 'bg-primary-light dark:bg-blue-800' : ''}`}>
                      <td className="p-2 font-mono">{it.n}</td>
                      <td className="p-2 font-mono">{it.a.toFixed(4)}</td>
                      <td className="p-2 font-mono">{it.b.toFixed(4)}</td>
                      <td className="p-2 font-mono">{it.c.toFixed(4)}</td>
                      <td className="p-2 font-mono">{it.fc.toExponential(2)}</td>
                      <td className="p-2 font-mono">{it.error.toFixed(4)}</td>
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
                        <p className="font-bold text-center text-base mb-2 text-amber-800 dark:text-amber-200">{t('bisection.simulation.calculations_at_step', { step: currentStep })}</p>
                        <p className="mt-2 text-start">1. {t('bisection.simulation.calc_fa_fc')}:</p>
                        <p dir="ltr" className="p-2 bg-gray-200 dark:bg-gray-800 rounded-md my-1 text-left">f(a) = f({currentIterationData.a.toFixed(4)}) = {currentIterationData.fa.toExponential(4)}</p>
                        <p dir="ltr" className="p-2 bg-gray-200 dark:bg-gray-800 rounded-md my-1 text-left">f(c) = f({currentIterationData.c.toFixed(4)}) = {currentIterationData.fc.toExponential(4)}</p>
                        <p className="mt-2 text-start">2. {t('bisection.simulation.calc_midpoint')}:</p>
                        <p dir="ltr" className="p-2 bg-gray-200 dark:bg-gray-800 rounded-md my-1 text-left">c = (a + b) / 2 = ({currentIterationData.a.toFixed(4)} + {currentIterationData.b.toFixed(4)}) / 2 = <span className="font-bold text-primary-dark">{currentIterationData.c.toFixed(4)}</span></p>
                        <p className="mt-2 text-start">3. {t('bisection.simulation.check_sign')}:</p>
                        <p dir="ltr" className="p-2 bg-gray-200 dark:bg-gray-800 rounded-md my-1 text-left">f(a) * f(c) = {currentIterationData.fa.toExponential(2)} * {currentIterationData.fc.toExponential(2)} = {(currentIterationData.fa * currentIterationData.fc).toExponential(2)}</p>
                        {currentIterationData.fa * currentIterationData.fc < 0 ? (
                            <p className="mt-2 text-green-600 dark:text-green-400 text-start">{t('bisection.simulation.negative_sign', { a: currentIterationData.a.toFixed(4), c: currentIterationData.c.toFixed(4) })}</p>
                        ) : (
                            <p className="mt-2 text-blue-600 dark:text-blue-400 text-start">{t('bisection.simulation.positive_sign', { c: currentIterationData.c.toFixed(4), b: currentIterationData.b.toFixed(4) })}</p>
                        )}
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
        <p>{t('bisection.matlab_code.p1')}</p>
        <CodeBlock code={matlabCode} language="matlab" />
      </Section>
    </TopicContent>
  );
};

export default BisectionMethod;
