import Section from './Section.jsx';
import CountUp from './reactbits/CountUp.jsx';
import { missions, stats, achievements } from '../data/stage.js';
import './Stage.css';

export default function Stage() {
    return (
        <Section id="stage" label="Expérience professionnelle" title="Stage chez METM">
            <div className="stage__card">
                <h3 className="stage__job">Développeur Python / Automatisation e-commerce</h3>
                <p className="stage__date">27 Avril 2026 - 26 Juin 2026</p>

                <p className="stage__text">
                    METM est une entreprise spécialisée dans le e-commerce qui fait du reconditionnement et revente de matériel informatique en ligne sur les places de marché internationales (Amazon, Cdiscount, Back Market, eBay).
                </p>

                <div className="stage__missions">
                    {missions.map(m => <span className="stage__tag" key={m}>{m}</span>)}
                </div>
            </div>

            <div className="stage__stats">
                {stats.map(s => (
                    <div className="stage__stat" key={s.label}>
                        <span className="stage__number">
                            {s.prefix}<CountUp to={s.value} />{s.suffix}
                        </span>
                        <span className="stage__legend">{s.label}</span>
                    </div>
                ))}
            </div>

            <div className="stage__achievements">
                {achievements.map((a, i) => (
                    <div className="stage__achievement" key={a.title}>
                        <span className="stage__num">{String(i + 1).padStart(2, '0')}</span>
                        <div>
                            <h4 className="stage__achievement-title">{a.title}</h4>
                            <p className="stage__achievement-text">{a.text}</p>
                        </div>
                    </div>
                ))}
            </div>
        </Section>
    );
}
