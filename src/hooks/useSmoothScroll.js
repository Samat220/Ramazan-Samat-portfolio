import { useCallback } from 'react';

const useSmoothScroll = () => {
    const scrollToElement = useCallback((elementId, offset = 80) => {
        const element = document.getElementById(elementId);
        if (!element) return;

        const elementPosition = element.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - offset;

        // Use requestAnimationFrame for better performance
        window.scrollTo({
            top: offsetPosition,
            behavior: 'smooth'
        });
    }, []);

    const scrollToTop = useCallback(() => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    }, []);

    return { scrollToElement, scrollToTop };
};

export default useSmoothScroll;
