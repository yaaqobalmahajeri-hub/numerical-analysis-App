
import React, { useState, useMemo } from 'react';
import { TopicContent, Section } from '../components/TopicContent';
import { useTranslation } from '../hooks/useTranslation';

const RoundingErrors: React.FC = () => {
  const { t } = useTranslation();
  const [numberStr, setNumberStr] = useState('3.14159265');
  const [digits, setDigits] = useState(4);

  const { rounded, truncated } = useMemo(() => {
    const num = parseFloat(numberStr);
    if (isNaN(num) || !Number.isInteger(digits) || digits < 0) {
      return { rounded: t('common.errors.invalid_inputs'), truncated: t('common.errors.invalid_inputs') };
    }
    const factor = Math.pow(10, digits);
    const roundedNum = Math.round(num * factor) / factor;
    
    const sign = num < 0 ? -1 : 1;
    const truncatedNum = (sign * Math.floor(Math.abs(num) * factor)) / factor;

    return {
      rounded: roundedNum.toFixed(digits),
      truncated: truncatedNum.toFixed(digits),
    };
  }, [numberStr, digits, t]);

  return (
    <TopicContent title={t('topic.rounding-errors.title')}>
      <Section title={t('common.introduction')}>
        <p>{t('rounding_errors.intro.p1')}</p>
      </Section>

      <Section title={t('rounding_errors.truncation.title')}>
        <p>{t('rounding_errors.truncation.p1')}</p>
        <p>{t('rounding_errors.truncation.p2')}</p>
        <p className="my-4 text-center text-lg font-mono bg-gray-100 dark:bg-gray-700 p-4 rounded-md" dir="ltr">
          sin(x) ≈ x - x³/3! + x⁵/5! - ...
        </p>
        <p>{t('rounding_errors.truncation.p3')}</p>
      </Section>

      <Section title={t('rounding_errors.rounding.title')}>
        <p>{t('rounding_errors.rounding.p1')}</p>
        <p>{t('rounding_errors.rounding.p2')}</p>
        <ul className="list-disc ps-5 mt-2">
            <li><strong>{t('rounding_errors.rounding.rounding_term')}:</strong> {t('rounding_errors.rounding.rounding_desc')}</li>
            <li><strong>{t('rounding_errors.rounding.chopping_term')}:</strong> {t('rounding_errors.rounding.chopping_desc')}</li>
        </ul>
        <p>{t('rounding_errors.rounding.p3')}</p>
      </Section>
      
      <Section title={t('rounding_errors.simulation.title')}>
        <p>{t('rounding_errors.simulation.p1')}</p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
          <div>
            <label htmlFor="numberInput" className="block text-sm font-medium">
              {t('rounding_errors.simulation.number')}
            </label>
            <input
              type="text"
              id="numberInput"
              value={numberStr}
              onChange={(e) => setNumberStr(e.target.value)}
              className="mt-1 block w-full px-3 py-2 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-primary focus:border-primary"
            />
          </div>
          <div>
            <label htmlFor="digitsInput" className="block text-sm font-medium">
              {t('rounding_errors.simulation.decimal_places')}
            </label>
            <input
              type="number"
              id="digitsInput"
              value={digits}
              min="0"
              step="1"
              onChange={(e) => setDigits(parseInt(e.target.value, 10))}
              className="mt-1 block w-full px-3 py-2 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-primary focus:border-primary"
            />
          </div>
        </div>
        <div className="mt-6 p-4 bg-primary-light dark:bg-blue-900 rounded-lg">
          <h4 className="font-bold text-lg text-primary-dark dark:text-primary-light">{t('common.results')}:</h4>
          <p className="mt-2 font-mono text-text-main dark:text-gray-200">{t('rounding_errors.simulation.rounded_value')}: {rounded}</p>
          <p className="mt-1 font-mono text-text-main dark:text-gray-200">{t('rounding_errors.simulation.chopped_value')}: {truncated}</p>
        </div>
      </Section>

      <Section title={t('rounding_errors.propagation.title')}>
        <p>{t('rounding_errors.propagation.p1')}</p>
        <h4 className="font-semibold mt-4">{t('rounding_errors.propagation.example_title')}</h4>
        <p>{t('rounding_errors.propagation.example_p1')}</p>
        <ul className="list-disc ps-5 mt-2 font-mono" dir="ltr">
            <li>x' (x rounded) = 0.1235</li>
            <li>y' (y rounded) = 0.1234</li>
            <li>Result (exact) = 0.123456 - 0.123444 = 0.000012</li>
            <li>Result (computed) = 0.1235 - 0.1234 = 0.0001</li>
        </ul>
        <p className="mt-2">{t('rounding_errors.propagation.example_p2')}</p>
      </Section>
    </TopicContent>
  );
};

export default RoundingErrors;
