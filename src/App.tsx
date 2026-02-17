import { useEffect, useState, useRef, useCallback } from "react";
import FloatingHearts from "./components/FloatingHearts";
import ParticleEffect from "./components/ParticleEffect";
import Typewriter from "./components/Typewriter";
import Timeline from "./components/Timeline";
import PhotoGallery from "./components/PhotoGallery";
import DetailedCounter from "./components/DetailedCounter";
import AudioControl from "./components/AudioControl";
import "./App.css";

const lines = [
  "No sabía que alguien podía cambiar mi mundo...",
  "Hasta que llegaste tú.",
  "Y sin hacer ruido...",
  "Lo transformaste todo.",
  "Iluminas mis días mi amorcito.",
  "Eres lo mas bonito que me ha pasado en la vida.",
  "Te amoooo muchoooooooooo",
  "Hoy.",
  "Mañana.",
  "Y todos los días que me permita la vida."
];

export default function App() {
  const [started, setStarted] = useState(false);
  const [currentLine, setCurrentLine] = useState(0);
  const [completedLines, setCompletedLines] = useState<string[]>([]);
  const [storyDone, setStoryDone] = useState(false);
  const [showSections, setShowSections] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const sectionsRef = useRef<HTMLDivElement | null>(null);

  // Parallax mouse tracking
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({
        x: (e.clientX / window.innerWidth - 0.5) * 20,
        y: (e.clientY / window.innerHeight - 0.5) * 20,
      });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const handleLineComplete = useCallback(() => {
    if (currentLine < lines.length - 1) {
      setTimeout(() => {
        setCompletedLines(prev => [...prev, lines[currentLine]]);
        setCurrentLine(prev => prev + 1);
      }, 400);
    } else {
      setTimeout(() => {
        setCompletedLines(prev => [...prev, lines[currentLine]]);
        setStoryDone(true);
        setTimeout(() => {
          setShowSections(true);
        }, 2500);
      }, 800);
    }
  }, [currentLine]);

  const handleStart = () => {
    setStarted(true);
    audioRef.current?.play();
  };

  // Scroll to sections when they appear
  useEffect(() => {
    if (showSections && sectionsRef.current) {
      setTimeout(() => {
        sectionsRef.current?.scrollIntoView({ behavior: 'smooth' });
      }, 300);
    }
  }, [showSections]);

  return (
    <div className="app">
      {/* Parallax Background */}
      <div
        className="parallax-bg"
        style={{
          transform: `translate(${mousePos.x}px, ${mousePos.y}px) scale(1.1)`,
        }}
      />

      {/* Background Effects */}
      <FloatingHearts />
      <ParticleEffect />

      {/* Audio */}
      <audio ref={audioRef} src="/music.mp3" loop />
      {started && <AudioControl audioRef={audioRef} />}

      {/* Intro Screen */}
      {!started && (
        <div className="intro">
          <div className="intro-content">
            <span className="intro-sparkle">✨</span>
            <h1 className="name">Yaneli...</h1>
            <p className="intro-subtitle">Tengo algo que decirte</p>
            <button className="btn" onClick={handleStart}>
              Descubre algo...
            </button>
          </div>
        </div>
      )}

      {/* Storytelling */}
      {started && !showSections && (
        <div className="storytelling">
          <div className="story-lines">
            {completedLines.map((line, i) => (
              <p key={i} className="story-line completed">
                {line}
              </p>
            ))}
            {!storyDone && currentLine < lines.length && (
              <p className="story-line active">
                <Typewriter
                  text={lines[currentLine]}
                  speed={35}
                  onComplete={handleLineComplete}
                />
              </p>
            )}
          </div>

          {storyDone && (
            <div className="story-final">
              <h2 className="love">Te amo, Yaneli ❤️</h2>
              <p className="story-continue-hint">Un momento...</p>
            </div>
          )}
        </div>
      )}

      {/* Scrollable Sections */}
      {showSections && (
        <div className="sections" ref={sectionsRef}>
          <section className="hero-section">
            <h2 className="love">Te amo, Yaneli ❤️</h2>
            <p className="hero-subtitle">
              Y si volviera a empezar... te volvería a elegir.
            </p>
            <p className="hero-always">Siempre tú.</p>
          </section>

          <div className="section-divider">
            <span>💕</span>
          </div>

          <DetailedCounter />

          <div className="section-divider">
            <span>🌹</span>
          </div>

          <Timeline />

          <div className="section-divider">
            <span>📸</span>
          </div>

          <PhotoGallery />

          <section className="final-section">
            <div className="final-content">
              <p className="final-text">Gracias por existir en mi vida.</p>
              <p className="final-last">Siempre tú.</p>
              <div className="final-heart">❤️</div>
            </div>
          </section>
        </div>
      )}
    </div>
  );
}
