import React, { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import {
  Gift,
  Trophy,
  Users,
  Coins,
  CheckCircle2,
  AlertTriangle,
  ArrowRight,
  ChevronDown,
  ChevronUp,
  Info,
  LogIn,
} from 'lucide-react';
import { useGiveaway } from '../../context/GiveawayContext';
import {
  GIVEAWAY_STATUS,
  INDIVIDUAL_HOW_IT_WORKS_STEPS,
  GIVEAWAY_RULES,
} from '../../data/giveawayData';
import Countdown from '../../components/Countdown/Countdown';
import EntryConfirmModal from '../../components/EntryConfirmModal/EntryConfirmModal';
import styles from './GiveawayDetailsPage.module.css';

export default function GiveawayDetailsPage() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const { giveaway, giveawayStatus, triggerEndedState, user, joinedPrizeIds } = useGiveaway();

  const [imgError, setImgError] = useState(false);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [importantOpen, setImportantOpen] = useState(true);

  const prize = giveaway.prizes.find((p) => p.slug === slug);

  if (!prize) {
    return (
      <div className="container py-5 text-center">
        <h2 className="h4 fw-bold mb-2">Giveaway Not Found</h2>
        <p className="text-secondary mb-3">The giveaway you requested could not be found.</p>
        <Link to="/" className="btn btn-primary rounded-pill px-4">
          Back to Giveaway Home
        </Link>
      </div>
    );
  }

  const isJoined = joinedPrizeIds.includes(prize.id);
  const userBalance = user.balances[prize.entryCurrency] ?? 0;
  const hasEnoughBalance = userBalance >= prize.entryFee;
  const deficit = Math.max(0, prize.entryFee - userBalance);

  return (
    <main className={styles.page}>
      <div className="container">
        {/* Hero Composition: Prize Visual + Giveaway Information */}
        <div className={styles.heroCard}>
          <div className="row g-4 align-items-center">
            <div className="col-12 col-lg-5">
              <div className={styles.visualBox}>
                {!imgError ? (
                  <img
                    src={prize.image}
                    alt={prize.name}
                    className={styles.prizeImg}
                    onError={() => setImgError(true)}
                  />
                ) : (
                  <span style={{ fontSize: '5rem' }} aria-hidden="true">
                    {prize.fallbackEmoji}
                  </span>
                )}
              </div>
            </div>

            <div className="col-12 col-lg-7">
              <div className="d-flex flex-wrap align-items-center gap-2 mb-2">
                <span className="badge rounded-pill bg-dark border border-secondary-subtle text-warning px-3 py-2">
                  <Gift size={13} className="me-1" />
                  EXCLUSIVE GIVEAWAY • {prize.position}
                </span>
                <span className="badge rounded-pill bg-success-subtle text-success px-3 py-2">
                  ● GIVEAWAY {giveawayStatus}
                </span>
              </div>

              <h1 className="h2 fw-bold mb-2">Win {prize.name}</h1>
              <p className="text-secondary mb-3">{prize.fullDescription}</p>

              {/* Live Countdown */}
              {giveawayStatus === GIVEAWAY_STATUS.ACTIVE && (
                <div className="mb-3">
                  <div className="small text-secondary mb-1">Ends In</div>
                  <Countdown targetDate={prize.endDate} onComplete={triggerEndedState} />
                </div>
              )}

              {/* Quick Stats */}
              <div className="d-flex flex-wrap gap-3 small text-secondary mb-3">
                <span className="d-inline-flex align-items-center gap-1">
                  <Trophy size={15} color="#f59e0b" />
                  Winners: <strong className="text-light">{prize.winnerCount}</strong>
                </span>
                <span className="d-inline-flex align-items-center gap-1">
                  <Users size={15} color="#a78bfa" />
                  Participants: <strong className="text-light">{prize.participants.toLocaleString()}+</strong>
                </span>
                <span className="d-inline-flex align-items-center gap-1">
                  <Coins size={15} color="#10b981" />
                  Entry Fee: <strong className="text-light">{prize.entryFee.toLocaleString()} {prize.entryCurrency}</strong>
                </span>
              </div>

              {/* Balance Verification Box (Rules #86–#89) */}
              <div className={styles.balanceBox}>
                <div className="d-flex justify-content-between small mb-1">
                  <span className="text-secondary">Required Entry Fee</span>
                  <strong className="text-warning">
                    {prize.entryFee.toLocaleString()} {prize.entryCurrency}
                  </strong>
                </div>

                {user.isLoggedIn ? (
                  <>
                    <div className="d-flex justify-content-between small mb-2">
                      <span className="text-secondary">Your Available Balance</span>
                      <strong className="text-light">
                        {userBalance.toLocaleString()} {prize.entryCurrency}
                      </strong>
                    </div>

                    {hasEnoughBalance ? (
                      <div className="small text-success fw-semibold d-flex align-items-center gap-1">
                        <CheckCircle2 size={15} />
                        You have enough {prize.entryCurrency} to participate.
                      </div>
                    ) : (
                      <div className="small text-warning fw-semibold d-flex align-items-center gap-1">
                        <AlertTriangle size={15} />
                        Insufficient {prize.entryCurrency} — You need {deficit.toLocaleString()} more {prize.entryCurrency} to participate.
                      </div>
                    )}
                  </>
                ) : (
                  <div className="small text-secondary">
                    Please login to your VELOOP Rewards account to verify your {prize.entryCurrency} balance.
                  </div>
                )}
              </div>

              {/* Dynamic Action Button */}
              {giveawayStatus === GIVEAWAY_STATUS.ENDED ? (
                <Link to="/#winners-section" className={styles.joinBtn}>
                  Giveaway Ended • View Winners
                </Link>
              ) : giveawayStatus === GIVEAWAY_STATUS.UPCOMING ? (
                <button type="button" className={styles.joinBtn} disabled>
                  Upcoming Giveaway • Starts Soon
                </button>
              ) : !user.isLoggedIn ? (
                <button
                  type="button"
                  className={styles.joinBtn}
                  onClick={() => navigate('/login', { state: { from: `/giveaway/${prize.slug}` } })}
                >
                  <LogIn size={18} />
                  Login to Participate
                </button>
              ) : isJoined ? (
                <button type="button" className={`${styles.joinBtn} ${styles.joinedBtn}`} disabled>
                  <CheckCircle2 size={18} />
                  You&apos;re Already Participating ✓
                </button>
              ) : !hasEnoughBalance ? (
                <button
                  type="button"
                  className={`${styles.joinBtn} ${styles.earnBtn}`}
                  onClick={() => alert(`Complete VELOOP tasks to earn ${deficit} more ${prize.entryCurrency}!`)}
                >
                  Earn More {prize.entryCurrency}
                  <ArrowRight size={18} />
                </button>
              ) : (
                <button type="button" className={styles.joinBtn} onClick={() => setConfirmOpen(true)}>
                  Join Giveaway – {prize.entryFee.toLocaleString()} {prize.entryCurrency}
                </button>
              )}
            </div>
          </div>
        </div>

        {/* About the Prize + How This Giveaway Works */}
        <div className="row g-4 mt-2">
          <div className="col-12 col-lg-6">
            <div className={styles.infoCard}>
              <h2 className="h5 fw-bold mb-3">About the Prize</h2>
              <ul className="list-unstyled small text-secondary d-flex flex-column gap-2 mb-0">
                <li><strong className="text-light">Prize Name:</strong> {prize.name}</li>
                <li><strong className="text-light">Overview:</strong> {prize.shortDescription}</li>
                <li><strong className="text-light">Defined Value:</strong> {prize.prizeValue}</li>
                <li><strong className="text-light">Total Winners:</strong> {prize.winnerCount}</li>
                <li><strong className="text-light">Reward Category:</strong> {prize.prizeType.replace('_', ' ')}</li>
                <li><strong className="text-light">Delivery / Claim Info:</strong> {prize.deliveryInfo}</li>
                <li><strong className="text-light">Participation Policy:</strong> {giveaway.participationRuleSummary}</li>
              </ul>

              {/* Expandable Important Information (Rule #92) */}
              <div className="mt-4 pt-3 border-top border-secondary-subtle">
                <button
                  type="button"
                  className="btn btn-link text-decoration-none text-light p-0 w-100 d-flex align-items-center justify-content-between fw-bold"
                  onClick={() => setImportantOpen((p) => !p)}
                  aria-expanded={importantOpen}
                >
                  <span className="d-inline-flex align-items-center gap-2">
                    <Info size={16} color="#a78bfa" />
                    Important Information &amp; Terms
                  </span>
                  {importantOpen ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                </button>
                {importantOpen && (
                  <div className="mt-3 d-flex flex-column gap-2 small text-secondary">
                    {GIVEAWAY_RULES.map((rule) => (
                      <div key={rule.title}>
                        <strong className="text-light">{rule.title}:</strong> {rule.content}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="col-12 col-lg-6">
            <div className={styles.infoCard}>
              <h2 className="h5 fw-bold mb-3">How This Giveaway Works</h2>
              <div>
                {INDIVIDUAL_HOW_IT_WORKS_STEPS.map((st) => (
                  <div key={st.number} className={styles.stepItem}>
                    <span className={styles.stepBadge}>{st.number}</span>
                    <div>
                      <div className="fw-semibold text-light small">{st.title}</div>
                      <div className="text-secondary small">{st.description}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Compact Individual Page Footer (Rule #101) */}
        <footer className="border-top border-secondary-subtle pt-4 mt-5 d-flex flex-wrap justify-content-between align-items-center gap-3 small text-secondary">
          <div className="d-flex flex-wrap gap-3">
            <Link to="/" className="text-light fw-semibold">Giveaway Home</Link>
            <span>Rules</span>
            <span>Terms</span>
            <span>Privacy</span>
            <span>Support</span>
          </div>
          <span>VELOOP Rewards • Have questions? Contact VELOOP Rewards support.</span>
        </footer>
      </div>

      {confirmOpen && (
        <EntryConfirmModal prize={prize} onClose={() => setConfirmOpen(false)} />
      )}
    </main>
  );
}