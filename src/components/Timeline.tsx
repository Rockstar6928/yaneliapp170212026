import { useEffect, useRef, useState } from 'react';
import './Timeline.css';

interface TimelineEvent {
    date: string;
    title: string;
    description: string;
    emoji: string;
}

const events: TimelineEvent[] = [
    {
        date: "17 de Julio, 2021",
        title: "El día que todo comenzó",
        description: "El momento en que nuestros caminos se cruzaron y todo cambió para siempre.",
        emoji: "💕"
    },
    {
        date: "Un día especial",
        title: "Nuestra primera cita",
        description: "Nervios, risas y la certeza de que algo hermoso estaba naciendo.",
        emoji: "🌹"
    },
    {
        date: "Un momento mágico",
        title: "Nuestro primer viaje",
        description: "Descubriendo el mundo juntos, creando recuerdos que durarán toda la vida.",
        emoji: "✈️"
    },
    {
        date: "Cada día",
        title: "Los pequeños momentos",
        description: "Las risas, los abrazos, las miradas... todo lo que hace especial cada día a tu lado.",
        emoji: "🌟"
    },
    {
        date: "Hoy y siempre",
        title: "Nuestro futuro juntos",
        description: "Cada día es una nueva página en nuestra historia de amor.",
        emoji: "💍"
    }
];

export default function Timeline() {
    const [visibleItems, setVisibleItems] = useState<Set<number>>(new Set());
    const itemRefs = useRef<(HTMLDivElement | null)[]>([]);

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        const index = Number(entry.target.getAttribute('data-index'));
                        setVisibleItems(prev => new Set([...prev, index]));
                    }
                });
            },
            { threshold: 0.2 }
        );

        itemRefs.current.forEach(ref => {
            if (ref) observer.observe(ref);
        });

        return () => observer.disconnect();
    }, []);

    return (
        <section className="timeline-section">
            <h2 className="timeline-title">Nuestra Historia</h2>
            <div className="timeline">
                <div className="timeline-line" />
                {events.map((event, index) => (
                    <div
                        key={index}
                        ref={el => { itemRefs.current[index] = el; }}
                        data-index={index}
                        className={`timeline-item ${index % 2 === 0 ? 'left' : 'right'} ${visibleItems.has(index) ? 'visible' : ''}`}
                    >
                        <div className="timeline-dot">{event.emoji}</div>
                        <div className="timeline-content">
                            <span className="timeline-date">{event.date}</span>
                            <h3>{event.title}</h3>
                            <p>{event.description}</p>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}
