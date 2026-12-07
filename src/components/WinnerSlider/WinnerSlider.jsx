import React from 'react';
import { Trophy, Sparkles } from 'lucide-react';
import { WINNER_SLIDER_MESSAGES } from '../../data/giveawayData';
import styles from './WinnerSlider.module.css';

export default function WinnerSlider() {
  // Duplicate array for seamless continuous horizontal rotation
  const items = [...WINNER_SLIDER_MESSAGES, ...WINNER_SLIDER_MESSAGES];

  return (
    <section className={styles.wrapper} aria-label="Recent Winner Announcements">
      <div className="container">
        <div className={styles.tickerShell}>
          <div className={styles.headerTag}>
            <span className="d-inline-flex align-items-center gap-1 fw-semibold text-light">
              <Sparkles size={13} color="#f59e0b" />
              Past Winner Highlights
            </span>
            <span>Hover to pause • Demo Data</span>
          </div>

          <div className={styles.track}>
            {items.map((item, idx) => (
              <div key={`${item.id}-${idx}`} className={styles.pill}>
                <Trophy size={15} color="#f59e0b" />
                <span>
                  User <span className={styles.userId}>{item.maskedId}</span> won{' '}
                  <span className={styles.prizeName}>{item.prize}</span>
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}