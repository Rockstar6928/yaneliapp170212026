import { useEffect, useState } from 'react';
import './DetailedCounter.css';

const startDate = new Date("2021-07-17");

interface TimeBreakdown {
    years: number;
    months: number;
    days: number;
    hours: number;
    minutes: number;
    seconds: number;
}

function calculateTime(): TimeBreakdown {
    const now = new Date();
    const diff = now.getTime() - startDate.getTime();

    const totalSeconds = Math.floor(diff / 1000);
    const totalMinutes = Math.floor(totalSeconds / 60);
    const totalHours = Math.floor(totalMinutes / 60);
    const totalDays = Math.floor(totalHours / 24);

    const years = Math.floor(totalDays / 365.25);
    const remainingAfterYears = totalDays - Math.floor(years * 365.25);
    const months = Math.floor(remainingAfterYears / 30.44);
    const days = Math.floor(remainingAfterYears - Math.floor(months * 30.44));

    return {
        years,
        months,
        days,
        hours: totalHours % 24,
        minutes: totalMinutes % 60,
        seconds: totalSeconds % 60,
    };
}

export default function DetailedCounter() {
    const [time, setTime] = useState<TimeBreakdown>(calculateTime);

    useEffect(() => {
        const interval = setInterval(() => {
            setTime(calculateTime());
        }, 1000);
        return () => clearInterval(interval);
    }, []);

    const units = [
        { value: time.years, label: 'Años', emoji: '🗓️' },
        { value: time.months, label: 'Meses', emoji: '🌙' },
        { value: time.days, label: 'Días', emoji: '☀️' },
        { value: time.hours, label: 'Horas', emoji: '⏰' },
        { value: time.minutes, label: 'Minutos', emoji: '⏳' },
        { value: time.seconds, label: 'Segundos', emoji: '💓' },
    ];

    return (
        <section className="counter-section">
            <h2 className="counter-title">Tiempo juntos</h2>
            <p className="counter-subtitle">Cada segundo a tu lado es un regalo ✨</p>
            <div className="counter-grid">
                {units.map(({ value, label, emoji }) => (
                    <div key={label} className="counter-card">
                        <span className="counter-emoji">{emoji}</span>
                        <span className="counter-value">{String(value).padStart(2, '0')}</span>
                        <span className="counter-label">{label}</span>
                    </div>
                ))}
            </div>
        </section>
    );
}
