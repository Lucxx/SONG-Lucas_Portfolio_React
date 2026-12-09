import FadeContent from './reactbits/FadeContent.jsx';
import './Section.css';

// Bloc commun à toutes les sections : petit label + titre + contenu
export default function Section({ id, label, title, children }) {
    return (
        <section id={id} className="section">
            <FadeContent>
                <p className="section__label">{label}</p>
                <h2 className="section__title">{title}</h2>
                {children}
            </FadeContent>
        </section>
    );
}
