import { useState } from 'react';
import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import About from './components/About.jsx';
import Formation from './components/Formation.jsx';
import Stage from './components/Stage.jsx';
import Projects from './components/Projects.jsx';
import CompetencesBts from './components/CompetencesBts.jsx';
import Skills from './components/Skills.jsx';
import Certifications from './components/Certifications.jsx';
import Veilles from './components/Veilles.jsx';
import Contact from './components/Contact.jsx';
import PdfViewer from './components/PdfViewer.jsx';
import useParallax from './hooks/useParallax.js';

export default function App() {
    // Document PDF affiché dans la fenêtre modale ({ src, title } ou null)
    const [pdf, setPdf] = useState(null);

    useParallax();

    return (
        <>
            <Navbar />
            <main>
                <Hero onOpenPdf={setPdf} />
                <About />
                <Formation />
                <Stage />
                <Projects />
                <CompetencesBts onOpenPdf={setPdf} />
                <Skills />
                <Certifications />
                <Veilles />
                <Contact />
            </main>
            <PdfViewer pdf={pdf} onClose={() => setPdf(null)} />
        </>
    );
}
