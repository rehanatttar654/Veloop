import React, { useState } from 'react';
import { ChevronDown, ChevronUp, HelpCircle } from 'lucide-react';
import { GIVEAWAY_FAQS } from '../../data/giveawayData';
import styles from './AccordionSection.module.css';

export default function FAQ() {
  const [openIdx, setOpenIdx] = useState(0);

  return (
    <div className={styles.panel}>
      <h2 className="h5 fw-bold mb-1 d-inline-flex align-items-center gap-2">
        <HelpCircle size={19} color="#f59e0b" />
        Frequently Asked Questions
      </h2>
      <p className="text-secondary small mb-3">
        Quick answers about entries, winner selection, and prize claims.
      </p>

      <div>
        {GIVEAWAY_FAQS.map((faq, idx) => {
          const isOpen = openIdx === idx;
          return (
            <div key={faq.q} className={styles.item}>
              <button
                type="button"
                className={styles.trigger}
                aria-expanded={isOpen}
                onClick={() => setOpenIdx(isOpen ? -1 : idx)}
              >
                <span>{faq.q}</span>
                {isOpen ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
              </button>
              {isOpen && <div className={styles.answer}>{faq.a}</div>}
            </div>
          );
        })}
      </div>
    </div>
  );
}