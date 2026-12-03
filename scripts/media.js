export function initMedia() {
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  const visible=new WeakSet();
  const prepare=new IntersectionObserver(entries=>{
    for(const {target:video,isIntersecting} of entries){
      if(!isIntersecting)continue;
      if(video.dataset.poster)video.poster=video.dataset.poster;
      prepare.unobserve(video);
    }
  },{rootMargin:'1000px'});
  const play=new IntersectionObserver(entries=>{
    for(const {target:video,isIntersecting} of entries){
      if(isIntersecting){
        visible.add(video);
        if(!video.getAttribute('src')&&video.dataset.src)video.src=video.dataset.src;
        if(!reduced.matches&&!video.dataset.userPaused){
          video.play().catch(()=>{});
        }
      }else{visible.delete(video);video.pause()}
    }
  },{threshold:.01});
  for(const video of document.querySelectorAll('video[data-src]')){
    video.muted=true;video.playsInline=true;
    video.preload='none';video.removeAttribute('autoplay');
    prepare.observe(video);play.observe(video);
    video.addEventListener('play',()=>{
      if(!video.getAttribute('src')&&video.dataset.src){video.src=video.dataset.src;video.load();video.play().catch(()=>{})}
    });
    if(reduced.matches)video.controls=true;
  }
  document.addEventListener('visibilitychange',()=>{
    for(const video of document.querySelectorAll('video[data-src]')){
      if(document.hidden)video.pause();
      else if(visible.has(video)&&!reduced.matches&&!video.dataset.userPaused)video.play().catch(()=>{});
    }
  });
}
