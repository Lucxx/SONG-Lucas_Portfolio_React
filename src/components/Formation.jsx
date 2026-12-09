import Section from './Section.jsx';
import Timeline from './Timeline.jsx';

const formations = [
    { title: 'BTS SIO SLAM', text: "IPSSI Val d'Europe · 2025 - 2027" },
    { title: 'Classe préparatoire CPGE-PCSI', text: 'Lycée Paul Éluard · septembre à octobre 2025' },
    { title: 'Baccalauréat général', text: 'Lycée Emily Brontë · 2022 - 2025' },
];

export default function Formation() {
    return (
        <Section label="Parcours" title="Formation">
            <Timeline items={formations} />
        </Section>
    );
}
