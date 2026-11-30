const media=__DARNA_FAST_MEDIA__,photoURL=key=>media[key]||"/assets/photography/"+key+".jpg";
// Small progressive enhancement layer for the statically rendered homepage.
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)],reduced=matchMedia('(prefers-reduced-motion: reduce)'),header=$('.darna-top-header'),menu=$('.darna-top-navigation-panel'),toggle=$('.darna-top-menu-toggle');
let lastFocus;
function openMenu(open){if(!menu)return;menu.inert=!open;menu.setAttribute('aria-hidden',String(!open));menu.setAttribute('aria-modal',String(open));toggle.setAttribute('aria-expanded',String(open));toggle.setAttribute('aria-label',open?'Close menu':'Open menu');const label=$('.darna-top-menu-label [data-label]',toggle);if(label){label.textContent=open?'Close':'Menu';label.dataset.label=label.textContent}menu.classList.toggle('darna-fast-menu-open',open);header.classList.toggle('darna-fast-menu-open',open);document.body.style.overflow=open?'hidden':'';$$('body>main,body>footer').forEach(e=>e.inert=open);if(open){lastFocus=document.activeElement;$('.darna-top-navigation-item',menu)?.focus()}else lastFocus?.focus()}
toggle?.addEventListener('click',()=>openMenu(menu.inert));menu?.addEventListener('click',e=>{if(e.target.closest('a'))openMenu(false);if(e.target.closest('button'))location.assign('/contact')});document.addEventListener('keydown',e=>{if(menu.inert)return;if(e.key==='Escape')openMenu(false);if(e.key==='Tab'){const focusables=$$('a,button',menu).concat(toggle),first=focusables[0],last=focusables.at(-1);if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus()}else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus()}}});
let frame=0;function updateHeader(){frame=0;const compact=scrollY>45;header.classList.toggle('darna-fast-compact',compact);if(!compact){header.classList.remove('darna-fast-ink');return}if(!menu.inert)return;const r=header.getBoundingClientRect(),points=document.elementsFromPoint(innerWidth/2,r.bottom+12);let dark=false;for(const e of points){if(e===header||header.contains(e)||menu.contains(e))continue;const section=e.closest('section,footer');if(section){dark=section.matches('#home,.darna-features-root,.darna-services-root,.darna-end,.darna-outro-root');break}}header.classList.toggle('darna-fast-ink',!dark)}addEventListener('scroll',()=>{if(!frame)frame=requestAnimationFrame(updateHeader)},{passive:true});addEventListener('resize',updateHeader,{passive:true});updateHeader();
// Content stays visible without JavaScript; only entering items are animated.
const observer=new IntersectionObserver(entries=>{for(const {target,isIntersecting} of entries){if(!isIntersecting||reduced.matches)continue;target.getAnimations().forEach(a=>a.cancel());target.animate([{opacity:.25,transform:'translateY(20px)'},{opacity:1,transform:'none'}],{duration:560,easing:'cubic-bezier(.2,.7,.2,1)'});const image=$('img',target);if(image)image.animate([{transform:'scale(1.045)'},{transform:'scale(1)'}],{duration:800,easing:'ease-out'})}},{threshold:.04});$$('.darna-rewired-list-item,.darna-assymetric-image-split-left-col,.darna-assymetric-image-split-right-col,.darna-feature-card,.darna-latest-posts-item,.darna-features-item').forEach(e=>observer.observe(e));
$$('video').forEach(video=>{const source=video.dataset.src;if(source){const watch=new IntersectionObserver(entries=>{if(entries.some(e=>e.isIntersecting)){if(video.dataset.poster)video.poster=video.dataset.poster;video.src=source;video.load();if(!reduced.matches)video.play().catch(()=>{});watch.disconnect()}},{rootMargin:'300px'});watch.observe(video)}document.addEventListener('visibilitychange',()=>{if(document.hidden)video.pause();else if(!reduced.matches&&video.readyState>=2&&video.getBoundingClientRect().bottom>0)video.play().catch(()=>{})})});
const carousel=$('.darna-testimonials-carousel');if(carousel){const slides=$$('.darna-slider-slide',carousel),preview=$('.darna-testimonials-preview'),photos=['daylight-living','living-dining','living-sofa','kitchen-light','bedroom-daylight'],controls=document.createElement('nav');controls.className='darna-fast-review-nav';controls.setAttribute('aria-label','Choose a story');let current=0,busy=false,pending=null;const picture=preview?.querySelector('img');if(preview&&picture){picture.className='darna-fast-review-base';picture.removeAttribute('srcset');picture.src=photoURL('daylight-living')}function select(index){if(index===current&&!busy)return;if(busy){pending=index;return}const direction=index>current?1:-1;busy=true;const image=new Image();image.onload=()=>{const layer=image.cloneNode();layer.className='darna-fast-review-layer';layer.alt='';if(preview)preview.append(layer);const animation=!reduced.matches?layer.animate([{transform:`translateX(${direction*100}%)`},{transform:'translateX(0)'}],{duration:650,easing:'cubic-bezier(.65,0,.35,1)'}):null;slides.forEach((s,i)=>{s.hidden=false;s.classList.toggle('darna-fast-review-current',i===index);s.setAttribute('aria-hidden',String(i!==index));if(i===index&&!reduced.matches)s.animate([{opacity:.2,transform:'translateY(10px)'},{opacity:1,transform:'none'}],{duration:420,easing:'ease-out'})});$$('button',controls).forEach((b,i)=>b.setAttribute('aria-current',i===index?'true':'false'));const finish=()=>{if(picture)picture.src=image.src;layer.remove();current=index;busy=false;if(pending!==null){const next=pending;pending=null;select(next)}};if(animation)animation.finished.then(finish,finish);else finish()};image.onerror=()=>{busy=false};image.src=photoURL(photos[index])}slides.forEach((slide,i)=>{slide.hidden=false;slide.classList.toggle('darna-fast-review-current',i===0);slide.setAttribute('aria-hidden',String(i!==0));const button=document.createElement('button');button.type='button';button.textContent=i+1;button.setAttribute('aria-label','Show story '+(i+1));button.setAttribute('aria-current',i===0?'true':'false');button.addEventListener('click',()=>select(i));controls.append(button)});carousel.before(controls)}
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b||header.contains(b)||menu.contains(b)||b.closest('.darna-fast-review-nav,form,dialog'))return;let destination='/contact';if(b.closest('.darna-latest-posts-item')){const row=b.closest('.darna-latest-posts-item');destination=row.dataset.article||'/blog'}else if(b.closest('.darna-features-root'))destination='/services';else if(b.closest('.darna-for-agents-wrapper'))destination='/join';else if(b.closest('.darna-services-item')){const text=b.textContent;destination=text.endsWith('Buy')?'/search':text.endsWith('Rent')?'/search?type=rent':'/contact'}else if(/Start Your Search|Explore real estate/.test(b.textContent))destination='/search';location.assign(destination)});
document.addEventListener('submit',e=>{if(!e.target.closest('.darna-end'))return;e.preventDefault();let dialog=$('#darna-fast-newsletter');if(!dialog){dialog=document.createElement('dialog');dialog.id='darna-fast-newsletter';dialog.className='darna-fast-notice';dialog.innerHTML='<button type="button" aria-label="Close message">×</button><h2>Thank you for your interest.</h2><p>Email delivery is not connected in this preview. No subscription has been sent.</p>';document.body.append(dialog);$('button',dialog).onclick=()=>dialog.close()}dialog.showModal()});

const servicePhotos=new IntersectionObserver(entries=>{for(const entry of entries)if(entry.isIntersecting){const img=entry.target.querySelector(".darna-services-item-bg img");if(img)img.loading="eager";servicePhotos.unobserve(entry.target)}},{rootMargin:"300px"});$$(".darna-services-item").forEach(e=>servicePhotos.observe(e));

const whyText = document.querySelector('.darna-why-us-text');
if (whyText) {
  let words;
  // Split offscreen copy only when it enters, keeping initial font/layout work small.
  const reveal = new IntersectionObserver(entries => {
    if (reduced.matches) return;
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      if (!words) {
        words = [];
        const walker = document.createTreeWalker(whyText, NodeFilter.SHOW_TEXT), nodes = [];
        while (walker.nextNode()) nodes.push(walker.currentNode);
        for (const node of nodes) {
          const fragment = document.createDocumentFragment();
          for (const part of node.textContent.split(/(\s+)/)) {
            if (!part) continue;
            if (/^\s+$/.test(part)) fragment.append(document.createTextNode(part));
            else {
              const span = document.createElement('span');
              span.className = 'darna-fast-word';
              span.textContent = part;
              words.push(span);
              fragment.append(span);
            }
          }
          node.replaceWith(fragment);
        }
      }
      words.forEach((word, i) => word.animate(
        [{opacity: .15, transform: 'translateY(14px)'}, {opacity: 1, transform: 'none'}],
        {duration: 500, delay: Math.min(i * 14, 260), easing: 'ease-out'}
      ));
    }
  }, {threshold: .05});
  reveal.observe(whyText);
}
