import { useEffect, useRef, useState } from 'react';
import useInView from '../../hooks/useInView.js';

// Inspiré de "Count Up" (React Bits) :
// le nombre monte de 0 jusqu'à "to" quand il apparaît à l'écran.
export default function CountUp({ to }) {
    const ref = useRef(null);
    const visible = useInView(ref);
    const [count, setCount] = useState(0);

    useEffect(() => {
        if (!visible) return;

        const step = Math.ceil(to / 50); // on y arrive en 50 étapes
        let current = 0;

        const timer = setInterval(() => {
            current = Math.min(current + step, to);
            setCount(current);
            if (current === to) clearInterval(timer);
        }, 30);

        return () => clearInterval(timer);
    }, [visible, to]);

    return <span ref={ref}>{count.toLocaleString('fr-FR')}</span>;
}
