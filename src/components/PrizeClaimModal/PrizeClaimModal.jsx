import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { X, Gift, CheckCircle2, Clock, AlertCircle, Loader2 } from 'lucide-react';
import { CLAIM_FORM_CONFIG, CLAIM_STATUS } from '../../data/giveawayData';
import { useGiveaway } from '../../context/GiveawayContext';
import styles from './PrizeClaimModal.module.css';

export default function PrizeClaimModal({ winnerRecord, onClose }) {
  const { claimStatus, submitPrizeClaim } = useGiveaway();
  const [formValues, setFormValues] = useState({});
  const [errorMsg, setErrorMsg] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    const handleEsc = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [onClose]);

  if (!winnerRecord) return null;

  // Dynamic form selection based on prizeType (PHYSICAL vs GIFT_CARD vs DIGITAL)
  const formConfig = CLAIM_FORM_CONFIG[winnerRecord.prizeType] || CLAIM_FORM_CONFIG.PHYSICAL;

  const handleChange = (name, value) => {
    setFormValues((prev) => ({ ...prev, [name]: value }));
    if (errorMsg) setErrorMsg('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    for (const field of formConfig.fields) {
      if (field.required && !String(formValues[field.name] || '').trim()) {
        setErrorMsg(`Please enter your ${field.label}.`);
        return;
      }
    }
    setSubmitting(true);
    await submitPrizeClaim(formValues);
    setSubmitting(false);
  };

  return (
    <div className={styles.backdrop} role="dialog" aria-modal="true" aria-labelledby="claim-modal-title">
      <motion.div
        className={styles.modal}
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.22 }}
      >
        <div className="d-flex align-items-center justify-content-between">
          <h3 id="claim-modal-title" className="h5 fw-bold mb-0 d-inline-flex align-items-center gap-2">
            <Gift size={20} color="#10b981" />
            {formConfig.modalTitle}
          </h3>
          <button type="button" className={styles.closeBtn} onClick={onClose} aria-label="Close modal">
            <X size={18} />
          </button>
        </div>

        {/* Winner Verification Summary (Rule #27) */}
        <div className={styles.verifyBox}>
          <div className="d-flex justify-content-between mb-1">
            <span className="text-secondary">Prize</span>
            <strong className="text-light">{winnerRecord.prizeName}</strong>
          </div>
          <div className="d-flex justify-content-between mb-1">
            <span className="text-secondary">Giveaway</span>
            <span className="text-light">{winnerRecord.giveawayName}</span>
          </div>
          <div className="d-flex justify-content-between mb-1">
            <span className="text-secondary">Winner Status</span>
            <span className="text-success fw-bold">Winner ✓ ({winnerRecord.maskedId})</span>
          </div>
          <div className="d-flex justify-content-between">
            <span className="text-secondary">Claim Deadline</span>
            <span className="text-warning fw-semibold">Within {winnerRecord.claimDeadlineDays} days</span>
          </div>
        </div>

        {/* Render based on Claim State (Rule #32) */}
        {claimStatus === CLAIM_STATUS.NOT_SUBMITTED ? (
          <form onSubmit={handleSubmit} noValidate>
            <p className="text-secondary small mb-3">{formConfig.subtitle}</p>
            <div className="row g-3">
              {formConfig.fields.map((field) => (
                <div key={field.name} className={`col-${field.col}`}>
                  <label htmlFor={`claim-${field.name}`} className={styles.label}>
                    {field.label} {field.required && <span className="text-danger">*</span>}
                  </label>
                  {field.type === 'textarea' ? (
                    <textarea
                      id={`claim-${field.name}`}
                      rows={2}
                      className={styles.input}
                      placeholder={field.placeholder}
                      value={formValues[field.name] || ''}
                      onChange={(e) => handleChange(field.name, e.target.value)}
                      required={field.required}
                    />
                  ) : (
                    <input
                      id={`claim-${field.name}`}
                      type={field.type}
                      className={styles.input}
                      placeholder={field.placeholder}
                      value={formValues[field.name] || ''}
                      onChange={(e) => handleChange(field.name, e.target.value)}
                      required={field.required}
                    />
                  )}
                </div>
              ))}
            </div>

            {errorMsg && <div className="text-danger small mt-2">{errorMsg}</div>}

            <button type="submit" className={styles.submitBtn} disabled={submitting}>
              {submitting ? (
                <>
                  <Loader2 size={17} style={{ animation: 'spinOrbit 1s linear infinite' }} />
                  Submitting Claim...
                </>
              ) : (
                'Submit Claim'
              )}
            </button>
          </form>
        ) : (
          <div className="text-center py-3">
            {claimStatus === CLAIM_STATUS.EXPIRED ? (
              <>
                <AlertCircle size={40} color="#ef4444" className="mb-2" />
                <h4 className="h6 fw-bold text-danger">Claim Window Expired</h4>
                <p className="text-secondary small">
                  The 7-day fulfillment claim window for this prize has passed. Contact VELOOP support if you need assistance.
                </p>
              </>
            ) : claimStatus === CLAIM_STATUS.PROCESSING ? (
              <>
                <Clock size={40} color="#3b82f6" className="mb-2" />
                <h4 className="h6 fw-bold text-info">Prize Verification In Progress</h4>
                <p className="text-secondary small">
                  Our rewards fulfillment team is verifying your submission details. You will be notified once dispatched.
                </p>
              </>
            ) : claimStatus === CLAIM_STATUS.COMPLETED ? (
              <>
                <CheckCircle2 size={40} color="#10b981" className="mb-2" />
                <h4 className="h6 fw-bold text-success">Prize Delivered ✓</h4>
                <p className="text-secondary small">
                  Your reward has been successfully fulfilled and delivered. Enjoy your VELOOP reward!
                </p>
              </>
            ) : (
              <>
                <CheckCircle2 size={40} color="#10b981" className="mb-2" />
                <h4 className="h6 fw-bold text-success">Claim Submitted ✓</h4>
                <p className="text-secondary small">
                  Thank you! Our team will process your prize and notify you with fulfillment updates.
                </p>
              </>
            )}

            <button type="button" className="btn btn-outline-light rounded-pill px-4 mt-2" onClick={onClose}>
              Close
            </button>
          </div>
        )}
      </motion.div>
    </div>
  );
}