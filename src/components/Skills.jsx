import Section from './Section.jsx';
import './Skills.css';

const skills = ['Python', 'PHP', 'JavaScript', 'Java', 'MySQL', 'HTML / CSS', 'Amazon SP-API', 'API REST', 'Git / GitLab'];

export default function Skills() {
    return (
        <Section id="competences" label="Savoir-faire" title="Compétences">
            <div className="skills__list">
                {skills.map(s => <span className="skills__item" key={s}>{s}</span>)}
            </div>
        </Section>
    );
}
