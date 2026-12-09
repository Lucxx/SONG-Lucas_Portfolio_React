import Modal from './Modal.jsx';
import './PdfViewer.css';

export default function PdfViewer({ pdf, onClose }) {
    return (
        <Modal open={pdf !== null} onClose={onClose}>
            <div className="modal__bar">
                <h3 className="modal__title">{pdf?.title}</h3>
                <a className="pdfviewer__link" href={pdf?.src} target="_blank" rel="noopener">Ouvrir dans un onglet</a>
                <button type="button" className="btn btn__small" onClick={onClose}>Fermer</button>
            </div>
            {/* L'iframe n'existe que si un PDF est ouvert */}
            {pdf && <iframe className="pdfviewer__frame" src={pdf.src} title="Document PDF" />}
        </Modal>
    );
}
