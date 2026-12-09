import Section from './Section.jsx';
import './About.css';

export default function About() {
    return (
        <Section id="about" label="Présentation" title="À propos de moi">
            <div className="about__grid">
                <div>
                    <p className="about__text">
                        Je m'appelle <strong>Lucas SONG</strong>, étudiant en BTS SIO option SLAM à l'IPSSI Val d'Europe.
                        Je m'intéresse au développement logiciel, aux bases de données, à l'automatisation et aux API.
                    </p>
                    <p className="about__text">
                        Lors de mon stage chez METM, j'ai travaillé sur des outils internes liés au e-commerce,
                        notamment l'analyse Amazon FBA, la gestion de catalogues produits et l'automatisation
                        de traitements de données.
                    </p>
                </div>

                <div className="about__info">
                    <p><strong>Formation :</strong> BTS SIO SLAM</p>
                    <p><strong>École :</strong> IPSSI Val d'Europe</p>
                    <p><strong>Localisation :</strong> Lognes, France</p>
                    <p><strong>Email :</strong> l.song@ecole-ipssi.net</p>
                </div>
            </div>
        </Section>
    );
}
