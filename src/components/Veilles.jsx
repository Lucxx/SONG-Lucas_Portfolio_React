import { useState } from 'react';
import Section from './Section.jsx';
import Modal from './Modal.jsx';
import SpotlightCard from './reactbits/SpotlightCard.jsx';
import { veilles } from '../data/veilles.js';
import './Veilles.css';

function VeilleCard({ veille, onOpen }) {
    return (
        <SpotlightCard className="veilles__card" onClick={() => onOpen(veille)}>
            <span className="veilles__status">{veille.status}</span>
            <h3 className="veilles__title">{veille.title}</h3>
            <p className="veilles__question">{veille.question}</p>

            <p className="veilles__subtitle">Sources principales</p>
            <ul className="veilles__sources">
                {veille.mainSources.map(s => (
                    <li key={s.href}>
                        {/* stopPropagation : le lien s'ouvre sans ouvrir la fenêtre de détail */}
                        <a href={s.href} target="_blank" rel="noopener" onClick={e => e.stopPropagation()}>{s.label}</a>
                        <span>{s.date}</span>
                    </li>
                ))}
            </ul>

            <button type="button" className="btn veilles__open">Voir le détail</button>
        </SpotlightCard>
    );
}

function VeilleDetail({ veille }) {
    return (
        <div className="veilles__detail">
            <h3 className="veilles__detail-title">{veille.title}</h3>
            <p className="veilles__question">{veille.question}</p>

            <h4 className="veilles__heading">Chiffres à retenir</h4>
            <div className="veilles__stats">
                {veille.stats.map(s => (
                    <div className="veilles__stat" key={s.value}>
                        <strong>{s.value}</strong>
                        <span>{s.text}</span>
                        <em>{s.source}</em>
                    </div>
                ))}
            </div>

            <h4 className="veilles__heading">L’essentiel</h4>
            <ul className="veilles__points">
                {veille.points.map(p => (
                    <li key={p.title}><strong>{p.title}</strong> {p.text}</li>
                ))}
            </ul>

            <div className="veilles__conclusion">
                <h4 className="veilles__heading">Ma conclusion</h4>
                <p>{veille.conclusion}</p>
                {veille.notes.map(n => <p className="veilles__note" key={n}>{n}</p>)}
            </div>

            <h4 className="veilles__heading">Sources</h4>
            <ul className="veilles__source-list">
                {veille.sources.map(s => (
                    <li key={s.href}>
                        <span className="veilles__type">{s.type}</span>
                        <a href={s.href} target="_blank" rel="noopener">{s.label}</a>
                        {s.date && ` — ${s.date}`}
                    </li>
                ))}
            </ul>
        </div>
    );
}

export default function Veilles() {
    // Veille affichée dans la fenêtre de détail (null = fenêtre fermée)
    const [active, setActive] = useState(null);

    return (
        <Section id="veilles" label="Veille informationnelle" title="Veilles technologiques">
            <p className="veilles__intro">
                Deux sujets que je suis régulièrement. Pour chacun : la problématique, des sources officielles
                (Google, Apple, Microsoft, NIST, CNIL) et, au clic, les chiffres et l’essentiel à retenir.
            </p>

            <div className="veilles__grid">
                {veilles.map(v => <VeilleCard key={v.id} veille={v} onOpen={setActive} />)}
            </div>

            <Modal open={active !== null} onClose={() => setActive(null)}>
                <div className="modal__bar">
                    <span className="modal__title">{active?.status}</span>
                    <button type="button" className="btn btn__small" onClick={() => setActive(null)}>Fermer</button>
                </div>
                {active && <VeilleDetail veille={active} />}
            </Modal>
        </Section>
    );
}
