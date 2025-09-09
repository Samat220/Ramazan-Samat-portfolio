import React from 'react';
import { personalInfo } from '../data/config';
import { GithubIcon, LinkedinIcon } from './icons';

const Socials = () => {
    return (
        <div className="hidden md:block fixed bottom-0 left-10 w-10 z-10">
            <div className="sidebar-socials flex flex-col items-center space-y-6 transition-colors duration-300">
                <a href={personalInfo.github} target="_blank" rel="noopener noreferrer" className="text-secondary hover:text-accent transition-all duration-300 p-2 hover:-translate-y-1">
                    <GithubIcon />
                </a>
                <a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer" className="text-secondary hover:text-accent transition-all duration-300 p-2 hover:-translate-y-1">
                    <LinkedinIcon />
                </a>
            </div>
        </div>
    );
};

export default Socials;
