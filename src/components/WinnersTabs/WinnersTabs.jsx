import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Trophy,
  Clock,
  CheckCircle2,
  Gift,
  ArrowRight,
  Calendar,
  Award,
  AlertCircle,
  Loader2,
} from 'lucide-react';
import { useGiveaway } from '../../context/GiveawayContext';
import { GIVEAWAY_STATUS, CLAIM_STATUS } from '../../data/giveawayData';
import { GiveawayEmptyState } from '../VeloopLoader/VeloopLoader';
import styles from './WinnersTabs.module.css';

const CLAIM_BADGE_INFO = {
  [CLAIM_STATUS.NOT_SUBMITTED]: { text: 'Action Required • Claim Within 7 Days', color: 'text-warning' },
  [CLAIM_STATUS.SUBMITTED]: { text: 'Claim Submitted ✓ — Our team will process your prize.', color: 'text-success' },
  [CLAIM_STATUS.PROCESSING]: { text: 'Prize Verification In Progress', color: 'text-info' },
  [CLAIM_STATUS.COMPLETED]: { text: 'Prize Delivered ✓', color: 'text-success' },
  [CLAIM_STATUS.EXPIRED]: { text: 'Claim Window Expired', color: 'text-danger' },
};

export default function WinnersTabs({ onOpenClaimModal }) {
  const {
    giveaway,
    giveawayStatus,
    revealStage,
    effectiveWinners,
    previousWinners,
    matchedWinRecord,
    claimStatus,
    user,
    setGiveawayStatus,
  } = useGiveaway();

  const [activeTab, setActiveTab] = useState('current');

  const claimBadge = CLAIM_BADGE_INFO[claimStatus] || CLAIM_BADGE_INFO[CLAIM_STATUS.NOT_SUBMITTED];

  return (
    <section id="winners-section" className={styles.section}>
      <div className="container">
        <div className={styles.shell}>
          <div className="d-flex flex-wrap align-items-center justify-content-between gap-3">
            <div>
              <h2 className="h4 fw-bold mb-1 d-inline-flex align-items-center gap-2">
                <Trophy size={22} color="#f59e0b" />
                Giveaway Winners
              </h2>
              <p className="text-secondary small mb-0">
                Verified masked winner records for transparent reward proof.
              </p>
            </div>

            <div className={styles.tabBar} role="tablist" aria-label="Winners Tabs">
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'current'}
                className={`${styles.tabBtn} ${activeTab === 'current' ? styles.tabBtnActive : ''}`}
                onClick={() => setActiveTab('current')}
              >
                Winners
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'previous'}
                className={`${styles.tabBtn} ${activeTab === 'previous' ? styles.tabBtnActive : ''}`}
                onClick={() => setActiveTab('previous')}
              >
                Previous Winners ({previousWinners.length})
              </button>
            </div>
          </div>

          <AnimatePresence mode="wait">
            {activeTab === 'current' ? (
              <motion.div
                key="tab-current"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.25 }}
              >
                {/* Rule #21: Never falsely display winners for an ACTIVE or UPCOMING giveaway */}
                {giveawayStatus !== GIVEAWAY_STATUS.ENDED ? (
                  <div className={styles.liveNotice}>
                    <Clock size={34} color="#a78bfa" className="mb-2" />
                    <h3 className="h5 fw-bold mb-1">
                      {giveawayStatus === GIVEAWAY_STATUS.UPCOMING
                        ? 'Next Giveaway Starts Soon'
                        : 'Giveaway is Still Live'}
                    </h3>
                    <p className="text-secondary small mb-3">
                      Winners will be announced transparently after the giveaway ends.
                    </p>
                    <div className="d-inline-flex flex-wrap justify-content-center gap-2 small">
                      <span className="badge rounded-pill bg-dark border border-secondary-subtle px-3 py-2">
                        Current Giveaway: {giveaway.title}
                      </span>
                      <span className="badge rounded-pill bg-success-subtle text-success border border-success-subtle px-3 py-2">
                        Status: {giveawayStatus}
                      </span>
                    </div>
                  </div>
                ) : revealStage === 'selecting' ? (
                  /* Rule #47: Polished non-gambling Winner Reveal sequence */
                  <div className={styles.liveNotice}>
                    <Loader2 size={32} color="#a78bfa" className="mb-2 spin" style={{ animation: 'spinOrbit 1s linear infinite' }} />
                    <h3 className="h5 fw-bold mb-1">Giveaway Ended • Selecting Winners...</h3>
                    <p className="text-secondary small mb-0">
                      Verifying eligible entries and finalizing official VELOOP winner records.
                    </p>
                  </div>
                ) : (
                  <>
                    {/* Personalized Winner Claim Banner (STRICTLY if authenticated user matches winner list) */}
                    {matchedWinRecord ? (
                      <div className={styles.winnerBanner}>
                        <div className="row align-items-center g-3">
                          <div className="col-12 col-lg-8">
                            <div className="d-inline-flex align-items-center gap-2 text-success fw-bold small mb-1">
                              <CheckCircle2 size={16} />
                              VERIFIED WINNER • {matchedWinRecord.giveawayName}
                            </div>
                            <h3 className="h4 fw-bold mb-1">
                              🎉 Congratulations! You won {matchedWinRecord.prizeName}!
                            </h3>
                            <p className="small text-secondary mb-2">
                              Winner ID: <strong className="text-light">{matchedWinRecord.maskedId}</strong> •
                              Status: <strong className="text-success">Winner ✓</strong> •
                              Claim Deadline: <strong className="text-light">{matchedWinRecord.claimDeadlineDays} days</strong>
                            </p>
                            <div className={`small fw-semibold ${claimBadge.color}`}>
                              {claimStatus === CLAIM_STATUS.EXPIRED && <AlertCircle size={14} className="me-1" />}
                              {claimBadge.text}
                            </div>
                          </div>

                          <div className="col-12 col-lg-4 text-lg-end">
                            {claimStatus === CLAIM_STATUS.NOT_SUBMITTED ? (
                              <button
                                type="button"
                                className={styles.claimBtn}
                                onClick={() => onOpenClaimModal(matchedWinRecord)}
                              >
                                <Gift size={18} />
                                Claim Your Prize
                              </button>
                            ) : (
                              <button
                                type="button"
                                className="btn btn-outline-light rounded-pill btn-sm px-3"
                                onClick={() => onOpenClaimModal(matchedWinRecord)}
                              >
                                View Claim Status
                              </button>
                            )}
                          </div>
                        </div>
                      </div>
                    ) : user.isLoggedIn ? (
                      /* Rule #33 & #58: Non-Winner Experience (Cannot access claim form) */
                      <div className={styles.nonWinnerBox}>
                        <div className="d-flex flex-wrap align-items-center justify-content-between gap-3">
                          <div>
                            <h4 className="h6 fw-bold mb-1">Thanks for participating! Didn&apos;t win this time?</h4>
                            <p className="text-secondary small mb-0">
                              Winners have been announced below. Better luck next time—keep participating for the next giveaway!
                            </p>
                          </div>
                          <button
                            type="button"
                            className="btn btn-outline-light btn-sm rounded-pill px-3 d-inline-flex align-items-center gap-1"
                            onClick={() => setGiveawayStatus(GIVEAWAY_STATUS.UPCOMING)}
                          >
                            Explore Next Giveaway
                            <ArrowRight size={14} />
                          </button>
                        </div>
                      </div>
                    ) : null}

                    {/* Current Giveaway Winner List */}
                    <div className="row g-3 mt-3">
                      {effectiveWinners.map((winner) => (
                        <div key={winner.id} className="col-12 col-md-6 col-lg-4">
                          <div className={styles.winnerCard}>
                            <div className="d-flex align-items-center justify-content-between mb-2">
                              <span className="badge rounded-pill bg-dark border border-secondary-subtle text-warning">
                                {winner.prizePosition}
                              </span>
                              <span className={styles.statusPill}>{winner.status}</span>
                            </div>
                            <div className={styles.winnerId}>{winner.maskedId}</div>
                            <div className="fw-semibold text-light mt-1">{winner.prizeName}</div>
                            <div className="small text-secondary mt-2 d-flex align-items-center gap-1">
                              <Calendar size={13} />
                              {winner.date}
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </>
                )}
              </motion.div>
            ) : (
              /* Previous Winners Tab (Rule #22 & #24) */
              <motion.div
                key="tab-previous"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.25 }}
              >
                {previousWinners.length === 0 ? (
                  <GiveawayEmptyState
                    title="No Previous Winners Yet"
                    description="Previous winners will appear here after a giveaway is completed."
                  />
                ) : (
                  <div className="row g-3 mt-3">
                    {previousWinners.map((prev) => (
                      <div key={prev.id} className="col-12 col-md-6 col-lg-4">
                        <div className={styles.winnerCard}>
                          <div className="d-flex align-items-center justify-content-between mb-2">
                            <span className="small text-secondary fw-semibold">
                              <Award size={14} className="me-1 text-warning" />
                              {prev.giveawayName}
                            </span>
                            <span className={styles.statusPill}>{prev.status}</span>
                          </div>
                          <div className={styles.winnerId}>{prev.maskedId}</div>
                          <div className="fw-semibold text-light mt-1">Won: {prev.prizeName}</div>
                          <div className="small text-secondary mt-1">{prev.prizeCategory}</div>
                          <div className="small text-muted mt-2 d-flex align-items-center gap-1">
                            <Calendar size={13} />
                            {prev.date}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}