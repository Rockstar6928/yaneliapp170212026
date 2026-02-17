import { useState } from 'react';
import './AudioControl.css';

interface AudioControlProps {
    audioRef: React.RefObject<HTMLAudioElement | null>;
}

export default function AudioControl({ audioRef }: AudioControlProps) {
    const [isPlaying, setIsPlaying] = useState(true);

    const togglePlay = () => {
        if (audioRef.current) {
            if (isPlaying) {
                audioRef.current.pause();
            } else {
                audioRef.current.play();
            }
            setIsPlaying(!isPlaying);
        }
    };

    return (
        <button
            className="audio-control"
            onClick={togglePlay}
            title={isPlaying ? 'Pausar música' : 'Reproducir música'}
        >
            <span className="audio-icon">{isPlaying ? '🎵' : '🔇'}</span>
            <span className="audio-ring" />
        </button>
    );
}
