import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Gift, ArrowRight, CheckCircle2, Bell, Trophy, Lock } from 'lucide-react';
import { useGiveaway } from '../../context/GiveawayContext';
import { GIVEAWAY_STATUS } from '../../data/giveawayData';
import Countdown from '../Countdown/Countdown';
import styles from './GiveawayHero.module.css';

const GiveawayHero = ({ onExplorePrizes, onViewWinners }) => {
  const { giveaway, giveawayStatus, triggerEndedState, user, toggleLogin, joinedPrizeIds } =
    useGiveaway();
  const [notified, setNotified] = useState(false);
  const [showLoginHint, setShowLoginHint] = useState(false);

  const isParticipating = user.isLoggedIn && joinedPrizeIds.length > 0;

  const renderPrimaryAction = () => {
    if (giveawayStatus === GIVEAWAY_STATUS.ENDED) {
      return (
        <button type="button" onClick={onViewWinners} className={styles.primaryCta}>
          <Trophy size={18} />
          View Winners
        </button>
      );
    }

    if (giveawayStatus === GIVEAWAY_STATUS.UPCOMING) {
      return (
        <button
          type="button"
          onClick={() => setNotified(true)}
          className={styles.primaryCta}
          disabled={notified}
        >
          <Bell size={18} />
          {notified ? 'Reminder Set ✓' : 'Notify Me'}
        </button>
      );
    }

    if (!user.isLoggedIn) {
      return (
        <button
          type="button"
          onClick={() => setShowLoginHint(true)}
          className={styles.primaryCta}
        >
          <Lock size={17} />
          Login to Participate
        </button>
      );
    }

    return (
      <>
        {isParticipating && (
          <span className={styles.entryPill}>
            <CheckCircle2 size={17} />
            You're Participating ✓ • {user.entries} Entries
          </span>
        )}
        <button type="button" onClick={onExplorePrizes} className={styles.primaryCta}>
          {isParticipating ? 'Earn More Entries' : 'Join Giveaway'}
          <ArrowRight size={17} />
        </button>
      </>
    );
  };

  return (
    <section className={styles.heroSection}>
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          <div className={styles.topBadge}>
            <Gift size={14} />
            Exclusive Giveaways • {giveaway.title}
          </div>

          <h1 className={styles.title}>
            Giveaway <span className={styles.titleHighlight}>Rewards</span>
          </h1>

          <p className={styles.subtitle}>{giveaway.subtitle}</p>

          <div>
            {giveawayStatus === GIVEAWAY_STATUS.ACTIVE && (
              <div className={`${styles.statusBar} ${styles.statusLive}`}>
                <span className={styles.liveDot} />
                Giveaway Live — Entries Open
              </div>
            )}
            {giveawayStatus === GIVEAWAY_STATUS.ENDED && (
              <div className={`${styles.statusBar} ${styles.statusEnded}`}>
                Giveaway Ended — Winner Announcement Available
              </div>
            )}
            {giveawayStatus === GIVEAWAY_STATUS.UPCOMING && (
              <div className={`${styles.statusBar} ${styles.statusUpcoming}`}>
                Next Giveaway Starts In 3 Days — Get Ready
              </div>
            )}
          </div>

          {giveawayStatus === GIVEAWAY_STATUS.ACTIVE && (
            <div className="mt-2">
              <Countdown
                targetDate={giveaway.endDate}
                variant="hero"
                onComplete={triggerEndedState}
              />
            </div>
          )}

          {giveawayStatus === GIVEAWAY_STATUS.UPCOMING && (
            <div className="mt-2">
              <Countdown targetDate={giveaway.nextGiveawayStartDate} variant="hero" />
            </div>
          )}

          <div className={styles.ctaRow}>{renderPrimaryAction()}</div>

          {!user.isLoggedIn && showLoginHint && (
            <div className={styles.visitorAlert}>
              Please login or create a VELOOP Rewards account to participate.{' '}
              <button
                type="button"
                onClick={() => {
                  toggleLogin();
                  setShowLoginHint(false);
                }}
                className="btn btn-link btn-sm p-0 text-info fw-semibold"
              >
                Quick Demo Login →
              </button>
            </div>
          )}
        </motion.div>
      </div>
    </section>
  );
};

export default GiveawayHero;