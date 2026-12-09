import useTheme from '../hooks/useTheme.js';
import './Navbar.css';

const links = [
    { href: '#accueil', label: 'Accueil' },
    { href: '#about', label: 'À propos' },
    { href: '#stage', label: 'Stage' },
    { href: '#projets', label: 'Projets' },
    { href: '#competences-bts', label: 'Compétences BTS' },
    { href: '#veilles', label: 'Veilles' },
    { href: '#contact', label: 'Contact' },
];

export default function Navbar() {
    const [theme, toggleTheme] = useTheme();

    return (
        <header className="navbar">
            <a href="#accueil" className="navbar__logo">Portfolio</a>

            <nav className="navbar__links">
                {links.map(link => (
                    <a key={link.href} href={link.href} className="navbar__link">{link.label}</a>
                ))}
            </nav>

            <button type="button" className="btn btn__small" title="Changer de thème" onClick={toggleTheme}>
                {theme === 'light' ? 'Sombre' : 'Clair'}
            </button>
        </header>
    );
}
