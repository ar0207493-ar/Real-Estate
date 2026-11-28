export function createDarnaTop(runtime) {
const React = runtime(12115), {useEffect,useLayoutEffect,useRef,useState} = React;
const gsap=runtime(47605).Ay, ScrollTrigger=runtime(55580).u;
if(gsap&&ScrollTrigger)gsap.registerPlugin(ScrollTrigger);
const asset=name=>`/assets/darna-top/${name}`;
function ArrowRight(props){return <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" {...props}><path d="M4 12h16M13 5l7 7-7 7"/></svg>}
function BrandLogo({ footer = false, onClick }) {
  return <a href="/#home" onClick={onClick} className={`darna-logo ${footer ? 'darna-logo-footer' : ''}`} aria-label="Darna home"><svg viewBox="0 0 150 160" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="5"><path d="M15 145V54L71 13l56 41v91H15Z" /><path d="M43 145V83a28 28 0 0 1 56 0v62" className="darna-logo-accent" /><path d="M71 13v28" /><path d="m115 20 10-7 10 7-10 7Z" className="darna-logo-diamond" /></svg><span className="darna-wordmark"><strong>DARNA</strong><i className="darna-logo-divider" aria-hidden="true" /><bdi className="darna-arabic" lang="ar" dir="rtl">دارنا</bdi></span></a>
}
function MenuLabel({ children }) {
  return <span className="menu-label" aria-hidden="true"><span data-label={children}>{children}</span></span>
}
function MotionButton({ children, className = '', type = 'button', ...props }) {
  return <button type={type} className={`motion-button ${className}`} aria-label={children} {...props}><span className="motion-button-content"><span className="motion-button-label"><span data-label={children}>{children}</span></span><ArrowRight className="motion-button-arrow" size={22} strokeWidth={1.5} aria-hidden="true" /></span></button>
}

function DarnaHeader({ directory, request, color = 'light' }) {
  const header = useRef(null), panel = useRef(null), toggle = useRef(null), animation = useRef(null)
  const [open, setOpen] = useState(false)
  useLayoutEffect(() => {
    const media = gsap.matchMedia()
    media.add({ reduced: '(prefers-reduced-motion: reduce)', normal: '(prefers-reduced-motion: no-preference)' }, context => {
      const compact = () => Math.min(850, innerWidth - 24)
      const expanded = () => innerWidth - (innerWidth <= 600 ? 32 : 96)
      gsap.fromTo(header.current, { width: expanded, top: innerWidth <= 600 ? 16 : 28, padding: 0, backgroundColor: color === 'transparent' ? 'rgba(11,19,43,0)' : 'rgba(11,19,43,.85)', borderColor: 'rgba(255,255,255,0)', '--header-blur': '0px', '--header-saturation': '100%', boxShadow: '0 8px 32px rgba(11,19,43,0)', color: '#ffffff', '--menu-fill': '#F3F6F4', '--menu-ink': '#0B132B' }, {
        width: compact, top: 12, padding: () => innerWidth <= 600 ? '10px 12px' : '12px 24px', backgroundColor: 'rgba(11,19,43,.18)', borderColor: 'rgba(255,255,255,.48)', '--header-blur': '14px', '--header-saturation': '135%', boxShadow: '0 8px 32px rgba(11,19,43,.12)', color: '#ffffff', '--menu-fill': '#F3F6F4', '--menu-ink': '#0B132B', ease: 'none',
        scrollTrigger: { start: 45, end: 320, scrub: context.conditions.reduced ? true : .6, invalidateOnRefresh: true },
      })
      animation.current = gsap.timeline({ paused: true }).set(panel.current, { visibility: 'visible' })
      if (context.conditions.reduced) {
        animation.current
          .set(panel.current.querySelectorAll('.navigation-item,.navigation-aside'), { y: 0, yPercent: 0, rotate: 0, opacity: 1 })
          .fromTo(panel.current, { clipPath: 'inset(0 0 0% 0)', opacity: 0 }, { opacity: 1, duration: .22, ease: 'power1.out' })
      } else {
        animation.current
          .fromTo(panel.current, { clipPath: 'inset(0 0 100% 0)', opacity: 1 }, { clipPath: 'inset(0 0 0% 0)', duration: 1, ease: 'power3.inOut' })
          .fromTo(panel.current.querySelectorAll('.navigation-item'), { yPercent: 110, rotate: 3, opacity: 0 }, { yPercent: 0, rotate: 0, opacity: 1, stagger: .06, duration: .75, ease: 'power3.out' }, .32)
          .fromTo(panel.current.querySelector('.navigation-aside'), { y: 25, opacity: 0 }, { y: 0, opacity: 1, duration: .6 }, .5)
      }
      animation.current.eventCallback('onReverseComplete', () => gsap.set(panel.current, { visibility: 'hidden' }))
    })
    return () => media.revert()
  }, [])
  useLayoutEffect(() => {
    if (open) animation.current?.play(); else animation.current?.reverse()
  }, [open])
  useEffect(() => {
    if (!open) return
    const oldOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    document.body.setAttribute('data-darna-lenis-prevent','true')
    const content = [...document.querySelectorAll('.banner,main,footer')]
    content.forEach(el => { el.inert = true })
    const keydown = e => {
      if (e.key === 'Escape') { setOpen(false); toggle.current.focus() }
      if (e.key === 'Tab') {
        const focusable = [header.current.querySelector('a'), toggle.current, ...panel.current.querySelectorAll('a,button')]
        const index = focusable.indexOf(document.activeElement)
        if (e.shiftKey && index <= 0) { e.preventDefault(); focusable.at(-1).focus() }
        else if (!e.shiftKey && (index === focusable.length - 1 || index === -1)) { e.preventDefault(); toggle.current.focus() }
      }
    }
    document.addEventListener('keydown', keydown)
    return () => { document.body.style.overflow = oldOverflow; document.body.removeAttribute('data-darna-lenis-prevent'); content.forEach(el => { el.inert = false }); document.removeEventListener('keydown', keydown) }
  }, [open])
  useEffect(()=>{
    let frame=0;
    const update=()=>{frame=0;const box=header.current.getBoundingClientRect();let light=false;
      if(color==='transparent'||scrollY>45){const under=document.elementsFromPoint(innerWidth/2,box.top+box.height/2).find(el=>!header.current.contains(el)&&!panel.current.contains(el));
        const tone=under?.closest('[data-darna-header-tone]')?.dataset.darnaHeaderTone;
        if(tone)light=tone==='light';
        else if(under&&!under.closest('img,video,[class*="image"],[class*="preview"]')){light=true;for(let node=under;node;node=node.parentElement){const rgba=getComputedStyle(node).backgroundColor.match(/[\d.]+/g)?.map(Number);if(rgba&&rgba.length>=3&&(rgba.length===3||rgba[3]>.8)){light=(rgba[0]*.2126+rgba[1]*.7152+rgba[2]*.0722)>165;break}}}
      }header.current.classList.toggle('darna-top-header-on-paper',light);
    };
    const schedule=()=>{if(!frame)frame=requestAnimationFrame(update)};addEventListener('scroll',schedule,{passive:true});addEventListener('resize',schedule);schedule();
    return()=>{removeEventListener('scroll',schedule);removeEventListener('resize',schedule);cancelAnimationFrame(frame)};
  },[]);
  function close(action) { setOpen(false); toggle.current.focus(); action?.() }
  return <>
    <header ref={header} className={`darna-header ${color !== 'transparent' ? 'interior-header' : ''} ${open ? 'menu-is-open' : ''}`}>
      <BrandLogo onClick={() => setOpen(false)} />
      <button ref={toggle} className="darna-menu-toggle" aria-label={open ? 'Close navigation' : 'Open navigation'} aria-expanded={open} aria-controls="main-nav" onClick={() => setOpen(v => !v)}>
        <span className="darna-menu-label"><MenuLabel>{open ? 'Close' : 'Menu'}</MenuLabel></span>
        <span className="darna-menu-dot" aria-hidden="true"><i /><i /><i /></span>
      </button>
    </header>
    <div ref={panel} data-darna-lenis-prevent="true" className="navigation-panel" role="dialog" aria-modal={open ? 'true' : undefined} aria-label="Site menu" aria-hidden={!open} inert={!open}>
      <nav className="navigation-links" id="main-nav" aria-label="Main navigation">
        <div><a className="navigation-item" href="/" aria-label="Home" onClick={() => close()}><MenuLabel>Home</MenuLabel></a></div>
        <div><a className="navigation-item" href="/search" aria-label="Search" onClick={() => close()}><MenuLabel>Search</MenuLabel></a></div>
        <div><a className="navigation-item" href="/neighborhoods" aria-label="Neighborhoods" onClick={() => close()}><MenuLabel>Neighborhoods</MenuLabel></a></div>
        <div><a className="navigation-item" href="/agents" aria-label="Agents" onClick={() => close()}><MenuLabel>Agents</MenuLabel></a></div>
        <div><a className="navigation-item" href="/join" aria-label="Join" onClick={() => close()}><MenuLabel>Join</MenuLabel></a></div>
        <div><a className="navigation-item" href="/services" aria-label="Services" onClick={() => close()}><MenuLabel>Services</MenuLabel></a></div>
        <div><a className="navigation-item" href="/blog" aria-label="Blog" onClick={() => close()}><MenuLabel>Blog</MenuLabel></a></div>
        <div><a className="navigation-item" href="/about" aria-label="About Us" onClick={() => close()}><MenuLabel>About Us</MenuLabel></a></div>
        <div><a className="navigation-item" href="/contact" aria-label="Contact" onClick={() => close()}><MenuLabel>Contact</MenuLabel></a></div>
        <div><a className="navigation-item" href="/press-and-media" aria-label="Press & Media" onClick={() => close()}><MenuLabel>Press & Media</MenuLabel></a></div>
      </nav>
      <div className="navigation-aside"><span className="eyebrow">DARNA / REAL ESTATE</span><div className="darna-top-legal-links"><a href="/terms-of-service">Terms of Service</a><a href="/privacy-policy">Privacy Policy</a><a href="/disabilities-disclosure">Accommodation Notice</a><a href="/operating-procedure">Operating Procedure</a></div><MotionButton onClick={() => close(request)}>Make an enquiry</MotionButton></div>
    </div>
  </>
}

function useHeadlineLayout(root) {
  useLayoutEffect(() => {
    let active = true
    const banner = root.current.querySelector('.banner'), first = banner.querySelector('.banner-title-first'), second = banner.querySelector('.banner-title-second'), ethos = banner.querySelector('.banner-ethos')
    const canvas = document.createElement('canvas'), context = canvas.getContext('2d')
    const ink = (element, text, index = 0) => {
      const style = getComputedStyle(element)
      context.font = `${style.fontWeight} ${style.fontSize} ${style.fontFamily}`
      const metrics = context.measureText(text)
      const baseline = (parseFloat(style.lineHeight) - metrics.fontBoundingBoxAscent - metrics.fontBoundingBoxDescent) / 2 + metrics.fontBoundingBoxAscent
      const range = document.createRange()
      range.setStart(element.firstChild, index); range.setEnd(element.firstChild, index + text.length)
      const offset = range.getBoundingClientRect().x - element.getBoundingClientRect().x
      return { top: baseline - metrics.actualBoundingBoxAscent, bottom: baseline + metrics.actualBoundingBoxDescent, start: offset - metrics.actualBoundingBoxLeft, end: offset + metrics.actualBoundingBoxRight, size: parseFloat(style.fontSize) }
    }
    const update = () => {
      if (!active) return
      first.style.removeProperty('font-size')
      first.style.removeProperty('left')
      first.style.removeProperty('top')
      second.style.removeProperty('font-size')
      for (const property of ['transform', 'translate', 'rotate', 'scale', 'opacity']) second.style.removeProperty(property)
      for (const property of ['left', 'right', 'top', 'translate']) ethos.style.removeProperty(property)
      const foreground = banner.querySelector('.banner-foreground'), photo = foreground.getBoundingClientRect()
      const polygon = getComputedStyle(foreground).clipPath.slice(8, -1).split(',').map(pair => pair.trim().split(/\s+/).map((value, index) => parseFloat(value) / 100 * (index ? photo.height : photo.width) + (index ? photo.y : photo.x)))
      const title = first.parentElement.getBoundingClientRect()
      if (banner.clientWidth >= 1100) {
        // Fit the pair together: A and L have a real 2px horizontal gap, with
        // staggered baselines. Do not independently pin LIVING to the far edge.
        banner.dataset.headlineLayout = 'connected'
        const composition = Math.min(banner.clientWidth, 2560, banner.clientHeight * 2.5)
        const gutter = (banner.clientWidth - composition) / 2
        const firstLeft = gutter + composition * .022
        const available = composition * (.98 - .022)
        first.style.fontSize = '100px'; second.style.fontSize = '100px'
        const firstRatio = ink(first, 'A', 4).end / 100
        const livingRatio = (ink(second, 'G', 5).end - ink(second, 'L').start) / 100
        const livingSize = Math.min((available - 2) / (firstRatio * 1.16 + livingRatio), banner.clientHeight * .33, composition * .132)
        second.style.fontSize = `${livingSize}px`
        const livingWidth = ink(second, 'G', 5).end - ink(second, 'L').start
        let firstSize = (available - 2 - livingWidth) / firstRatio
        first.style.fontSize = `${firstSize}px`
        // Font hinting can shift a scaled glyph by a few pixels; correct using
        // the final rendered glyphs rather than assuming perfectly linear widths.
        for (let i = 0; i < 3; i++) {
          const error = ink(first, 'A', 4).end + 2 + livingWidth - available
          if (Math.abs(error) < .25) break
          firstSize -= error / firstRatio
          first.style.fontSize = `${firstSize}px`
        }
        first.style.left = `${firstLeft}px`
        const a = ink(first, 'A', 4), l = ink(second, 'L')
        const left = firstLeft + a.end + 2 - l.start
        // Sample the real villa roof at the L's upright. Only the bottom few
        // pixels of its foot go behind the photograph; every letter stays clear.
        const roofAt = x => {
          const crossings = []
          for (let i = 0; i < polygon.length; i++) {
            const [ax, ay] = polygon[i], [bx, by] = polygon[(i + 1) % polygon.length]
            if (ax !== bx && x >= Math.min(ax, bx) && x <= Math.max(ax, bx)) crossings.push(ay + (x - ax) / (bx - ax) * (by - ay))
          }
          return Math.min(...crossings)
        }
        const roof = roofAt(title.x + left + l.start + livingSize * .02)
        // A taller full-screen banner moves the villa down. Follow the roof
        // with DARNA so the established depth remains visible at 100vh.
        const referenceHeight = Math.min(1024, Math.max(760, banner.clientWidth * .4))
        if (banner.clientHeight > referenceHeight + 16) {
          const n = ink(first, 'N', 3)
          const edge = firstSize * .02
          const firstRoof = Math.min(roofAt(title.x + firstLeft + n.end - edge), roofAt(title.x + firstLeft + a.start + edge))
          const firstTop = parseFloat(getComputedStyle(first).top)
          const currentBottom = title.y + firstTop + a.bottom
          const drop = Math.max(0, firstRoof + firstSize * .045 - currentBottom)
          first.style.top = `${firstTop + drop}px`
        }
        const footRoofs = Array.from({ length: 12 }, (_, i) => roofAt(title.x + left + l.start + 3 + (l.end - l.start - 6) * i / 11)).sort((a, b) => a - b)
        const footBottom = Math.max(footRoofs[0] + 3.8, Math.min(roof + livingSize * .03, footRoofs[3] + livingSize * .01))
        second.style.left = `${left}px`
        second.style.top = `${footBottom - l.bottom - title.y}px`
        // User-specified placement for the reference desktop layout.
        if (banner.clientWidth >= 1800 && banner.clientWidth <= 2000) {
          banner.dataset.headlineLayout = 'manual'
          Object.assign(second.style, { left: '1226px', top: '426px', fontSize: '242.46px', transform: 'translate(0px, 0px)', translate: 'none', rotate: 'none', scale: 'none', opacity: '1' })
        }
        const g = ink(second, 'G', 5), bannerBox = banner.getBoundingClientRect()
        const glyphLeft = title.x - bannerBox.x + parseFloat(getComputedStyle(second).left) + g.start
        const glyphTop = title.y - bannerBox.y + parseFloat(getComputedStyle(second).top) + g.top
        const labelLeft = Math.max(16, Math.min(banner.clientWidth - ethos.offsetWidth - 16, glyphLeft + (g.end - g.start - ethos.offsetWidth) / 2))
        const headerBottom = document.querySelector('.darna-header').getBoundingClientRect().bottom - bannerBox.y
        Object.assign(ethos.style, { left: `${labelLeft}px`, right: 'auto', top: `${Math.max(headerBottom + 24, glyphTop - ethos.offsetHeight - 36)}px`, translate: 'none' })
        return
      }
      banner.dataset.headlineLayout = 'stacked'
      const a = ink(first, 'A'), firstTop = parseFloat(getComputedStyle(first).top)
      const l = ink(second, 'L'), top = firstTop + a.bottom + 2 - l.top
      second.style.top = `${top}px`
      if (banner.clientWidth >= 650 && banner.clientHeight <= 600) {
        second.style.left = `${Math.min(banner.clientWidth * .74, banner.clientWidth - second.offsetWidth - banner.clientWidth * .04)}px`
        return
      }
      const left = Math.min(first.offsetLeft + first.offsetWidth - l.size * .6, banner.clientWidth - second.offsetWidth - banner.clientWidth * .05)
      let placement = Math.max(banner.clientWidth * .05, left)
      const inside = (x, y) => {
        let hit = false
        for (let i = 0, j = polygon.length - 1; i < polygon.length; j = i++) {
          const [xi, yi] = polygon[i], [xj, yj] = polygon[j]
          if ((yi > y) !== (yj > y) && x < (xj - xi) * (y - yi) / (yj - yi) + xi) hit = !hit
        }
        return hit
      }
      const obscured = () => {
        const foot = title.y + top + l.bottom - 3
        return inside(title.x + placement + l.start + 3, foot) || inside(title.x + placement + l.end - 3, foot)
      }
      while (placement > banner.clientWidth * .05 && obscured()) placement -= 2
      second.style.left = `${placement}px`
    }
    const observer = new ResizeObserver(update)
    document.fonts.ready.then(() => { if (active) { update(); observer.observe(banner) } })
    return () => { active = false; observer.disconnect() }
  }, [root])
}



function EnquiryButton(){
 const [mounted,setMounted]=useState(false);useEffect(()=>setMounted(true),[]);
 const button=<MotionButton className="banner-explore" data-darna-enquiry-trigger="true">Explore real estate</MotionButton>;
 if(!mounted)return button;
 const Enquiry=runtime(85644).s;
 return <Enquiry page="home" title="Your next move starts here.">{button}</Enquiry>;
}
function Banner(){
 const root=useRef(null);useHeadlineLayout(root);
 useLayoutEffect(()=>{const ctx=gsap.context(()=>{if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
 const lines=root.current.querySelectorAll('.banner-title-line');
 // Reveal the lettering without touching measured roof/glyph placement.
 gsap.fromTo(lines,{clipPath:'inset(100% 0% 0% 0%)'},{clipPath:'inset(0% 0% 0% 0%)',stagger:.16,duration:1.05,ease:'power3.inOut',clearProps:'clipPath'});
 gsap.fromTo(root.current.querySelectorAll('.banner-reveal'),{opacity:0,y:22,clipPath:'inset(100% 0% 0% 0%)'},{opacity:1,y:0,clipPath:'inset(0% 0% 0% 0%)',stagger:.1,duration:.85,delay:.12,ease:'power3.out',clearProps:'clipPath'});
 },root);return()=>ctx.revert()},[]);
 return <div ref={root} className="top-root">
    <section className="banner" id="home" aria-labelledby="hero-title">
      <div className="banner-scene banner-background"><picture><source media="(min-width: 901px)" srcSet={asset('banner-architecture-wide.webp')} /><img src={asset('banner-architecture.webp')} alt="Modern white villa with glass balconies, a landscaped driveway and warmly lit windows at blue hour" fetchPriority="high" /></picture></div>
      <h1 className="banner-title" id="hero-title" aria-label="Darna Living"><span className="banner-title-line banner-title-first" aria-hidden="true">DARNA</span><span className="banner-title-line banner-title-second" aria-hidden="true">LIVING</span></h1>
      <div className="banner-scene banner-foreground" aria-hidden="true"><picture><source media="(min-width: 901px)" srcSet={asset('banner-architecture-wide.webp')} /><img src={asset('banner-architecture.webp')} alt="" /></picture></div>
      <div className="banner-ground-shade" aria-hidden="true" />
      <div className="banner-ethos banner-reveal"><span aria-hidden="true">✳</span><p>Spaces for<br />your next<br />chapter</p></div>
      <div className="banner-pitch banner-reveal"><span className="banner-pitch-label">A place for your next chapter</span><p>Find your space.<br />Make it yours.<br />Begin again.</p><EnquiryButton /></div>
    </section>

 </div>;
}
function Header(props){const directory=()=>location.assign('/search');const request=()=>location.assign('/contact');const about=typeof location!=='undefined'&&(location.pathname.startsWith('/neighborhoods')||location.pathname.startsWith('/blog/')||['/contact','/search','/join','/about','/services','/agents','/press-and-media','/blog'].includes(location.pathname.replace(/\/$/,'')));return <DarnaHeader {...props} {...(about?{color:'transparent'}:{})} directory={directory} request={request}/>}
return {Header,Banner};
}
