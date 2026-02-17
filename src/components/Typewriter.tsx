import { useEffect, useState, useRef } from 'react';

interface TypewriterProps {
    text: string;
    speed?: number;
    onComplete?: () => void;
    className?: string;
}

export default function Typewriter({ text, speed = 35, onComplete, className }: TypewriterProps) {
    const [displayed, setDisplayed] = useState('');
    const [done, setDone] = useState(false);
    const onCompleteRef = useRef(onComplete);
    onCompleteRef.current = onComplete;

    useEffect(() => {
        let index = 0;
        setDisplayed('');
        setDone(false);

        const interval = setInterval(() => {
            if (index < text.length) {
                setDisplayed(text.slice(0, index + 1));
                index++;
            } else {
                clearInterval(interval);
                setDone(true);
                onCompleteRef.current?.();
            }
        }, speed);

        return () => clearInterval(interval);
    }, [text, speed]);

    return (
        <span className={className}>
            {displayed}
            {!done && <span className="typewriter-cursor">|</span>}
        </span>
    );
}
