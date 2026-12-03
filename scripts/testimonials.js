export function initTestimonials(photoURL,reduced){
 const carousel=document.querySelector('.darna-testimonials-carousel');if(!carousel)return;
 const slides=[...carousel.querySelectorAll('.darna-slider-slide')],preview=document.querySelector('.darna-testimonials-preview'),picture=preview?.querySelector('img');
 const photos=['daylight-living','living-dining','living-sofa','kitchen-light','bedroom-daylight'];
 const controls=document.createElement('nav');controls.className='darna-fast-review-nav';controls.setAttribute('aria-label','Choose a story');
 let current=0,busy=false,pending=null;
 if(picture){picture.className='darna-fast-review-base';picture.removeAttribute('srcset');picture.src=photoURL(photos[0])}
 function show(index){
  slides.forEach((slide,i)=>{slide.classList.toggle('darna-fast-review-current',i===index);slide.setAttribute('aria-hidden',String(i!==index))});
  [...controls.children].forEach((button,i)=>button.setAttribute('aria-current',String(i===index)));
 }
 async function select(index){
  if(busy){pending=index;return}if(index===current)return;busy=true;
  const image=new Image();image.src=photoURL(photos[index]);
  try{await image.decode()}catch{busy=false;return}
  const from=slides[current],to=slides[index],direction=index>current?1:-1;
  const layer=image.cloneNode();layer.alt='';layer.className='darna-fast-review-layer';preview?.append(layer);
  const jobs=[];
  if(!reduced.matches){
   const photo=layer.animate([{transform:`translateX(${direction*100}%)`},{transform:'translateX(0)'}],{duration:650,easing:'cubic-bezier(.65,0,.35,1)'});jobs.push(photo.finished.catch(()=>{}));
   const outgoing=from.animate([{opacity:1,transform:'translateY(0)'},{opacity:0,transform:'translateY(-8px)'}],{duration:220,easing:'ease-in',fill:'forwards'});
   await outgoing.finished.catch(()=>{});show(index);outgoing.cancel();
   const incoming=to.animate([{opacity:0,transform:'translateY(12px)'},{opacity:1,transform:'translateY(0)'}],{duration:420,easing:'cubic-bezier(.2,.7,.2,1)'});jobs.push(incoming.finished.catch(()=>{}));
  }else show(index);
  await Promise.all(jobs);if(picture)picture.src=image.src;layer.remove();current=index;busy=false;
  if(pending!==null){const next=pending;pending=null;select(next)}
 }
 slides.forEach((slide,i)=>{slide.hidden=false;const button=document.createElement('button');button.type='button';button.textContent=i+1;button.setAttribute('aria-label','Show story '+(i+1));button.addEventListener('click',()=>select(i));controls.append(button)});
 show(0);carousel.before(controls);
}
