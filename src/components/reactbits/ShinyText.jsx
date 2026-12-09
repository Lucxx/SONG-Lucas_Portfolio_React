import './ShinyText.css';

// Inspiré de "Shiny Text" (React Bits) : un reflet passe sur le texte en boucle.
export default function ShinyText({ text }) {
    return <span className="shinytext">{text}</span>;
}
