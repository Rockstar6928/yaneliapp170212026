import { useState } from 'react';
import './PhotoGallery.css';

interface Photo {
    id: number;
    src: string;
    caption: string;
}

const photos: Photo[] = [
    { id: 1, src: '/photos/1.jpg', caption: 'Nuestro primer momento juntos' },
    { id: 2, src: '/photos/2.jpg', caption: 'Esa sonrisa que me enamora' },
    { id: 3, src: '/photos/3.jpg', caption: 'Aventuras a tu lado' },
];

export default function PhotoGallery() {
    const [current, setCurrent] = useState(0);
    const [imgErrors, setImgErrors] = useState<Set<number>>(new Set());

    const next = () => setCurrent((prev) => (prev + 1) % photos.length);
    const prev = () => setCurrent((prev) => (prev - 1 + photos.length) % photos.length);

    const handleImageError = (id: number) => {
        setImgErrors(prev => new Set([...prev, id]));
    };

    return (
        <section className="gallery-section">
            <h2 className="gallery-title">Nuestros Recuerdos</h2>
            <div className="gallery-container">
                <button className="gallery-arrow gallery-prev" onClick={prev} aria-label="Anterior">
                    ‹
                </button>

                <div className="gallery-viewport">
                    {photos.map((photo, index) => (
                        <div
                            key={photo.id}
                            className={`gallery-slide ${index === current ? 'active' : ''} ${index === (current - 1 + photos.length) % photos.length ? 'prev-slide' : ''
                                } ${index === (current + 1) % photos.length ? 'next-slide' : ''
                                }`}
                        >
                            {imgErrors.has(photo.id) ? (
                                <div className="gallery-placeholder">
                                    <span className="placeholder-emoji">📸</span>
                                    <span className="placeholder-text">Agrega tu foto aquí</span>
                                    <span className="placeholder-hint">
                                        Coloca la imagen en public/photos/{photo.id}.jpg
                                    </span>
                                </div>
                            ) : (
                                <img
                                    src={photo.src}
                                    alt={photo.caption}
                                    className="gallery-image"
                                    onError={() => handleImageError(photo.id)}
                                />
                            )}
                            <div className="gallery-caption-bar">
                                <p className="gallery-caption">{photo.caption}</p>
                            </div>
                        </div>
                    ))}
                </div>

                <button className="gallery-arrow gallery-next" onClick={next} aria-label="Siguiente">
                    ›
                </button>
            </div>

            <div className="gallery-dots">
                {photos.map((_, index) => (
                    <button
                        key={index}
                        className={`gallery-dot ${index === current ? 'active' : ''}`}
                        onClick={() => setCurrent(index)}
                        aria-label={`Foto ${index + 1}`}
                    />
                ))}
            </div>
        </section>
    );
}
