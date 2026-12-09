import { useEffect } from 'react';

// Parallaxe du fond : on donne à la variable CSS --p la position du scroll
// (0 = haut de la page, 1 = bas de la page). Le CSS s'occupe du reste.
export default function useParallax() {
    useEffect(() => {
        function handleScroll() {
            const max = document.documentElement.scrollHeight - window.innerHeight;
            const p = max > 0 ? window.scrollY / max : 0;
            document.documentElement.style.setProperty('--p', p);
        }

        window.addEventListener('scroll', handleScroll);
        handleScroll();

        return () => window.removeEventListener('scroll', handleScroll);
    }, []);
}
