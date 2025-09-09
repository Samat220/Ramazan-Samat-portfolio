import React from 'react';
import { personalInfo } from '../../data/config';

const Hero = () => {
    return (
        <section id="hero" className="flex flex-col justify-center items-start min-h-screen fade-in-section is-visible">
            <p className="text-accent mb-4 ml-1 font-mono transition-colors duration-300">
                {personalInfo.greeting}
            </p>
            <h1 className="text-4xl sm:text-6xl md:text-7xl font-bold text-primary transition-colors duration-300">
                {personalInfo.name}.
            </h1>
            <h2 className="text-4xl sm:text-6xl md:text-7xl font-bold text-secondary mt-2 transition-colors duration-300">
                {personalInfo.intro}
            </h2>
            <p className="max-w-xl mt-5 transition-colors duration-300">
                {personalInfo.bio}
            </p>
        </section>
    );
};

export default Hero;
