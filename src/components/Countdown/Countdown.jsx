import React, { useState, useEffect } from 'react';
import styles from './Countdown.module.css';

const calculateTimeLeft = (targetDate) => {
  const diff = new Date(targetDate).getTime() - Date.now();
  if (diff <= 0) {
    return { total: 0, days: 0, hours: 0, minutes: 0, seconds: 0 };
  }
  return {
    total: diff,
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
};

const pad = (n) => String(n).padStart(2, '0');

const Countdown = ({ targetDate, variant = 'compact', onComplete }) => {
  const [timeLeft, setTimeLeft] = useState(() => calculateTimeLeft(targetDate));

  useEffect(() => {
    setTimeLeft(calculateTimeLeft(targetDate));

    const timer = setInterval(() => {
      const next = calculateTimeLeft(targetDate);
      setTimeLeft(next);
      if (next.total <= 0) {
        clearInterval(timer);
        if (onComplete) onComplete();
      }
    }, 1000);

    return () => clearInterval(timer);
  }, [targetDate, onComplete]);

  if (timeLeft.total <= 0) {
    return <span className={styles.endedBadge}>Giveaway Ended</span>;
  }

  if (variant === 'hero') {
    const units = [
      { label: 'Days', value: pad(timeLeft.days) },
      { label: 'Hours', value: pad(timeLeft.hours) },
      { label: 'Mins', value: pad(timeLeft.minutes) },
      { label: 'Secs', value: pad(timeLeft.seconds) },
    ];

    return (
      <div className={styles.heroGrid} aria-label="Giveaway countdown timer">
        {units.map((u) => (
          <div key={u.label} className={styles.unitBox}>
            <span className={styles.number}>{u.value}</span>
            <span className={styles.label}>{u.label}</span>
          </div>
        ))}
      </div>
    );
  }

  return (
    <span className={styles.compact} aria-label="Remaining time">
      {pad(timeLeft.days)}d : {pad(timeLeft.hours)}h : {pad(timeLeft.minutes)}m : {pad(timeLeft.seconds)}s
    </span>
  );
};

export default Countdown;