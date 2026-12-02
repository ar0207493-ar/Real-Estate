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
    const toggle=video.parentElement.querySelector('[data-darna-video-toggle]');
    if(toggle){
      const update=()=>{
        const playing=!video.paused&&!video.ended;
        toggle.setAttribute('aria-label',playing?'Pause property film':'Play property film');
        toggle.querySelector('[data-darna-video-icon]').textContent=playing?'Ⅱ':'▶';
        toggle.querySelector('[data-darna-video-label]').textContent=playing?'Pause film':'Play film';
      };
      toggle.addEventListener('click',()=>{
        if(!video.paused){video.dataset.userPaused='true';video.pause()}
        else{delete video.dataset.userPaused;if(!video.getAttribute('src'))video.src=video.dataset.src;video.play().catch(()=>{})}
      });
      video.addEventListener('play',update);video.addEventListener('pause',update);update();
    }
    prepare.observe(video);play.observe(video);
    video.addEventListener('play',()=>{
      if(!video.getAttribute('src')&&video.dataset.src){video.src=video.dataset.src;video.load();video.play().catch(()=>{})}
    });
    if(reduced.matches&&!toggle)video.controls=true;
  }
  document.addEventListener('visibilitychange',()=>{
    for(const video of document.querySelectorAll('video[data-src]')){
      if(document.hidden)video.pause();
      else if(visible.has(video)&&!reduced.matches&&!video.dataset.userPaused)video.play().catch(()=>{});
    }
  });
}
