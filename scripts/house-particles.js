// Sample the existing local foreground photo only on a fine-pointer interaction.
// The static villa stays intact whenever the effect is idle or unavailable.
export function initHouseParticles(){
 const banner=document.querySelector('#home'),house=banner?.querySelector('.darna-top-banner-foreground'),photo=house?.querySelector('img');
 const reduced=matchMedia('(prefers-reduced-motion:reduce)'),fine=matchMedia('(hover:hover) and (pointer:fine)');
 if(!photo)return;
 let canvas,ctx,pixels,source,width=0,height=0,scale=1,frame=0,mask,previous=0;
 const particles=new Map();
 function reset(){
  cancelAnimationFrame(frame);frame=0;particles.clear();canvas?.remove();canvas=ctx=pixels=source=null;
  house.removeAttribute('data-darna-particles-active');
 }
 function prepare(){
  if(canvas)return true;
  if(!photo.complete||!photo.naturalWidth)return false;
  const rect=house.getBoundingClientRect();scale=Math.min(1,1600/rect.width);width=Math.round(rect.width*scale);height=Math.round(rect.height*scale);
  source=document.createElement('canvas');source.width=width;source.height=height;
  const sample=source.getContext('2d',{willReadFrequently:true});
  sample.drawImage(photo,0,0,width,height);
  try{pixels=sample.getImageData(0,0,width,height).data}catch{source=null;return false}
  const polygon=getComputedStyle(house).clipPath.match(/polygon\((.*)\)/)?.[1];
  mask=new Path2D();
  if(polygon){polygon.split(',').forEach((pair,i)=>{const [x,y]=pair.trim().split(/\s+/).map(parseFloat);mask[i?'lineTo':'moveTo'](x*width/100,y*height/100)});mask.closePath()}
  else mask.rect(0,0,width,height);
  canvas=document.createElement('canvas');canvas.className='darna-house-particles';canvas.width=width;canvas.height=height;canvas.setAttribute('aria-hidden','true');
  Object.assign(canvas.style,{position:'absolute',inset:'0',width:'100%',height:'100%',pointerEvents:'none'});
  house.append(canvas);ctx=canvas.getContext('2d');return true;
 }
 function draw(now){
  frame=0;if(!ctx)return;
  const dt=Math.min(2,(now-previous)/16.667||1);previous=now;
  ctx.clearRect(0,0,width,height);
  const ease=1-Math.pow(.9,dt);
  for(const [key,p]of particles){
   p.x+=(p.originX-p.x)*ease;p.y+=(p.originY-p.y)*ease;
   const distance=Math.hypot(p.x-p.originX,p.y-p.originY);
   if(distance<.25){particles.delete(key);continue}
   ctx.fillStyle=`rgba(11,19,43,${Math.min(.72,distance/30)})`;ctx.fillRect(p.originX-2.5,p.originY-2.5,5,5);
   ctx.fillStyle=p.color;ctx.globalAlpha=Math.min(1,distance/3);ctx.fillRect(p.x-2.3,p.y-2.3,4.6,4.6);ctx.globalAlpha=1;
  }
  house.dataset.darnaParticleCount=String(particles.size);
  if(particles.size)frame=requestAnimationFrame(draw);
  else{ctx.clearRect(0,0,width,height);house.removeAttribute('data-darna-particles-active')}
 }
 banner.addEventListener('pointermove',event=>{
  if(event.pointerType==='touch'||reduced.matches||!fine.matches||document.hidden||!prepare())return;
  const rect=house.getBoundingClientRect(),x=(event.clientX-rect.left)*scale,y=(event.clientY-rect.top)*scale;
  if(!ctx.isPointInPath(mask,x,y))return;
  const radius=80*scale,step=5;
  for(let oy=Math.max(0,Math.floor((y-radius)/step)*step);oy<Math.min(height,y+radius);oy+=step){
   for(let ox=Math.max(0,Math.floor((x-radius)/step)*step);ox<Math.min(width,x+radius);ox+=step){
    const dx=ox-x,dy=oy-y,d=Math.hypot(dx,dy);
    if(d>=radius||!ctx.isPointInPath(mask,ox,oy))continue;
    const key=oy*width+ox,index=(oy*width+ox)*4,force=(1-d/radius)*48*scale;
    let p=particles.get(key);
    if(!p){if(particles.size>=2800)continue;p={originX:ox,originY:oy,x:ox,y:oy,color:`rgb(${pixels[index]},${pixels[index+1]},${pixels[index+2]})`};particles.set(key,p)}
    const angle=d?Math.atan2(dy,dx):0;p.x+=Math.cos(angle)*force;p.y+=Math.sin(angle)*force;
   }
  }
  if(particles.size){house.dataset.darnaParticlesActive='true';if(!frame){previous=performance.now();frame=requestAnimationFrame(draw)}}
 },{passive:true});
 addEventListener('resize',reset,{passive:true});
 document.addEventListener('visibilitychange',()=>{if(document.hidden)reset()});
 new IntersectionObserver(([entry])=>{if(!entry.isIntersecting)reset()}).observe(banner);
 reduced.addEventListener('change',reset);fine.addEventListener('change',reset);
}
