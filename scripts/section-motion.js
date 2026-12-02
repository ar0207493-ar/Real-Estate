import {gsap} from 'gsap';
import {SplitText} from 'gsap/SplitText';

gsap.registerPlugin(SplitText);
const copy='main h2,main h3,.darna-why-us-text,.darna-rewired-list-item>span,.darna-about-page-banner-description,.darna-hero-description-2,.darna-agents-introduction p,.darna-places-intro>p';

export function initSectionMotion(){
 const reduced=matchMedia('(prefers-reduced-motion: reduce)'),active=new Set();
 if(reduced.matches)return;
 const observer=new IntersectionObserver(entries=>{
  for(const {target,isIntersecting} of entries){
   if(!isIntersecting)continue;
   observer.unobserve(target);
   if(target.dataset.darnaTextPlayed)continue;
   target.dataset.darnaTextPlayed='true';
   if(reduced.matches)continue;
   const split=SplitText.create(target,{type:'words',tag:'span',wordsClass:'darna-motion-word',smartWrap:false,aria:'auto'});
   let record;
   const finish=()=>{split.revert();active.delete(record)};
   const tween=gsap.fromTo(split.words,{y:22,opacity:.12},{y:0,opacity:1,duration:.65,ease:'power3.out',stagger:{amount:Math.min(.22,split.words.length*.025)},onComplete:finish});
   record={tween,finish};active.add(record);
   const row=target.closest('.darna-rewired-list-item');
   if(row){
    const rule=document.createElement('span');rule.className='darna-motion-rule';rule.setAttribute('aria-hidden','true');row.append(rule);
    gsap.fromTo(rule,{scaleX:0},{scaleX:1,duration:.7,ease:'power3.out'});
    gsap.to(row,{'--darna-step-color':'#33a1e0',duration:.5});
   }
  }
 },{threshold:.01});
 for(const target of document.querySelectorAll(copy)){
  if(target.closest('header,footer,dialog,[hidden],[aria-hidden="true"]')||target.closest('.darna-top-banner-title')||!target.textContent.trim())continue;
  observer.observe(target);
 }
 const finish=()=>{for(const record of [...active]){record.tween.kill();record.finish()}};
 addEventListener('resize',finish,{passive:true});
 reduced.addEventListener('change',event=>{if(event.matches){finish();observer.disconnect()}});
}
