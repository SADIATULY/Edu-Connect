import { createContext, useState, useEffect } from 'react';

const LanguageContext = createContext();

const translations = {
    en: {
        // Navigation
        home: 'Home',
        textbooks: 'Textbooks',
        results: 'Results',
        admissions: 'Admissions',
        news: 'News',
        signIn: 'Sign In',
        getStarted: 'Get Started',

        // Hero Section
        welcome: 'Welcome to',
        tagline: 'Your Smart Education Service Platform',
        heroDescription: 'Empowering Bangladeshi students from Class 1 to University level with AI-powered tools, digital textbooks, and seamless admission processes.',
        getStartedFree: 'Get Started Free',
        activeStudents: 'Active Students',
        nctbVerified: 'NCTB Verified',
        freeAccess: 'Free Access',

        // Features
        featuresTitle: 'Everything You Need for Academic Success',
        featuresSubtitle: 'Comprehensive tools designed specifically for Bangladeshi students to excel in their educational journey',
        learnMore: 'Learn More',

        // Feature Cards
        studentProfile: 'Student Profile & Storage',
        studentProfileDesc: 'Manage your academic profile and store documents securely in the cloud',
        digitalTextbooks: 'Digital Textbook Library (NCTB)',
        digitalTextbooksDesc: 'Access all NCTB textbooks digitally from Class 1 to HSC level',
        resultsChecking: 'Results Checking (SSC/HSC)',
        resultsCheckingDesc: 'Check your SSC and HSC results quickly through integrated portal',
        onlineAdmission: 'Online Admission Hub',
        onlineAdmissionDesc: 'Apply to universities and colleges with automated form filling',
        aiAssistant: 'AI Learning Assistant',
        aiAssistantDesc: 'Get personalized help with homework, summaries, and practice questions',
        newsDeadlines: 'News & Deadlines',
        newsDeadlinesDesc: 'Stay updated with educational news, results, and admission deadlines',
    },
    bn: {
        // Navigation
        home: 'হোম',
        textbooks: 'পাঠ্যবই',
        results: 'ফলাফল',
        admissions: 'ভর্তি',
        news: 'সংবাদ',
        signIn: 'সাইন ইন',
        getStarted: 'শুরু করুন',

        // Hero Section
        welcome: 'স্বাগতম',
        tagline: 'আপনার স্মার্ট শিক্ষা সেবা প্ল্যাটফর্ম',
        heroDescription: 'এআই-চালিত সরঞ্জাম, ডিজিটাল পাঠ্যবই এবং নির্বিঘ্ন ভর্তি প্রক্রিয়া সহ ক্লাস ১ থেকে বিশ্ববিদ্যালয় স্তর পর্যন্ত বাংলাদেশী শিক্ষার্থীদের ক্ষমতায়ন।',
        getStartedFree: 'বিনামূল্যে শুরু করুন',
        activeStudents: 'সক্রিয় শিক্ষার্থী',
        nctbVerified: 'এনসিটিবি যাচাইকৃত',
        freeAccess: 'বিনামূল্যে প্রবেশ',

        // Features
        featuresTitle: 'একাডেমিক সাফল্যের জন্য আপনার প্রয়োজনীয় সবকিছু',
        featuresSubtitle: 'বাংলাদেশী শিক্ষার্থীদের শিক্ষাগত যাত্রায় উৎকর্ষ সাধনের জন্য বিশেষভাবে ডিজাইন করা ব্যাপক সরঞ্জাম',
        learnMore: 'আরও জানুন',

        // Feature Cards
        studentProfile: 'শিক্ষার্থী প্রোফাইল এবং স্টোরেজ',
        studentProfileDesc: 'আপনার একাডেমিক প্রোফাইল পরিচালনা করুন এবং ক্লাউডে নিরাপদে নথি সংরক্ষণ করুন',
        digitalTextbooks: 'ডিজিটাল পাঠ্যবই লাইব্রেরি (এনসিটিবি)',
        digitalTextbooksDesc: 'ক্লাস ১ থেকে এইচএসসি স্তর পর্যন্ত সমস্ত এনসিটিবি পাঠ্যবই ডিজিটালভাবে অ্যাক্সেস করুন',
        resultsChecking: 'ফলাফল পরীক্ষা (এসএসসি/এইচএসসি)',
        resultsCheckingDesc: 'একীভূত পোর্টালের মাধ্যমে দ্রুত আপনার এসএসসি এবং এইচএসসি ফলাফল পরীক্ষা করুন',
        onlineAdmission: 'অনলাইন ভর্তি হাব',
        onlineAdmissionDesc: 'স্বয়ংক্রিয় ফর্ম পূরণ সহ বিশ্ববিদ্যালয় এবং কলেজে আবেদন করুন',
        aiAssistant: 'এআই শিক্ষা সহায়ক',
        aiAssistantDesc: 'হোমওয়ার্ক, সারসংক্ষেপ এবং অনুশীলন প্রশ্নে ব্যক্তিগত সাহায্য পান',
        newsDeadlines: 'সংবাদ ও সময়সীমা',
        newsDeadlinesDesc: 'শিক্ষা সংবাদ, ফলাফল এবং ভর্তির সময়সীমা সম্পর্কে আপডেট থাকুন',
    }
};

const LanguageProvider = ({ children }) => {
    const [language, setLanguage] = useState('en');

    const toggleLanguage = () => {
        setLanguage((prevLang) => (prevLang === 'en' ? 'bn' : 'en'));
    };

    const t = (key) => {
        return translations[language][key] || key;
    };

    useEffect(() => {
        const savedLanguage = localStorage.getItem('language');
        if (savedLanguage) {
            setLanguage(savedLanguage);
        }
    }, []);

    useEffect(() => {
        localStorage.setItem('language', language);
        document.documentElement.lang = language;
    }, [language]);

    return (
        <LanguageContext.Provider value={{ language, toggleLanguage, t }}>
            {children}
        </LanguageContext.Provider>
    );
};

export { LanguageContext, LanguageProvider };