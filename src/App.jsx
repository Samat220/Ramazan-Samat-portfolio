import React, { useState, useEffect } from 'react';
import './styles/global.css';
import { Header, Socials, Email, ContactForm } from './components';
import { Hero, About, Experience, Projects, Contact } from './components/sections';
import { useScrollAnimation } from './hooks/useScrollAnimation';

export default function App() {
    const [theme, setTheme] = useState('dark');
    const [isFormOpen, setIsFormOpen] = useState(false);

    // Effect to set theme from local storage or system preference, defaulting to dark.
    useEffect(() => {
        const savedTheme = localStorage.getItem('theme');
        const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
        if (savedTheme) {
            setTheme(savedTheme);
        } else if (systemPrefersDark) {
            setTheme('dark');
        } else {
            setTheme('dark'); // Default to dark mode
        }
    }, []);

    // Effect to apply theme class to root and save to local storage
    useEffect(() => {
        if (theme === 'dark') {
            document.documentElement.classList.add('dark');
        } else {
            document.documentElement.classList.remove('dark');
        }
        localStorage.setItem('theme', theme);
    }, [theme]);

    useScrollAnimation();

    return (
        <div className="relative bg-background text-secondary font-sans leading-relaxed isolate transition-colors duration-300">
            {/* Background Geometric Shapes */}
            <div className="fixed left-0 top-0 -z-10 h-full w-full pointer-events-none">
                <div className="absolute top-0 left-0 w-72 h-72 bg-accent/10 dark:bg-accent/20 rounded-full blur-3xl animate-blob transition-colors duration-300"></div>
                <div className="absolute top-0 right-0 w-72 h-72 bg-accent/10 dark:bg-accent/20 rounded-full blur-3xl animate-blob animation-delay-2000 transition-colors duration-300"></div>
                <div className="absolute bottom-0 left-1/2 w-72 h-72 bg-accent/10 dark:bg-accent/20 rounded-full blur-3xl animate-blob animation-delay-4000 transition-colors duration-300"></div>
            </div>

            <Header
                theme={theme}
                setTheme={setTheme}
            />

            <Socials />
            <Email />

            <main
                id="content"
                className="mx-auto min-h-screen max-w-4xl px-6 sm:px-12 md:px-24 transition-all duration-300"
            >
                <Hero />
                <About />
                <Experience />
                <Projects />
                <Contact setIsFormOpen={setIsFormOpen} />
            </main>

            <ContactForm isOpen={isFormOpen} onClose={() => setIsFormOpen(false)} />
        </div>
    );
}