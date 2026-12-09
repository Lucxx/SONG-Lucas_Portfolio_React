import Section from './Section.jsx';
import './Contact.css';

export default function Contact() {
    return (
        <Section id="contact" label="Contact" title="Me contacter">
            <div className="contact__grid">
                <div className="contact__info">
                    <p>Lognes, France</p>
                    <p>l.song@ecole-ipssi.net</p>
                    <p>+33 7 78 32 31 85</p>
                </div>

                {/* Le formulaire est envoyé au service Web3Forms, qui me transfère le message par mail */}
                <form className="contact__form" action="https://api.web3forms.com/submit" method="POST">
                    <input type="hidden" name="access_key" value="b2b7fdd6-14ea-4043-8302-c757dc4e6ef9" />

                    <input className="contact__input" type="text" name="nom" placeholder="Nom complet" required />
                    <input className="contact__input" type="email" name="email" placeholder="Adresse email" required />
                    <input className="contact__input" type="text" name="sujet" placeholder="Sujet" required />
                    <textarea className="contact__input" name="message" rows={6} placeholder="Votre message..." required />

                    {/* Case invisible anti-spam : seuls les robots la cochent */}
                    <input type="checkbox" name="botcheck" style={{ display: 'none' }} />

                    <button type="submit" className="btn btn__primary contact__button">Envoyer le message</button>
                </form>
            </div>
        </Section>
    );
}
