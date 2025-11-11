import { createContext, useState, useEffect } from 'react';

const ThemeContext = createContext();

const ThemeProvider = ({ children }) => {
    const [theme, setTheme] = useState('light');
    const [accentColor, setAccentColor] = useState('#0066FF');

    const toggleTheme = () => {
        setTheme((prevTheme) => (prevTheme === 'light' ? 'dark' : 'light'));
    };

    const changeAccentColor = (color) => {
        setAccentColor(color);
        document.documentElement.style.setProperty('--accent-color', color);
    };

    useEffect(() => {
        const savedTheme = localStorage.getItem('theme');
        const savedAccent = localStorage.getItem('accentColor');

        if (savedTheme) {
            setTheme(savedTheme);
        }
        if (savedAccent) {
            setAccentColor(savedAccent);
            document.documentElement.style.setProperty('--accent-color', savedAccent);
        }
    }, []);

    useEffect(() => {
        localStorage.setItem('theme', theme);
        document.documentElement.setAttribute('data-theme', theme);

        // Apply theme-specific styles
        if (theme === 'dark') {
            document.documentElement.classList.add('dark');
        } else {
            document.documentElement.classList.remove('dark');
        }
    }, [theme]);

    useEffect(() => {
        localStorage.setItem('accentColor', accentColor);
    }, [accentColor]);

    return (
        <ThemeContext.Provider value={{ theme, toggleTheme, accentColor, changeAccentColor }}>
            {children}
        </ThemeContext.Provider>
    );
};

export { ThemeContext, ThemeProvider };