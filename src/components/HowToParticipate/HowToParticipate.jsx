import React from 'react';
import { Rocket, UserCheck, Target, Ticket, Trophy, FileText, ArrowRight } from 'lucide-react';
import { HOW_TO_PARTICIPATE_STEPS } from '../../data/giveawayData';
import styles from './HowToParticipate.module.css';

const STEP_ICONS = {
  user: UserCheck,
  target: Target,
  ticket: Ticket,
  trophy: Trophy,
};

export default function HowToParticipate() {
  return (
    <aside id="how-to-participate" className={styles.panel}>
      <div>
        <h2 className={styles.heading}>
          <Rocket size={20} color="#a78bfa" />
          How to Participate?
        </h2>
        <p className="text-secondary small mb-0">
          Follow these 4 simple steps to earn entries and join giveaways.
        </p>
      </div>

      <div className={styles.timeline}>
        {HOW_TO_PARTICIPATE_STEPS.map((step) => {
          const Icon = STEP_ICONS[step.icon] || Ticket;
          return (
            <div key={step.number} className={styles.step}>
              <div className={`${styles.iconCircle} ${styles[step.accent]}`}>
                <Icon size={18} />
              </div>
              <div>
                <span className={styles.stepNum}>STEP {step.number}</span>
                <h3 className={styles.stepTitle}>{step.title}</h3>
                <p className={styles.stepDesc}>{step.description}</p>
              </div>
            </div>
          );
        })}
      </div>

      <a href="#rules-faq" className={styles.rulesBtn}>
        <FileText size={15} />
        View Rules &amp; Guidelines
        <ArrowRight size={14} />
      </a>
    </aside>
  );
}