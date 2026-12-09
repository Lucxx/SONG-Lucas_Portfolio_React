import Section from './Section.jsx';
import Timeline from './Timeline.jsx';

const certifications = [
    { title: 'Certification Voltaire (746 points)', text: 'Certification en orthographe et maîtrise de la langue française' },
    { title: 'MOOC Atelier RGPD – CNIL', text: 'Protection des données personnelles et conformité RGPD' },
];

export default function Certifications() {
    return (
        <Section label="Certifications" title="Certifications obtenues">
            <Timeline items={certifications} />
        </Section>
    );
}
