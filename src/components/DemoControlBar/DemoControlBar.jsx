import React, { useState } from 'react';
import { SlidersHorizontal, X } from 'lucide-react';
import { useGiveaway } from '../../context/GiveawayContext';
import { GIVEAWAY_STATUS, CLAIM_STATUS } from '../../data/giveawayData';
import styles from './DemoControlBar.module.css';

export default function DemoControlBar() {
  const [open, setOpen] = useState(false);
  const {
    giveawayStatus,
    setGiveawayStatus,
    triggerEndedState,
    startNewGiveawayCycle,
    user,
    toggleLogin,
    setLowBalanceDemo,
    winnerRoleDemo,
    setWinnerRoleDemo,
    claimStatus,
    setClaimStatus,
    viewState,
    setViewState,
  } = useGiveaway();

  return (
    <div className={styles.container}>
      {open && (
        <div className={styles.panel}>
          <div className="d-flex align-items-center justify-content-between mb-1">
            <strong className="text-light">Demo State Switcher</strong>
            <button type="button" className="btn btn-sm text-secondary p-0" onClick={() => setOpen(false)}>
              <X size={15} />
            </button>
          </div>

          <div className={styles.groupTitle}>Giveaway Lifecycle</div>
          <div className={styles.btnRow}>
            <button
              type="button"
              className={`${styles.chip} ${giveawayStatus === GIVEAWAY_STATUS.ACTIVE ? styles.chipActive : ''}`}
              onClick={() => setGiveawayStatus(GIVEAWAY_STATUS.ACTIVE)}
            >
              Active
            </button>
            <button
              type="button"
              className={`${styles.chip} ${giveawayStatus === GIVEAWAY_STATUS.ENDED ? styles.chipActive : ''}`}
              onClick={triggerEndedState}
            >
              Ended
            </button>
            <button
              type="button"
              className={`${styles.chip} ${giveawayStatus === GIVEAWAY_STATUS.UPCOMING ? styles.chipActive : ''}`}
              onClick={() => setGiveawayStatus(GIVEAWAY_STATUS.UPCOMING)}
            >
              Upcoming
            </button>
            <button type="button" className={styles.chip} onClick={startNewGiveawayCycle}>
              Start New Cycle →
            </button>
          </div>

          <div className={styles.groupTitle}>User &amp; Balance State</div>
          <div className={styles.btnRow}>
            <button type="button" className={`${styles.chip} ${user.isLoggedIn ? styles.chipActive : ''}`} onClick={toggleLogin}>
              {user.isLoggedIn ? 'Logged In' : 'Visitor'}
            </button>
            <button type="button" className={styles.chip} onClick={() => setLowBalanceDemo(false)}>
              High Balance
            </button>
            <button type="button" className={styles.chip} onClick={() => setLowBalanceDemo(true)}>
              Low Balance
            </button>
          </div>

          <div className={styles.groupTitle}>Ended Winner Role</div>
          <div className={styles.btnRow}>
            {[
              { id: 'PHYSICAL_WINNER', label: 'Watch Winner' },
              { id: 'GIFT_CARD_WINNER', label: 'Amazon Winner' },
              { id: 'NON_WINNER', label: 'Non-Winner' },
            ].map((role) => (
              <button
                key={role.id}
                type="button"
                className={`${styles.chip} ${winnerRoleDemo === role.id ? styles.chipActive : ''}`}
                onClick={() => setWinnerRoleDemo(role.id)}
              >
                {role.label}
              </button>
            ))}
          </div>

          <div className={styles.groupTitle}>Claim Status</div>
          <div className={styles.btnRow}>
            {Object.values(CLAIM_STATUS).map((st) => (
              <button
                key={st}
                type="button"
                className={`${styles.chip} ${claimStatus === st ? styles.chipActive : ''}`}
                onClick={() => setClaimStatus(st)}
              >
                {st.replace('_', ' ')}
              </button>
            ))}
          </div>

          <div className={styles.groupTitle}>UI Fetch State</div>
          <div className={styles.btnRow}>
            {['success', 'loading', 'error', 'empty'].map((vs) => (
              <button
                key={vs}
                type="button"
                className={`${styles.chip} ${viewState === vs ? styles.chipActive : ''}`}
                onClick={() => setViewState(vs)}
              >
                {vs}
              </button>
            ))}
          </div>
        </div>
      )}

      <div className="text-end">
        <button type="button" className={styles.toggleBtn} onClick={() => setOpen((p) => !p)}>
          <SlidersHorizontal size={14} color="#a78bfa" />
          Demo States
        </button>
      </div>
    </div>
  );
}   