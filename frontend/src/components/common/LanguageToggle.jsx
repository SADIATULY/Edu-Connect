import { Globe } from 'lucide-react';
import { useLanguage } from '../../hooks/useLanguage';

const LanguageToggle = () => {
    const { language, toggleLanguage } = useLanguage();

    return (
        <button
            onClick={toggleLanguage}
            className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
            aria-label="Toggle language"
            title={`Switch to ${language === 'en' ? 'বাংলা' : 'English'}`}
        >
            <Globe className="w-5 h-5 text-gray-700 dark:text-gray-300" />
            <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                {language === 'en' ? 'বাংলা' : 'English'}
            </span>
        </button>
    );
};

export default LanguageToggle;
