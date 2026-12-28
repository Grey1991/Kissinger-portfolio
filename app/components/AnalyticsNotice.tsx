import styles from '../styles/analytics.module.css';

type Props = { choose: (choice: 'allow' | 'decline') => void };

export function AnalyticsNotice({ choose }: Props) {
  return (
    <aside aria-label="Analytics cookies" className={styles.notice}>
      <p>
        May I use Google Analytics cookies to understand which projects people read?{' '}
        <a href="/privacy">Privacy</a>
      </p>
      <div className={styles.buttons}>
        <button type="button" onClick={() => choose('decline')}>Decline</button>
        <button type="button" onClick={() => choose('allow')}>Allow</button>
      </div>
    </aside>
  );
}
