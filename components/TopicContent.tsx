
import React from 'react';

interface TopicContentProps {
  title: string;
  children: React.ReactNode;
}

export const TopicContent: React.FC<TopicContentProps> = ({ title, children }) => {
  return (
    <div className="space-y-8">
      <h1 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white pb-2 border-b-4 border-primary">
        {title}
      </h1>
      {children}
    </div>
  );
};

interface SectionProps {
  title: string;
  children: React.ReactNode;
}

export const Section: React.FC<SectionProps> = ({ title, children }) => {
  return (
    <section className="p-6 bg-white dark:bg-gray-800 rounded-xl shadow-lg">
      <h2 className="text-2xl font-bold text-primary-dark dark:text-primary mb-4">{title}</h2>
      <div className="prose prose-lg max-w-none text-text-main dark:text-gray-300">
        {children}
      </div>
    </section>
  );
};