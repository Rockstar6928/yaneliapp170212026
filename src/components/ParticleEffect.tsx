import { useMemo } from 'react';
import './ParticleEffect.css';

interface Particle {
    id: number;
    left: number;
    top: number;
    size: number;
    duration: number;
    delay: number;
    color: string;
}

const COLORS = ['#ffd700', '#ffb6c1', '#ff69b4', '#fff5ee', '#ffc0cb', '#ffe4b5'];

export default function ParticleEffect() {
    const particles = useMemo(() => {
        return Array.from({ length: 50 }, (_, i): Particle => ({
            id: i,
            left: Math.random() * 100,
            top: Math.random() * 100,
            size: Math.random() * 4 + 1.5,
            duration: Math.random() * 3 + 2,
            delay: Math.random() * 5,
            color: COLORS[Math.floor(Math.random() * COLORS.length)],
        }));
    }, []);

    return (
        <div className="particle-container">
            {particles.map(p => (
                <div
                    key={p.id}
                    className="particle"
                    style={{
                        left: `${p.left}%`,
                        top: `${p.top}%`,
                        width: `${p.size}px`,
                        height: `${p.size}px`,
                        backgroundColor: p.color,
                        boxShadow: `0 0 ${p.size * 3}px ${p.size}px ${p.color}`,
                        animationDuration: `${p.duration}s`,
                        animationDelay: `${p.delay}s`,
                    }}
                />
            ))}
        </div>
    );
}
