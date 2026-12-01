import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger);

export function initMotionEngine(): () => void {
  const osReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const storageKey = 'ff-motion-paused';
  const progressBar = document.getElementById('scroll-progress-bar');
  const motionToggleBtn = document.getElementById('motion-toggle-btn');

  const isMotionPaused = () => localStorage.getItem(storageKey) === 'true';

  const syncPausedAttribute = (paused: boolean) => {
    document.documentElement.dataset.motionPaused = String(paused);
    if (motionToggleBtn) {
      motionToggleBtn.textContent = paused ? 'Resume Motion' : 'Pause Motion';
      motionToggleBtn.setAttribute('aria-pressed', String(paused));
    }
  };
  syncPausedAttribute(isMotionPaused());

  // 1. Lenis Smooth Scrolling (natural speed, zero scroll-jacking)
  let lenis: Lenis | null = null;
  let tick: ((time: number) => void) | null = null;

  if (!osReducedMotion && !isMotionPaused()) {
    lenis = new Lenis({
      lerp: 0.14,
      smoothWheel: true,
      syncTouch: false,
      wheelMultiplier: 1.0,
    });

    lenis.on('scroll', ScrollTrigger.update);

    tick = (time: number) => {
      lenis?.raf(time * 1000);
    };
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
  }

  // Smooth anchor jumps via Lenis (or native smooth fallback)
  const anchorLinks = document.querySelectorAll<HTMLAnchorElement>('a[href^="#"]');
  const handleAnchorClick = (event: Event) => {
    const link = event.currentTarget as HTMLAnchorElement;
    const targetId = link.getAttribute('href');
    if (!targetId || targetId === '#') return;
    if (targetId === '#top') {
      event.preventDefault();
      if (lenis) lenis.scrollTo(0, { duration: 0.85 });
      else window.scrollTo({ top: 0, behavior: isMotionPaused() ? 'auto' : 'smooth' });
      return;
    }
    const targetEl = document.querySelector<HTMLElement>(targetId);
    if (targetEl) {
      event.preventDefault();
      if (lenis) lenis.scrollTo(targetEl, { offset: -72, duration: 0.9 });
      else targetEl.scrollIntoView({ behavior: isMotionPaused() ? 'auto' : 'smooth' });
    }
  };
  anchorLinks.forEach((link) => link.addEventListener('click', handleAnchorClick));

  // 2. Slim 2px Top Scroll Progress Bar
  if (progressBar) {
    ScrollTrigger.create({
      start: 0,
      end: 'max',
      onUpdate: (self) => {
        gsap.set(progressBar, { scaleX: self.progress });
      },
    });
  }

  // 3. Staggered Hero Entrance
  if (!isMotionPaused()) {
    const heroItems = gsap.utils.toArray<HTMLElement>('[data-hero-reveal]');
    if (heroItems.length > 0) {
      gsap.from(heroItems, {
        y: osReducedMotion ? 12 : 22,
        opacity: 0,
        duration: osReducedMotion ? 0.5 : 0.72,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });
    }

    // 4. ScrollTrigger Staggered Section Reveals
    const revealGroups = gsap.utils.toArray<HTMLElement>('[data-reveal-group]');
    revealGroups.forEach((group) => {
      const items = group.querySelectorAll<HTMLElement>('[data-reveal-item]');
      if (items.length === 0) return;

      gsap.from(items, {
        y: osReducedMotion ? 14 : 26,
        opacity: 0,
        duration: osReducedMotion ? 0.5 : 0.68,
        stagger: 0.09,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: group,
          start: 'top 86%',
          once: true,
        },
      });
    });
  }

  // 5. Scroll-Velocity Kinetic Marquee
  const marqueeTrack = document.getElementById('kinetic-marquee-track');
  let marqueeTween: gsap.core.Tween | null = null;
  let velocityDecayTween: gsap.core.Tween | null = null;

  if (marqueeTrack) {
    marqueeTrack.classList.remove('marquee-css-fallback');
    marqueeTween = gsap.to(marqueeTrack, {
      xPercent: -50,
      repeat: -1,
      duration: 32,
      ease: 'none',
      paused: isMotionPaused(),
    });

    ScrollTrigger.create({
      start: 0,
      end: 'max',
      onUpdate: (self) => {
        if (!marqueeTween || isMotionPaused()) return;
        const vel = self.getVelocity();
        const boost = gsap.utils.clamp(-3.2, 3.2, vel / 420);
        const targetScale = boost < 0 ? Math.min(-1, boost - 1) : Math.max(1, boost + 1);

        velocityDecayTween?.kill();
        marqueeTween.timeScale(targetScale);
        velocityDecayTween = gsap.to(marqueeTween, {
          timeScale: 1,
          duration: 0.9,
          ease: 'power2.out',
          overwrite: true,
        });
      },
    });
  }

  // 6. Cursor Spotlight Coordinates (Bento Cards & Dark Studio Cards)
  const canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  const pointerCleanupFns: Array<() => void> = [];

  if (canHover) {
    const spotlightTargets = document.querySelectorAll<HTMLElement>(
      '[data-bento-card], [data-spotlight-card]'
    );
    spotlightTargets.forEach((card) => {
      const onMove = (event: PointerEvent) => {
        const rect = card.getBoundingClientRect();
        card.style.setProperty('--mouse-x', `${event.clientX - rect.left}px`);
        card.style.setProperty('--mouse-y', `${event.clientY - rect.top}px`);
      };
      card.addEventListener('pointermove', onMove, { passive: true });
      pointerCleanupFns.push(() => card.removeEventListener('pointermove', onMove));
    });
  }

  // 7. Explicit User Motion Toggle (Pause Motion / Resume Motion)
  const handleToggleMotion = () => {
    const nextPaused = !isMotionPaused();
    localStorage.setItem(storageKey, String(nextPaused));
    syncPausedAttribute(nextPaused);

    if (marqueeTween) {
      if (nextPaused) marqueeTween.pause();
      else marqueeTween.resume();
    }

    if (nextPaused && lenis) {
      lenis.stop();
    } else if (!nextPaused && lenis) {
      lenis.start();
    }

    window.dispatchEvent(new CustomEvent('ff:motion-toggle', { detail: { paused: nextPaused } }));
  };
  motionToggleBtn?.addEventListener('click', handleToggleMotion);

  return () => {
    anchorLinks.forEach((link) => link.removeEventListener('click', handleAnchorClick));
    pointerCleanupFns.forEach((fn) => fn());
    motionToggleBtn?.removeEventListener('click', handleToggleMotion);
    marqueeTween?.kill();
    velocityDecayTween?.kill();
    ScrollTrigger.getAll().forEach((st) => st.kill());
    if (tick) gsap.ticker.remove(tick);
    lenis?.destroy();
  };
}
