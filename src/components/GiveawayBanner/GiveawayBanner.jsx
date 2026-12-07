import React from 'react';
import { motion } from 'framer-motion';
import { Gift, Ticket, ShieldCheck, Zap, Sparkles, ArrowRight, Trophy } from 'lucide-react';
import styles from './GiveawayBanner.module.css';

const GiveawayBanner = ({ onExplore }) => {
  return (
    <motion.section
      className={styles.bannerCard}
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.45 }}
      aria-label="Exclusive VELOOP Giveaway Banner"
    >
      <div className={styles.ambientGlow} aria-hidden="true" />
      <div className="row align-items-center g-4">
        <div className="col-lg-7">
          <div className={styles.badgePill}>
            <Sparkles size={14} />
            Exclusive Giveaway
          </div>

          <h2 className={styles.heading}>
            Exclusive Giveaway <span className={styles.headingAccent}>Rewards</span>
          </h2>

          <p className={styles.supporting}>
            Complete eligible activities, collect VEs, SVEs & Tokens, and enter curated VELOOP
            giveaways for a fair, transparent chance to win flagship tech and gift cards.
          </p>

          <div className={styles.trustMini}>
            <span className={styles.miniPill}>
              <ShieldCheck size={14} color="#a78bfa" /> 100% Transparent Rules
            </span>
            <span className={styles.miniPill}>
              <Zap size={14} color="#f59e0b" /> Verified Fulfillment
            </span>
            <span className={styles.miniPill}>
              <Trophy size={14} color="#10b981" /> Real Rewards
            </span>
          </div>

          <button type="button" onClick={onExplore} className={styles.ctaBtn}>
            Enter Giveaway <ArrowRight size={17} />
          </button>
        </div>

        <div className="col-lg-5">
          <div className={styles.visualStage}>
            <motion.div
              className={styles.giftTile}
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
            >
              <Gift size={54} color="#f59e0b" />
              <span style={{ fontSize: '0.78rem', fontWeight: 700, color: '#e2e8f0' }}>
                VELOOP VAULT
              </span>
            </motion.div>

            <motion.div
              className={styles.ticketFloat}
              animate={{ y: [0, -6, 0], rotate: [-2, 2, -2] }}
              transition={{ duration: 3.6, repeat: Infinity, ease: 'easeInOut' }}
            >
              <Ticket size={15} /> GIVEAWAY PASS
            </motion.div>

            <motion.div
              className={styles.coinFloat}
              animate={{ y: [0, 5, 0] }}
              transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
            >
              <Sparkles size={14} /> VEs • SVEs • Tokens
            </motion.div>
          </div>
        </div>
      </div>
    </motion.section>
  );
};

export default GiveawayBanner;