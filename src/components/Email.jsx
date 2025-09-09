import React from 'react';
import { personalInfo } from '../data/config';

const Email = () => {
    return (
        <div className="hidden md:block fixed bottom-0 right-10 w-10 z-10">
            {/* The ::after pseudo-element for this div is styled in global.css */}
            <div className="sidebar-email flex flex-col items-center space-y-6 transition-colors duration-300">
                <a
                    href={`mailto:${personalInfo.email}`}
                    className="font-mono text-sm tracking-widest text-secondary hover:text-accent transition-all duration-300 p-2 hover:-translate-y-1"
                    style={{ writingMode: 'vertical-rl' }}
                >
                    {personalInfo.email}
                </a>
            </div>
        </div>
    );
};

export default Email;
