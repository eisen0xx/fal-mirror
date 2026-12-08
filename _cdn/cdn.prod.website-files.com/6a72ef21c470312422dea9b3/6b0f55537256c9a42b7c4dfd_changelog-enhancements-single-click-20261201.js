(()=>{const s=document.createElement("style");s.id="changelog-interaction-styles";s.textContent="\n[data-cl-filter]:is(:hover,:focus-visible){background-color:var(--cl-page-accent,#f57ec3)!important;color:var(--cl-page-accent-ink,#000)!important;}\n[data-cl-filter]:is(:hover,:focus-visible) *{background-color:transparent!important;color:inherit!important;}\n\n@media(min-width:768px){.cl-root:not(.cl-dialog-root){padding-bottom:360px!important}}\n\n.cl-root :is(.cl-import-body a,.cl-text-link){transition:none!important;}\n.cl-root :is(.cl-import-body a,.cl-text-link):is(:hover,:focus-visible){background-color:var(--cl-page-accent,#f57ec3)!important;color:var(--cl-page-accent-ink,#000)!important;transition:none!important;}\n.cl-root :is(.cl-import-body a,.cl-text-link):is(:hover,:focus-visible) *{color:inherit!important;background-color:transparent!important;transition:none!important;}\n\n\n.cl-preview-date-index{transition:opacity .3s cubic-bezier(.25,.46,.45,.94)!important;}\n.cl-preview-date-index[data-footer-hidden]{opacity:0!important;pointer-events:none!important;}\n@media(prefers-reduced-motion:reduce){.cl-preview-date-index{transition:none!important;}}\n\n\n.cl-root .cl-preview-date-link[aria-current=\"location\"] .cl-date-motion-label{background-color:var(--sage,#e5ece7);color:#000;box-shadow:2px 0 0 var(--sage,#e5ece7),-2px 0 0 var(--sage,#e5ece7);}\n\n\n@media(min-width:1921px){\n.cl-root .cl-hero,.cl-root .cl-updates{width:100%;max-width:1920px!important;margin-inline:auto!important;box-sizing:border-box;}\nhtml body .cl-root .cl-preview-date-index{translate:calc(960px - 50vw) 0;}\n}\n\n\n.cl-root .cl-preview-date-index .cl-date-summary-item::before{background:transparent!important;border-top:1px dashed #9bb5b7;height:0;}\n";document.head.append(s)})();

;
(()=>{
const reduced=matchMedia('(prefers-reduced-motion:reduce)');
const style=document.createElement('style');style.id='changelog-marker-cube';style.textContent=`
.cl-scroll-date-marker{background:transparent!important;perspective:90px;overflow:visible}
.cl-scroll-date-marker.is-ready{transition-duration:850ms;transition-timing-function:cubic-bezier(.22,.8,.3,1)}
.cl-marker-cube{position:absolute;inset:0;transform-style:preserve-3d;transform:translateZ(-7.5px);will-change:transform}
.cl-marker-face{position:absolute;inset:0;background:var(--cl-marker-color,#f57ec3);backface-visibility:hidden}
.cl-marker-face:nth-child(1){transform:translateZ(7.5px)}
.cl-marker-face:nth-child(2){transform:rotateY(180deg) translateZ(7.5px)}
.cl-marker-face:nth-child(3){background:var(--cl-marker-side,#bf5895);transform:rotateY(90deg) translateZ(7.5px)}
.cl-marker-face:nth-child(4){background:var(--cl-marker-side-light,#d86cab);transform:rotateY(-90deg) translateZ(7.5px)}
.cl-marker-face:nth-child(5){background:var(--cl-marker-top,#f9abd8);transform:rotateX(90deg) translateZ(7.5px)}
.cl-marker-face:nth-child(6){background:var(--cl-marker-bottom,#ad4e87);transform:rotateX(-90deg) translateZ(7.5px)}
@media(prefers-reduced-motion:reduce){.cl-marker-cube{will-change:auto}.cl-scroll-date-marker.is-ready{transition:none}}
`;document.head.append(style);
function attach(marker){if(marker.dataset.cubeReady)return;marker.dataset.cubeReady='true';const cube=document.createElement('span');cube.className='cl-marker-cube';for(let i=0;i<6;i++){const face=document.createElement('span');face.className='cl-marker-face';cube.append(face)}marker.append(cube);let date=marker.dataset.activeDate||'',lastY=parseFloat(marker.style.transform.match(/translateY\(([-.\d]+)/)?.[1]||0),animation;
function swivel(){if(reduced.matches)return;const start=getComputedStyle(cube).transform;animation?.cancel();const x=(Math.random()<.5?-1:1)*(35+Math.random()*55),y=(Math.random()<.5?-1:1)*(35+Math.random()*70);animation=cube.animate([{transform:start},{transform:`translateZ(-7.5px) rotateX(${x}deg) rotateY(${y}deg)`,offset:.45},{transform:'translateZ(-7.5px) rotateX(0deg) rotateY(0deg)'}],{duration:850,easing:'cubic-bezier(.22,.8,.3,1)'});}
new MutationObserver(()=>{const next=marker.dataset.activeDate||'';if(next===date)return;const previous=date;date=next;if(next&&previous)swivel()}).observe(marker,{attributes:true,attributeFilter:['data-active-date']});
document.addEventListener('click',e=>{if(e.target.closest('#feed .cl-day-group,.cl-preview-date-link'))swivel()});
let selectionTimer;
document.addEventListener('selectionchange',()=>{clearTimeout(selectionTimer);selectionTimer=setTimeout(()=>{const selection=getSelection(),node=selection?.anchorNode,element=node?.nodeType===1?node:node?.parentElement;if(selection&&!selection.isCollapsed&&element?.closest('#feed .cl-day-group'))swivel()},100)});
reduced.addEventListener('change',()=>{if(reduced.matches)animation?.cancel()});}
function find(){const marker=document.querySelector('.cl-scroll-date-marker');if(!marker)return false;attach(marker);return true}if(!find()){const observer=new MutationObserver(()=>{if(find())observer.disconnect()});observer.observe(document.documentElement,{childList:true,subtree:true})}
})();

;
(() => {
  function init() {
    const index = document.querySelector('.cl-preview-date-index');
    const footer = document.querySelector('.is-footer');
    if (!index || !footer) return;
    let queued = false;
    function update() {
      queued = false;
      const hidden = footer.getBoundingClientRect().top < window.innerHeight;
      index.toggleAttribute('data-footer-hidden', hidden);
      index.inert = hidden;
    }
    function schedule() {
      if (!queued) {
        queued = true;
        requestAnimationFrame(update);
      }
    }
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule, { passive: true });
    new ResizeObserver(schedule).observe(document.body);
    update();
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init, { once: true });
  } else init();
})();

;
(() => {
  function init() {
    const bar = document.querySelector('.cl-preview-categories');
    if (!bar) return;
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    let scrollFrame;
    // Capture before the feed handler stops propagation and restores scroll.
    bar.addEventListener('click', event => {
      const filter = event.target.closest('[data-cl-filter]');
      if (!filter || filter.getAttribute('aria-pressed') === 'true' || matchMedia('(max-width:767px)').matches) return;
      requestAnimationFrame(() => {
        cancelAnimationFrame(scrollFrame);
        const startY = window.scrollY;
        if (reduced.matches) {
          window.scrollTo({ top: 0, behavior: 'instant' });
          return;
        }
        const started = performance.now();
        // Explicit timing makes the slower return consistent across browsers.
        const duration = 750;
        function step(now) {
          const t = Math.min(1, (now - started) / duration);
          window.scrollTo({ top: startY * (1 - t) * (1 - t), behavior: 'instant' });
          if (t < 1) scrollFrame = requestAnimationFrame(step);
        }
        scrollFrame = requestAnimationFrame(step);
      });
    }, { capture: true });
    for (const type of ['wheel', 'touchstart', 'pointerdown', 'keydown']) {
      addEventListener(type, () => cancelAnimationFrame(scrollFrame), { passive: true });
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, {once:true});
  else init();
})();

;
(() => {
  function init() {
    const nav = document.querySelector('.cl-preview-date-index');
    const Audio = window.AudioContext || window.webkitAudioContext;
    if (!nav || !Audio) return;
    let context, noise;
    let active = nav.querySelector('[aria-current="location"]')?.getAttribute('href');
    let scrollByUser = false;
    const scrollKeys = new Set(['ArrowUp', 'ArrowDown', 'PageUp', 'PageDown', 'Home', 'End', ' ']);
    window.addEventListener('wheel', event => {
      if (event.deltaY && !event.ctrlKey) scrollByUser = true;
    }, { passive: true, capture: true });
    window.addEventListener('touchmove', event => {
      if (event.touches.length === 1) scrollByUser = true;
    }, { passive: true, capture: true });
    function unlock() {
      if (!context) {
        context = new Audio({ latencyHint: 'interactive' });
        noise = context.createBuffer(1, Math.ceil(context.sampleRate * .06), context.sampleRate);
        const data = noise.getChannelData(0);
        for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
      }
      if (context.state === 'suspended') context.resume().catch(() => {});
    }
    window.addEventListener('pointerdown', event => {
      if (event.clientX >= document.documentElement.clientWidth || event.button === 1) scrollByUser = true;
      unlock();
    }, { passive: true, capture: true });
    document.addEventListener('keydown', event => {
      unlock();
      if (!scrollKeys.has(event.key) || event.ctrlKey || event.metaKey || event.altKey) return;
      if (event.target.isContentEditable || event.target.closest?.('input, textarea, select')) return;
      if (event.key === ' ' && event.target.closest?.('button, summary, [role="button"]')) return;
      scrollByUser = true;
    }, { capture: true });
    function tick(up) {
      if (!context || document.hidden || nav.inert) return;
      function play() {
        if (context.state !== 'running' || document.hidden || nav.inert) return;
        const now = context.currentTime;
        // Each gesture owns its sources and envelope. New gestures never stop
        // earlier sounds, and the noise source runs to its natural buffer end.
        const source = context.createBufferSource();
        const filter = context.createBiquadFilter();
        const gain = context.createGain();
        source.buffer = noise;
        filter.type = 'lowpass';
        filter.frequency.value = up ? 1100 : 800;
        filter.Q.value = .75;
        gain.gain.setValueAtTime(.0001, now);
        gain.gain.exponentialRampToValueAtTime(up ? .075 : .09, now + .0035);
        gain.gain.exponentialRampToValueAtTime(.0001, now + .055);
        const master = context.createGain();
        master.gain.value = .9;
        master.connect(context.destination);
        source.connect(filter).connect(gain).connect(master);
        const body = context.createOscillator();
        const bodyGain = context.createGain();
        body.type = 'sine';
        body.frequency.setValueAtTime(up ? 125 : 155, now);
        body.frequency.exponentialRampToValueAtTime(up ? 195 : 85, now + .055);
        bodyGain.gain.setValueAtTime(.0001, now);
        bodyGain.gain.exponentialRampToValueAtTime(.038, now + .0035);
        bodyGain.gain.exponentialRampToValueAtTime(.0001, now + .05);
        body.connect(bodyGain).connect(master);
        body.start(now);
        body.stop(now + .06);
        let remaining = 2;
        function finished() { if (--remaining === 0) master.disconnect(); }
        body.onended = () => { body.disconnect(); bodyGain.disconnect(); finished(); };
        source.start(now);
        source.onended = () => { source.disconnect(); filter.disconnect(); gain.disconnect(); finished(); };
      }
      if (context.state === 'running') play();
      else context.resume().then(play).catch(() => {});
    }
    // Capture before filter/date handlers stop propagation or begin scrolling.
    document.addEventListener('click', event => {
      // The date index calls summary.click() to open or close archive months.
      if (!event.isTrusted || event.button > 0) return;
      const target = event.target.closest('.cl-root a, .cl-root button, #feed .cl-day-group, .cl-preview-date-index a, .cl-preview-date-index summary');
      if (!target) return;
      // A click owns the sound for its feed rebuild and automatic scroll.
      scrollByUser = false;
      unlock();
      tick(false);
    }, { capture: true });
    nav.addEventListener('cl-active-date', () => {
      const next = nav.querySelector('[aria-current="location"]')?.getAttribute('href');
      if (next && next !== active) {
        const previous = active;
        active = next;
        if (!scrollByUser || context?.state !== 'running') return;
        const links = [...nav.querySelectorAll('a.cl-preview-date-link')];
        const previousIndex = links.findIndex(link => link.getAttribute('href') === previous);
        const nextIndex = links.findIndex(link => link.getAttribute('href') === next);
        const up = previousIndex >= 0 && nextIndex >= 0 && nextIndex < previousIndex;
        tick(up);
      }
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, { once: true });
  else init();
})();

(()=>{const s=document.createElement("style");s.id="changelog-code-insets";s.textContent="\n.cl-root .cl-code-block{box-sizing:border-box;width:72%;max-width:100%;margin:24px 0 36px 8px;border:1px dashed #9bb5b7;border-radius:0;background:#e5ece7}\n.cl-root .cl-code-block pre,.cl-root .cl-code-block .cl-import-pre{padding:20px 60px 20px 20px!important;border-radius:0!important}\n.cl-root .cl-code-copy{top:18px;right:16px;border-radius:0}\n@media(max-width:991px){.cl-root .cl-code-block{width:100%;margin-left:0}}\n";document.head.append(s)})();

(()=>{const s=document.createElement("style");s.id="changelog-filter-spacing";s.textContent=".cl-root .cl-updates{row-gap:24px!important}.cl-root .cl-search-row,.cl-root .cl-preview-categories,.cl-root #changelog-grid-panel{margin-top:0!important;margin-bottom:0!important}.cl-root .cl-preview-categories{padding-top:0!important;padding-bottom:0!important}.cl-root .cl-search-row .resource-search,.cl-root .cl-search-row .cl-search-field{margin-top:0!important;margin-bottom:0!important}";document.head.append(s)})();
