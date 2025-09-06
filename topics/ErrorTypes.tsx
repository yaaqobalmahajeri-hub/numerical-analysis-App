
import React, { useState, useMemo } from 'react';
import { TopicContent, Section } from '../components/TopicContent';
import { useTranslation } from '../hooks/useTranslation';

const ErrorTypes: React.FC = () => {
  const { t } = useTranslation();
  const [trueValue, setTrueValue] = useState('1.5708');
  const [approxValue, setApproxValue] = useState('1.5700');

  const { absoluteError, relativeError } = useMemo(() => {
    const tv = parseFloat(trueValue);
    const av = parseFloat(approxValue);

    if (isNaN(tv) || isNaN(av)) {
      return { absoluteError: null, relativeError: null };
    }

    const absErr = Math.abs(tv - av);
    const relErr = tv !== 0 ? Math.abs((tv - av) / tv) : null;

    return {
      absoluteError: absErr.toExponential(4),
      relativeError: relErr !== null ? relErr.toExponential(4) : null,
    };
  }, [trueValue, approxValue]);

  return (
    <TopicContent title={t('topic.error-types.title')}>
      <Section title={t('common.introduction')}>
        <p>{t('error_types.intro.p1')}</p>
      </Section>

      <Section title={t('error_types.absolute_error.title')}>
        <p>{t('error_types.absolute_error.p1')}</p>
        <p className="my-4 text-center text-lg font-mono bg-gray-100 dark:bg-gray-700 p-4 rounded-md">
         | E_a = | x - x' |
        </p>
        <p>{t('error_types.absolute_error.where')}</p>
        <ul>
          <li><code className="font-bold">E_a</code> {t('error_types.absolute_error.ea')}</li>
          <li><code className="font-bold">x</code> {t('error_types.absolute_error.x')}</li>
          <li><code className="font-bold">x'</code> {t('error_types.absolute_error.x_prime')}</li>
        </ul>
      </Section>

      <Section title={t('error_types.relative_error.title')}>
        <p>{t('error_types.relative_error.p1')}</p>
        <p className="my-4 text-center text-lg font-mono bg-gray-100 dark:bg-gray-700 p-4 rounded-md">
          |E_r = | (x - x') / x | = | E_a / x |
        </p>
        <p>{t('error_types.relative_error.note')}</p>
      </Section>
      
      <Section title={t('common.interactive_simulation')}>
        <p>{t('error_types.simulation.p1')}</p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
          <div>
            <label htmlFor="trueValue" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
              {t('error_types.simulation.true_value')} (x)
            </label>
            <input
              type="number"
              id="trueValue"
              value={trueValue}
              onChange={(e) => setTrueValue(e.target.value)}
              className="mt-1 block w-full px-3 py-2 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-primary focus:border-primary"
            />
          </div>
          <div>
            <label htmlFor="approxValue" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
              {t('error_types.simulation.approx_value')} (x')
            </label>
            <input
              type="number"
              id="approxValue"
              value={approxValue}
              onChange={(e) => setApproxValue(e.target.value)}
              className="mt-1 block w-full px-3 py-2 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-primary focus:border-primary"
            />
          </div>
        </div>
        <div className="mt-6 p-4 bg-primary-light dark:bg-blue-900 rounded-lg">
          <h4 className="font-bold text-lg text-primary-dark dark:text-primary-light">{t('common.results')}:</h4>
          <p className="mt-2 font-mono text-text-main dark:text-gray-200">{t('error_types.absolute_error.title')}: {absoluteError ?? t('error_types.simulation.invalid_input')}</p>
          <p className="mt-1 font-mono text-text-main dark:text-gray-200">{t('error_types.relative_error.title')}: {relativeError ?? t('common.undefined')}</p>
        </div>
      </Section>

      <Section title={t('common.real_world_example.title')}>
        <p>{t('error_types.example.p1')}</p>
        <ul className="list-disc ps-5 mt-2">
          <li><b>{t('error_types.example.old_thermometer')}:</b> {t('error_types.example.old_thermometer_calc')}</li>
          <li><b>{t('error_types.example.new_thermometer')}:</b> {t('error_types.example.new_thermometer_calc')}</li>
        </ul>
        <p className="mt-2">{t('error_types.example.p2')}</p>
      </Section>
    </TopicContent>
  );
};

export default ErrorTypes;
