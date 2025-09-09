import React from 'react';
import { backendSkills, mlSkills } from '../../data/config';

const About = () => {
    return (
        <section id="about" className="py-24 fade-in-section">
            <h2 className="section-heading flex items-center text-2xl font-semibold text-primary mb-8 transition-colors duration-300">
                <span className="text-accent font-mono text-xl mr-2 transition-colors duration-300">01.</span> About Me
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-5 gap-12 items-start">
                <div className="md:col-span-3 space-y-4">
                    <p className="transition-colors duration-300">
                        My journey into technology began with a fascination for complex systems, which I first explored while studying Economics at Warwick. This curiosity led me to programming, and I've been hooked ever since. After completing a Master's at Boston University, I've had the privilege of building robust backend systems at innovative companies like Movableink and Lucky Financial.
                    </p>
                    <p className="transition-colors duration-300">
                        My expertise is in the Python ecosystem, where I enjoy designing clean architecture, optimizing performance, and building systems that scale. I'm now channeling that passion towards Machine Learning and am excited to find a role where I can merge my software engineering skills with data-driven challenges.
                    </p>
                </div>

                <div className="md:col-span-2 relative">
                    <div className="group w-full max-w-sm mx-auto">
                        <div className="relative rounded-lg overflow-hidden z-10 bg-card-bg shadow-lg transition-colors duration-300">
                            <img
                                src="https://placehold.co/400x400/1E293B/F8FAFC?text=Your+Photo"
                                alt="A placeholder headshot"
                                className="w-full h-auto transition-transform duration-300 group-hover:scale-105"
                            />
                            <div className="absolute inset-0 bg-accent/20 transition-opacity duration-300 group-hover:opacity-0"></div>
                        </div>
                        <div className="absolute inset-0 border-2 border-accent rounded-lg transform translate-x-4 translate-y-4 transition-transform duration-300 group-hover:translate-x-2 group-hover:translate-y-2"></div>
                    </div>
                </div>
            </div>
            {/* SKILL TREE SECTION */}
            <div className="skills-container fade-in-section">
                <div className="skills-tree">
                    <div className="skills-header transition-colors duration-300">MY SKILLS</div>
                    <div className="skills-branches">
                        <div className="skill-branch">
                            <h4 className="transition-colors duration-300">Python Backend</h4>
                            <div className="skill-tags">
                                {backendSkills.map(skill => (
                                    <div key={skill} className="skill-tag transition-colors duration-300">{skill}</div>
                                ))}
                            </div>
                        </div>
                        <div className="skill-branch">
                            <h4 className="transition-colors duration-300">Machine Learning</h4>
                            <div className="skill-tags">
                                {mlSkills.map(skill => (
                                    <div key={skill} className="skill-tag transition-colors duration-300">{skill}</div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;
