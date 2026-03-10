import React, { useState, useEffect } from 'react';
import Portfolio from './pages/Portfolio';
import UIKit from './pages/UIKit';

function App() {
    const [view, setView] = useState('portfolio'); // 'portfolio' | 'uikit'

    // Theme toggle is applied on the whole document
    useEffect(() => {
        // Optionally respect system preference or stored theme
        // For now we just default to light
    }, []);

    const toggleTheme = () => {
        document.documentElement.classList.toggle('dark');
    };

    return (
        <div className="min-h-screen bg-gray-50 dark:bg-gray-950 text-gray-900 dark:text-gray-100 font-sans transition-colors">
            <div className="fixed top-4 right-4 z-50 flex gap-2">
                <button
                    onClick={() => setView(view === 'portfolio' ? 'uikit' : 'portfolio')}
                    className="bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-100 px-3 py-1.5 rounded-lg text-sm font-medium hover:bg-blue-200 dark:hover:bg-blue-800 transition-colors shadow-sm"
                >
                    {view === 'portfolio' ? 'Go to UI Kit' : 'Go to Portfolio'}
                </button>
                <button
                    onClick={toggleTheme}
                    className="bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-200 p-2 rounded-full shadow-lg hover:scale-110 transition-transform"
                    aria-label="Tema değiştir"
                >
                    {/* Light mode icon (Luna/Moon) shows in light mode, dark mode icon (Sun) shows in dark mode */}
                    <span className="dark:hidden">&#9790;</span>
                    <span className="hidden dark:inline">&#9728;</span>
                </button>
            </div>

            {view === 'portfolio' ? <Portfolio /> : <UIKit />}
        </div>
    );
}

export default App;
