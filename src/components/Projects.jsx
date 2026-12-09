import Section from './Section.jsx';
import SpotlightCard from './reactbits/SpotlightCard.jsx';
import { projects } from '../data/projects.js';
import './Projects.css';

function ProjectCard({ project }) {
    return (
        <SpotlightCard className="projects__card">
            {project.image && (
                <img
                    className="projects__image"
                    src={project.image.src}
                    width={project.image.width}
                    height={project.image.height}
                    alt={project.image.alt}
                    loading="lazy"
                />
            )}
            <span className="projects__status">{project.status}</span>
            <h3 className="projects__title">{project.title}</h3>
            <p className="projects__description">{project.description}</p>
            <ul className="projects__features">
                {project.features.map(f => <li key={f}>{f}</li>)}
            </ul>
            <div className="projects__tags">
                {project.tags.map(t => <span className="projects__tag" key={t}>{t}</span>)}
            </div>
        </SpotlightCard>
    );
}

export default function Projects() {
    return (
        <Section id="projets" label="Réalisations" title="Mes projets">
            <div className="projects__grid">
                {projects.map(p => <ProjectCard key={p.title} project={p} />)}
            </div>
        </Section>
    );
}
