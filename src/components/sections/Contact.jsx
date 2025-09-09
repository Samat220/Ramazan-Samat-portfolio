import React from 'react';

const Contact = ({ setIsFormOpen }) => {
    return (
        <footer id="contact" className="text-center py-24 fade-in-section">
            <h2 className="font-mono text-lg text-accent mb-2 transition-colors duration-300">04. What's Next?</h2>
            <h3 className="text-4xl md:text-5xl font-bold text-primary mb-4 transition-colors duration-300">Get In Touch</h3>
            <p className="max-w-xl mx-auto mb-8 transition-colors duration-300">
                I'm actively looking for new opportunities and my inbox is always open. Whether you have a question or just want to say hi, I'll try my best to get back to you!
            </p>
            <div className="flex justify-center items-center space-x-4">
                <button onClick={() => setIsFormOpen(true)} className="inline-block bg-transparent border border-accent rounded text-accent font-mono py-3 px-6 hover:bg-accent-light transition-all duration-300">
                    Say Hello
                </button>
                {/* NOTE: Replace '/resume.pdf' with the path to your actual resume file in the public folder */}
                <a href="/resume.pdf" download="RamazanSamat_Resume.pdf" className="inline-block bg-transparent border border-accent rounded text-accent font-mono py-3 px-6 hover:bg-accent-light transition-all duration-300">
                    Resume
                </a>
            </div>
        </footer>
    );
};

export default Contact;
