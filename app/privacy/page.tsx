import type { Metadata } from 'next';
import Link from 'next/link';
import { AnalyticsPreferences } from './AnalyticsPreferences';
import styles from '../styles/analytics.module.css';

export const metadata: Metadata = {
  title: 'Privacy | Kissinger Hu',
  description: 'Choose whether this browser shares portfolio usage with Google Analytics.',
};

export default function PrivacyPage() {
  return (
    <main className={styles.privacy}>
      <div>
        <Link href="/">← Back to the portfolio</Link>
        <h1>Privacy</h1>
        <AnalyticsPreferences />
        <h2>What I measure</h2>
        <p>
          With your permission, I use Google Analytics 4 to count visitors, see which
          projects they read and measure time spent in the foreground. I count clicks
          to view or download my résumé separately.
        </p>
        <p>
          Google receives page and interaction details, the referring site, and browser
          and device information. Cookies help distinguish visits. Google uses the IP
          address to estimate location. I don’t use this data for advertising.
        </p>
        <h2>Your choice</h2>
        <p>
          Analytics stays off until you allow it. You can change your choice here at any time.
          It’s saved in this browser’s local storage and resets if you clear site data.
          Turning analytics off removes the Google Analytics cookies for this site.
        </p>
        <p>
          <a href="https://policies.google.com/technologies/partner-sites">How Google uses this data</a>
          {' · '}<a href="mailto:huweina98@gmail.com">Contact me</a>
        </p>
      </div>
    </main>
  );
}
