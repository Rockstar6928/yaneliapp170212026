import { useEffect, useState } from 'react';
import './FloatingHearts.css';

interface Heart {
    id: number;
    left: number;
    size: number;
    duration: number;
    opacity: number;
    emoji: string;
}

const HEARTS = ['❤️', '💕', '💗', '💖', '🩷'];

export default function FloatingHearts() {
    const [hearts, setHearts] = useState<Heart[]>([]);

    useEffect(() => {
        const interval = setInterval(() => {
            const newHeart: Heart = {
                id: Date.now() + Math.random(),
                left: Math.random() * 100,
                size: Math.random() * 18 + 12,
                duration: Math.random() * 5 + 5,
                opacity: Math.random() * 0.4 + 0.15,
                emoji: HEARTS[Math.floor(Math.random() * HEARTS.length)],
            };
            setHearts(prev => [...prev, newHeart]);

            setTimeout(() => {
                setHearts(prev => prev.filter(h => h.id !== newHeart.id));
            }, newHeart.duration * 1000);
        }, 900);

        return () => clearInterval(interval);
    }, []);

    return (
        <div className="floating-hearts">
            {hearts.map(heart => (
                <div
                    key={heart.id}
                    className="heart"
                    style={{
                        left: `${heart.left}%`,
                        fontSize: `${heart.size}px`,
                        animationDuration: `${heart.duration}s`,
                        opacity: heart.opacity,
                    }}
                >
                    {heart.emoji}
                </div>
            ))}
        </div>
    );
}
