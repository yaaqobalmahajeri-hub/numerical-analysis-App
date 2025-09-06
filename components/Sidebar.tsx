
import React from 'react';
import type { Topic } from '../types';
import { useLanguage } from '../contexts/LanguageContext';
import { useTranslation } from '../hooks/useTranslation';

interface SidebarProps {
  topics: Topic[];
  onSelectTopic: (id: string) => void;
  selectedTopicId: string | null;
  onGoHome: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ topics, onSelectTopic, selectedTopicId, onGoHome }) => {
  const { language, setLanguage } = useLanguage();
  const { t } = useTranslation();

  const handleLanguageChange = (lang: 'en' | 'ar') => {
    setLanguage(lang);
  };
  
  return (
    <div className="w-64 bg-white dark:bg-gray-800 shadow-lg p-4 flex flex-col h-screen sticky top-0">
      <div 
        className="flex items-center mb-6 cursor-pointer"
        onClick={onGoHome}
      >
        <div className="bg-primary text-white p-2 rounded-lg">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M12 6a2 2 0 100-4 2 2 0 000 4zm0 14a2 2 0 100-4 2 2 0 000 4zm6-8a2 2 0 100-4 2 2 0 000 4zm-14 0a2 2 0 100-4 2 2 0 000 4z" />
          </svg>
        </div>
        <h1 className="text-xl font-bold mx-3 text-text-main dark:text-white">{t('sidebar.title')}</h1>
      </div>
      <nav className="flex-1 overflow-y-auto">
        <ul>
          {topics.map((topic) => (
            <li key={topic.id} className="mb-4">
              <h2 className="text-sm font-bold text-text-light dark:text-gray-400 uppercase tracking-wider mb-2 px-2">
                {t(topic.titleKey)}
              </h2>
              <ul>
                {topic.subTopics.map((subTopic) => (
                  <li key={subTopic.id}>
                    <button
                      onClick={() => onSelectTopic(subTopic.id)}
                      className={`w-full text-start px-4 py-2 rounded-md transition-colors duration-200 flex items-center ${
                        selectedTopicId === subTopic.id
                          ? 'bg-primary-light dark:bg-blue-900 text-primary-dark dark:text-primary-light font-semibold'
                          : 'hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-600 dark:text-gray-300'
                      }`}
                    >
                      <span className="w-2 h-2 rounded-full bg-current me-3"></span>
                      {t(subTopic.titleKey)}
                    </button>
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </nav>
      <div className="mt-auto pt-4 border-t border-gray-200 dark:border-gray-700">
          <div className="flex justify-center bg-gray-100 dark:bg-gray-700 rounded-lg p-1">
              <button 
                  onClick={() => handleLanguageChange('en')}
                  className={`px-4 py-1 text-sm font-medium rounded-md flex-1 transition-colors ${language === 'en' ? 'bg-primary text-white shadow' : 'text-gray-600 dark:text-gray-300'}`}
              >
                  EN
              </button>
              <button 
                  onClick={() => handleLanguageChange('ar')}
                  className={`px-4 py-1 text-sm font-medium rounded-md flex-1 transition-colors ${language === 'ar' ? 'bg-primary text-white shadow' : 'text-gray-600 dark:text-gray-300'}`}
              >
                  AR
              </button>
          </div>
      </div>
    </div>
  );
};
