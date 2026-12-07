import React from 'react';
import { Gift, Users, Trophy, Clock } from 'lucide-react';
import { GIVEAWAY_STATS, GIVEAWAY_STATUS } from '../../data/giveawayData';
import { useGiveaway } from '../../context/GiveawayContext';
import Countdown from '../Countdown/Countdown';
import styles from './GiveawayStats.module.css';

const ICON_MAP = {
  gift: Gift,
  users: Users,
  trophy: Trophy,
};

const HIGHLIGHT_CLASS = {
  purple: styles.highlightPurple,
  blue: styles.highlightBlue,
  emerald: styles.highlightEmerald,
};

const GiveawayStats = () => {
  const { giveaway, giveawayStatus } = useGiveaway();

  return (
    <section className="my-4" aria-label="Giveaway statistics">
      <div className={styles.statsWrapper}>
        <div className="row g-3">
          {GIVEAWAY_STATS.map((item) => {
            const Icon = ICON_MAP[item.icon];
            return (
              <div key={item.id} className="col-6 col-lg-3">
                <div className={styles.statItem}>
                  <div className={`${styles.iconBox} ${styles[item.accent]}`}>
                    <Icon size={22} />
                  </div>
                  <div>
                    <div className={styles.label}>{item.label}</div>
                    <div className={styles.valueRow}>
                      <span className={styles.value}>{item.value}</span>
                      <span className={HIGHLIGHT_CLASS[item.accent]}>{item.highlight}</span>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}

          <div className="col-6 col-lg-3">
            <div className={styles.statItem}>
              <div className={`${styles.iconBox} ${styles.amber}`}>
                <Clock size={22} />
              </div>
              <div>
                <div className={styles.label}>
                  {giveawayStatus === GIVEAWAY_STATUS.UPCOMING ? 'Starts In' : 'Ends In'}
                </div>
                <div className={styles.valueRow}>
                  {giveawayStatus === GIVEAWAY_STATUS.ACTIVE && (
                    <Countdown targetDate={giveaway.endDate} variant="compact" />
                  )}
                  {giveawayStatus === GIVEAWAY_STATUS.UPCOMING && (
                    <span className={styles.value}>3 Days</span>
                  )}
                  {giveawayStatus === GIVEAWAY_STATUS.ENDED && (
                    <span className={styles.highlightAmber}>Ended</span>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
    
export default GiveawayStats;