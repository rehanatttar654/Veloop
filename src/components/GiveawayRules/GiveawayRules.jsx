import React, { useState } from 'react';
import { ChevronDown, ChevronUp, FileText } from 'lucide-react';
import { GIVEAWAY_RULES } from '../../data/giveawayData';
import styles from '../FAQ/AccordionSection.module.css';

export default function GiveawayRules() {
  const [openIdx, setOpenIdx] = useState(0);

  return (
    <div className={styles.panel}>
      <h2 className="h5 fw-bold mb-1 d-inline-flex align-items-center gap-2">
        <FileText size={19} color="#a78bfa" />
        Giveaway Rules &amp; Guidelines
      </h2>
      <p className="text-secondary small mb-3">
        Please review all participation guidelines carefully before joining.
      </p>

      <div>
        {GIVEAWAY_RULES.map((rule, idx) => {
          const isOpen = openIdx === idx;
          return (
            <div key={rule.title} className={styles.item}>
              <button
                type="button"
                className={styles.trigger}
                aria-expanded={isOpen}
                onClick={() => setOpenIdx(isOpen ? -1 : idx)}
              >
                <span>{rule.title}</span>
                {isOpen ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
              </button>
              {isOpen && <div className={styles.answer}>{rule.content}</div>}
            </div>
          );
        })}
      </div>
    </div>
  );
}