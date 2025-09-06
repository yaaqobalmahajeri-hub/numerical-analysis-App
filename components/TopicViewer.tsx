
import React from 'react';
import ErrorTypes from '../topics/ErrorTypes';
import BisectionMethod from '../topics/BisectionMethod';
import JacobiMethod from '../topics/JacobiMethod';
import RoundingErrors from '../topics/RoundingErrors';
import SecantMethod from '../topics/SecantMethod';
import GaussianElimination from '../topics/GaussianElimination';
import { useTranslation } from '../hooks/useTranslation';

interface TopicViewerProps {
  topicId: string;
}

export const TopicViewer: React.FC<TopicViewerProps> = ({ topicId }) => {
  const { t } = useTranslation();

  const renderTopic = () => {
    switch (topicId) {
      case 'error-types':
        return <ErrorTypes />;
      case 'rounding-errors':
        return <RoundingErrors />;
      case 'bisection-method':
        return <BisectionMethod />;
      case 'secant-method':
        return <SecantMethod />;
      case 'gaussian-elimination':
        return <GaussianElimination />;
      case 'jacobi-method':
        return <JacobiMethod />;
      default:
        return (
          <div className="text-center p-8 bg-white dark:bg-gray-800 rounded-lg shadow-md">
            <h2 className="text-2xl font-bold text-red-500">{t('topicviewer.content_not_found.title')}</h2>
            <p className="mt-2 text-gray-600 dark:text-gray-300">
              {t('topicviewer.content_not_found.description')}
            </p>
          </div>
        );
    }
  };

  return <div className="animate-fade-in">{renderTopic()}</div>;
};
