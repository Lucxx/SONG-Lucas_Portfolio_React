import './Timeline.css';

// Frise verticale (utilisée par Formation et Certifications)
export default function Timeline({ items }) {
    return (
        <div className="timeline">
            {items.map(item => (
                <div className="timeline__item" key={item.title}>
                    <h3 className="timeline__title">{item.title}</h3>
                    <p className="timeline__text">{item.text}</p>
                </div>
            ))}
        </div>
    );
}
