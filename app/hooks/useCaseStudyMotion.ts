import { useLayoutEffect, type RefObject } from 'react';

// Animate the reading units, leaving chapter anchors, sticky controls and
// interactive previews at their original positions.
const groups = {
  title: '[data-case-motion="title"], .phase-title, .hub-divider, .case-study-heading, .ux-study > h4, .profile-stage, .profile-finished > h4, .sketch-controls, .workflow-copy',
  copy: '[data-case-motion="copy"], .hub-intro > p, .story-lead, .hub-bridge, .ux-study > p, .hub-device-intro, .hub-comparison figcaption',
  card: `
    [data-case-motion="card"], .case-scope-meta > div, #case-context .space-y-6 > div,
    .research-source, .research-source > button, .persona-row article, .empathy-note,
    .profile-blueprint li, .award-flow li, .award-variants button, .workflow-detail,
    .qa-route strong, .qa-row, .report-strip > div, .case-ending
  `,
  visual: `
    [data-case-motion="visual"], #case-context figure, .research-outcome, .award-handoff, .empathy-centre,
    .journey-stages, .journey-preview, .hub-phase blockquote, .sketch-pages figure,
    .profile-decision, .iteration-row, .edit-layout, .family-contacts, .update-demo,
    .update-prompts, .profile-spread figure, .hub-rule-grid figure, .hub-pair > div,
    #design-system .grid > div, #guides-enablement .grid > div,
    #quality-readiness .story-quality + p + div, .hub-browser
  `,
};

// Target static frames, never the scroll container or the interactive slide itself.
const portfolioGroups = {
  title: `
    .sg-frames > h4, .sg-comparison-title, [data-section-type="image-masonry"] h4, #reflection h3,
    [data-section-type="feature-showcase"] > div > div > h3, [data-section-type="testing-refinement"] h2
  `,
  copy: `
    .hub-chapter > div > p, .case-comparison header p, .case-comparison-caption, .report-note,
    [data-section-type="text-block"] > div > div, #product-users .max-w-4xl > p, #survey .max-w-6xl > p,
    .hub-chapter > div > div > .case-study-heading + p, [data-section-type="context-panel"] > div > div > p,
    [data-section-type="joining-journey"] > div > .flex, [data-section-type="flow-images"] .space-y-3 > div:first-child
  `,
  card: `
    .sg-ownership-list > button, .sg-shortcuts-demo, .sg-rules li, .sg-responsive-notes li,
    .report-outcomes article, .trading-roles, #reflection .group, .case-roadmap-step, #product-users .grid > div,
    .bp-row, .goal-card, .pattern-card__content, .device-walkthrough-tabs,
    [data-section-type="hud-ribbon"] > div > .relative, [data-section-type="console-nav"] > div > .grid > div,
    [data-section-type="requirements-list"] .space-y-0 > .group, [data-section-type="context-panel"] .grid .group,
    [data-section-type="needs-list"] > div > .flex > .group, [data-section-type="next-steps"] > div > div > .grid > div,
    [data-section-type="testing-refinement"] > div > .grid > .flex:first-child > button,
    :is([data-section-type="flip-cards"], [data-section-type="bento-cards"],
      [data-section-type="spotlight-grid"], [data-section-type="stats-grid"],
      [data-section-type="feature-list"], [data-section-type="needs-list"],
      [data-section-type="next-steps"], [data-section-type="problem-goal"],
      [data-section-type="requirements-list"], [data-section-type="safety-rails"],
      [data-section-type="feature-showcase"], [data-section-type="before-after-slider"]) > div > .grid > div
  `,
  visual: `
    .sg-development figure, .sg-exception, .case-comparison-grid figure, .hub-chapter:not(#case-context) figure,
    .device-walkthrough-player, .break-inside-avoid, [data-section-type="dual-image"] > .grid > div,
    [data-section-type="image"] > div > :is(div,button), [data-section-type="video"] > div > div,
    [data-section-type="flow-images"] .space-y-3 > div:last-child, [data-section-type="chat-interview"] > div > .max-w-3xl,
    [data-section-type="incident-scenario"] > div > .relative, .case-product-preview,
    [data-section-type="scrollytelling"] > div > .flex-col > div,
    [data-section-type="testing-refinement"] > div > .grid > .relative,
    [data-section-type="gallery"] .columns-2 > button, #survey .grid > button, #lowfi-carousel > div > .flex, [data-section-type="before-after-slider"] > div > .relative,
    [data-section-type="flow-images"] .grid > div, [data-section-type="hotspot-doc"] > div > .relative
  `,
};

const surfGuardGroups = {
  title: '.sg-released > h5, .sg-record h4, .sg-responsive-notes h4',
  copy: `
    .sg-overview > div > p, .sg-ownership-team, .sg-menu-links, .sg-frames > p,
    .sg-record > div:first-child p, .sg-route, .sg-responsive-notes > p,
    #qa-support .case-study-heading + p
  `,
  card: '.sg-priority-tabs > button, .sg-released > div, .sg-checklist li',
  visual: '#case-context > blockquote, .sg-menu-detail',
};

export function useCaseStudyMotion(ref: RefObject<HTMLElement | null>, projectId: string | null) {
  useLayoutEffect(() => {
    const root = ref.current;
    if (!projectId || !root || !window.IntersectionObserver) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const effects = new Map<HTMLElement, string>();
    let previousTop = root.scrollTop;
    let scrollingUp = false;
    const trackDirection = () => {
      const top = root.scrollTop;
      if (top !== previousTop) scrollingUp = top < previousTop;
      previousTop = top;
    };
    root.addEventListener('scroll', trackDirection, { passive: true });

    // Let the leading edge enter the viewport before starting the motion.
    // The observed elements keep their full layout size, even when pending.
    const compact = window.matchMedia('(max-width:760px)').matches;
    const inset = compact ? 16 : 52;
    const observer = new IntersectionObserver(entries => {
      const visible = entries.filter(entry => entry.isIntersecting)
        .sort((a, b) => {
          const dy = a.boundingClientRect.top - b.boundingClientRect.top;
          return Math.abs(dy) < 4 ? a.boundingClientRect.left - b.boundingClientRect.left : dy;
        });
      const readingEdge = root.clientHeight * .25;
      let rowTop = -Infinity;
      let column = 0;
      for (const entry of visible) {
        const element = entry.target as HTMLElement;
        observer.unobserve(element);
        reset.observe(element);
        const { top } = entry.boundingClientRect;
        // After a large scroll, position alone cannot tell which edge was crossed.
        const fromAbove = scrollingUp;
        // On a chapter jump or a fast fling, keep material already being read still.
        const pastEdge = fromAbove
          ? compact && entry.boundingClientRect.bottom > root.clientHeight - readingEdge
          : top < readingEdge;
        if (element === opening || pastEdge || element.matches(':focus-within')) {
          delete element.dataset.slsEnter;
          continue;
        }
        if (fromAbove) element.style.setProperty('--sls-direction', '-1');
        column = Math.abs(top - rowTop) < 12 ? column + 1 : 0;
        rowTop = top;
        if (column) element.style.setProperty('--sls-delay', Math.min(column, 3) * 110 + 'ms');
        element.dataset.slsEnter = effects.get(element);
      }
    }, { root, rootMargin: `-${inset}px 0px` });

    // Re-arm as soon as the unit clears the viewport. The entry inset alone
    // provides a buffer, so a short reversal can still replay the animation.
    const reset = new IntersectionObserver((entries, watcher) => {
      for (const entry of entries) {
        if (entry.isIntersecting) continue;
        const element = entry.target as HTMLElement;
        watcher.unobserve(element);
        element.style.removeProperty('--sls-delay');
        element.style.removeProperty('--sls-direction');
        element.dataset.slsEnter = 'pending';
        observer.observe(element);
      }
    }, { root });
    const opening = root.querySelector<HTMLElement>('.sls-opening-stage');
    if (opening) reset.observe(opening);

    // The mobile layout uses display:contents on the research cards.
    // Animate their buttons there, and the whole card on wider screens.
    const selectors = Object.entries(groups);
    if (projectId !== 'slshub') selectors.push(...Object.entries(portfolioGroups));
    if (projectId === 'surfguard') selectors.push(...Object.entries(surfGuardGroups));
    for (const [effect, selector] of selectors) {
      root.querySelectorAll<HTMLElement>(selector).forEach(element => {
        if (element.matches(compact ? '.research-source' : '.research-source > button')) return;
        if (projectId !== 'slshub' && element.parentElement?.closest('[data-sls-enter]')) return;
        effects.set(element, effect);
        element.dataset.slsEnter = 'pending';
        observer.observe(element);
      });
    }
    return () => {
      root.removeEventListener('scroll', trackDirection);
      observer.disconnect();
      reset.disconnect();
      if (opening) delete opening.dataset.slsEnter;
      for (const element of effects.keys()) {
        delete element.dataset.slsEnter;
        element.style.removeProperty('--sls-delay');
        element.style.removeProperty('--sls-direction');
      }
    };
  }, [ref, projectId]);
}
