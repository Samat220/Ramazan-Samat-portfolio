import React from 'react';
import { experience } from '../../data/config';

const Experience = () => {
    return (
        <section id="experience" className="py-24 fade-in-section">
            <h2 className="section-heading flex items-center text-2xl font-semibold text-primary mb-8 transition-colors duration-300">
                <span className="text-accent font-mono text-xl mr-2 transition-colors duration-300">02.</span> Where I've Worked
            </h2>
            <div className="space-y-8">
                {experience.map((job, index) => (
                    <div key={index} className="relative rounded-lg bg-card-bg p-6 transition-all duration-300 shadow-custom hover:shadow-lg hover:-translate-y-1">
                        <h3 className="text-lg font-medium text-primary transition-colors duration-300">
                            {job.role} <span className="text-accent transition-colors duration-300">@ {job.company}</span>
                        </h3>
                        <p className="text-sm font-mono text-secondary mt-1 mb-4 transition-colors duration-300">{job.period}</p>
                        <ul className="space-y-2 text-secondary">
                            {job.description.map((point, i) => (
                                <li key={i} className="flex transition-colors duration-300"><span className="text-accent mr-4 transition-colors duration-300">▹</span>{point}</li>
                            ))}
                        </ul>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default Experience;
