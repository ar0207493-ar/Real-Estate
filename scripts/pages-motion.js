import {initImageMotion} from './image-motion.js';

// Wait for React's photo node, not for unrelated videos or offscreen downloads.
let started = false;
const start = () => {
  if (started) return;
  started = true;
  clearInterval(poll);
  requestAnimationFrame(() => requestAnimationFrame(() => initImageMotion({keepVisibleImages:true})));
};
const ready = () => {
  const image = document.querySelector('main img');
  if (!image || Object.keys(image).some(key=>key.startsWith('__reactFiber$')) || document.readyState === 'complete') start();
};
const poll = setInterval(ready,100);
ready();
addEventListener('load',start,{once:true});
setTimeout(()=>clearInterval(poll),10000);
