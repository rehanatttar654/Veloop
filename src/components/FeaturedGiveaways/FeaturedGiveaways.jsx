import React, { useState } from 'react';
import { Star, ArrowRight } from 'lucide-react';
import { useGiveaway } from '../../context/GiveawayContext';
import PrizeCard from '../PrizeCard/PrizeCard';
import styles from './FeaturedGiveaways.module.css';

export default function FeaturedGiveaways() {
  const { giveaway } = useGiveaway();
  const [showAll, setShowAll] = useState(false);

  const visiblePrizes = showAll
    ? giveaway.prizes
    : giveaway.prizes.filter((p) => p.featured);

  return (
    <div id="featured-prizes" className={styles.panel}>
      <div className="d-flex flex-wrap align-items-center justify-content-between gap-2 mb-3">
        <div>
          <h2 className={styles.sectionHeading}>
            <Star size={20} color="#f59e0b" fill="#f59e0b" />
            Featured Giveaways
          </h2>
          <p className="text-secondary small mb-0">
            Select any reward to review full rules, entry fees, and eligibility before joining.
          </p>
        </div>

        <button
          type="button"
          className={styles.toggleBtn}
          onClick={() => setShowAll((prev) => !prev)}
        >
          {showAll ? 'Show Featured (4)' : `View All Giveaways (${giveaway.prizes.length})`}
          <ArrowRight size={14} />
        </button>
      </div>

      <div className={`row g-3 ${styles.mobileCarousel}`}>
        {visiblePrizes.map((prize) => (
          <div key={prize.id} className="col-12 col-sm-6 col-xl-6">
            <PrizeCard prize={prize} />
          </div>
        ))}
      </div>
    </div>
  );
}