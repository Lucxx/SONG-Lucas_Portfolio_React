import Section from './Section.jsx';
import { competences, realisations } from '../data/competencesBts.js';
import { TABLEAU_E5 } from '../data/docs.js';
import './CompetencesBts.css';

export default function CompetencesBts({ onOpenPdf }) {
    return (
        <Section id="competences-bts" label="Tableau de synthèse" title="Compétences mises en œuvre">
            <div className="competencesbts__container">
                <table className="competencesbts__table">
                    <thead>
                        <tr>
                            <th className="competencesbts__left">
                                Réalisations professionnelles <small>(intitulé et liste des documents et productions associés)</small>
                            </th>
                            <th className="competencesbts__left">Période</th>
                            {competences.map(c => (
                                <th key={c.title}>
                                    {c.title}
                                    <details>
                                        <summary>Détail</summary>
                                        <ul>
                                            {c.details.map(d => <li key={d}>{d}</li>)}
                                        </ul>
                                    </details>
                                </th>
                            ))}
                        </tr>
                    </thead>

                    <tbody>
                        {realisations.map((r, i) => {
                            // Ligne de titre de groupe
                            if (r.group) {
                                return (
                                    <tr className="competencesbts__group" key={i}>
                                        <td colSpan={competences.length + 2}>{r.group}</td>
                                    </tr>
                                );
                            }

                            // Ligne normale : un X dans chaque compétence mobilisée
                            return (
                                <tr key={i}>
                                    <td className="competencesbts__left competencesbts__title">{r.title}</td>
                                    <td className="competencesbts__left competencesbts__date">{r.date}</td>
                                    {competences.map((competence, col) => (
                                        <td key={col} className={r.checks.includes(col) ? 'competencesbts__check' : ''}>
                                            {r.checks.includes(col) ? 'X' : ''}
                                        </td>
                                    ))}
                                </tr>
                            );
                        })}
                    </tbody>
                </table>
            </div>

            <button type="button" className="btn btn__primary competencesbts__button" onClick={() => onOpenPdf(TABLEAU_E5)}>
                Voir le tableau en PDF
            </button>
        </Section>
    );
}
