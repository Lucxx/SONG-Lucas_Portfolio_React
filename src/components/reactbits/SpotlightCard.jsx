import './SpotlightCard.css';

// Inspiré de "Spotlight Card" (React Bits) : un halo de lumière suit la souris.
// On enregistre la position de la souris dans deux variables CSS (--x et --y).
export default function SpotlightCard({ className = '', children, ...props }) {
    function handleMouseMove(e) {
        const rect = e.currentTarget.getBoundingClientRect();
        e.currentTarget.style.setProperty('--x', `${e.clientX - rect.left}px`);
        e.currentTarget.style.setProperty('--y', `${e.clientY - rect.top}px`);
    }

    return (
        <article className={`spotlightcard ${className}`} onMouseMove={handleMouseMove} {...props}>
            {children}
        </article>
    );
}
