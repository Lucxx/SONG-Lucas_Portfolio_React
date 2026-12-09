import { useEffect, useState } from 'react';

// Renvoie true dès que l'élément (ref) apparaît à l'écran
export default function useInView(ref) {
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        const observer = new IntersectionObserver(([entry]) => {
            if (entry.isIntersecting) {
                setVisible(true);
                observer.disconnect(); // une seule fois suffit
            }
        }, { threshold: 0.1 });

        observer.observe(ref.current);
        return () => observer.disconnect();
    }, [ref]);

    return visible;
}
