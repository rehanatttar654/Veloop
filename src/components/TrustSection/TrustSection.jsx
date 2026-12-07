import React from 'react';
import { ShieldCheck, Lock, CheckCircle2, Award } from 'lucide-react';
import { TRUST_POINTS } from '../../data/giveawayData';
import styles from './TrustSection.module.css';

const ICONS = {
  shield: ShieldCheck,
  lock: Lock,
  check: CheckCircle2,
  award: Award,
};

export default function TrustSection() {
  return (
    <section className={styles.section} aria-label="VELOOP Trust Guarantees">
      <div className="container">
        <div className="row g-3">
          {TRUST_POINTS.map((point) => {
            const Icon = ICONS[point.icon] || ShieldCheck;
            return (
              <div key={point.title} className="col-12 col-sm-6 col-lg-3">
                <div className={styles.card}>
                  <div className={`${styles.iconBox} ${styles[point.accent]}`}>
                    <Icon size={20} />
                  </div>
                  <div>
                    <h3 className="h6 fw-bold mb-1">{point.title}</h3>
                    <p className="text-secondary small mb-0">{point.description}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}