import {gsap} from 'gsap';
import {SplitText} from 'gsap/SplitText';

gsap.registerPlugin(SplitText);
let active;
matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change', event => {
  if (event.matches) resetBannerHeading();
});
export function resetBannerHeading() {
  if (!active) return;
  active.tween?.kill();
  active.split.revert();
  for (const {line, width, height} of active.lines) {
    line.style.width = width;
    line.style.height = height;
  }
  active = null;
}

export function animateBannerHeading(title) {
  if (!title || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  resetBannerHeading();
  // Capture the authored kerned glyph positions before wrapping characters.
  const lines = [...title.querySelectorAll('.darna-top-banner-title-line')].map(line => {
    const box = line.getBoundingClientRect(), node = line.firstChild, positions = [];
    for (let i = 0; i < line.textContent.length; i++) {
      const range = document.createRange();
      range.setStart(node, i); range.setEnd(node, i + 1);
      positions.push(range.getBoundingClientRect().left - box.left);
    }
    const record = {line, positions, width: line.style.width, height: line.style.height};
    line.style.width = box.width + 'px';
    line.style.height = box.height + 'px';
    return record;
  });
  const split = SplitText.create(lines.map(x => x.line), {type: 'chars', tag: 'span', charsClass: 'darna-banner-char', smartWrap: false, aria: 'none'});
  for (const {line, positions} of lines) {
    [...line.querySelectorAll('.darna-banner-char')].forEach((char, i) => {
      Object.assign(char.style, {position: 'absolute', left: positions[i] + 'px', top: '0', lineHeight: 'inherit'});
    });
  }
  active = {split, lines};
  active.tween = gsap.from(split.chars, {
    opacity: 0, y: 30,
    duration: 0.5, stagger: 0.03,
    ease: 'back.out(1.7)',
    onComplete: resetBannerHeading,
  });
}
