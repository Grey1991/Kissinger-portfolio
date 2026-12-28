import { useEffect, useRef, useState } from 'react';
import { CASE_PRESENTATIONS } from '../data/case-study-presentation';
import { RESUME_DOCUMENT } from '../data/resume-document';
import { onChoiceChange, readChoice, saveChoice } from '../lib/analytics-choice';
import { isPortfolioSite, startMeasurement, stopMeasurement } from '../lib/google-tag';

const focused = () => document.visibilityState === 'visible' && document.hasFocus();

export function usePortfolioAnalytics(projectId?: string) {
  const [choice, setChoice] = useState<ReturnType<typeof readChoice>>();
  const visit = useRef<ReturnType<typeof startMeasurement> | null>(null);

  useEffect(() => {
    if (!isPortfolioSite()) return;
    function refresh() {
      const saved = readChoice();
      if (saved !== 'allow') {
        stopMeasurement();
        visit.current = null;
      }
      setChoice(saved);
    }
    refresh();
    return onChoiceChange(refresh);
  }, []);

  useEffect(() => {
    if (choice !== 'allow' || readChoice() !== 'allow') return;
    const active = visit.current ??= startMeasurement();
    function sync() {
      if (focused()) active.resume();
      else active.pause();
    }
    function onClick(event: MouseEvent) {
      if (event.defaultPrevented || !(event.target instanceof Element)) return;
      const link = event.target.closest('a');
      if (!link || link.origin !== location.origin || link.pathname !== RESUME_DOCUMENT.href) return;
      active.resumeClick(link.hasAttribute('download'), RESUME_DOCUMENT.filename);
    }
    window.addEventListener('blur', active.pause);
    window.addEventListener('focus', sync);
    window.addEventListener('pagehide', active.pause);
    window.addEventListener('pageshow', sync);
    document.addEventListener('visibilitychange', sync);
    document.addEventListener('click', onClick);
    return () => {
      window.removeEventListener('blur', active.pause);
      window.removeEventListener('focus', sync);
      window.removeEventListener('pagehide', active.pause);
      window.removeEventListener('pageshow', sync);
      document.removeEventListener('visibilitychange', sync);
      document.removeEventListener('click', onClick);
    };
  }, [choice]);

  useEffect(() => {
    if (choice !== 'allow') return;
    const project = projectId ? { id: projectId, name: CASE_PRESENTATIONS[projectId].name } : null;
    visit.current?.show(project, focused());
  }, [choice, projectId]);

  return {
    needsChoice: choice === 'unset',
    choose: (value: 'allow' | 'decline') => setChoice(saveChoice(value)),
  };
}
