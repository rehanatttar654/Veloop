import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Users, Clock, ArrowRight, CheckCircle2, Coins } from 'lucide-react';
import { useGiveaway } from '../../context/GiveawayContext';
import { GIVEAWAY_STATUS } from '../../data/giveawayData';
import styles from './PrizeCard.module.css';

const CTA_CLASS_MAP = {
  gold: styles.ctaGold,
  blue: styles.ctaBlue,
  emerald: styles.ctaEmerald,
  amber: styles.ctaAmber,
  purple: styles.ctaPurple,
};

export default function PrizeCard({ prize }) {
  const [imgError, setImgError] = useState(false);
  const { joinedPrizeIds, giveawayStatus } = useGiveaway();
  const navigate = useNavigate();

  const isJoined = joinedPrizeIds.includes(prize.id);
  const ctaTone = CTA_CLASS_MAP[prize.badgeTone] || styles.ctaPurple;

  // Rule #103: Every "Join Now" button MUST open the dedicated Individual Giveaway Details page
  const handleOpenDetails = () => {
    navigate(`/giveaway/${prize.slug}`);
  };

  return (
    <article className={styles.card}>
      <div className={styles.topRow}>
        <span className={`${styles.positionBadge} ${styles[prize.badgeTone]}`}>
          {prize.position}
        </span>
        <span className={styles.winnerTag}>
          {prize.winnerCount} {prize.winnerCount === 1 ? 'Winner' : 'Winners'}
        </span>
      </div>

      <div
        className={styles.mediaBox}
        onClick={handleOpenDetails}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => e.key === 'Enter' && handleOpenDetails()}
        aria-label={`View details for ${prize.name}`}
      >
        {!imgError ? (
          <img
            src={prize.image}
            alt={prize.name}
            loading="lazy"
            className={styles.prizeImg}
            onError={() => setImgError(true)}
          />
        ) : (
          <span className={styles.fallbackIcon} aria-hidden="true">
            {prize.fallbackEmoji}
          </span>
        )}
      </div>

      <h3 className={styles.title}>{prize.name}</h3>
      <p className={styles.desc}>{prize.shortDescription}</p>

      <div className={styles.metaRow}>
        <span className={styles.metaItem}>
          <Users size={13} color="#a78bfa" />
          {prize.participants.toLocaleString()}+
        </span>
        <span className={styles.metaItem}>
          <Clock size={13} color="#f59e0b" />
          {giveawayStatus === GIVEAWAY_STATUS.ENDED ? 'Ended' : prize.remainingDaysText.split(':')[0] + ' left'}
        </span>
      </div>

      <div className={styles.feeRow}>
        <span className={styles.feeLabel}>Entry Requirement</span>
        <span className={styles.feeValue}>
          <Coins size={13} className="me-1" />
          {prize.entryFee.toLocaleString()} {prize.entryCurrency}
        </span>
      </div>

      <button
        type="button"
        className={`${styles.ctaBtn} ${isJoined ? styles.joinedPill : ctaTone}`}
        onClick={handleOpenDetails}
      >
        {isJoined ? (
          <>
            <CheckCircle2 size={16} />
            Participating • View Details
          </>
        ) : giveawayStatus === GIVEAWAY_STATUS.ENDED ? (
          <>
            View Details
            <ArrowRight size={16} />
          </>
        ) : (
          <>
            Join Now
            <ArrowRight size={16} />
          </>
        )}
      </button>
    </article>
  );
}