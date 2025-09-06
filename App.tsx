
import React, { useState, useCallback, useEffect } from 'react';
import { Sidebar } from './components/Sidebar';
import { TopicViewer } from './components/TopicViewer';
import { TOPICS_DATA } from './constants';
import { LanguageProvider, useLanguage } from './contexts/LanguageContext';
import { useTranslation } from './hooks/useTranslation';

const AppContent: React.FC = () => {
  const [selectedTopicId, setSelectedTopicId] = useState<string | null>(null);
  const { language, dir } = useLanguage();
  const { t } = useTranslation();

  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = dir;
    document.title = t('app.title');
  }, [language, dir, t]);

  const handleSelectTopic = useCallback((id: string) => {
    setSelectedTopicId(id);
  }, []);

  const handleGoHome = useCallback(() => {
    setSelectedTopicId(null);
  }, []);

  return (
    <div className="flex min-h-screen bg-background dark:bg-gray-900 text-text-main dark:text-gray-200">
      <Sidebar 
        topics={TOPICS_DATA} 
        onSelectTopic={handleSelectTopic} 
        selectedTopicId={selectedTopicId}
        onGoHome={handleGoHome}
      />
      <main className="flex-1 p-6 md:p-8 overflow-y-auto">
        {selectedTopicId ? (
          <TopicViewer topicId={selectedTopicId} />
        ) : (
          <WelcomeScreen onSelectTopic={handleSelectTopic} />
        )}
      </main>
    </div>
  );
};

interface WelcomeScreenProps {
  onSelectTopic: (id: string) => void;
}

const WelcomeScreen: React.FC<WelcomeScreenProps> = ({ onSelectTopic }) => {
  const { t } = useTranslation();
  
  return (
    <div className="animate-fade-in">
      <div className="text-center p-8 bg-white dark:bg-gray-800 rounded-xl shadow-lg">
        <h1 className="text-4xl md:text-5xl font-bold text-primary-dark dark:text-primary mb-4">
          {t('welcome.title')}
        </h1>
        <p className="text-lg text-text-light dark:text-gray-300 max-w-3xl mx-auto">
          {t('welcome.description')}
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
        {TOPICS_DATA.flatMap(topic => 
          topic.subTopics.map(subTopic => (
            <div 
              key={subTopic.id}
              onClick={() => onSelectTopic(subTopic.id)}
              className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md hover:shadow-xl hover:scale-105 transition-all duration-300 cursor-pointer"
            >
              <h3 className="text-xl font-bold text-primary-dark dark:text-primary mb-2">{t(subTopic.titleKey)}</h3>
              <p className="text-text-light dark:text-gray-400 text-sm">{t(topic.titleKey)}</p>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

const App: React.FC = () => (
  <LanguageProvider>
    <AppContent />
  </LanguageProvider>
);


export default App;
