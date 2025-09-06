
import type { Topic } from './types';

export const TOPICS_DATA: Topic[] = [
  {
    id: 'errors',
    titleKey: 'topic.errors.title',
    subTopics: [
      { id: 'error-types', titleKey: 'topic.error-types.title' },
      { id: 'rounding-errors', titleKey: 'topic.rounding-errors.title' },
    ],
  },
  {
    id: 'single-variable-equations',
    titleKey: 'topic.single-variable-equations.title',
    subTopics: [
      { id: 'bisection-method', titleKey: 'topic.bisection-method.title' },
      { id: 'secant-method', titleKey: 'topic.secant-method.title' },
    ],
  },
  {
    id: 'linear-systems',
    titleKey: 'topic.linear-systems.title',
    subTopics: [
      { id: 'gaussian-elimination', titleKey: 'topic.gaussian-elimination.title' },
      { id: 'jacobi-method', titleKey: 'topic.jacobi-method.title' },
    ],
  },
];
