import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Gift, AlertTriangle, RefreshCw, Sparkles } from 'lucide-react';
import styles from './VeloopLoader.module.css';

const LOADER_MESSAGES = [
  "Preparing today's rewards...",
  'Checking active giveaways...',
  'Loading available prizes...',
  'Bringing your rewards closer...',
];

export default function VeloopLoader() {
  const [msgIndex, setMsgIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setMsgIndex((prev) => (prev + 1) % LOADER_MESSAGES.length);
    }, 1800);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className={styles.loaderWrapper} role="status" aria-live="polite">
      <div className={styles.giftRing}>
        <div className={styles.ringOrbit} />
        <motion.div
          animate={{ y: [0, -5, 0], scale: [1, 1.05, 1] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
        >
          <Gift size={36} color="#a78bfa" />
        </motion.div>
      </div>
      <div className={styles.badgeText}>VELOOP Rewards</div>
      <p className={styles.message}>{LOADER_MESSAGES[msgIndex]}</p>
      <div className={styles.dots} aria-hidden="true">
        <span className={styles.dot} />
        <span className={styles.dot} />
        <span className={styles.dot} />
        <span className={styles.dot} />
      </div>
    </div>
  );
}

export function GiveawayErrorState({ onRetry }) {
  return (
    <div className="container">
      <div className={styles.stateCard} role="alert">
        <div className={`${styles.stateIcon} ${styles.errorIcon}`}>
          <AlertTriangle size={26} />
        </div>
        <h3 className="h5 fw-bold mb-2">We couldn&apos;t load the giveaway information.</h3>
        <p className="text-secondary small mb-0">
          Please check your connection and try again. Your entries and balances remain safe.
        </p>
        <button type="button" className={styles.retryBtn} onClick={onRetry}>
          <RefreshCw size={16} />
          Try Again
        </button>
      </div>
    </div>
  );
}

export function GiveawayEmptyState({ title, description, actionLabel, onAction }) {
  return (
    <div className={styles.stateCard}>
      <div className={`${styles.stateIcon} ${styles.emptyIcon}`}>
        <Sparkles size={26} />
      </div>
      <h3 className="h5 fw-bold mb-2">{title}</h3>
      <p className="text-secondary small mb-0">{description}</p>
      {actionLabel && onAction && (
        <button type="button" className={styles.retryBtn} onClick={onAction}>
          {actionLabel}
        </button>
      )}
    </div>
  );
}

export function PrizeGridSkeleton() {
  return (
    <div className="row g-3">
      {[1, 2, 3, 4].map((item) => (
        <div key={item} className="col-12 col-sm-6 col-xl-3">
          <div className={styles.skeletonCard}>
            <div className="vl-skeleton mb-3" style={{ height: 22, width: '40%' }} />
            <div className="vl-skeleton mb-3" style={{ height: 150, width: '100%' }} />
            <div className="vl-skeleton mb-2" style={{ height: 20, width: '75%' }} />
            <div className="vl-skeleton mb-3" style={{ height: 14, width: '90%' }} />
            <div className="vl-skeleton" style={{ height: 40, width: '100%' }} />
          </div>
        </div>
      ))}
    </div>
  );
}