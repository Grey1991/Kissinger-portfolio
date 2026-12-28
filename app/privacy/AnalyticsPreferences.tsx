'use client';

import { useEffect, useState } from 'react';
import { onChoiceChange, readChoice, saveChoice } from '../lib/analytics-choice';
import styles from '../styles/analytics.module.css';

const messages = {
  excluded: 'This browser is excluded from analytics, even when you change networks.',
  allow: 'Analytics is allowed in this browser.',
  decline: 'Analytics is off in this browser.',
  unset: 'Analytics is off. You haven’t made a choice yet.',
  unavailable: 'This browser could not save a preference. Allow site storage and try again.',
};

export function AnalyticsPreferences() {
  const [choice, setChoice] = useState<ReturnType<typeof readChoice>>();
  useEffect(() => {
    function refresh() {
      if (location.hash === '#exclude') {
        const saved = saveChoice('excluded');
        if (saved === 'excluded') history.replaceState(history.state, '', location.pathname);
        setChoice(saved);
      } else {
        setChoice(readChoice());
      }
    }
    refresh();
    window.addEventListener('hashchange', refresh);
    const unsubscribe = onChoiceChange(refresh);
    return () => {
      window.removeEventListener('hashchange', refresh);
      unsubscribe();
    };
  }, []);

  return (
    <section aria-label="Analytics preference">
      <p role="status">{choice ? messages[choice] : 'Checking this browser…'}</p>
      {choice && choice !== 'unavailable' && (
        <div className={styles.buttons}>
          {(choice === 'allow' || choice === 'unset') &&
            <button type="button" onClick={() => setChoice(saveChoice('decline'))}>Turn off analytics</button>}
          {choice !== 'allow' &&
            <button type="button" onClick={() => setChoice(saveChoice('allow'))}>Allow analytics</button>}
        </div>
      )}
    </section>
  );
}
