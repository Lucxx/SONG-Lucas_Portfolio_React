import { useEffect, useRef } from 'react';
import './Modal.css';

// Fenêtre modale basée sur la balise HTML <dialog>.
// Elle s'ouvre quand "open" vaut true, et se ferme avec Échap ou un clic sur le fond.
export default function Modal({ open, onClose, children }) {
    const ref = useRef(null);

    useEffect(() => {
        if (open) ref.current.showModal();
        else ref.current.close();
    }, [open]);

    function handleClick(e) {
        // Clic sur le fond (et pas sur le contenu) = fermeture
        if (e.target === ref.current) onClose();
    }

    return (
        <dialog ref={ref} className="modal" onClose={onClose} onClick={handleClick}>
            {children}
        </dialog>
    );
}
