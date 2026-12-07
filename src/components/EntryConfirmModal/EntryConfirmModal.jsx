import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, CheckCircle2, Loader2, X } from 'lucide-react';
import { useGiveaway } from '../../context/GiveawayContext';
import styles from './EntryConfirmModal.module.css';

export default function EntryConfirmModal({ prize, onClose }) {
  const { user, joinGiveawayPrize } = useGiveaway();
  const [joining, setJoining] = useState(false);
  const [joinedSuccess, setJoinedSuccess] = useState(false);
  const [apiError, setApiError] = useState('');

  if (!prize) return null;

  const currentBal = user.balances[prize.entryCurrency] ?? 0;
  const afterBal = currentBal - prize.entryFee;

  const handleConfirm = async () => {
    setJoining(true);
    setApiError('');
    const result = await joinGiveawayPrize(prize);
    setJoining(false);

    if (result.ok) {
      setJoinedSuccess(true);
    } else {
      setApiError(result.message);
    }
  };

  return (
    <div className={styles.backdrop} role="dialog" aria-modal="true" aria-labelledby="confirm-join-title">
      <motion.div
        className={styles.modal}
        initial={{ opacity: 0, scale: 0.94 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.2 }}
      >
        {joinedSuccess ? (
          /* Rule #96: Premium Success State */
          <div className="text-center py-2">
            <motion.div
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: 'spring', stiffness: 260, damping: 18 }}
              className="mb-3"
            >
              <CheckCircle2 size={54} color="#10b981" />
            </motion.div>
            <h3 className="h4 fw-bold mb-2">🎉 You&apos;re In!</h3>
            <p className="text-secondary small mb-3">
              Your participation for the <strong className="text-light">{prize.name}</strong> giveaway has been successfully recorded.
            </p>
            <div className={styles.summaryCard}>
              <div className={styles.rowItem}>
                <span className="text-secondary">Entry Fee Deducted</span>
                <strong className="text-light">
                  {prize.entryFee.toLocaleString()} {prize.entryCurrency}
                </strong>
              </div>
              <div className={styles.rowItem}>
                <span className="text-secondary">Updated Balance</span>
                <strong className="text-success">
                  {(user.balances[prize.entryCurrency] ?? 0).toLocaleString()} {prize.entryCurrency}
                </strong>
              </div>
            </div>
            <p className="small text-secondary mb-3">Good luck! Winners will be announced once the countdown ends.</p>
            <button type="button" className={styles.confirmBtn} style={{ width: '100%' }} onClick={onClose}>
              View Giveaway
            </button>
          </div>
        ) : (
          /* Rule #94 & #95: Confirmation Modal with dynamic currency */
          <>
            <div className="d-flex align-items-center justify-content-between mb-2">
              <h3 id="confirm-join-title" className="h5 fw-bold mb-0 d-inline-flex align-items-center gap-2">
                <ShieldCheck size={20} color="#a78bfa" />
                Confirm Participation
              </h3>
              <button
                type="button"
                className="btn btn-sm text-secondary p-1"
                onClick={onClose}
                disabled={joining}
                aria-label="Close confirmation modal"
              >
                <X size={18} />
              </button>
            </div>

            <div className="fw-semibold text-light mt-2">
              {prize.fallbackEmoji} {prize.name}
            </div>

            <div className={styles.summaryCard}>
              <div className={styles.rowItem}>
                <span className="text-secondary">Entry Fee</span>
                <strong className="text-warning">
                  {prize.entryFee.toLocaleString()} {prize.entryCurrency}
                </strong>
              </div>
              <div className={styles.rowItem}>
                <span className="text-secondary">Your Balance</span>
                <strong className="text-light">
                  {currentBal.toLocaleString()} {prize.entryCurrency}
                </strong>
              </div>
              <div className={`${styles.rowItem} ${styles.rowDivider}`}>
                <span className="text-secondary">Balance After Joining</span>
                <strong className="text-success">
                  {afterBal.toLocaleString()} {prize.entryCurrency}
                </strong>
              </div>
            </div>

            <p className="text-secondary small mb-3">
              By continuing, you confirm that you have reviewed the giveaway rules, eligibility criteria, and terms.
            </p>

            {apiError && <div className="alert alert-danger py-2 small">{apiError}</div>}

            <div className="d-flex gap-2">
              <button type="button" className={styles.cancelBtn} onClick={onClose} disabled={joining}>
                Cancel
              </button>
              <button type="button" className={styles.confirmBtn} onClick={handleConfirm} disabled={joining}>
                {joining ? (
                  <>
                    <Loader2 size={16} style={{ animation: 'spinOrbit 1s linear infinite' }} />
                    Joining Giveaway...
                  </>
                ) : (
                  'Confirm & Join'
                )}
              </button>
            </div>
          </>
        )}
      </motion.div>
    </div>
  );
}