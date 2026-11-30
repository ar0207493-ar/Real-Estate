import {gsap} from 'gsap';
import {ScrollTrigger} from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);
const full = 'polygon(0 0, 100% 0, 100% 100%, 0 100%)';
const closed = 'polygon(0 0, 100% 0, 100% 0, 0 0)';
const excluded = 'header,footer,.darna-top-banner-scene,.darna-fast-review-layer,.darna-blog-photo-layer,.darna-avatar-avatar-root';
const legacyStages = '.darna-rewired-list-item,.darna-assymetric-image-split-left-col,.darna-assymetric-image-split-right-col,.darna-feature-card,.darna-latest-posts-item,.darna-features-item,.darna-blog-story,.darna-press-feature,.darna-agent-tile,.darna-careers-card,[data-darna-place-card],.darna-places-overview-grid,.darna-contact-content';

export function initImageMotion({keepVisibleImages = false} = {}) {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const seen = new WeakSet(), records = new Set();
  const initialImages = new WeakSet(document.querySelectorAll('main img'));
  // Start downloading before entry; never keep an unloaded photo clipped shut.
  const preload = new IntersectionObserver(entries => {
    for (const {target, isIntersecting} of entries) {
      if (!isIntersecting) continue;
      preload.unobserve(target);
      target.loading = 'eager';
      const ready = () => {
        if (!target.isConnected || !target.naturalWidth || reduced.matches) return;
        if (target.dataset.darnaImagePlayed) return;
        target.style.setProperty('--darna-image-clip', closed);
        const tween = gsap.to(target, {
          // Isolate the new clip from old React/GSAP inline image styles.
          '--darna-image-clip': full,
          duration: 1.2,
          ease: 'power3.inOut',
          scrollTrigger: {
            trigger: target, start: 'top bottom', once: true,
            onEnter: () => { target.dataset.darnaImagePlayed = 'true'; },
          },
          onComplete: () => target.style.setProperty('--darna-image-clip', full),
        });
        records.add({target, tween});
      };
      if (target.complete && target.naturalWidth) ready();
      else target.addEventListener('load', ready, {once: true});
    }
  }, {rootMargin: '1000px 0px'});

  const scan = () => {
    const legacyTargets = new Set();
    for (const image of document.querySelectorAll('main img')) {
      if (seen.has(image) || image.closest(excluded) || /(?:symbol|logo|icon)/i.test(image.getAttribute('src') || '')) continue;
      seen.add(image);
      legacyTargets.add(image);
      for (let parent = image.parentElement; parent && parent.tagName !== 'MAIN'; parent = parent.parentElement) {
        if (parent.matches(legacyStages)) legacyTargets.add(parent);
      }
      image.classList.add('darna-motion-image');
      image.dataset.darnaMotionImage = 'true';
      const box = image.getBoundingClientRect();
      if (keepVisibleImages && initialImages.has(image) && box.top < innerHeight && box.bottom > 0) {
        image.dataset.darnaImagePlayed = 'true';
      }
      preload.observe(image);
    }
    const legacy = window.gsap;
    if (legacyTargets.size && legacy && legacy !== gsap && typeof legacy.killTweensOf === 'function') {
      legacy.killTweensOf([...legacyTargets]);
    }
    for (const record of records) {
      if (!record.target.isConnected) {
        record.tween.scrollTrigger?.kill();
        record.tween.kill();
        records.delete(record);
      }
    }
  };
  scan();
  let scheduled = false;
  new MutationObserver(() => {
    if (scheduled) return;
    scheduled = true;
    requestAnimationFrame(() => { scheduled = false; scan(); });
  }).observe(document.body, {childList: true, subtree: true});
  reduced.addEventListener('change', () => {
    if (!reduced.matches) return;
    for (const {target, tween} of records) {
      tween.scrollTrigger?.kill();
      tween.kill();
      target.style.setProperty('--darna-image-clip', full);
    }
  });
  addEventListener('load', () => ScrollTrigger.refresh(), {once: true});
}
