import { useEffect } from "react";

const clamp = (value) => Math.max(0, Math.min(1, value));
const smooth = (value) => value * value * (3 - 2 * value);
const beatMs = 730;
const contactPhase = 0.35;
const stand = 0, liftPaw = 1, tapBall = 2, groomPaw = 3, lickPaw = 4, stretch = 5;
// Each pair holds a complete drawing for a beat, including quiet pauses on all fours.
const idlePoses = [
  [stand, 850], [liftPaw, 150], [groomPaw, 280],
  [lickPaw, 270], [groomPaw, 210], [lickPaw, 310], [groomPaw, 190],
  [liftPaw, 160], [stand, 2700], [stretch, 1400], [stand, 2300],
];
const idleDuration = idlePoses.reduce((sum, [, duration]) => sum + duration, 0);

export function useYarnPlay(sectionRef, paused) {
  useEffect(() => {
    const section = sectionRef.current;
    if (!section || paused) return;
    const svg = section.querySelector(".work-yarn");
    const pick = (selector) => svg.querySelector(selector);
    const course = pick("#rolling-course");
    const strand = pick("#laid-yarn");
    const reveal = pick(".yarn-reveal");
    const liveThread = pick("#live-thread");
    const ball = pick(".yarn-travel");
    const sizeGroup = pick(".yarn-size");
    const spinGroup = pick(".yarn-spin");
    const shadow = pick(".yarn-shadow");
    const kitten = pick(".kitten-travel");
    const frames = pick(".kitten-frames");
    const courseLength = course.getTotalLength();
    const strandLength = strand.getTotalLength();
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let progress = 1 - parseFloat(getComputedStyle(reveal).strokeDashoffset) / 100;
    let target = 0;
    let phase = 0;
    let taps = 0;
    let from = 0;
    let to = 0;
    let lastTime = null;
    let request = 0;
    let idleTimer = 0;
    let idleStart = null;
    let lastScroll = -Infinity;

    function draw(p, pose, nudge, step) {
      const center = course.getPointAtLength(courseLength * p);
      const tip = strand.getPointAtLength(strandLength * p);
      const prev = strand.getPointAtLength(Math.max(0, strandLength * p - 1));
      const size = 1 - 0.26 * p;
      const radius = 24.5 * size;
      const angle = -courseLength * Math.log1p(-0.26 * p) / (24.5 * 0.26);
      const cx = center.x + 1.4 * nudge;
      const cy = center.y + 0.65 * Math.sin(2 * angle) + 1.9 * nudge;
      const joinX = cx - radius * 0.92;
      const joinY = cy - radius * 0.10;
      const slack = Math.min(12, Math.hypot(joinX-tip.x, joinY-tip.y) * 0.42);
      reveal.style.strokeDashoffset = String(100 * (1 - p));
      liveThread.setAttribute("d", `M${tip.x} ${tip.y} C${tip.x+(tip.x-prev.x)*slack} ${tip.y+(tip.y-prev.y)*slack} ${joinX-slack*0.34} ${joinY-slack} ${joinX} ${joinY}`);
      ball.setAttribute("transform", `translate(${cx} ${cy})`);
      sizeGroup.setAttribute("transform", `scale(${size})`);
      spinGroup.setAttribute("transform", `rotate(${angle*180/Math.PI + nudge*9})`);
      shadow.setAttribute("cx", cx);
      shadow.setAttribute("cy", cy + radius * 0.96);
      shadow.setAttribute("rx", radius * 0.79);
      // The outstretched toe is (85,79) in the sprite. Keep it at the near edge
      // on contact, then let the kitten catch up with a small shuffle.
      const catX = Math.max(0, center.x - radius * 0.84 - 85);
      const catY = center.y + radius * 0.38 - 79 - step;
      kitten.setAttribute("transform", `translate(${catX} ${catY})`);
      frames.setAttribute("x", -260 * pose);
    }

    function animate(now) {
      request = 0;
      if (Math.abs(progress - target) < 0.0002 && now - lastScroll >= 520) {
        if (idleStart === null) {
          idleStart = now;
          from = to = progress = target;
          draw(progress, stand, 0, 0);
        }
        let elapsed = (now - idleStart) % idleDuration;
        for (const [pose, duration] of idlePoses) {
          if (elapsed < duration) {
            frames.setAttribute("x", -260 * pose);
            // The thread stays still while the cat grooms. Wake for the next pose or scroll.
            idleTimer = window.setTimeout(() => {
              idleTimer = 0;
              request = requestAnimationFrame(animate);
            }, Math.ceil(duration - elapsed));
            break;
          }
          elapsed -= duration;
        }
        return;
      }
      const dt = lastTime === null ? 0 : Math.min(50, now - lastTime);
      lastTime = now;
      const prevPhase = phase;
      phase = (phase + dt / beatMs) % 1;
      if (phase < prevPhase) from = to = progress;
      if (prevPhase < contactPhase && phase >= contactPhase) {
        taps += 1;
        from = progress;
        // The first touch rocks the yarn in place. Each later push releases
        // a short length, even when a wheel gesture requested a large change.
        to = taps < 2 ? from : Math.min(target, from + 0.165);
      }
      const roll = clamp((phase - contactPhase) / 0.52);
      let step = 0;
      if (target < progress) {
        progress = target + (progress - target) * Math.exp(-dt/70);
        if (progress - target < 0.0003) progress = target;
        from = to = progress;
      } else if (to > from) {
        const end = Math.min(to, target);
        progress = Math.max(progress, from + (end-from)*smooth(roll));
        step = Math.min(7,(end-from)*100) * Math.sin(Math.PI*roll);
      }
      const pose = phase < 0.15 || phase >= 0.83 ? stand :
        phase < contactPhase || phase >= 0.63 ? liftPaw : tapBall;
      const nudge = Math.sin(Math.PI * clamp((phase-contactPhase)/0.37));
      draw(progress, pose, nudge, step);
      request = requestAnimationFrame(animate);
    }

    function sync() {
      const bounds = section.getBoundingClientRect();
      const h = window.innerHeight;
      const anchor = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
      const travel = clamp((anchor - 1 - bounds.top) / Math.max(1, bounds.height-h*0.55));
      const next = travel + 0.14 * Math.sin(Math.PI * travel);
      if (next !== target) {
        lastScroll = performance.now();
        if (idleStart !== null) {
          clearTimeout(idleTimer);
          idleTimer = 0;
          idleStart = lastTime = null;
          phase = 0;
        }
      }
      if (next === 0 && target > 0) taps = 0;
      target = next;
      const viewport = svg.getBoundingClientRect();
      const outside = viewport.top >= h || viewport.bottom <= 0 || bounds.bottom <= h*0.13;
      svg.toggleAttribute("data-outside-work", outside);
      if (outside || reduced.matches || document.hidden) {
        cancelAnimationFrame(request);
        clearTimeout(idleTimer);
        request = idleTimer = 0;
        lastTime = idleStart = null;
        phase = taps = 0;
        from = to = progress = reduced.matches ? 0 : target;
        draw(progress, stand, 0, 0);
      } else if (!request && !idleTimer) {
        request = requestAnimationFrame(animate);
      }
    }

    sync();
    window.addEventListener("scroll", sync, { passive: true });
    window.addEventListener("resize", sync);
    document.addEventListener("visibilitychange", sync);
    reduced.addEventListener("change", sync);
    return () => {
      cancelAnimationFrame(request);
      clearTimeout(idleTimer);
      window.removeEventListener("scroll", sync);
      window.removeEventListener("resize", sync);
      document.removeEventListener("visibilitychange", sync);
      reduced.removeEventListener("change", sync);
    };
  }, [sectionRef, paused]);
}
