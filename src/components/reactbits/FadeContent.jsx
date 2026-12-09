import { useRef } from 'react';
import useInView from '../../hooks/useInView.js';
import './FadeContent.css';

// Inspiré de "Fade Content" (React Bits) :
// le contenu apparaît en fondu quand on arrive dessus en scrollant.
export default function FadeContent({ children }) {
    const ref = useRef(null);
    const visible = useInView(ref);

    return (
        <div ref={ref} className={visible ? 'fadecontent fadecontent__visible' : 'fadecontent'}>
            {children}
        </div>
    );
}
