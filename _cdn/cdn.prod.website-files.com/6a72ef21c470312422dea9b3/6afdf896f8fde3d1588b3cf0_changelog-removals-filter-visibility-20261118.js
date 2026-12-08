(()=>{
const style=document.createElement('style');style.id='changelog-removals-rail-layout';style.textContent=`
@media(min-width:992px){
.cl-root #changelog-grid-panel{grid-column:3/13!important}
.cl-root #changelog-grid-panel .cl-feed-layout{display:grid!important;grid-template-columns:minmax(0,7fr) minmax(0,2fr)!important;column-gap:calc((100vw - 32px)/12)!important;row-gap:0!important;align-items:start!important}
.cl-root .cl-feed-column{grid-column:1!important;grid-row:1!important;min-width:0!important}
.cl-root .cl-preview-date-index{grid-column:1/-1;grid-row:1;margin-left:calc(-20% - 16px + clamp(0px,calc(50vw - 920px),80px))!important}
.cl-root .cl-day-group{grid-template-columns:repeat(7,minmax(0,1fr))!important}
.cl-root .cl-day-heading{grid-column:1/8!important}
.cl-root .cl-day-entries{grid-column:2/8!important;padding-right:24px!important}
.cl-root .cl-removal-rail{display:block!important;grid-column:2!important;grid-row:1!important;position:sticky!important;top:108px!important;padding-top:0!important;margin-top:-30px!important;min-width:0;background:transparent}
}
.cl-root #removals-panel{border:0!important;border-radius:0!important;background:transparent!important;max-height:none!important;box-shadow:none!important;min-width:0}
.cl-root #removals-panel .cl-panel-heading{padding:0 0 14px!important;align-items:start}
.cl-root #removals-panel .cl-panel-heading h2{font:400 12px/1.3 'Hal Timezone Mono',monospace!important;text-transform:uppercase;letter-spacing:0!important;margin:0!important;background:#ffff00;color:#000;width:fit-content}
.cl-root #removals-panel .cl-panel-tabs,.cl-root #removals-panel .cl-removed-search,.cl-root #removals-panel .cl-panel-footer,.cl-root .cl-removal-rail .cl-drawer-close{display:none!important}
.cl-root #removals-panel .cl-panel-scroll{padding:0!important;overflow:visible!important;background:#fff}
.cl-root #removals-panel .cl-schedule-item{position:relative;padding:12px 10px!important;border:0!important;background:#fff;transition:background-color 140ms ease}
.cl-root #removals-panel .cl-rail-divider{position:absolute;inset:auto 0 0;display:block;width:100%;height:1px;pointer-events:none}
.cl-root #removals-panel .cl-rail-divider-top{top:0;bottom:auto;display:none}
.cl-root #removals-panel .cl-schedule-item:only-child>.cl-rail-divider-top{display:block}
.cl-root #removals-panel .cl-schedule-item:last-child:not(:only-child)>.cl-rail-divider{display:none}
.cl-root #removals-panel .cl-schedule-item:hover{background:#e5ece7}
.cl-root #removals-panel .cl-schedule-date{font:12px/1.3 'Hal Timezone Mono',monospace!important;color:#000;justify-content:flex-start;gap:10px;flex-wrap:wrap}
.cl-root #removals-panel .cl-days-pill{padding:0!important;background:#ffff00!important;color:#000!important;border-radius:0!important;font:inherit!important;white-space:nowrap}
.cl-root #removals-panel .cl-schedule-item h3{font:400 22px/1.15 'Focal Web',Arial,sans-serif!important;margin:8px 0 6px!important;letter-spacing:0}
.cl-root #removals-panel .cl-no-replacement{color:#9bb5b7!important;font:12px/1.4 'Hal Timezone Mono',monospace!important}
.cl-root #removals-panel .cl-schedule-empty{padding:12px 10px!important;font:13px/1.4 'Hal Timezone Mono',monospace!important}
.cl-inline-removals{display:grid;grid-template-rows:0fr;transition:grid-template-rows 320ms cubic-bezier(.22,1,.36,1)}
.cl-inline-removals[data-open]{grid-template-rows:1fr}
.cl-inline-removals>div{min-height:0;overflow:hidden}
@media(max-width:991px){.cl-root .cl-removal-rail{display:none!important}.cl-root #changelog-grid-panel .cl-feed-layout{display:block!important}.cl-root .cl-removal-trigger{display:flex!important;padding:10px 0!important;margin:0!important;border:0;background:transparent;font:12px/1.3 'Hal Timezone Mono',monospace!important;min-height:44px;justify-content:flex-start;gap:8px}.cl-root .cl-removal-trigger::after{content:'+';margin-left:auto;font:18px/1 'Hal Timezone Mono',monospace}.cl-root .cl-removal-trigger[aria-expanded=true]::after{content:'−'}.cl-root .cl-removal-trigger>.cl-icon,.cl-root .cl-removal-trigger>.cl-next-removal{display:none!important}.cl-root .cl-inline-removals{margin-bottom:14px}.cl-root .cl-inline-removals .cl-panel-heading{display:none!important}.cl-root .cl-inline-removals .cl-schedule-item:nth-child(n+6){display:none!important}}
.cl-root[data-cl-has-removals="false"] .cl-removal-rail,.cl-root[data-cl-has-removals="false"] .cl-removal-trigger,.cl-root[data-cl-has-removals="false"] .cl-inline-removals{display:none!important}
@media(min-width:992px){.cl-root[data-cl-has-removals="false"] #changelog-grid-panel{grid-column:3/12!important}.cl-root[data-cl-has-removals="false"] #changelog-grid-panel .cl-feed-layout{display:block!important}.cl-root[data-cl-has-removals="false"] .cl-day-group{grid-template-columns:repeat(9,minmax(0,1fr))!important}.cl-root[data-cl-has-removals="false"] .cl-day-heading{grid-column:1/10!important}.cl-root[data-cl-has-removals="false"] .cl-day-entries{grid-column:2/9!important}.cl-root[data-cl-has-removals="false"] .cl-preview-date-index{margin-left:calc(-22.222222% - 16px + clamp(0px,calc(50vw - 920px),80px))!important}}
@media(prefers-reduced-motion:reduce){.cl-inline-removals{transition:none}}
`;document.head.append(style);
function init(){const panel=document.querySelector('#removals-panel'),results=document.querySelector('#schedule-results');if(!panel||!results)return;
const divider='<svg class="dashed-line-bottom cl-rail-divider" xmlns="http://www.w3.org/2000/svg" width="100%" height="1" viewBox="0 0 405 1" fill="none" preserveAspectRatio="none" aria-hidden="true"><line x1="0" y1="0.5" x2="405" y2="0.5" stroke="currentColor" stroke-linecap="round" stroke-dasharray="1 7" vector-effect="non-scaling-stroke"/></svg>';
const emptyObserver=new MutationObserver(insetEmpty);
function insetEmpty(){emptyObserver.disconnect();try{document.querySelector('.cl-root')?.setAttribute('data-cl-has-removals',String(['all','deprecations','action required'].includes(document.querySelector('[data-cl-filter][aria-pressed="true"]')?.dataset.clFilter)&&!!results.querySelector('.cl-schedule-date time')));const empty=results.querySelector(':scope>.cl-schedule-empty');if(empty){const row=document.createElement('section');row.className='cl-schedule-item';empty.before(row);row.append(empty);empty.className='cl-import-body'}results.querySelectorAll(':scope>.cl-schedule-item').forEach(row=>{if(!row.querySelector(':scope>.cl-rail-divider:not(.cl-rail-divider-top)'))row.insertAdjacentHTML('beforeend',divider);if(!row.querySelector(':scope>.cl-rail-divider-top')){row.insertAdjacentHTML('afterbegin',divider);row.firstElementChild.classList.add('cl-rail-divider-top')}})}finally{emptyObserver.observe(results,{childList:true})}}
insetEmpty();
const trigger=document.querySelector('.cl-removal-trigger'),rail=document.querySelector('.cl-removal-rail');
if(trigger&&rail){
 const drawer=document.createElement('div'),inner=document.createElement('div');drawer.className='cl-inline-removals';drawer.id='cl-inline-removals';drawer.append(inner);trigger.after(drawer);
 const mobile=matchMedia('(max-width:991px)');let expanded=false;
 function sync(){if(mobile.matches){inner.append(panel);trigger.setAttribute('aria-controls',drawer.id);trigger.setAttribute('aria-expanded',String(expanded));drawer.toggleAttribute('data-open',expanded);inner.inert=!expanded;drawer.hidden=false}else{rail.append(panel);drawer.hidden=true;inner.inert=false;trigger.removeAttribute('aria-expanded');trigger.setAttribute('aria-controls','removals-dialog')}}
 trigger.addEventListener('click',e=>{if(!mobile.matches)return;e.preventDefault();e.stopImmediatePropagation();expanded=!expanded;sync()},true);
 mobile.addEventListener('change',sync);sync();
}
}if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();
