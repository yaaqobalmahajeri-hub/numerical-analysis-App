
import { useLanguage } from '../contexts/LanguageContext';
import { translations } from '../translations';

export const useTranslation = () => {
  const { language } = useLanguage();

  const t = (key: string, args?: { [key: string]: string | number }) => {
    const langTranslations = translations[language];
    let translation = key.split('.').reduce((obj: any, k: string) => obj && obj[k], langTranslations);

    if (!translation) {
      console.warn(`Translation not found for key: ${key}`);
      return key;
    }

    if (args) {
        Object.keys(args).forEach(argKey => {
            const regex = new RegExp(`{{${argKey}}}`, 'g');
            translation = translation.replace(regex, String(args[argKey]));
        });
    }

    return translation;
  };

  return { t };
};
