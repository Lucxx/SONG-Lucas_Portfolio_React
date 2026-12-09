import { CV } from '../data/docs.js';
import ShinyText from './reactbits/ShinyText.jsx';
import './Hero.css';

// Planètes du dessin : position, taille, couleur et étiquette
const planets = [
    { cx: 215, cy: 331, r: 7, color: 'var(--accent)', label: 'PHP', lx: 142, ly: 360 },
    { cx: 423, cy: 214, r: 9, color: 'var(--cyan)', label: 'Python', lx: 440, ly: 206 },
    { cx: 114, cy: 193, r: 8, color: 'var(--accent)', label: 'MySQL', lx: 60, ly: 176 },
    { cx: 438, cy: 465, r: 8, color: 'var(--cyan)', label: 'JavaScript', lx: 452, ly: 472 },
    { cx: 440, cy: 58, r: 6, color: 'var(--accent)', label: 'API REST', lx: 454, ly: 52 },
];

export default function Hero({ onOpenPdf }) {
    return (
        <section id="accueil" className="hero">
            <div className="hero__content">
                <h1 className="hero__title">Lucas<br /><span className="hero__name">SONG</span></h1>
                <p className="hero__subtitle"><ShinyText text="Développeur Full-stack" /></p>
                <p className="hero__text">
                    Étudiant en BTS SIO SLAM, je développe des applications web,
                    des outils d'automatisation et des solutions connectées à des API.
                </p>

                <div className="hero__buttons">
                    <a href="#projets" className="btn btn__primary">Voir mes projets</a>
                    <a href="#contact" className="btn">Me contacter</a>
                </div>

                <div className="hero__buttons hero__docs">
                    <button type="button" className="btn" onClick={() => onOpenPdf(CV)}>Voir mon CV</button>
                    <a href={CV.src} className="btn" download="CV_Lucas_Song.pdf">Télécharger mon CV</a>
                </div>

                <div className="hero__socials">
                    <a href="https://www.linkedin.com/in/lucas-song-34a686399/" target="_blank" rel="noopener">LinkedIn</a>
                    <a href="https://github.com/Lucxx" target="_blank" rel="noopener">GitHub</a>
                </div>
            </div>

            <svg className="hero__orbit" viewBox="0 0 600 600" role="img"
                 aria-label="Système orbital : PHP, Python, MySQL, JavaScript et API REST autour d'un soleil">
                <defs>
                    <radialGradient id="sun">
                        <stop offset="0" stopColor="#fff3d6" />
                        <stop offset="0.4" style={{ stopColor: 'var(--accent)' }} />
                        <stop offset="1" style={{ stopColor: 'var(--accent)', stopOpacity: 0 }} />
                    </radialGradient>
                </defs>

                <circle className="hero__ring" cx="300" cy="300" r="90" />
                <circle className="hero__ring hero__dash" cx="300" cy="300" r="150" />
                <circle className="hero__ring" cx="300" cy="300" r="215" />
                <circle className="hero__ring hero__dash" cx="300" cy="300" r="280" />
                <path className="hero__tick" d="M300 8v22M300 570v22M8 300h22M570 300h22" />
                <circle cx="300" cy="300" r="64" fill="url(#sun)" />
                <circle cx="300" cy="300" r="14" fill="#fff3d6" />
                {planets.map(p => (
                    <g key={p.label}>
                        <circle cx={p.cx} cy={p.cy} r={p.r} style={{ fill: p.color }} />
                        <text className="hero__label" x={p.lx} y={p.ly}>{p.label}</text>
                    </g>
                ))}
            </svg>
        </section>
    );
}
