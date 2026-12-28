const preference = 'kh:analytics';
export type AnalyticsChoice = 'allow' | 'decline' | 'excluded';
type Preference = AnalyticsChoice | 'unset' | 'unavailable';

export function readChoice(): Preference {
  try {
    const saved = window.localStorage.getItem(preference);
    if (saved === 'excluded' || saved === 'allow' || saved === 'decline') return saved;
    return 'unset';
  } catch {
    return 'unavailable';
  }
}

function clearAnalyticsCookies() {
  const host = window.location.hostname;
  for (const item of document.cookie.split(';')) {
    const name = item.trim().split('=')[0];
    if (!/^_ga(?:_[a-zA-Z0-9]+)?$/.test(name)) continue;
    for (const domain of ['', '; Domain=' + host, '; Domain=' + host.replace(/^www\./, '')]) {
      document.cookie = name + '=; Max-Age=0; Path=/' + domain;
    }
  }
}

export function saveChoice(choice: AnalyticsChoice): Preference {
  try {
    window.localStorage.setItem(preference, choice);
    if (choice !== 'allow') clearAnalyticsCookies();
  } catch {
    return 'unavailable';
  }
  return readChoice();
}

export function onChoiceChange(update: () => void) {
  const sync = (event: StorageEvent) => {
    if (event.key === preference || event.key === null) update();
  };
  window.addEventListener('storage', sync);
  window.addEventListener('pageshow', update);
  return () => {
    window.removeEventListener('storage', sync);
    window.removeEventListener('pageshow', update);
  };
}
