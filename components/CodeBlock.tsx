
import React, { useState } from 'react';
import { useTranslation } from '../hooks/useTranslation';

interface CodeBlockProps {
  code: string;
  language: string;
}

export const CodeBlock: React.FC<CodeBlockProps> = ({ code, language }) => {
  const [copied, setCopied] = useState(false);
  const { t } = useTranslation();

  const handleCopy = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="bg-gray-900 dark:bg-black rounded-lg my-4 relative group">
      <div className="flex justify-between items-center px-4 py-2 bg-gray-800 dark:bg-gray-700 rounded-t-lg">
        <span className="text-xs font-bold text-gray-400 uppercase">{language}</span>
        <button
          onClick={handleCopy}
          className="text-xs text-gray-300 hover:text-white transition-colors"
        >
          {copied ? t('codeblock.copied') : t('codeblock.copy')}
        </button>
      </div>
      <pre className="p-4 text-sm text-white overflow-x-auto text-left" dir="ltr">
        <code>{code}</code>
      </pre>
    </div>
  );
};
