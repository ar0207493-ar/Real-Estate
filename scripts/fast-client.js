import React from 'react';
import {hydrateRoot} from 'react-dom/client';
import {gsap} from 'gsap';
import {ScrollTrigger} from 'gsap/ScrollTrigger';
import {createDarnaTop} from 'darna:factory/brand-top';
import {initImageMotion} from './image-motion.js';
import {initMedia} from './media.js';
import {initSectionMotion} from './section-motion.js';
gsap.registerPlugin(ScrollTrigger);
export const runtime=id=>id===12115?React:id===47605?{Ay:gsap}:id===55580?{u:ScrollTrigger}:{};
const {Header}=createDarnaTop(runtime);
export function boot(components){
  const roots=JSON.parse(document.getElementById('darna-page-data').textContent);
  let waiting=1+roots.length;
  function Ready({children}){
    React.useLayoutEffect(()=>{if(--waiting===0)requestAnimationFrame(()=>{
      // Remove the obsolete photo entrances before the replacement is armed.
      const images=[...document.querySelectorAll('main img')].filter(e=>!e.classList.contains('darna-blog-photo-layer'));
      gsap.killTweensOf(images);
      initImageMotion({keepVisibleImages:true});initSectionMotion();ScrollTrigger.refresh();
    })},[]);
    return children;
  }
  const options={onRecoverableError:error=>console.error('Darna hydration:',error.message)};
  hydrateRoot(document.getElementById('darna-navigation'),React.createElement(Ready,null,React.createElement(Header,{color:'transparent'})),options);
  for(const {id,name,props}of roots)hydrateRoot(document.getElementById(id),React.createElement(Ready,null,React.createElement(components[name],props)),options);
  initMedia();initPassiveControls();
}
function initPassiveControls(){
  for(const slider of document.querySelectorAll('main .darna-progress-slider-progress-slider')){
    const viewport=slider.querySelector('.darna-slider'),track=slider.querySelector('.darna-slider-wrapper');
    if(!viewport||!track)continue;
    viewport.classList.add('darna-native-carousel');track.style.transform='none';
    const buttons=[...slider.querySelectorAll('button')].filter(button=>button.textContent.trim()==='');
    const slides=[...track.querySelectorAll('.darna-slider-slide')],counter=slider.querySelector('.darna-slider-counter-value'),total=slider.querySelector('.darna-slider-counter-total');
    if(total)total.textContent=String(slides.length).padStart(2,'0');
    const update=()=>{if(buttons[0])buttons[0].disabled=viewport.scrollLeft<=1;if(buttons[1])buttons[1].disabled=viewport.scrollLeft+viewport.clientWidth>=viewport.scrollWidth-2;if(counter){const nearest=slides.reduce((best,slide,index)=>Math.abs(slide.offsetLeft-slides[0].offsetLeft-viewport.scrollLeft)<best.distance?{index,distance:Math.abs(slide.offsetLeft-slides[0].offsetLeft-viewport.scrollLeft)}:best,{index:0,distance:Infinity});counter.textContent=String(nearest.index+1).padStart(2,'0')}};
    buttons.forEach((button,i)=>{button.setAttribute('aria-label',i===0?'Previous team members':'Next team members');button.onclick=()=>viewport.scrollBy({left:(i===0?-1:1)*viewport.clientWidth*.8,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'instant':'smooth'})});
    viewport.addEventListener('scroll',update,{passive:true});update();
  }
  for(const root of document.querySelectorAll('.darna-stories-wrapper')){
    const buttons=[...root.querySelectorAll('.darna-stories-pagination-item')],stories=[...root.querySelectorAll('.darna-stories-story')];
    buttons.forEach((button,index)=>{button.onclick=()=>{
      stories.forEach((story,i)=>{story.classList.toggle('darna-stories-active',i===index);story.setAttribute('aria-hidden',String(i!==index))});
      buttons.forEach((b,i)=>{b.classList.toggle('darna-stories-active',i===index);b.setAttribute('aria-current',String(i===index))});
    }});
  }
  document.addEventListener('click',event=>{
    const button=event.target.closest('main button[aria-haspopup="dialog"]');
    if(button&&!button.closest('[data-darna-root]')&&!document.getElementById(button.getAttribute('aria-controls')))location.assign('/contact');
  });
  document.addEventListener('submit',event=>{
    if(!event.target.closest('footer'))return;event.preventDefault();
    let dialog=document.getElementById('darna-newsletter-notice');
    if(!dialog){dialog=document.createElement('dialog');dialog.id='darna-newsletter-notice';dialog.className='darna-delivery-notice';dialog.innerHTML='<button type="button" aria-label="Close message">×</button><h2>Thank you for your interest.</h2><p>Email delivery is not connected in this preview. No subscription has been sent.</p>';document.body.append(dialog);dialog.querySelector('button').onclick=()=>dialog.close()}
    dialog.showModal();
  });
}
