import React from 'react';
import { navLinks } from '../data/config';
import { SunIcon, MoonIcon } from './icons';
import useSmoothScroll from '../hooks/useSmoothScroll';

const Header = ({ theme, setTheme }) => {
    const { scrollToElement, scrollToTop } = useSmoothScroll();

    // Handle smooth scrolling to sections
    const handleLinkClick = (e, href) => {
        e.preventDefault();

        // Handle external links (like resume)
        if (href.startsWith('http') || (href.startsWith('/') && !href.startsWith('/#'))) {
            window.open(href, href.includes('.pdf') ? '_blank' : '_self');
            return;
        }

        // Handle anchor links for smooth scrolling
        if (href.startsWith('#')) {
            const targetId = href.substring(1);
            scrollToElement(targetId, 80);
        }
    };

    return (
        <header className="fixed top-0 z-50 flex items-center justify-between w-full px-6 py-4 bg-background/80 backdrop-blur-sm shadow-md transition-colors duration-300">
            <button
                onClick={(e) => { e.preventDefault(); scrollToTop(); }}
                className="header-logo relative z-[60] bg-transparent border-none cursor-pointer p-0"
                aria-label="Go to top"
            >
                <svg id="logo" xmlns="http://www.w3.org/2000/svg" role="img" viewBox="0 0 84 96" className="w-10 h-10">
                    <title>Logo</title>
                    <g transform="translate(-8.000000, -2.000000)">
                        <g transform="translate(11.000000, 5.000000)">
                            <polygon id="Shape" stroke="currentColor" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" points="39 0 0 22 0 67 39 90 78 68 78 23" className="text-accent transition-colors duration-300"></polygon>
                            <text x="28" y="62" fontFamily="monospace" fontSize="40" fill="currentColor" className="text-accent transition-colors duration-300">R</text>
                        </g>
                    </g>
                </svg>
            </button>

            {/* Desktop Navigation */}
            <div className="flex items-center space-x-6">
                {navLinks.map(link => (
                    <a
                        key={link.href}
                        href={link.href}
                        onClick={(e) => handleLinkClick(e, link.href)}
                        className="font-mono text-sm text-primary hover:text-accent transition-all duration-300"
                    >
                        <span className="text-accent">{link.number}</span> {link.label}
                    </a>
                ))}
                <a href="/resume.pdf" download="RamazanSamat_Resume.pdf" className="font-mono text-sm border border-accent rounded text-accent py-2 px-4 hover:bg-accent-light transition-all duration-300">
                    Resume
                </a>
                <button onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')} className="text-accent hover:scale-110 transition-transform">
                    {theme === 'dark' ? <SunIcon /> : <MoonIcon />}
                </button>
            </div>
        </header>
    );
};

export default Header;
