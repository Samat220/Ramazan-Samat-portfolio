import React from 'react';
import { CloseIcon } from './icons';

const ContactForm = ({ isOpen, onClose }) => {
    if (!isOpen) return null;

    const handleSubmit = (e) => {
        e.preventDefault();
        const formData = new FormData(e.target);
        const data = Object.fromEntries(formData.entries());
        console.log("Form submitted:", data);
        // Here you would typically send the data to a backend or email service
        alert("Thank you for your message! I'll get back to you soon.");
        onClose();
    };

    return (
        <div className="fixed inset-0 bg-background/80 backdrop-blur-sm z-50 flex items-center justify-center p-4 transition-opacity duration-300">
            <div className="bg-card-bg rounded-lg shadow-2xl p-8 max-w-lg w-full relative transition-all duration-300" onClick={(e) => e.stopPropagation()}>
                <button onClick={onClose} className="absolute top-4 right-4 text-secondary hover:text-primary transition-colors duration-300">
                    <CloseIcon />
                </button>
                <h3 className="text-2xl font-bold text-primary mb-6 transition-colors duration-300">Contact Me</h3>
                <form onSubmit={handleSubmit}>
                    <div className="mb-4">
                        <label htmlFor="name" className="block text-secondary text-sm font-bold mb-2 transition-colors duration-300">Name</label>
                        <input type="text" name="name" id="name" required className="w-full px-3 py-2 bg-background border border-border-color rounded-md focus:outline-none focus:ring-2 focus:ring-accent text-primary transition-colors duration-300" />
                    </div>
                    <div className="mb-4">
                        <label htmlFor="email" className="block text-secondary text-sm font-bold mb-2 transition-colors duration-300">Email</label>
                        <input type="email" name="email" id="email" required className="w-full px-3 py-2 bg-background border border-border-color rounded-md focus:outline-none focus:ring-2 focus:ring-accent text-primary transition-colors duration-300" />
                    </div>
                    <div className="mb-6">
                        <label htmlFor="message" className="block text-secondary text-sm font-bold mb-2 transition-colors duration-300">Message</label>
                        <textarea name="message" id="message" rows="4" required className="w-full px-3 py-2 bg-background border border-border-color rounded-md focus:outline-none focus:ring-2 focus:ring-accent text-primary transition-colors duration-300"></textarea>
                    </div>
                    <div className="text-right">
                        <button type="submit" className="bg-transparent border border-accent rounded text-accent font-mono py-2 px-6 hover:bg-accent-light transition-all duration-300">
                            Send Message
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default ContactForm;
