;!function(){try { var e="undefined"!=typeof globalThis?globalThis:"undefined"!=typeof global?global:"undefined"!=typeof window?window:"undefined"!=typeof self?self:{},n=(new e.Error).stack;n&&((e._debugIds|| (e._debugIds={}))[n]="d1020b73-22fc-e728-9d28-b090223ce599")}catch(e){}}();
(()=>{"use strict";(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,272058,a=>{var b=a.i(115658),c=a.i(244236),d=a.i(373713),e=a.i(940754),f=a.i(788685),f=f,g=a.i(239460),h=a.i(462411),i=a.i(330923),j=a.i(462075),k=a.i(954861);let l=[12,15,20,24,30,60],m=["1:1","4:3","3:4","16:9","9:16"],n=/^#[0-9a-f]{6}$/i,o=["__proto__","prototype","constructor"];function p(a){return"object"==typeof a&&null!==a&&!Array.isArray(a)}function q(a){return"object"==typeof a&&null!==a&&!Array.isArray(a)}function r(a){let b=Number(a);return l.find(a=>a===b)??60}let s=(a,c,d)=>b.z.number().finite().catch(a).transform(a=>Math.min(d,Math.max(c,a))),t=(a,b=80)=>c.z.unknown().transform(c=>"string"==typeof c&&c.trim()?c.trim().slice(0,b):a),u=a=>c.z.unknown().transform(b=>{let c=(Array.isArray(b)?[...new Set(b)]:[]).flatMap(b=>a.filter(a=>a===b));return c.length?c:[...a]}),v=a=>d.z.record(c.z.unknown()).catch({}).pipe(e.z.object(a)),w=c.z.unknown().transform((a,b)=>{try{let c=function a(b,c=0){if(c>24)throw Error("Preset settings are nested too deeply.");if(null===b||"string"==typeof b||"boolean"==typeof b||"number"==typeof b&&Number.isFinite(b))return b;if(Array.isArray(b))return b.map(b=>a(b,c+1));if(q(b))return Object.fromEntries(Object.entries(b).filter(([a])=>!o.includes(a)).map(([b,d])=>[b,a(d,c+1)]));throw Error("Preset settings must contain JSON values only.")}(a),d=p(c)?c.P:void 0;if(p(c)&&p(d))return{...c,P:d};b.addIssue({code:"custom",message:"A world needs preset settings."})}catch(a){b.addIssue({code:"custom",message:String(a)})}return f.NEVER}),x=e.z.object({name:t("Palette"),background:g.z.string().regex(n),colors:h.z.array(g.z.string().regex(n)).min(1).max(4)}),y=c.z.unknown().transform(a=>{let b=new Set,c=[];for(let d of Array.isArray(a)?a:[]){if(q(d)&&!0===d.original){b.has("original")||c.push({kind:"original"}),b.add("original");continue}let a=x.safeParse(d);if(!a.success)continue;let e=a.data.background.toLowerCase(),f=a.data.colors.map(a=>a.toLowerCase()),g=JSON.stringify([e,f]);b.has(g)||(b.add(g),c.push({kind:"custom",name:a.data.name,background:e,colors:f}))}return c.slice(0,128)}),z=e.z.object({path:g.z.string().max(120).regex(/^\w+(?:\.\w+)+$/).refine(a=>!a.split(".").some(a=>[...o,"output"].includes(a))),from:b.z.number().finite(),to:b.z.number().finite(),drag:i.z.boolean().optional()}),A=e.z.object({duration:s(6,.5,120),mode:j.z.enum(["pingpong","loop","once"]).catch("pingpong"),easing:j.z.enum(["linear","smooth"]).catch("smooth"),units:j.z.enum(["value","percent"]).catch("percent"),exportEnabled:i.z.boolean().catch(!0),enabled:i.z.boolean().catch(!1),progress:s(0,0,1)}),B=c.z.unknown().transform(a=>{if(!q(a))return null;let b=new Set;return{tracks:(Array.isArray(a.tracks)?a.tracks:[]).flatMap(a=>{let c=z.safeParse(a);if(!c.success||b.has(c.data.path))return[];b.add(c.data.path);let{path:d,from:e,to:f,drag:g}=c.data;return[{path:d,from:e,to:f,...!0===g?{drag:g}:{}}]}).slice(0,8),...A.parse(a)}}),C=v({aspects:u(m),sizes:u(["small","medium","large"]),fit:j.z.enum(["contain","cover"]).catch("contain"),crop:j.z.enum(["full","random-2","random-3"]).catch("full"),zoom:s(2,1,4)}),D=v({feed:i.z.boolean().catch(!1),ticker:i.z.boolean().catch(!1)}),E=e.z.object({id:g.z.string().regex(/^[a-zA-Z0-9_-]{1,100}$/),worldId:j.z.enum(["orb","graticule","portal","rings","pulse","graph","orb7","spirograph","blend"]),name:t("Untitled world"),presentation:j.z.enum(["saved","transparent","solid"]).catch("saved"),feedBackground:j.z.enum(["inherit","transparent","solid"]).catch("inherit"),feedLayer:j.z.enum(["auto","above","below"]).catch("auto"),sliderAnimation:B,feedRandomAnimation:i.z.boolean().catch(!1),showOnce:D,feedUnclipped:i.z.boolean().catch(!1),feedBorder:i.z.boolean().catch(!1),feedBorderRandom:i.z.boolean().catch(!1),randomView:D,preferredPalettes:v({feed:y,ticker:y}),enabled:i.z.boolean().catch(!0),weight:s(1,0,100),settings:w,viewport:v({width:s(1200,1,7680),height:s(1200,1,7680)}),desktop:C,mobile:C}),F=v({items:h.z.array(c.z.unknown()).catch([]),fps:c.z.unknown().transform(r),speed:s(30,0,150),direction:j.z.enum(["left","right"]).catch("left"),pauseOnHover:i.z.boolean().catch(!0),animateWorlds:i.z.boolean().catch(!0),background:g.z.string().regex(n).catch("transparent"),desktop:v({height:s(280,80,600),gap:s(24,0,160)}),mobile:v({height:s(160,80,400),gap:s(16,0,80)})}),G=e.z.object({entryId:g.z.string(),scale:s(1,.5,2),aspect:j.z.enum(m).catch("1:1")}),H=e.z.object({type:k.z.literal("w0rlds-modular-singular"),version:k.z.literal(1),entries:h.z.array(E).max(200),feedOpening:v({startHigher:i.z.boolean().catch(!1),foreground:i.z.boolean().catch(!1)}),feedFps:c.z.unknown().transform(r),ticker:F}).superRefine((a,b)=>{let c=a.entries.map(a=>a.id);new Set(c).size!==c.length&&b.addIssue({code:"custom",message:"Duplicate entry ids."})}).transform(({ticker:a,...b})=>{let c=new Set(b.entries.map(a=>a.id)),d=a.items.flatMap(a=>{let b=G.safeParse(a);return b.success&&c.has(b.data.entryId)?(c.delete(b.data.entryId),[b.data]):[]}).slice(0,40);return{...b,ticker:{...a,items:d}}});function I(a,b){return"feed"===b&&"inherit"!==a.feedBackground?a.feedBackground:a.presentation}a.s(["F",0,p,"T",0,function(a){return H.parse(a)},"i",0,I,"u",0,function(a,b){let c=I(a,b);if("saved"!==c)return"transparent"===c;let{P:d,customPalette:e}=a.settings;return!!(d.backgroundTransparent||"transparent"===d.backgroundMode||p(e)&&e.transparent)},"w",0,["graticule","rings","graph"]],272058)},122507,a=>{a.s(["f",0,function(a){let b=new Set,c=new Set,d=0,e=!1,f=()=>{if(d=0,e||c.size>=a||!b.size)return;let f=[...b].sort((a,b)=>a.priority()-b.priority())[0];b.delete(f),c.add(f),f.start(()=>{c.delete(f),g()}),b.size&&c.size<a&&g()},g=()=>{e||d||(d=requestAnimationFrame(f))};return{schedule(a,d){let e={start:a,priority:d};return b.add(e),g(),()=>{b.delete(e),c.delete(e),g()}},destroy(){e=!0,cancelAnimationFrame(d),b.clear(),c.clear()}}}])},689702,269305,a=>{var b=a.i(874011),c=a.i(747207),d=a.i(923090),e=a.i(191951),f=a.i(134135),g=a.i(471598),h=a.i(272058),i=a.i(979175);let j=["animate","concentricMotion","orbMotion"];function k(a,b){let c={P:{}};for(let d of("anim"in a&&(c.anim=!!b&&a.anim),j))d in a.P&&(c.P[d]=!!b&&a.P[d]);return c}function l(a,b,c){var d,e,f;let g,j,l,m,{context:n,seed:o,motion:p}=c,q=structuredClone(a.settings),r=(0,h.u)(a,n);d=c.paletteIndex,g=a.preferredPalettes[n],j=void 0!==d&&Number.isSafeInteger(d)?(d%g.length+g.length)%g.length:Math.floor((0,i.r)(`${o}:palette`)()*g.length),e=g[j],e?.kind==="custom"&&(q.customPalette={background:e.background,colors:[...e.colors],transparent:r},Object.assign(q.P,{background:e.background,colors:Array.from({length:4},(a,b)=>e.colors[b%e.colors.length]),backgroundTransparent:r}),"orb7"===a.worldId&&Object.assign(q.P,{backgroundMode:r?"transparent":"custom",backgroundColor:e.background,sourceMatch:!1})),h.w.includes(a.worldId)&&a.randomView[n]&&function(a,b,c){let d=(0,i.r)(`${c}:view`),e=[[0,0],[Math.PI/2,0],[-Math.PI/2,0],[0,Math.PI/2],[0,-Math.PI/2]],f="graticule"===b.worldId,g=f?[a.P.uRotX,a.P.uRotY]:[a.P.pitch,a.P.turn],[h,j]=.6>d()?g.map(a=>"number"==typeof a&&Number.isFinite(a)?a:0):e[Math.floor(d()*e.length)],k=()=>(.5>d()?-1:1)*(.06+.16*d()),l=h+k(),m=j+k();f?(delete a.viewName,Object.assign(a.P,{uRotX:l,uRotY:m})):Object.assign(a.P,{pitch:Math.max(-1.5,Math.min(1.5,l)),turn:m})}(q,a,o),function(a,b,c){if("saved"===c)return;let d="transparent"===c;a.P.backgroundTransparent=d,(0,h.F)(a.customPalette)&&(a.customPalette.transparent=d),"orb7"===b.worldId&&(d?a.P.backgroundMode="transparent":"transparent"===a.P.backgroundMode&&(a.P.backgroundMode="custom"))}(q,a,(0,h.i)(a,n)),f=c.renderQuality,m=Math.min(1200,l=a.viewport.width,f?.resolution||1200),q.resW&&(q.resW=m),q.resH&&(q.resH=Math.round(a.viewport.height*m/l)),q.P.resolution&&(q.P.resolution=m);let s=k(q,p);return Object.assign(q,s,{P:{...q.P,...s.P}}),"editEnabled"in q.P&&(q.P.editEnabled=!1),{avoidWhiteForeground:"ticker"===n,backgroundTransparent:r,renderQuality:c.renderQuality,settings:q,sliderAnimation:function(a,b,c){if(!a.sliderAnimation)return null;let d={...a.sliderAnimation,tracks:a.sliderAnimation.tracks.map(a=>({...a}))};return"feed"===b&&a.feedRandomAnimation&&d.tracks.length&&(d.progress=(0,i.r)(`${c}:animation-progress`)()),d}(a,n,o),motion:p,view:c.unclipped?{...b,fit:"contain",crop:"full",layout:"responsive"}:{...b,layout:"responsive"},viewport:a.viewport,seed:o,fps:c.fps}}function m(a,b){return a.feedBorderRandom&&(0,h.u)(a,"feed")?.5>(0,i.r)(`${b}:feed-border`)():a.feedBorder}function n(a,b,c,d){let e=a.viewport.width/a.viewport.height,f="cover"===b.fit?Math.max(c.width/e,c.height):Math.min(c.width/e,c.height),g="full"===b.crop?1:b.zoom,h=Math.min(1.5,Math.max(1,devicePixelRatio)),i=Math.min("ticker"===d?480:640,Math.max(192,2*Math.ceil(f*Math.max(1,e)*g*h/2)));return{maxDimension:i,pixelRatio:h,resolution:Math.max(2,2*Math.floor(i/Math.max(1,1/e)/2))}}function o(a,b,c,d){let e=a.viewport.width/a.viewport.height,f="contain"===b.fit?Math.min(c/e,d):Math.max(c/e,d),g="full"===b.crop?1:b.zoom;return{width:f*e*g,height:f*g}}a.s(["G",0,l,"N",0,function(a,b,c){let d=a.preferredPalettes.ticker.length;if(d)return(0,i.$)(d,(0,i.r)(`${b}:${a.id}:ticker-palettes`))[(c%d+d)%d]},"Q",0,k,"U",0,m,"V",0,function(a,b){if("custom"===b.kind)return b;let{settings:d}=a,e=(0,c.a)((0,h.F)(d.customPalette)?d.customPalette:d.P);return e?{name:"Original palette",background:e.background,colors:e.colors}:null},"Z",0,n,"i",0,o],269305);let p=a=>a instanceof Error?a:Error(String(a));a.s(["f",0,function(a,h,i){let j,q,r,s,t,{context:u}=i,v=h[i.profile],w=h.feedUnclipped&&"feed"===u,x=matchMedia("(prefers-reduced-motion: reduce)"),y=i.active,z=()=>y&&!document.hidden&&i.motion&&!x.matches,A={width:a.clientWidth,height:a.clientHeight},B=l(h,v,{motion:z(),seed:i.seed,context:u,paletteIndex:i.paletteIndex,renderQuality:"mobile"===i.profile?n(h,v,A,u):void 0,fps:i.fps,unclipped:w}),C=document.createElement("div");C.className="worlds-live",C.dataset.unclipped=String(w),C.style.opacity="0";let D=document.createElement("div");D.className="worlds-surface",C.append(D),!w&&"feed"===u&&m(h,i.seed)&&C.append((r="http://www.w3.org/2000/svg",s=document.createElementNS(r,"svg"),t=document.createElementNS(r,"rect"),s.classList.add("worlds-card-border"),s.setAttribute("aria-hidden","true"),t.setAttribute("x",".5"),t.setAttribute("y",".5"),t.setAttribute("fill","none"),t.setAttribute("stroke","currentColor"),t.setAttribute("stroke-width","1"),t.setAttribute("stroke-dasharray","2 2"),s.append(t),s)),a.append(C);let E=()=>{let b=a.clientWidth,c=a.clientHeight,d=w?o(h,v,b,c):{width:b,height:c};!function(a,b,c){let{view:d,viewport:e}=b,f=Math.max(.01,e.width/e.height),g="contain"===d.fit?Math.min(c.width/f,c.height):Math.max(c.width/f,c.height),h=g*f,i=(c.width-h)*.5,j=(c.height-g)*.5,k=function(a,b){if("full"===a.crop)return{x:.5,y:.5};let c=0x811c9dc5;for(let d of b+a.crop)c=Math.imul(c^d.charCodeAt(0),0x1000193);let d="random-2"===a.crop?2:3,e=Math.floor((c>>>0)/0x100000000*d*d);return{x:(e%d+.5)/d,y:(Math.floor(e/d)+.5)/d}}(d,b.seed),l="full"===d.crop?1:d.zoom,m=.5*c.width-i-k.x*h*l,n=.5*c.height-j-k.y*g*l;Object.assign(a.style,{left:`${c.left+i}px`,top:`${c.top+j}px`,width:`${h}px`,height:`${g}px`,transform:1===l&&.01>Math.abs(m)&&.01>Math.abs(n)?"none":`matrix(${l},0,0,${l},${m},${n})`})}(D,B,{left:(b-d.width)/2,top:(c-d.height)/2,width:d.width,height:d.height})};E();try{j=function(a,f,h,i){let{renderer:j,dial:k,pixelated:l}=function(a,c){let f=(0,b.f)(a.worldId);if(!f)throw Error(`No renderer for ${a.worldId}.`);let g=c.renderQuality;return{renderer:f.create({worldId:a.worldId,gpu:(0,e.G)(),pixelRatio:g?Math.max(1,Math.min(2,g.pixelRatio)):2,maxDimension:g?Math.max(192,Math.min(1200,g.maxDimension)):1/0,frameDue:(0,d.f)(()=>c.fps)}),dial:f.dial,pixelated:!0===f.pixelated}}(a,f);try{h.dataset.scaling=l?"pixelated":"smooth",h.append(j.element),j.applyRaw(f.settings),(0,c.e)(j,f.backgroundTransparent),f.avoidWhiteForeground&&(0,c.v)(j);let a=(0,g.f)({dial:k,getRaw:()=>j.getRaw(),applyRaw:a=>j.applyRaw(a)},f.sliderAnimation,j.element);return a?.setAllowed(i),{renderer:j,slider:a}}catch(a){throw j.destroy(),a}}(h,B,D,z())}catch(a){return i.onError(p(a)),i.onStartupSettled(),{setActive(){},destroy:()=>C.remove()}}let{renderer:F,slider:G}=j,H=()=>{let a=z(),b=F.getRaw(),c=k(h.settings,a);for(let[a,d]of("boolean"==typeof c.anim&&(b.anim=c.anim),Object.entries(c.P)))"boolean"==typeof d&&(b.P[a]=d);F.applyRaw(b),G?.setAllowed(a)},I=(0,f.f)(a=>{y&&!document.hidden&&(F.tick(a),G?.tick(a,B.fps))},a=>i.onError(p(a))),J=0,K=new ResizeObserver(()=>{E(),window.clearTimeout(J),J=window.setTimeout(()=>F.resize(),60)});K.observe(a);let L=function(a,b){let c=new Set,d=()=>b?.(c.size>0),e=a=>{c.add(a.pointerId),d()},f=a=>{c.delete(a.pointerId),d()},g=()=>{c.clear(),d()},h=["pointerup","pointercancel","lostpointercapture"];for(let b of(a.addEventListener("pointerdown",e,!0),h))a.addEventListener(b,f,!0);return window.addEventListener("blur",g),()=>{for(let b of(a.removeEventListener("pointerdown",e,!0),h))a.removeEventListener(b,f,!0);window.removeEventListener("blur",g)}}(D,i.onInteraction);document.addEventListener("visibilitychange",H),x.addEventListener("change",H);let M=requestAnimationFrame(()=>{M=requestAnimationFrame(()=>{M=0,q=i.reveal.reveal(C,i.seed),i.onStartupSettled()})});return{setActive(a){y!==a&&(y=a,H())},destroy(){cancelAnimationFrame(M),M&&i.onStartupSettled(),I(),K.disconnect(),window.clearTimeout(J),L(),document.removeEventListener("visibilitychange",H),x.removeEventListener("change",H),G?.destroy(),q?.(),F.destroy(),C.remove()}}}],689702)},874011,747207,191951,923090,134135,471598,a=>{let b;var c=a.i(272058);let d={roughness:[0,0,24,.1],roughDetail:[24,2,80,1],roughRoundness:[.65,0,1,.01]},e={roughness:0,roughDetail:24,roughRoundness:.65};function f(a,b,c){let d=43758.5453*Math.sin(127.1*a+311.7*b+74.7*c);return(d-Math.floor(d))*2-1}function g(a,b,c,d){let e=Math.floor(a),g=Math.floor(b),h=b-g,i=a=>a+(a*a*(3-2*a)-a)*d,j=i(a-e),k=i(h);return(f(e,g,c)*(1-j)+f(e+1,g,c)*j)*(1-k)+(f(e,g+1,c)*(1-j)+f(e+1,g+1,c)*j)*k}function h(a,b,c,d=0){let e=(c.roughness||0)/600;if(!e)return[a,b];let f=c.roughDetail,i=c.roughRoundness;return[a+g(a*f,b*f,d,i)*e,b+g(a*f,b*f,d+19,i)*e]}let i={count:[22,2,80,1],innerRadius:[.07,.01,.6,.01],outerRadius:[.88,.2,1.2,.01],innerX:[0,-.7,.7,.01],innerY:[0,-.7,.7,.01],equidistant:!1,spacing:[1,.3,3,.05],stroke:[2,.3,12,.1],centerX:[0,-.6,.6,.01],centerY:[0,-.6,.6,.01]},j={flatView:!0,depth:[1,0,2,.01],pitch:[0,-180,180,1],turn:[0,-180,180,1]},k={animate:!0,speed:[.12,-.5,.5,.01],travel:[.28,0,.7,.01],phase:[0,0,360,1]},l=[i,j,d,k];function m(a){let b={};for(let[c,d]of a)void 0!==d&&(b[c]=d);return b}let n=(a,b)=>{let d=a[b];return(0,c.F)(d)?d:{}},o=["1:1","4:3","3:4","16:9","9:16","4:5","3:2","2:3"];function p(a,b){let[c,d]=("string"==typeof a&&o.includes(a)?a:"orb7"===b?"16:9":"orb"===b||"graticule"===b||"portal"===b?"4:3":"1:1").split(":").map(Number);return c/d}function q(a,b,c){let d=a.getBoundingClientRect(),e=Math.min(devicePixelRatio||1,b,c/Math.max(1,d.width,d.height));return{width:Math.max(1,Math.round(d.width*e)),height:Math.max(1,Math.round(d.height*e))}}function r(a,b){let c=a.getContext("2d",b);if(!c)throw Error("Canvas 2D is unavailable.");return c}function s(a,b,c,d,e){let f,g,h,{width:i,height:j}=(g=e*Math.min(1,f=p(b.aspectRatio,d)),{width:h=Math.max(2,2*Math.round(Math.min(Number(c)||1200,g)/2)),height:Math.max(2,2*Math.round(h/f/2))});(a.width!==i||a.height!==j)&&(a.width=i,a.height=j)}function t(a){let b=String(a??"").trim();return/^#?[\da-f]{6}$/i.test(b)?`#${b.replace("#","")}`.toLowerCase():/^#?[\da-f]{3}$/i.test(b)?`#${b.replace("#","").split("").map(a=>a+a).join("")}`.toLowerCase():null}function u(a){let b=t(a?.background),c=a?.colors;if(!b||!Array.isArray(c)||!c.length||c.length>4)return null;let d=c.map(t);return d.some(a=>null===a)?null:{background:b,colors:d.filter(a=>null!==a),...a?.transparent||a?.backgroundTransparent?{transparent:!0}:{}}}function v(a){if(!a)return null;let b=a.custom?a.marks:a.marks.filter(b=>b.toLowerCase()!==a.background.toLowerCase());return u({background:a.background,colors:b.length?b:a.marks,transparent:a.transparent})}function w(a,b){let c=u(b);return c?{id:a.id,label:a.label,background:c.background,marks:c.colors,custom:!0,transparent:!!c.transparent}:a}let x=a=>a?.custom?v(a):null;function y(a){return a?{background:a.background,colors:[...a.colors],...a.transparent?{transparent:!0}:{}}:null}function z(a,b){let c=a.find(a=>"#ffffff"!==a)??("#ffffff"!==b?b:"#000000");return a.map(a=>"#ffffff"===a?c:a)}function A(a){let b=parseInt(a.slice(1),16),[c,d,e]=[b>>16,b>>8&255,255&b].map(a=>{let b=a/255;return b<=.03928?b/12.92:((b+.055)/1.055)**2.4});return .2126*c+.7152*d+.0722*e}a.s(["$",0,z,"F",0,y,"K",0,v,"L",0,t,"N",0,-1,"Q",0,x,"U",0,w,"a",0,u,"e",0,function(a,b){let c=u(a.getPalette());if(!c||!!c.transparent===b)return;let{transparent:d,...e}=c;a.setPaletteColors(b?{...e,transparent:b}:e,-1)},"k",0,function(a,b){let[c,d]=[A(a),A(b)].sort((a,b)=>b-a);return(c+.05)/(d+.05)},"v",0,function(a){let b=u(a.getPalette());b?.colors.includes("#ffffff")&&a.setPaletteColors({...b,colors:z(b.colors,b.background)})}],747207);let B=a=>"number"==typeof a?a:Number(a),C=(a,b)=>Number(a[b]),D=(a,b,c)=>Math.max(b,Math.min(c,a)),E=a=>((a+180)%360+360)%360-180,F=["pointerup","pointercancel","lostpointercapture"];function G(a,b){let c=null,d=d=>{if(c)return;let e=b.start(d);null!==e&&(c={id:d.pointerId,state:e},a.setPointerCapture(d.pointerId))},e=a=>{c?.id===a.pointerId&&b.move(a,c.state)},f=d=>{if(c?.id!==d.pointerId)return;let{state:e}=c;c=null,a.hasPointerCapture(d.pointerId)&&a.releasePointerCapture(d.pointerId),b.end?.(d,e,"pointerup"===d.type)};for(let b of(a.addEventListener("pointerdown",d),a.addEventListener("pointermove",e),F))a.addEventListener(b,f);return()=>{for(let b of(a.removeEventListener("pointerdown",d),a.removeEventListener("pointermove",e),F))a.removeEventListener(b,f)}}function H(a,b,c){return G(a,{start(a){if(0!==a.button)return null;let c=b();return c.flatView&&(c.pitch=0,c.turn=0),{x:a.clientX,y:a.clientY,pitch:B(c.pitch),turn:B(c.turn)}},move(d,e){let f=b();f.flatView=!1;let g=Math.max(1,Math.min(a.clientWidth,a.clientHeight));f.turn=E(e.turn+(d.clientX-e.x)/g*180),f.pitch=E(e.pitch-(d.clientY-e.y)/g*180),c()}})}let I=2*Math.PI,J="#000000",K=["#ffb43a","#ab77ff","#ff5a3c","#f57ec3"],L=[200,400,600,1e3,1200,1800,2400],M=/^#[0-9a-f]{6}$/i,N={flatView:!0,depth:1,...e,pitch:0,turn:0,count:22,innerRadius:.07,outerRadius:.88,innerX:0,innerY:0,equidistant:!1,spacing:1,stroke:2,centerX:0,centerY:0,animate:!0,speed:.12,travel:.28,phase:0,resolution:1200,backgroundTransparent:!1,background:J,colors:K,colorMode:"solid"},O=a=>"string"==typeof a&&M.test(a),P=2*Math.PI,Q=[24,30,60],R={create:function(a){let b=document.createElement("canvas"),d=r(b),e={...N,colors:[...K]},f=24,g=6,i=0,j=performance.now();function k(){let c,f,{width:g,height:j}=q(b,a.pixelRatio,a.maxDimension);b.width!==g&&(b.width=g),b.height!==j&&(b.height=j);let k=(l=e,c=a=>Number(l[a]),{flatView:(f=a=>!!l[a])("flatView"),depth:c("depth"),roughness:c("roughness"),roughDetail:c("roughDetail"),roughRoundness:c("roughRoundness"),pitch:c("pitch"),turn:c("turn"),count:c("count"),innerRadius:c("innerRadius"),outerRadius:c("outerRadius"),innerX:c("innerX"),innerY:c("innerY"),equidistant:f("equidistant"),spacing:c("spacing"),stroke:c("stroke"),centerX:c("centerX"),centerY:c("centerY"),travel:c("travel"),phase:c("phase"),backgroundTransparent:f("backgroundTransparent"),background:String(l.background),colors:l.colors,gradient:"gradient"===l.colorMode});var l,m=function(a,b,c,d){let e={P:a,unit:.43*Math.min(c,d),cx:c*(.5+a.centerX/2),cy:d*(.5+a.centerY/2)},f=function(a,b){let{P:c,cx:d,cy:e,unit:f}=a,g=P*b+c.phase*Math.PI/180,h=c.innerX+Math.cos(g)*c.travel,i=c.innerY+Math.sin(g)*c.travel,j=Math.hypot(h,i),k=Math.max(0,c.outerRadius-c.innerRadius);return j>k&&(h*=k/j,i*=k/j),Array.from({length:c.count},(a,b)=>{var g;let j,k,l,m,n,o,p=c.equidistant?b/(c.count-1):Math.pow(b/(c.count-1),c.spacing),q=c.equidistant?1:1-p;return{x:d+h*f*q,y:e+i*f*q,r:(c.innerRadius+(c.outerRadius-c.innerRadius)*p)*f,color:c.gradient?(g=c.colors,k=Math.min(2,Math.floor(j=3*p)),l=j-k,m=g[k],n=g[k+1],o=[1,3,5].map(a=>Math.round(parseInt(m.slice(a,a+2),16)*(1-l)+parseInt(n.slice(a,a+2),16)*l)),`rgb(${o.join(",")})`):c.colors[0]}})}(e,b);if(a.roughness||!a.flatView&&(a.pitch||a.turn)){let a=function(a){let{P:b,cx:c,cy:d}=a,e=(b.flatView?0:b.pitch)*Math.PI/180,f=(b.flatView?0:b.turn)*Math.PI/180;return([a,b],g)=>{let h=a-c,i=-h*Math.sin(f)+g*Math.cos(f);return[c+h*Math.cos(f)+g*Math.sin(f),d+(b-d)*Math.cos(e)-i*Math.sin(e)]}}(e);f.forEach((b,c)=>{b.points=function(a,b,c,d){let{P:e,unit:f}=a,g=c.r/f,i=e.flatView?0:e.depth*f*(Math.sqrt(Math.max(0,e.outerRadius**2-g**2))-e.outerRadius/2),j=Math.max(256,Math.ceil(P*g*e.roughDetail*8));return Array.from({length:j},(a,k)=>{let l=k/j*P,[m,n]=h(g*Math.cos(l),g*Math.sin(l),e,d);return b([c.x+m*f,c.y+n*f],i)})}(e,a,b,c)})}return{circles:f,line:a.stroke*Math.min(c,d)/1200}}(k,i,g,j);for(let a of(d.clearRect(0,0,g,j),k.backgroundTransparent||(d.fillStyle=k.background,d.fillRect(0,0,g,j)),d.lineWidth=m.line,d.lineJoin="round",d.lineCap="round",m.circles))d.beginPath(),a.points?(a.points.forEach(([a,b],c)=>c?d.lineTo(a,b):d.moveTo(a,b)),d.closePath()):d.arc(a.x,a.y,a.r,0,I),d.strokeStyle=a.color,d.stroke()}let m=()=>({P:{...e,colors:[...e.colors]},expFps:f,expDur:g});function n(a){if(!(0,c.F)(a.P))return;e=function(a,b){let c={...a,...b};b.background&&b.colors&&(c.backgroundTransparent=!!b.backgroundTransparent);for(let a of l)for(let[b,d]of Object.entries(a))if(Array.isArray(d)){let a=Number(c[b]),e=Number.isFinite(a)?Math.max(d[1],Math.min(d[2],a)):Number(N[b]);c[b]=1===d[3]?Math.round(e):e}else c[b]=!!c[b];let d=Array.isArray(c.colors)?c.colors:[],e=Number(c.resolution);return{...c,background:O(c.background)?c.background:J,colors:K.map((a,b)=>{let c=d[b];return O(c)?c:a}),resolution:L.includes(e)?e:1200,innerRadius:Math.min(Number(c.innerRadius),Number(c.outerRadius)-.01),colorMode:"gradient"===c.colorMode?"gradient":"solid"}}(e,a.P);let b=Number(a.expFps);f=Q.includes(b)?b:24,g=Math.max(1,Math.min(20,Number(a.expDur)||6)),k()}let o=H(b,()=>e,k),p=()=>{e.flatView=!0,e.pitch=0,e.turn=0,e.centerX=0,e.centerY=0,k()};return b.addEventListener("dblclick",p),k(),{element:b,applyRaw:n,getRaw:m,getPalette:()=>u(m().P),setPaletteColors(a){n({P:{background:a.background,colors:a.colors,backgroundTransparent:!!a.transparent}})},tick(b){let c=Math.min(.05,(b-j)/1e3);j=b,e.animate&&(i+=c*Number(e.speed),a.frameDue("native",b)&&k())},resize:k,destroy(){o(),b.removeEventListener("dblclick",p)}}},dial:{config:{geometry:i,camera:j,texture:d,color:{backgroundTransparent:!1,background:{type:"color",default:"#000000"},color1:{type:"color",default:"#ffb43a"},color2:{type:"color",default:"#ab77ff"},color3:{type:"color",default:"#ff5a3c"},color4:{type:"color",default:"#f57ec3"},colorMode:{type:"select",options:["solid","gradient"],default:"solid"}},motion:k,output:{resolution:{type:"select",options:["200","400","600","1000","1200","1800","2400"],default:"1200"},fps:{type:"select",options:["24","30","60"],default:"24"},duration:[6,1,20,1],randomize:{type:"action"},savePng:{type:"action",label:"Save PNG"},saveSvg:{type:"action",label:"Download SVG"},copySvg:{type:"action",label:"Copy SVG"},saveMp4:{type:"action",label:"Save MP4"},saveGif:{type:"action",label:"Save GIF"},reset:{type:"action"}}},toDial:function(a){let{P:b}=a,c=Array.isArray(b.colors)?b.colors:[];return{geometry:m(Object.keys(i).map(a=>[a,"equidistant"===a?!!b[a]:b[a]])),camera:{flatView:!1!==b.flatView,depth:b.depth??1,pitch:b.pitch??0,turn:b.turn??0},texture:{roughness:b.roughness??e.roughness,roughDetail:b.roughDetail??e.roughDetail,roughRoundness:b.roughRoundness??e.roughRoundness},color:m([["backgroundTransparent",!!b.backgroundTransparent],["background",b.background],["colorMode",b.colorMode],...c.map((a,b)=>[`color${b+1}`,a])]),motion:m(Object.keys(k).map(a=>[a,b[a]])),output:{resolution:String(b.resolution),fps:String(void 0===a.expFps?24:a.expFps),duration:void 0===a.expDur?6:a.expDur}}},fromDial:function(a){let b=n(a,"color"),c=n(a,"output");return{P:{...n(a,"geometry"),...n(a,"camera"),...n(a,"texture"),...n(a,"motion"),background:b.background??null,backgroundTransparent:!!b.backgroundTransparent,colorMode:b.colorMode??null,colors:[b.color1,b.color2,b.color3,b.color4].map(a=>a??null),resolution:Number(c.resolution)},expFps:Number(c.fps),expDur:Number(c.duration)}}}},S=2*Math.PI,T=[12,24,30,60],U=(a,b)=>null!=a&&Number.isFinite(Number(a))?Number(a):b,V=a=>null==a?"—":String(Number(a.toFixed(6)));function W(a={}){let b="cycles"===a.exportMode?"cycles":"duration",c=Math.abs(null==a.speed?.12:U(a.speed,0)),d=Math.max(0,U(a.exportDuration,6)),e=Math.max(0,U(a.exportCycles,1));"duration"===b?e=d*c/S:d=c?e*S/c:null;let f=Number(a.exportFps);return{exportMode:b,exportDuration:d,exportCycles:e,exportFps:T.includes(f)?f:24}}let X={seed:{type:"text",default:"606",placeholder:"Seed"},newSeed:{type:"action",label:"New seed"},topology:{nodes:[1400,100,4e3,50],clusters:[6,1,12,1],depth:[10,2,20,1],branching:[2.6,1,6,.1],spread:[.2,.03,.5,.01],crosslinks:[.035,0,.3,.005],hub:[.08,0,1,.01]},sphere:{radius:[1,.55,1.35,.01],perspective:[1.7,.6,3.5,.05],distance:[3.2,1.8,7,.05],shell:!0,showGuides:!0,guides:[3,0,9,1],guideTilt:[.7,-3.14,3.14,.01],guideRoughness:[0,0,5,.05],guideStrokeSize:[.55,.1,8,.05]},pixels:{shape:{type:"select",options:[{value:"pixel",label:"Pixel"},{value:"cross",label:"Cross"},{value:"dot",label:"Dot"}],default:"pixel"},nodeThickness:[3.1,.25,40,.25],variation:[.8,0,2,.05],depthScale:[.7,0,1.5,.05],colorMode:{type:"select",options:[{value:"depth",label:"Depth"},{value:"cluster",label:"Cluster"},{value:"random",label:"Random"},{value:"ratio",label:"Proportion"}],default:"depth"}},lines:{connections:!0,opacity:[.34,0,1,.01],width:[.55,.1,3,.05],roughness:[0,0,5,.05],roughRoundness:[.65,0,1,.01],dash:[0,0,24,1],dashGap:[4,1,30,1]},edit:{enabled:!1,brush:[24,3,100,1],paintColor:{type:"select",options:[{value:"0",label:"Color 1"},{value:"1",label:"Color 2"},{value:"2",label:"Color 3"},{value:"3",label:"Color 4"},{value:"4",label:"Background"}],default:"0"},clearPaint:{type:"action",label:"Clear paint"}},camera:{pitch:[-.18,-1.5,1.5,.01],turn:[.35,-3.14,3.14,.01],zoom:[1,.45,2.4,.01]},motion:{animate:!1,speed:[.12,0,1.5,.01],drift:[.08,0,.5,.01]},output:{resolution:{type:"select",options:["200","400","600","1000","1200","1800","2400"],default:"1200"},timing:{type:"select",options:[{value:"duration",label:"Hold duration"},{value:"cycles",label:"Hold cycles"}],default:"duration"},duration:{type:"text",default:"6",placeholder:"Seconds"},cycles:{type:"text",default:V(.72/(2*Math.PI)),placeholder:"Rotations"},fps:{type:"select",options:["12","24","30","60"],default:"24"},randomize:{type:"action"},savePng:{type:"action",label:"Save PNG"},copySvg:{type:"action",label:"Copy SVG"},saveSvg:{type:"action",label:"Download SVG"},saveSolidMp4:{type:"action",label:"Save MP4"},saveGif:{type:"action",label:"Save GIF"},reset:{type:"action"}}};function Y(a){let b={};for(let[c,d]of Object.entries(a))void 0!==d&&(b[c]=d);return b}let Z=(a,b)=>{let d=a[b];return(0,c.F)(d)?d:{}},$=a=>""!==String(a).trim()&&Number.isFinite(Number(a))?Number(a):null,_=(a,b)=>null!=a&&(null==b||Math.abs(a-b)>51e-8);function aa(a){let b=a;return()=>{b|=0;let a=Math.imul((b=b+0x6d2b79f5|0)^b>>>15,1|b);return(((a=a+Math.imul(a^a>>>7,61|a)^a)^a>>>14)>>>0)/0x100000000}}function ab(a){let b=2*a()-1,c=2*a()-1,d=2*a()-1,e=Math.hypot(b,c,d)||1;return[b/e,c/e,d/e]}function ac(a){let b=43758.5453*Math.sin(12.9898*a);return(b-Math.floor(b))*2-1}function ad(a,b,c){if(!b.length)return;let d=Math.max(0,Math.min(1,c));if(a.moveTo(b[0].x,b[0].y),d<=0||b.length<3){for(let c=1;c<b.length;c++)a.lineTo(b[c].x,b[c].y);return}let e=.5*d;for(let c=1;c<b.length-1;c++){let d=b[c-1],f=b[c],g=b[c+1];a.lineTo(f.x+(d.x-f.x)*e,f.y+(d.y-f.y)*e),a.quadraticCurveTo(f.x,f.y,f.x+(g.x-f.x)*e,f.y+(g.y-f.y)*e)}let f=b[b.length-1];a.lineTo(f.x,f.y)}let ae=a=>"string"==typeof a?a:null;function af(a,b,c,d){a.lineWidth=c,a.lineCap="round",a.lineJoin="round",a.setLineDash(b.dash>0?[b.dash*d,b.dashGap*d]:[])}let ag=[{name:"Original",background:"#ffffff",colors:["#ec0648","#ffc4d8","#5718c0","#3fb5fe"]},{name:"Electric",background:"#115ef3",colors:["#ffffff","#ff5a3c","#ffff00","#ffb43a"]},{name:"Glitch",background:"#000000",colors:["#ffb43a","#ab77ff","#ff5a3c","#f57ec3"]},{name:"Blue heat",background:"#c5e9ff",colors:["#115ef3","#3fb5fe","#ffff00","#ec0648"]},{name:"Purple dust",background:"#5718c0",colors:["#d5bbff","#ffffff","#ffb43a","#ff5a3c"]},{name:"Acid garden",background:"#3a0e05",colors:["#ffb43a","#ffff00","#ff5a3c","#ffc4d8"]},{name:"Hot signal",background:"#ffc4d8",colors:["#ec0648","#ffffff","#ffff00","#115ef3"]},{name:"Olive radar",background:"#403700",colors:["#ff5a3c","#ffb43a","#ffff00","#f57ec3"]},{name:"Red alert",background:"#ec0648",colors:["#ffffff","#ffc4d8","#ffff00","#115ef3"]},{name:"Sage circuit",background:"#e5ece7",colors:["#403700","#ffb43a","#ffff00","#115ef3"]},{name:"Candy",background:"#f57ec3",colors:["#ffb43a","#ffffff","#115ef3","#ffff00"]},{name:"Mono",background:"#ffffff",colors:["#000000","#d9d7cc","#737373","#ffffff"]},{name:"Lime pink",background:"#c8ff66",colors:["#ffb43a","#ffc4d8","#5718c0","#115ef3"]},{name:"Purple white",background:"#5718c0",colors:["#ab77ff","#ffffff","#d5bbff","#f57ec3"]},{name:"Teal ice",background:"#3a0e05",colors:["#ff5a3c","#c5e9ff","#c8ff66","#ffffff"]},{name:"Yellow shock",background:"#ffff00",colors:["#115ef3","#ec0648","#000000","#ffb43a"]},{name:"Black white blue",background:"#000000",colors:["#ffffff","#115ef3","#ff5a3c","#ffb43a"]},{name:"Olive neutral",background:"#403700",colors:["#d9d7cc","#e5ece7","#ffff00","#ec0648"]},{name:"Bubblegum",background:"#9acbd5",colors:["#ef9da1","#d9d7cc","#3fb5fe","#ab9be3"]},{name:"Royal cyan",background:"#115ef3",colors:["#ff5a3c","#ffffff","#3fb5fe","#ffff00"]},{name:"Purple acid",background:"#d5bbff",colors:["#5718c0","#ab77ff","#ffb43a","#ffffff"]},{name:"Green red",background:"#3a0e05",colors:["#ec0648","#ffc4d8","#ffb43a","#ffff00"]}],ah=[30,45,20,5],ai={nodes:1400,clusters:6,depth:10,branching:2.6,spread:.2,crosslinks:.035,hub:.08,radius:1,perspective:1.7,distance:3.2,shell:!0,showGuides:!0,guides:3,guideTilt:.7,guideRoughness:0,guideWidth:.55,shape:"pixel",size:3.1,variation:.8,depthScale:.7,connections:!0,edgeOpacity:.34,edgeWidth:.55,lineRoughness:0,lineRoundness:.65,dash:0,dashGap:4,colorMode:"depth",editEnabled:!1,brush:24,paintColor:0,pitch:-.18,turn:.35,zoom:1,animate:!1,speed:.12,drift:.08,resolution:1200,backgroundTransparent:!1,background:"#000000",colors:["#ffb43a","#ab77ff","#ff5a3c","#f57ec3"],colorRatios:ah,exportMode:"duration",exportDuration:6,exportCycles:1,exportFps:24},aj=ag[2];function ak(a){let b=ah.map((b,c)=>Math.max(0,B(a.colorRatios[c]??b)||0)),c=b.reduce((a,b)=>a+b,0);return{values:b,normalized:c>0?b.map(a=>a/c):[.25,.25,.25,.25]}}function al(a,b,c,d){let{P:e,w:f,h:g}=a,h=b*a.cy+d*a.sy,i=-b*a.sy+d*a.cy,j=c*a.cx-i*a.sx,k=c*a.sx+i*a.cx,l=Math.max(.2,e.distance-k),m=e.perspective/l,n=.88*Math.min(f,g)*e.zoom;return{x:.5*f+h*n*m,y:.5*g-j*n*m,z:k,k:m}}function am(a){let b={};for(let[c,d]of Object.entries(a))void 0!==d&&(b[c]=d);return b}let an={config:{phase:{amount:[0,0,1,.005],lock:!1,invert:!1},graticule:{meridians:[6,0,24,1],parallels:[7,0,24,1],centerSplit:[0,0,1,.01],stroke:[2.9,.4,12,.05],roughness:[1.1,0,24,.1],resolution:[80,5,160,1],dashSpacing:[1,.4,4,.05],trim:[1,0,1,.005],trimOffset:[0,0,1,.005],cascade:[0,0,1,.01],travel:!1,line:{type:"select",options:[{value:"solid",label:"Solid"},{value:"dashed",label:"Dashed"},{value:"dotted",label:"Dotted"},{value:"squares",label:"Squares"}],default:"solid"},upright:!0,back:{type:"select",options:[{value:"match",label:"Far match"},{value:"dotted",label:"Far dot"},{value:"hidden",label:"Far off"}],default:"match"},outline:!0},camera:{view:{type:"select",options:[{value:"front",label:"Front"},{value:"top",label:"Top"},{value:"bottom",label:"Bottom"},{value:"left",label:"Left"},{value:"right",label:"Right"}],default:"front"},radius:[1.05,.2,2.4,.01],distance:[3.2,1.6,9,.05],focal:[1.6,.5,4,.01]},solid:{mode:{type:"select",options:[{value:"0",label:"Noise"},{value:"1",label:"Cells"},{value:"2",label:"Lat/lon"}],default:"0"},shells:[1,1,4,1],shellGap:[.16,.02,.45,.01],shellFalloff:[.12,0,.6,.01],scale:[.9,.15,4,.05],latLon:[16,2,48,1],cells:[1.3,.3,5,.05],metric:[1,0,1,.01],cellEdge:[.35,0,1,.01],xray:!1},light:{light:[.85,0,1.6,.01],angle:[-.9,-3.15,3.15,.01],height:[.45,-1.5,1.5,.01],rim:[.3,0,1.2,.01],lift:[0,-.5,.5,.01]},quantize:{mode:{type:"select",options:[{value:"0",label:"Stair"},{value:"1",label:"Square"},{value:"2",label:"Manhattan"}],default:"0"},contrast:[2,.6,5,.05],levels:[8,2,16,1],cellSize:[4,1,96,1],jitter:[0,0,1,.01],twist:[0,0,1,.01],quantMetric:[0,0,1,.01],noYellow:!0},dither:{scanline:[3,1,24,1],attach:[0,0,1,.01],surfaceLines:[44,4,160,1],pitch:[1.75,1,5,.25],vertical:[.05,0,.4,.01],regions:[2,.5,8,.1]},shift:{channelSkew:[3,0,24,.5],redX:[0,-48,48,1],blueX:[0,-48,48,1],rowJitter:[0,0,80,.5],shear:[0,-300,300,1]},motion:{animate:!1,pitchX:[.15,-1.6,1.6,.01],turnY:[0,-3.15,3.15,.01],speed:[1,0,3,.05],spinY:[.35,-2,2,.01],spinX:[0,-2,2,.01],morph:[0,0,.5,.005],roll:[0,0,1,.01],frameHold:[0,0,24,1]},output:{seed:{type:"text",default:"1024",placeholder:"Seed"},newSeed:{type:"action",label:"New seed"},resolution:{type:"select",options:["200","400","600","1000","1200","1800","2400"],default:"1200"},fps:{type:"select",options:["12","24","30"],default:"24"},duration:[4,.5,60,.1],randomize:{type:"action"},savePng:{type:"action",label:"Save PNG"},copySvg:{type:"action",label:"Copy SVG"},saveSvg:{type:"action",label:"Download SVG"},saveMp4:{type:"action",label:"Save MP4"},saveGif:{type:"action",label:"Save GIF"},saveJson:{type:"action",label:"Save JSON"},loadJson:{type:"action",label:"Load JSON"},reset:{type:"action"}}},toDial:function(a){var b,d,e,f;let g=(0,c.F)(a.P)?a.P:{};return{phase:am({amount:g.uPhase,lock:!!a.lock,invert:!!a.invert}),graticule:am({meridians:g.uMeridians,parallels:g.uParallels,centerSplit:g.uSplit??0,stroke:g.uWeight,roughness:g.uRough,resolution:g.uResPts,dashSpacing:g.uGapMul,trim:g.uTrim??1,trimOffset:g.uTrimOff??0,cascade:g.uTrimStag??0,travel:!!g.uTrimTravel,line:a.lineStyle||"solid",upright:0!==a.upright,back:a.backStyle||"match",outline:0!==a.outline}),camera:am({view:a.viewName||"front",radius:g.uRadius,distance:g.uDist,focal:g.uFocal}),solid:(b=a,d=g,am({mode:String(0|Number(b.mode)),shells:d.uShells,shellGap:d.uGap,shellFalloff:d.uShellFade,scale:d.uScale,latLon:d.uGridN,cells:d.uCells,metric:d.uMetric,cellEdge:d.uBorder,xray:!!b.xray})),...{light:am({light:g.uLight,angle:g.uLightA,height:g.uLightY,rim:g.uRim,lift:g.uLift}),dither:am({scanline:g.uUnit,attach:g.uAttach,surfaceLines:g.uSurfLines,pitch:g.uPitch,vertical:g.uVert,regions:g.uRegions}),shift:am({channelSkew:g.uOffset,redX:g.uShiftR,blueX:g.uShiftB,rowJitter:g.uRowShift,shear:g.uShear})},quantize:(e=a,f=g,am({mode:String(0|Number(e.qMode)),contrast:f.uContrast,levels:f.uSteps,cellSize:f.uSnap,jitter:f.uQJitter,twist:f.uQTwist,quantMetric:f.uQMetric,noYellow:!!e.noYellow})),motion:am({animate:!!a.anim,pitchX:g.uRotX,turnY:g.uRotY,speed:g.uSpeed,spinY:g.uSpinY,spinX:g.uSpinX,morph:g.uMorph,roll:g.uRoll,frameHold:g.uHold}),output:{seed:String(a.seed??1024),resolution:String(a.resW||1200),fps:String(a.expFps||24),duration:Number(a.expDur)||4}}},fromDial:a=>(function(a){let b=b=>{let d=a[b];return a=>(0,c.F)(d)?d[a]:void 0},[d,e,f,g]=[b("output"),b("graticule"),b("solid"),b("quantize")];return{...am({seed:parseInt(String(d("seed")),10)||0,mode:Number(f("mode")),qMode:Number(g("mode")),xray:+!!f("xray"),noYellow:+!!g("noYellow"),anim:!!b("motion")("animate"),lock:+!!b("phase")("lock"),invert:+!!b("phase")("invert"),outline:+!!e("outline"),upright:+(!1!==e("upright")),lineStyle:e("line"),backStyle:e("back"),viewName:b("camera")("view"),resW:Number(d("resolution")),expFps:Number(d("fps")),expDur:Number(d("duration"))}),P:am({...function(a){let[b,c,d,e]=[a("graticule"),a("camera"),a("solid"),a("light")];return{uPhase:a("phase")("amount"),uMeridians:b("meridians"),uParallels:b("parallels"),uSplit:b("centerSplit")??0,uWeight:b("stroke"),uRough:b("roughness"),uResPts:b("resolution"),uGapMul:b("dashSpacing"),uTrim:b("trim")??1,uTrimOff:b("trimOffset")??0,uTrimStag:b("cascade")??0,uTrimTravel:+!!b("travel"),uRadius:c("radius"),uDist:c("distance"),uFocal:c("focal"),uShells:d("shells"),uGap:d("shellGap"),uShellFade:d("shellFalloff"),uScale:d("scale"),uGridN:d("latLon"),uCells:d("cells"),uMetric:d("metric"),uBorder:d("cellEdge"),uLight:e("light"),uLightA:e("angle"),uLightY:e("height"),uRim:e("rim"),uLift:e("lift")}}(b),...function(a){let[b,c,d,e]=[a("quantize"),a("dither"),a("shift"),a("motion")];return{uContrast:b("contrast"),uSteps:b("levels"),uSnap:b("cellSize"),uQJitter:b("jitter"),uQTwist:b("twist"),uQMetric:b("quantMetric"),uUnit:c("scanline"),uAttach:c("attach"),uSurfLines:c("surfaceLines"),uPitch:c("pitch"),uVert:c("vertical"),uRegions:c("regions"),uOffset:d("channelSkew"),uShiftR:d("redX"),uShiftB:d("blueX"),uRowShift:d("rowJitter"),uShear:d("shear"),uRotX:e("pitchX"),uRotY:e("turnY"),uSpeed:e("speed"),uSpinY:e("spinY"),uSpinX:e("spinX"),uMorph:e("morph"),uRoll:e("roll"),uHold:e("frameHold")}}(b)})}})(a)};function ao(a){let b=0,c=0,d=-1;return{at:a=>a>=1?Math.floor(b*a)/a:b,restart(){c=0,d=-1},invalidate(){d=-1},advance(e,f,g){let h=c?Math.min(.1,(e-c)/1e3):0;if(c=e,b+=h*f,!a("native",e))return!1;if(g<1)return!0;let i=Math.floor(b*g);return i!==d&&(d=i,!0)}}}function ap(a,b,c){let d=a.createShader(b);if(!d)throw Error("Could not create a shader.");if(a.shaderSource(d,c.trim()),a.compileShader(d),!a.getShaderParameter(d,a.COMPILE_STATUS))throw Error(a.getShaderInfoLog(d)??"Shader failed to compile.");return d}function aq(a){if(!a)throw Error("WebGL2 is unavailable.");return a}a.s(["G",0,function(){return void 0===b&&(b=function(){let a=document.createElement("canvas");a.width=256,a.height=256;let b=a.getContext("webgl2",{alpha:!0,premultipliedAlpha:!0,antialias:!1,preserveDrawingBuffer:!1});if(!b)return null;let c=0,d=!1,e=new Map,f=new Map,g=new Map;return a.addEventListener("webglcontextlost",a=>{a.preventDefault(),d=!0}),a.addEventListener("webglcontextrestored",()=>{d=!1,c++,e=new Map,f=new Map,g=new Map}),{gl:b,get generation(){return c},program(a,c,d){let f=e.get(a);if(f)return f;let g=b.createProgram();if(b.attachShader(g,ap(b,b.VERTEX_SHADER,c)),b.attachShader(g,ap(b,b.FRAGMENT_SHADER,d)),b.linkProgram(g),!b.getProgramParameter(g,b.LINK_STATUS))throw Error(b.getProgramInfoLog(g)??"Program failed to link.");return e.set(a,g),g},uniforms(a){let c=g.get(a);c||(c=new Map,g.set(a,c));let d=c;return c=>(d.has(c)||d.set(c,b.getUniformLocation(a,c)),d.get(c)??null)},bindFullscreenTriangle(a,c){let d=f.get(a);if(!d){d=b.createVertexArray(),b.bindVertexArray(d);let e=b.createBuffer();b.bindBuffer(b.ARRAY_BUFFER,e),b.bufferData(b.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),b.STATIC_DRAW);let g=b.getAttribLocation(a,c);b.enableVertexAttribArray(g),b.vertexAttribPointer(g,2,b.FLOAT,!1,0,0),f.set(a,d)}b.bindVertexArray(d)},render(c,e,f,g){d||e<1||f<1||((a.width<e||a.height<f)&&(a.width=Math.max(a.width,256*Math.ceil(e/256)),a.height=Math.max(a.height,256*Math.ceil(f/256))),b.viewport(0,0,e,f),b.clearColor(0,0,0,0),b.clear(b.COLOR_BUFFER_BIT),g(b),c.globalCompositeOperation="copy",c.drawImage(a,0,a.height-f,e,f,0,0,c.canvas.width,c.canvas.height),c.globalCompositeOperation="source-over")}}}()),b},"e",0,function(){b?.gl.getExtension("WEBGL_lose_context")?.loseContext(),b=void 0},"o",0,aq],191951);let ar=[["5-c","Cyan + accents","#ff5a3c",["#FFFF00","#C8FF66","#115EF3","#FFFFFF"]],["5-f","Royal + accents","#115EF3",["#FFFFFF","#ff5a3c","#FFFF00","#ffb43a"]],["5-h","Lt blue + accents","#C5E9FF",["#115EF3","#FFFF00","#EC0648","#ffb43a"]],["5-q","Dark purple + accents","#5718C0",["#AB77FF","#D5BBFF","#ffb43a","#FFFFFF"]],["5-r","Lt purple + accents","#D5BBFF",["#5718C0","#AB77FF","#ffb43a","#FFFFFF"]],["5-s","Black + purple","#000000",["#5718C0","#AB77FF","#D5BBFF","#ffb43a"]],["5-i","Green + accents","#3a0e05",["#C8FF66","#FFFF00","#ff5a3c","#ffb43a"]],["5-n","Teal / cyan","#3a0e05",["#ff5a3c","#C5E9FF","#C8FF66","#FFFFFF"]],["5-k","Yellow + accents","#FFFF00",["#115EF3","#EC0648","#000000","#ffb43a"]],["5-b","Pink + accents","#FFC4D8",["#C8FF66","#FFFFFF","#EC0648","#ffb43a"]],["5-j","Red + accents","#EC0648",["#FFFFFF","#FFC4D8","#FFFF00","#115EF3"]],["5-l","Lt pink + accents","#FFC4D8",["#EC0648","#ff5a3c","#115EF3","#FFFF00"]],["5-o","Hot pink + lime","#F57EC3",["#ffb43a","#FFFFFF","#115EF3","#FFFF00"]],["5-a","Olive + accents","#403700",["#ff5a3c","#115EF3","#C8FF66","#ffb43a"]],["5-d","White + accents","#FFFFFF",["#115EF3","#FFFF00","#ffb43a","#C8FF66"]],["5-e","Sage + accents","#E5ECE7",["#403700","#ffb43a","#FFFF00","#115EF3"]],["5-g","Black + accents","#000000",["#ffb43a","#F57EC3","#FFFFFF","#ff5a3c"]],["5-m","Olive / yellow","#403700",["#FFFF00","#ffb43a","#D9D7CC","#EC0648"]],["5-p","White / multi","#FFFFFF",["#115EF3","#EC0648","#ffb43a","#403700"]]],as=[["2-a","Cyan / Lime","#ff5a3c",["#ff5a3c","#ffb43a"]],["2-d","Olive / Cyan","#403700",["#403700","#ff5a3c"]],["2-m","Lt blue / Royal","#C5E9FF",["#C5E9FF","#115EF3"]],["2-p","Royal / Cyan","#115EF3",["#115EF3","#ff5a3c"]],["2-w","Baby blue / Blue","#C5E9FF",["#3FB5FE","#115EF3"]],["2-aa","Dark purple / Lt purple","#5718C0",["#5718C0","#D5BBFF"]],["2-ab","Dark purple / Lime","#5718C0",["#5718C0","#ffb43a"]],["2-ac","Purple / White","#5718C0",["#AB77FF","#FFFFFF"]],["2-ad","Lt purple / Dark purple","#D5BBFF",["#D5BBFF","#5718C0"]],["2-ae","Black / Purple","#000000",["#000000","#AB77FF"]],["2-af","Dark purple / Cyan","#5718C0",["#5718C0","#ff5a3c"]],["2-c","Green / Cyan","#3a0e05",["#3a0e05","#ff5a3c"]],["2-f","Sage / Lime","#96AFAC",["#96AFAC","#ffb43a"]],["2-h","Green / Red","#3a0e05",["#3a0e05","#EC0648"]],["2-i","Green / Lime","#3a0e05",["#3a0e05","#ffb43a"]],["2-v","Lt lime / Green","#C8FF66",["#C8FF66","#3a0e05"]],["2-y","Teal / Lt blue","#3a0e05",["#3a0e05","#C5E9FF"]],["2-e","Yellow / Black","#FFFF00",["#FFFF00","#000000"]],["2-g","Lime / Red","#ffb43a",["#ffb43a","#EC0648"]],["2-j","Olive / Lime","#403700",["#403700","#ffb43a"]],["2-k","Lime / Pink","#C8FF66",["#C8FF66","#FFC4D8"]],["2-x","Yellow / Blue","#FFFF00",["#FFFF00","#115EF3"]],["2-b","Pink / Red","#FFC4D8",["#FFC4D8","#EC0648"]],["2-n","White / Red","#FFFFFF",["#FFFFFF","#EC0648"]],["2-q","Red / Pink","#EC0648",["#EC0648","#FFC4D8"]],["2-t","Black / Pink","#000000",["#000000","#F57EC3"]],["2-z","Pink / White","#F57EC3",["#F57EC3","#FFFFFF"]],["2-l","Olive / Lt brown","#403700",["#403700","#D9D7CC"]],["2-o","Sage / Brown","#E5ECE7",["#E5ECE7","#403700"]],["2-r","Black / White","#000000",["#000000","#FFFFFF"]],["2-s","Black / Lime","#000000",["#000000","#ffb43a"]],["2-u","Olive / Yellow","#403700",["#403700","#FFFF00"]],["3-c","Cyan / blue / yellow","#ff5a3c",["#115EF3","#FFFF00","#FFFFFF"]],["3-d","White / blue / lime","#FFFFFF",["#115EF3","#ffb43a","#C8FF66"]],["3-e","Lt blue / royal / yellow","#C5E9FF",["#115EF3","#3FB5FE","#FFFF00"]],["3-g","Royal / white / cyan","#115EF3",["#FFFFFF","#ff5a3c","#FFFF00"]],["3-p","Baby blue / royal / pink","#C5E9FF",["#115EF3","#F57EC3","#FFFF00"]],["3-q","Purple ramp","#5718C0",["#5718C0","#AB77FF","#D5BBFF"]],["3-r","Dark purple / lime / white","#5718C0",["#ffb43a","#FFFFFF","#D5BBFF"]],["3-s","Dark purple / cyan / lime","#5718C0",["#ff5a3c","#ffb43a","#AB77FF"]],["3-t","Lt purple / purple / black","#D5BBFF",["#AB77FF","#5718C0","#000000"]],["3-i","Green / lime / yellow","#3a0e05",["#ffb43a","#FFFF00","#C8FF66"]],["3-n","Teal / cyan / lime","#3a0e05",["#ff5a3c","#C8FF66","#FFFF00"]],["3-k","Yellow / blue / red","#FFFF00",["#115EF3","#EC0648","#000000"]],["3-b","Pink / white / red","#FFC4D8",["#FFFFFF","#EC0648","#ffb43a"]],["3-j","Red / pink / white","#EC0648",["#FFC4D8","#FFFFFF","#FFFF00"]],["3-m","Lt pink / red / cyan","#FFC4D8",["#EC0648","#ff5a3c","#FFFF00"]],["3-a","Olive / cyan / lime","#403700",["#ff5a3c","#ffb43a","#C8FF66"]],["3-f","Sage / brown / lime","#E5ECE7",["#403700","#ffb43a","#FFFF00"]],["3-h","Black / lime / pink","#000000",["#ffb43a","#F57EC3","#FFFFFF"]],["3-l","Olive / yellow / pink","#403700",["#FFFF00","#F57EC3","#ff5a3c"]],["3-o","Black / white / blue","#000000",["#FFFFFF","#115EF3","#ffb43a"]],...ar.map(([a,b,c,d])=>[`4${a.slice(1)}`,b,c,d.slice(0,3)]),...ar].map(([a,b,c,d])=>({id:a,label:b,background:c,marks:d}));function at(a){if(null==a||""===a)return null;let b=as.findIndex(b=>b.id===a);return b<0?null:b}function au(a){return[parseInt(a.slice(1,3),16)/255,parseInt(a.slice(3,5),16)/255,parseInt(a.slice(5,7),16)/255]}function av(a){if(a.custom)return a.marks;let b=a.background.toUpperCase(),c=a.marks.filter(a=>a.toUpperCase()!==b);return c.length?c:a.marks}function aw(a,b,c){let d=Number(a),e=Number.isInteger(d)&&d>=0&&d<as.length;return w(as[e?d:c],b)}function ax(a,b){let{gl:c}=a,d="linear"===b.filter?c.LINEAR:c.NEAREST,e=1===b.unit?c.TEXTURE1:c.TEXTURE0,f=null;return{bind:(b,g)=>(c.activeTexture(e),f?.generation!==a.generation&&(f=function(a,b){let{gl:c}=a,d=c.createTexture();return c.bindTexture(c.TEXTURE_2D,d),c.texParameteri(c.TEXTURE_2D,c.TEXTURE_MIN_FILTER,b),c.texParameteri(c.TEXTURE_2D,c.TEXTURE_MAG_FILTER,b),c.texParameteri(c.TEXTURE_2D,c.TEXTURE_WRAP_S,c.CLAMP_TO_EDGE),c.texParameteri(c.TEXTURE_2D,c.TEXTURE_WRAP_T,c.CLAMP_TO_EDGE),{generation:a.generation,texture:d,framebuffer:c.createFramebuffer(),width:0,height:0}}(a,d)),(f.width!==b||f.height!==g)&&(c.bindTexture(c.TEXTURE_2D,f.texture),c.bindBuffer(c.PIXEL_UNPACK_BUFFER,null),c.texImage2D(c.TEXTURE_2D,0,c.RGBA8,b,g,0,c.RGBA,c.UNSIGNED_BYTE,null),c.bindFramebuffer(c.FRAMEBUFFER,f.framebuffer),c.framebufferTexture2D(c.FRAMEBUFFER,c.COLOR_ATTACHMENT0,c.TEXTURE_2D,f.texture,0),f.width=b,f.height=g),c.bindFramebuffer(c.FRAMEBUFFER,f.framebuffer),f.texture),release(){f?.generation===a.generation&&(c.deleteFramebuffer(f.framebuffer),c.deleteTexture(f.texture)),f=null}}}let ay=`#version 300 es
in vec2 a; void main(){ gl_Position = vec4(a,0.0,1.0); }`,az=`#version 300 es
precision highp float;
out vec4 O;

uniform sampler2D uWire;
uniform vec2  uRes;
uniform float uSeed, uTime, uPhase, uLock, uInvert;
uniform float uSplit;
uniform float uRadius, uDist, uFocal, uShells, uGap, uShellFade, uXray;
uniform float uMode, uScale, uCells, uMetric, uBorder, uGridN;
uniform float uLight, uLightA, uLightY, uRim, uLift;
uniform float uContrast, uSteps, uSnap, uQMode, uQJitter, uQTwist, uQMetric;
uniform float uUnit, uPitch, uVert, uRegions, uAttach, uSurfLines;
uniform float uOffset, uShiftR, uShiftB, uRowShift, uShear;
uniform float uRotX, uRotY, uSpinX, uSpinY, uMorph, uRoll;
uniform float uNoYellow;
uniform float uPalOn, uPalN;
uniform vec3  uBg;
uniform float uBackgroundTransparent;
uniform float uPremultiply;
uniform vec3  uPal[4];
uniform sampler2D uPlate;
uniform float uPlateOn, uPlateMask, uPlateInfuse, uPlateFit, uPlateScale, uPlateHold, uPlateInvert;
uniform vec2  uPlateRes;

float hash11(float p){ p=fract(p*0.1031); p*=p+33.33; p*=p+p; return fract(p); }
float hash21(vec2 p){
  vec3 p3=fract(vec3(p.xyx)*0.1031); p3+=dot(p3,p3.yzx+33.33);
  return fract((p3.x+p3.y)*p3.z);
}
vec2 hash22(vec2 p){
  vec3 p3=fract(vec3(p.xyx)*vec3(0.1031,0.1030,0.0973)); p3+=dot(p3,p3.yzx+33.33);
  return fract((p3.xx+p3.yz)*p3.zy);
}
float hash31(vec3 p){ p=fract(p*0.1031); p+=dot(p,p.yzx+33.33); return fract((p.x+p.y)*p.z); }
vec3 hash33(vec3 p){
  p=fract(p*vec3(0.1031,0.1030,0.0973)); p+=dot(p,p.yxz+33.33);
  return fract((p.xxy+p.yxx)*p.zyx);
}
float vnoise3(vec3 p){
  vec3 i=floor(p), f=fract(p); f=f*f*(3.0-2.0*f);
  float a=mix(mix(hash31(i),             hash31(i+vec3(1,0,0)),f.x),
              mix(hash31(i+vec3(0,1,0)), hash31(i+vec3(1,1,0)),f.x), f.y);
  float b=mix(mix(hash31(i+vec3(0,0,1)), hash31(i+vec3(1,0,1)),f.x),
              mix(hash31(i+vec3(0,1,1)), hash31(i+vec3(1,1,1)),f.x), f.y);
  return mix(a,b,f.z);
}
float fbm3(vec3 p){
  float s=0.0,a=0.5;
  for(int i=0;i<3;i++){ s+=a*vnoise3(p); p=p*2.03+vec3(11.3,7.7,3.1); a*=0.5; }
  return s*1.14;
}
mat3 rotX(float a){ float c=cos(a),s=sin(a); return mat3(1,0,0, 0,c,-s, 0,s,c); }
mat3 rotY(float a){ float c=cos(a),s=sin(a); return mat3(c,0,s, 0,1,0, -s,0,c); }
float mdist(vec3 r){
  return mix(abs(r.x)+abs(r.y)+abs(r.z), max(max(abs(r.x),abs(r.y)),abs(r.z)), uMetric);
}
float cellField(vec3 p, float cs){
  vec3 g=p*uCells, i=floor(g), f=fract(g);
  float d1=1e9,d2=1e9,id=0.0;
  for(int z=-1;z<=1;z++){
    for(int y=-1;y<=1;y++){
      for(int x=-1;x<=1;x++){
        vec3 o=vec3(float(x),float(y),float(z));
        vec3 c=0.15+0.70*hash33(i+o+uSeed*11.0);
        float ph=hash31(i+o+uSeed*4.0)*6.2832;
        c+=vec3(sin(uTime*1.3+ph),cos(uTime*1.1+ph),sin(uTime*0.9+ph))*uMorph*0.55;
        float d=mdist(o+c-f);
        if(d<d1){ d2=d1; d1=d; id=hash31(i+o+uSeed*5.0); }
        else if(d<d2){ d2=d; }
      }
    }
  }
  return mix(id,1.0-d1,0.55) + uBorder*(1.0-smoothstep(0.0,0.16,d2-d1)) + cs*0.09;
}
float surface(vec3 n, float cs){
  if(uMode < 0.5) return fbm3(n*uScale*4.0 + uSeed + cs*1.7 + uTime*uMorph*0.4)*1.25 - 0.12;
  if(uMode < 1.5) return cellField(n*uScale*4.0 + uSeed, cs);
  float lat = asin(clamp(n.y,-1.0,1.0))/3.14159 + 0.5;
  float lon = atan(n.z,n.x)/6.28318 + 0.5;
  vec2 e = abs(fract(vec2(lon,lat)*uGridN + uTime*uMorph*0.3) - 0.5);
  return 1.0 - 2.0*min(e.x,e.y) + cs*0.07;
}
float regionId(vec2 uv){
  vec2 g=uv*vec2(uRegions*1.4,uRegions*0.8)+uSeed;
  vec2 i=floor(g), f=fract(g);
  float best=1e9; vec2 bid=i;
  for(int y=-1;y<=1;y++){
    for(int x=-1;x<=1;x++){
      vec2 o=vec2(float(x),float(y));
      vec2 d=o+hash22(i+o+uSeed*7.0)-f; d.y*=1.6;
      float m=dot(d,d);
      if(m<best){ best=m; bid=i+o; }
    }
  }
  return hash21(bid+uSeed*3.0);
}

// screen-space sample snap: stair (X only), square (L1 / manhattan voronoi on this world),
// or manhattan mode (blend via uQMetric). jitter 0 + square = diamond pixel cells.
vec2 qSnap(vec2 p, float cell){
  if(uQMode < 0.5){
    p.x = floor(p.x/cell)*cell;
    return p;
  }
  float ang = uQTwist * 0.785398;
  float cs = cos(ang), sn = sin(ang);
  vec2 origin = 0.5 * uRes;
  vec2 q = p - origin;
  vec2 r = vec2(cs*q.x - sn*q.y, sn*q.x + cs*q.y);
  vec2 g = r / max(cell, 1.0);
  vec2 i = floor(g), f = fract(g);
  float best = 1e9;
  vec2 hit = r;
  float metric = uQMode < 1.5 ? 0.0 : uQMetric;
  for(int y=-1;y<=1;y++){
    for(int x=-1;x<=1;x++){
      vec2 o = vec2(float(x), float(y));
      vec2 h = hash22(i+o+uSeed*13.0);
      float ph = hash21(i+o+uSeed*6.0)*6.2832;
      vec2 c = mix(vec2(0.5), 0.08+0.84*h, uQJitter);
      c += vec2(sin(uTime*1.3+ph), cos(uTime*1.1+ph))*uMorph*0.45*uQJitter;
      vec2 d = o+c-f;
      float m = mix(abs(d.x)+abs(d.y), max(abs(d.x),abs(d.y)), metric);
      if(m < best){
        best = m;
        hit = (i+o+c)*cell;
      }
    }
  }
  return origin + vec2(cs*hit.x + sn*hit.y, -sn*hit.x + cs*hit.y);
}

vec2 plateUV(vec2 spx){
  vec2 uv = spx / max(uRes, vec2(1.0));
  float sc = max(uPlateScale, 0.01);
  if(uPlateFit < 0.5) return (uv - 0.5) / sc + 0.5;
  vec2 pr = max(uPlateRes, vec2(1.0));
  float canvasA = uRes.x / max(uRes.y, 1.0);
  float plateA  = pr.x / max(pr.y, 1.0);
  vec2 fitXY = (uPlateFit < 1.5)
    ? (plateA > canvasA ? vec2(1.0, canvasA/plateA) : vec2(plateA/canvasA, 1.0))
    : (plateA > canvasA ? vec2(plateA/canvasA, 1.0) : vec2(1.0, canvasA/plateA));
  return (uv - 0.5) / (fitXY * sc) + 0.5;
}
vec4 plateSample(vec2 p){
  if(uPlateOn < 0.5) return vec4(0.0);
  vec2 uv = plateUV(p);
  if(min(uv.x, uv.y) < 0.0 || max(uv.x, uv.y) > 1.0) return vec4(0.0);
  return vec4(texture(uPlate, uv).rgb, 1.0);
}

// the phase macro: each stage of the destruction fades in over its own span
float w(float a, float b){ return uLock > 0.5 ? 1.0 : smoothstep(a, b, uPhase); }

void main(){
  float wQuant  = w(0.05, 0.45);
  float wDither = w(0.15, 0.60);
  float wShift  = w(0.35, 0.90);
  float wSolid  = w(0.45, 1.00);

  vec2  px   = floor(gl_FragCoord.xy);
  float unit = max(1.0, mix(1.0, floor(uUnit), wDither));
  vec2  qpx  = vec2(px.x, floor(px.y/unit)*unit);
  vec2  uvs  = qpx/uRes;

  float rid   = regionId(uvs*3.0);
  float pitch = max(1.0, floor(mix(1.0,4.0,hash11(rid*3.13))*uPitch));
  float nqT   = floor(mix(0.35,1.0,hash11(rid*7.77))*uSteps) + 2.0;
  float nq    = mix(96.0, nqT, wQuant);
  float phase = hash11(rid*11.11);
  float snap  = max(1.0, floor(mix(1.0, mix(1.0,uSnap, uQMode < 0.5 ? wShift : wQuant), hash11(rid*5.55))));
  bool  vert  = hash11(rid*17.17) < uVert*wDither;
  vec2  dir   = normalize(hash22(vec2(rid,rid*2.0))*2.0 - 1.0 + vec2(1e-3,1e-3));

  float rowi  = floor(px.y/unit);
  float shift = ((hash11(rowi*0.137 + uSeed*3.0)*2.0-1.0)*uRowShift
                + (uvs.y-0.5)*uShear) * wShift;

  mat3 M = rotY(uRotY + uTime*uSpinY) * rotX(uRotX + uTime*uSpinX);
  vec3 L = normalize(vec3(cos(uLightA), uLightY, sin(uLightA)));
  vec3 ro = vec3(0.0, 0.0, -uDist);

  vec3 col = vec3(0.0);
  vec3 pCol = vec3(0.0);
  float pA = 0.0;
  for(int c=0;c<3;c++){
    float cf  = float(c);
    float chs = ((cf < 0.5) ? uShiftR : ((cf > 1.5) ? uShiftB : 0.0)) * wShift;

    vec2 spx = vec2(qpx.x + shift + chs, qpx.y) + dir*uOffset*(cf-1.0)*wShift;
    vec2 raw = spx;
    spx = qSnap(spx, snap);
    if(uQMode < 0.5) spx.y = floor(spx.y/unit)*unit;
    else spx = mix(raw, spx, wQuant);

    vec4 p = plateSample(uPlateHold > 0.5 ? px : spx);
    pCol[c] = p[c];
    pA = max(pA, p.a);

    // Separate the left and right hemispheres from a clean center seam.
    // The wire raster and solid ray use the same shifted coordinate so they remain aligned.
    vec2 worldPx = spx;
    float splitX = qpx.x - 0.5*uRes.x;
    float splitGap = uSplit * 0.22 * uRes.y;
    bool splitVoid = abs(splitX) < splitGap;
    worldPx.x -= sign(splitX) * splitGap;

    // A — the rasterized vector graticule, displaced with everything else
    float wire = texture(uWire, worldPx/uRes).r;

    // B — the shaded solid, same camera, same rotation
    vec2 sp = (worldPx - 0.5*uRes)/uRes.y;
    vec3 rd = normalize(vec3(sp.x, sp.y, uFocal));
    float b  = dot(ro, rd), c0 = dot(ro, ro);
    float solid = 0.0;
    vec3  nBand = vec3(0.0);
    float graze = 0.0;
    bool  got   = false;

    for(int i=0;i<4;i++){
      if(float(i) >= uShells) break;
      float R = uRadius*(1.0 - float(i)*uGap);
      if(R <= 0.02) break;
      float h = b*b - (c0 - R*R);
      if(h < 0.0) continue;
      h = sqrt(h);
      float fade = float(i)*uShellFade;
      vec3 nn = normalize(ro + rd*(-b - h));
      if(!got){ nBand = M*nn; graze = abs(dot(nn,-rd)); got = true; }
      float s = surface(M*nn, cf*0.37)
              + uLight*(max(dot(nn,L),0.0) - 0.5)
              + uRim*pow(1.0 - abs(dot(nn,-rd)), 2.0);
      solid = max(solid, s - fade);
      if(uXray > 0.5){
        vec3 nf = normalize(ro + rd*(-b + h));
        solid = max(solid, surface(M*nf, cf*0.37)
                         + uLight*(max(dot(nf,L),0.0) - 0.5) - fade - 0.22);
      }
    }

    float v = mix(wire, clamp(solid,0.0,1.5), wSolid);
    v = clamp((v-0.5)*mix(1.0,uContrast,wQuant) + 0.5 + uLift*wQuant, 0.0, 1.0);

    float qv = floor(v*nq + phase)/nq;

    float scoord = (vert ? spx.x : qpx.y)/unit;
    float ocoord = (vert ? nBand.x : nBand.y)*uSurfLines;
    float att    = got ? uAttach*wDither*smoothstep(0.0,0.30,graze) : 0.0;
    float coord  = floor(mix(scoord, ocoord, att));
    float band   = (mod(coord + phase*pitch - uTime*uRoll*60.0, pitch) + 0.5)/pitch;

    // at phase 0 this is a plain 0.5 threshold on clean coverage
    col[c] = splitVoid ? 0.0 : step(mix(0.5, band, wDither), mix(v, qv, wQuant));
  }

  if(uNoYellow > 0.5 && col.r > 0.5 && col.g > 0.5 && col.b < 0.5){
    if(hash11(rid*23.0) < 0.5) col.g = 0.0; else col.r = 0.0;
  }
  if(uInvert > 0.5) col = 1.0 - col;

  float coverage = max(col.r,max(col.g,col.b));
  vec3 outc = col;
  if(uPalOn > 0.5){
    float code = (col.r>0.5?1.0:0.0) + (col.g>0.5?2.0:0.0) + (col.b>0.5?4.0:0.0);
    outc = uBg;
    if(code > 0.5) outc = uPal[int(mod(code-1.0, max(uPalN,1.0)))];
  }
  if(uPlateOn > 0.5){
    float hit = max(col.r, max(col.g, col.b));
    outc = mix(outc, pCol, pA * mix(uPlateMask, uPlateInfuse, hit));
    coverage = mix(coverage,1.0,pA * mix(uPlateMask,uPlateInfuse,hit));
  }
  outc = mix(outc, vec3(1.0) - outc, uPlateInvert);
  O = vec4(outc,mix(1.0,coverage,uBackgroundTransparent));
  if(uPremultiply>.5) O.rgb=clamp(O.rgb,0.0,1.0)*O.a;
}`,aA=[{key:"uPhase",min:0,max:1,def:0},{key:"uMeridians",min:0,max:24,def:6,cpu:!0},{key:"uParallels",min:0,max:24,def:7,cpu:!0},{key:"uSplit",min:0,max:1,def:0},{key:"uWeight",min:.4,max:12,def:2.9,cpu:!0},{key:"uRough",min:0,max:24,def:1.1,cpu:!0},{key:"uResPts",min:5,max:160,def:80,cpu:!0},{key:"uGapMul",min:.4,max:4,def:1,cpu:!0},{key:"uTrim",min:0,max:1,def:1,cpu:!0},{key:"uTrimOff",min:0,max:1,def:0,cpu:!0},{key:"uTrimStag",min:0,max:1,def:0,cpu:!0},{key:"uTrimTravel",min:0,max:1,def:0,cpu:!0},{key:"uRadius",min:.2,max:2.4,def:1.05},{key:"uDist",min:1.6,max:9,def:3.2},{key:"uFocal",min:.5,max:4,def:1.6},{key:"uShells",min:1,max:4,def:1},{key:"uGap",min:.02,max:.45,def:.16},{key:"uShellFade",min:0,max:.6,def:.12},{key:"uScale",min:.15,max:4,def:.9},{key:"uGridN",min:2,max:48,def:16},{key:"uCells",min:.3,max:5,def:1.3},{key:"uMetric",min:0,max:1,def:1},{key:"uBorder",min:0,max:1,def:.35},{key:"uLight",min:0,max:1.6,def:.85},{key:"uLightA",min:-3.15,max:3.15,def:-.9},{key:"uLightY",min:-1.5,max:1.5,def:.45},{key:"uRim",min:0,max:1.2,def:.3},{key:"uLift",min:-.5,max:.5,def:0},{key:"uContrast",min:.6,max:5,def:2},{key:"uSteps",min:2,max:16,def:8},{key:"uSnap",min:1,max:96,def:4},{key:"uQJitter",min:0,max:1,def:0},{key:"uQTwist",min:0,max:1,def:0},{key:"uQMetric",min:0,max:1,def:0},{key:"uUnit",min:1,max:24,def:3},{key:"uAttach",min:0,max:1,def:0},{key:"uSurfLines",min:4,max:160,def:44},{key:"uPitch",min:1,max:5,def:1.75},{key:"uVert",min:0,max:.4,def:.05},{key:"uRegions",min:.5,max:8,def:2},{key:"uOffset",min:0,max:24,def:3},{key:"uShiftR",min:-48,max:48,def:0},{key:"uShiftB",min:-48,max:48,def:0},{key:"uRowShift",min:0,max:80,def:0},{key:"uShear",min:-300,max:300,def:0},{key:"uRotX",min:-1.6,max:1.6,def:.15},{key:"uRotY",min:-3.15,max:3.15,def:0},{key:"uSpeed",min:0,max:3,def:1,cpu:!0},{key:"uSpinY",min:-2,max:2,def:.35},{key:"uSpinX",min:-2,max:2,def:0},{key:"uMorph",min:0,max:.5,def:0},{key:"uRoll",min:0,max:1,def:0},{key:"uHold",min:0,max:24,def:0,cpu:!0}],aB=aA.filter(a=>!a.cpu).map(a=>a.key),aC=new Map([["front",[0,0]],["top",[1.5708,0]],["bottom",[-1.5708,0]],["left",[0,1.5708]],["right",[0,-1.5708]]]);function aD(a,b){let c=aA.find(b=>b.key===a);return c?Math.min(c.max,Math.max(c.min,b)):b}function aE(a,b,c){let d=a[b];return"number"==typeof d&&Number.isFinite(d)?d:c}let aF=(a,b)=>a[b]?Number(a[b]):0;function aG(a,b){return aw(a,(0,c.F)(b)?b:null,0)}let aH=`#version 300 es
in vec2 aCorner;
in vec4 aSegment;
in float aKind;
uniform vec2 uRes;
uniform float uHalf;
flat out vec4 vSegment;
flat out float vKind;
void main(){
  vSegment = aSegment;
  vKind = aKind;
  // Covers a rotated square cap's corners plus the antialiasing fringe.
  float margin = uHalf * 1.5 + 1.0;
  vec2 lo = min(aSegment.xy, aSegment.zw) - margin;
  vec2 hi = max(aSegment.xy, aSegment.zw) + margin;
  vec2 p = mix(lo, hi, aCorner);
  // Wire space is the source canvas's: pixels, y down.
  gl_Position = vec4(p.x / uRes.x * 2.0 - 1.0, 1.0 - p.y / uRes.y * 2.0, 0.0, 1.0);
}`,aI=`#version 300 es
precision highp float;
flat in vec4 vSegment;
flat in float vKind;
uniform vec2 uRes;
uniform float uHalf;
out vec4 outColor;
const int GRID = 4;
bool inside(vec2 q, vec2 a, vec2 dir, float len){
  if (vKind > 1.5) return max(abs(q.x - a.x), abs(q.y - a.y)) <= uHalf;
  float u = dot(q - a, dir);
  float v = dot(q - a, vec2(-dir.y, dir.x));
  if (vKind > 0.5) return abs(u - 0.5 * len) <= 0.5 * len + uHalf && abs(v) <= uHalf;
  return length(vec2(u - clamp(u, 0.0, len), v)) <= uHalf;
}
void main(){
  vec2 p = vec2(gl_FragCoord.x, uRes.y - gl_FragCoord.y);
  vec2 a = vSegment.xy;
  vec2 ab = vSegment.zw - a;
  float len = length(ab);
  vec2 dir = len > 1e-6 ? ab / len : vec2(1.0, 0.0);
  // Coverage from a GRID x GRID sample grid over the pixel, like Canvas's
  // supersampled antialiasing.
  float hits = 0.0;
  for (int y = 0; y < GRID; y++)
    for (int x = 0; x < GRID; x++) {
      vec2 offset = (vec2(x, y) + 0.5) / float(GRID) - 0.5;
      if (inside(p + offset, a, dir, len)) hits += 1.0;
    }
  float c = hits / float(GRID * GRID);
  outColor = vec4(c, c, c, 1.0);
}`,aJ=2*Math.PI;function aK(a,b){let c,d=(c=a,()=>{c|=0;let a=Math.imul((c=c+0x6d2b79f5|0)^c>>>15,1|c);return(((a=a+Math.imul(a^a>>>7,61|a)^a)^a>>>14)>>>0)/0x100000000}),e=[];for(let a=1;a<=b;a++)e.push([a,(2*d()-1)/a,d()*aJ]);return a=>e.reduce((b,[c,d,e])=>b+d*Math.sin(aJ*c*a+e),0)}let aL=new Map;function aM(a,b,c,d){let e=3+Math.floor(Math.min(9,.5*C(a,"uRough"))),f=`${b}|${c}|${e}|${d}`,g=aL.get(f);if(!g){let a=aK(b,e),h=aK(c,e),i=new Float64Array(d),j=new Float64Array(d);for(let b=0;b<d;b++){let c=b/d;i[b]=a(c),j[b]=h(c)}g={ox:i,oy:j},aL.size>600&&aL.clear(),aL.set(f,g)}return g}function aN(a,b){let c=C(a,"uRadius"),d=C(a,"uDist");return d<=c?b:b*C(a,"uFocal")*c/Math.sqrt(d*d-c*c)}let aO=a=>"squares"===a?"square":"round";function aP(a){let b=0;for(let c=1;c<a.length;c++)b+=Math.hypot(a[c][0]-a[c-1][0],a[c][1]-a[c-1][1]);return b}function aQ(a,b,c){let d=[],e=0;for(let f=1;f<a.length;f++){let[g,h]=a[f-1],[i,j]=a[f],k=Math.hypot(i-g,j-h),l=e,m=e+k;if(m>=b&&l<=c&&k>1e-8){let a=Math.max(0,(b-l)/k),e=Math.min(1,(c-l)/k);d.length||d.push([g+(i-g)*a,h+(j-h)*a]),d.push([g+(i-g)*e,h+(j-h)*e])}e=m}return d}let aR=(a,b)=>{let d=a[b];return(0,c.F)(d)?d:{}},aS={config:{seed:{type:"text",default:"1024",placeholder:"Seed"},newSeed:{type:"action",label:"New seed"},orb:{radius:[1.05,.2,2.4,.01],distance:[3.2,1.6,9,.05],focal:[1.6,.5,4,.01],shells:[1,1,4,1],shellGap:[.16,.02,.45,.01],shellFalloff:[.12,0,.6,.01],xray:!1},surface:{mode:{type:"select",options:[{value:"0",label:"Noise"},{value:"1",label:"Cells"},{value:"2",label:"Lat/lon"}],default:"0"},scale:[.9,.15,4,.05],latLon:[16,2,48,1],cells:[1.3,.3,5,.05],metric:[1,0,1,.01],cellEdge:[.35,0,1,.01]},light:{light:[.85,0,1.6,.01],angle:[-.9,-3.15,3.15,.01],height:[.45,-1.5,1.5,.01],rim:[.3,0,1.2,.01],lift:[0,-.5,.5,.01]},quantize:{mode:{type:"select",options:[{value:"0",label:"Stair"},{value:"1",label:"Square"},{value:"2",label:"Manhattan"}],default:"0"},contrast:[2,.6,5,.05],levels:[8,2,16,1],cellSize:[4,1,96,1],jitter:[0,0,1,.01],twist:[0,0,1,.01],quantMetric:[0,0,1,.01],noYellow:!0},dither:{scanline:[1,1,24,1],attach:[0,0,1,.01],surfaceLines:[44,4,160,1],pitch:[1.75,1,5,.25],vertical:[.05,0,.4,.01],regions:[2,.5,8,.1]},shift:{channelSkew:[3,0,24,.5],redX:[0,-48,48,1],blueX:[0,-48,48,1],rowJitter:[0,0,80,.5],shear:[0,-300,300,1]},backdrop:{amount:[0,0,1,.01],scale:[3.5,.5,12,.1]},motion:{animate:!1,pitchX:[.15,-1.6,1.6,.01],turnY:[0,-3.15,3.15,.01],speed:[1,0,3,.05],spinY:[.35,-2,2,.01],spinX:[0,-2,2,.01],morph:[0,0,.5,.005],roll:[0,0,1,.01],frameHold:[0,0,24,1]},output:{resolution:{type:"select",options:["200","400","600","1000","1200","1800","2400"],default:"1200"},fps:{type:"select",options:["12","24","30"],default:"24"},duration:{type:"select",options:[{value:"2",label:"2 s"},{value:"4",label:"4 s"},{value:"8",label:"8 s"}],default:"4"},randomize:{type:"action"},savePng:{type:"action",label:"Save PNG"},copySvg:{type:"action",label:"Copy SVG"},saveSvg:{type:"action",label:"Download SVG"},saveMp4:{type:"action",label:"Save MP4"},saveGif:{type:"action",label:"Save GIF"},saveJson:{type:"action",label:"Save JSON"},loadJson:{type:"action",label:"Load JSON"},reset:{type:"action"}}},toDial:function(a){let{P:b}=a;return{seed:String(a.seed??1024),orb:{radius:b.uRadius,distance:b.uDist,focal:b.uFocal,shells:b.uShells,shellGap:b.uGap,shellFalloff:b.uShellFade,xray:!!a.xray},surface:{mode:String(0|Number(a.mode)),scale:b.uScale,latLon:b.uGridN,cells:b.uCells,metric:b.uMetric,cellEdge:b.uBorder},light:{light:b.uLight,angle:b.uLightA,height:b.uLightY,rim:b.uRim,lift:b.uLift},quantize:{mode:String(0|Number(a.qMode)),contrast:b.uContrast,levels:b.uSteps,cellSize:b.uSnap,jitter:b.uQJitter,twist:b.uQTwist,quantMetric:b.uQMetric,noYellow:!!a.noYellow},dither:{scanline:b.uUnit,attach:b.uAttach,surfaceLines:b.uSurfLines,pitch:b.uPitch,vertical:b.uVert,regions:b.uRegions},shift:{channelSkew:b.uOffset,redX:b.uShiftR,blueX:b.uShiftB,rowJitter:b.uRowShift,shear:b.uShear},backdrop:{amount:b.uBack,scale:b.uBackScale},motion:{animate:!!a.anim,pitchX:b.uRotX,turnY:b.uRotY,speed:b.uSpeed,spinY:b.uSpinY,spinX:b.uSpinX,morph:b.uMorph,roll:b.uRoll,frameHold:b.uHold},output:{resolution:String(a.resW||1200),fps:String(a.expFps||24),duration:String(a.expDur||4)}}},fromDial:function(a){let b=aR(a,"orb"),c=aR(a,"surface"),d=aR(a,"light"),e=aR(a,"quantize"),f=aR(a,"dither"),g=aR(a,"shift"),h=aR(a,"backdrop"),i=aR(a,"motion"),j=aR(a,"output");return{seed:parseInt(String(a.seed),10)||0,mode:Number(c.mode),qMode:Number(e.mode),xray:+!!b.xray,noYellow:+!!e.noYellow,anim:!!i.animate,resW:Number(j.resolution),expFps:Number(j.fps),expDur:Number(j.duration),P:{uRadius:b.radius,uDist:b.distance,uFocal:b.focal,uShells:b.shells,uGap:b.shellGap,uShellFade:b.shellFalloff,uScale:c.scale,uGridN:c.latLon,uCells:c.cells,uMetric:c.metric,uBorder:c.cellEdge,uLight:d.light,uLightA:d.angle,uLightY:d.height,uRim:d.rim,uLift:d.lift,uContrast:e.contrast,uSteps:e.levels,uSnap:e.cellSize,uQJitter:e.jitter,uQTwist:e.twist,uQMetric:e.quantMetric,uUnit:f.scanline,uAttach:f.attach,uSurfLines:f.surfaceLines,uPitch:f.pitch,uVert:f.vertical,uRegions:f.regions,uOffset:g.channelSkew,uShiftR:g.redX,uShiftB:g.blueX,uRowShift:g.rowJitter,uShear:g.shear,uBack:h.amount,uBackScale:h.scale,uRotX:i.pitchX,uRotY:i.turnY,uSpeed:i.speed,uSpinY:i.spinY,uSpinX:i.spinX,uMorph:i.morph,uRoll:i.roll,uHold:i.frameHold}}}},aT=(a,b,c,d,e)=>({key:a,min:b,max:c,default:d,...e?{cpu:e}:{}}),aU=[aT("uRadius",.2,2.4,1.05),aT("uDist",1.6,9,3.2),aT("uFocal",.5,4,1.6),aT("uShells",1,4,1),aT("uGap",.02,.45,.16),aT("uShellFade",0,.6,.12),aT("uScale",.15,4,.9),aT("uGridN",2,48,16),aT("uCells",.3,5,1.3),aT("uMetric",0,1,1),aT("uBorder",0,1,.35),aT("uLight",0,1.6,.85),aT("uLightA",-3.15,3.15,-.9),aT("uLightY",-1.5,1.5,.45),aT("uRim",0,1.2,.3),aT("uLift",-.5,.5,0),aT("uContrast",.6,5,2),aT("uSteps",2,16,8),aT("uSnap",1,96,4),aT("uQJitter",0,1,0),aT("uQTwist",0,1,0),aT("uQMetric",0,1,0),aT("uUnit",1,24,1),aT("uAttach",0,1,0),aT("uSurfLines",4,160,44),aT("uPitch",1,5,1.75),aT("uVert",0,.4,.05),aT("uRegions",.5,8,2),aT("uOffset",0,24,3),aT("uShiftR",-48,48,0),aT("uShiftB",-48,48,0),aT("uRowShift",0,80,0),aT("uShear",-300,300,0),aT("uBack",0,1,0),aT("uBackScale",.5,12,3.5),aT("uRotX",-1.6,1.6,.15),aT("uRotY",-3.15,3.15,0),aT("uSpeed",0,3,1,!0),aT("uSpinY",-2,2,.35),aT("uSpinX",-2,2,0),aT("uMorph",0,.5,0),aT("uRoll",0,1,0),aT("uHold",0,24,0,!0)],aV=aU.filter(a=>!a.cpu).map(a=>a.key);function aW(a,b){let c=aU.find(b=>b.key===a);return c?Math.min(c.max,Math.max(c.min,b)):b}let aX=`#version 300 es
in vec2 a; void main(){ gl_Position = vec4(a,0.0,1.0); }`,aY=`#version 300 es
precision highp float;
out vec4 O;

uniform vec2  uRes;
uniform float uSeed, uTime;
uniform float uRadius, uDist, uFocal, uShells, uGap, uShellFade, uXray;
uniform float uMode, uScale, uCells, uMetric, uBorder, uGridN;
uniform float uLight, uLightA, uLightY, uRim, uLift;
uniform float uContrast, uSteps, uSnap, uQMode, uQJitter, uQTwist, uQMetric;
uniform float uUnit, uPitch, uVert, uRegions, uAttach, uSurfLines;
uniform float uOffset, uShiftR, uShiftB, uRowShift, uShear;
uniform float uBack, uBackScale;
uniform float uRotX, uRotY, uSpinX, uSpinY, uMorph, uRoll;
uniform float uNoYellow;
uniform float uPalOn, uPalN;
uniform vec3  uBg;
uniform float uBackgroundTransparent;
uniform float uPremultiply;
uniform vec3  uPal[4];
uniform sampler2D uPlate;
uniform float uPlateOn, uPlateMask, uPlateInfuse, uPlateFit, uPlateScale, uPlateHold, uPlateInvert;
uniform vec2  uPlateRes;


float hash11(float p){ p=fract(p*0.1031); p*=p+33.33; p*=p+p; return fract(p); }
float hash21(vec2 p){
  vec3 p3=fract(vec3(p.xyx)*0.1031); p3+=dot(p3,p3.yzx+33.33);
  return fract((p3.x+p3.y)*p3.z);
}
vec2 hash22(vec2 p){
  vec3 p3=fract(vec3(p.xyx)*vec3(0.1031,0.1030,0.0973)); p3+=dot(p3,p3.yzx+33.33);
  return fract((p3.xx+p3.yz)*p3.zy);
}
float hash31(vec3 p){
  p=fract(p*0.1031); p+=dot(p,p.yzx+33.33); return fract((p.x+p.y)*p.z);
}
vec3 hash33(vec3 p){
  p=fract(p*vec3(0.1031,0.1030,0.0973)); p+=dot(p,p.yxz+33.33);
  return fract((p.xxy+p.yxx)*p.zyx);
}
float vnoise2(vec2 p){
  vec2 i=floor(p), f=fract(p); f=f*f*(3.0-2.0*f);
  return mix(mix(hash21(i),hash21(i+vec2(1,0)),f.x),
             mix(hash21(i+vec2(0,1)),hash21(i+vec2(1,1)),f.x), f.y);
}
float fbm2(vec2 p){
  float s=0.0,a=0.5; mat2 r=mat2(0.80,0.60,-0.60,0.80);
  for(int i=0;i<4;i++){ s+=a*vnoise2(p); p=r*p*2.03; a*=0.5; }
  return s;
}
float vnoise3(vec3 p){
  vec3 i=floor(p), f=fract(p); f=f*f*(3.0-2.0*f);
  float a=mix(mix(hash31(i),               hash31(i+vec3(1,0,0)),f.x),
              mix(hash31(i+vec3(0,1,0)),   hash31(i+vec3(1,1,0)),f.x), f.y);
  float b=mix(mix(hash31(i+vec3(0,0,1)),   hash31(i+vec3(1,0,1)),f.x),
              mix(hash31(i+vec3(0,1,1)),   hash31(i+vec3(1,1,1)),f.x), f.y);
  return mix(a,b,f.z);
}
float fbm3(vec3 p){
  float s=0.0,a=0.5;
  for(int i=0;i<3;i++){ s+=a*vnoise3(p); p=p*2.03+vec3(11.3,7.7,3.1); a*=0.5; }
  return s*1.14;
}
mat3 rotX(float a){ float c=cos(a),s=sin(a); return mat3(1,0,0, 0,c,-s, 0,s,c); }
mat3 rotY(float a){ float c=cos(a),s=sin(a); return mat3(c,0,s, 0,1,0, -s,0,c); }
float mdist(vec3 r){
  return mix(abs(r.x)+abs(r.y)+abs(r.z), max(max(abs(r.x),abs(r.y)),abs(r.z)), uMetric);
}

// rectilinear voronoi in 3D — cells wrap the sphere as faceted patches
float cellField(vec3 p, float cs){
  vec3 g=p*uCells, i=floor(g), f=fract(g);
  float d1=1e9,d2=1e9,id=0.0;
  for(int z=-1;z<=1;z++){
    for(int y=-1;y<=1;y++){
      for(int x=-1;x<=1;x++){
        vec3 o=vec3(float(x),float(y),float(z));
        vec3 c=0.15+0.70*hash33(i+o+uSeed*11.0);
        float ph=hash31(i+o+uSeed*4.0)*6.2832;
        c+=vec3(sin(uTime*1.3+ph),cos(uTime*1.1+ph),sin(uTime*0.9+ph))*uMorph*0.55;
        float d=mdist(o+c-f);
        if(d<d1){ d2=d1; d1=d; id=hash31(i+o+uSeed*5.0); }
        else if(d<d2){ d2=d; }
      }
    }
  }
  return mix(id,1.0-d1,0.55) + uBorder*(1.0-smoothstep(0.0,0.16,d2-d1)) + cs*0.09;
}

float surface(vec3 n, float cs){
  if(uMode < 0.5){
    return fbm3(n*uScale*4.0 + uSeed + cs*1.7 + uTime*uMorph*0.4) * 1.25 - 0.12;
  } else if(uMode < 1.5){
    return cellField(n*uScale*4.0 + uSeed, cs);
  }
  float lat = asin(clamp(n.y,-1.0,1.0))/3.14159 + 0.5;
  float lon = atan(n.z,n.x)/6.28318 + 0.5;
  vec2 e = abs(fract(vec2(lon,lat)*uGridN + uTime*uMorph*0.3) - 0.5);
  return 1.0 - 2.0*min(e.x,e.y) + cs*0.07;
}

float regionId(vec2 uv){
  vec2 g=uv*vec2(uRegions*1.4,uRegions*0.8)+uSeed;
  vec2 i=floor(g), f=fract(g);
  float best=1e9; vec2 bid=i;
  for(int y=-1;y<=1;y++){
    for(int x=-1;x<=1;x++){
      vec2 o=vec2(float(x),float(y));
      vec2 d=o+hash22(i+o+uSeed*7.0)-f; d.y*=1.6;
      float m=dot(d,d);
      if(m<best){ best=m; bid=i+o; }
    }
  }
  return hash21(bid+uSeed*3.0);
}

// screen-space sample snap: stair (X only), square (Chebyshev / glitch-dust grid),
// or manhattan (L1) voronoi. jitter 0 + square = regular pixel cells.
vec2 qSnap(vec2 p, float cell){
  if(uQMode < 0.5){
    p.x = floor(p.x/cell)*cell;
    return p;
  }
  float ang = uQTwist * 0.785398;
  float cs = cos(ang), sn = sin(ang);
  vec2 origin = 0.5 * uRes;
  vec2 q = p - origin;
  vec2 r = vec2(cs*q.x - sn*q.y, sn*q.x + cs*q.y);
  vec2 g = r / max(cell, 1.0);
  vec2 i = floor(g), f = fract(g);
  float best = 1e9;
  vec2 hit = r;
  float metric = uQMode < 1.5 ? 1.0 : uQMetric;
  for(int y=-1;y<=1;y++){
    for(int x=-1;x<=1;x++){
      vec2 o = vec2(float(x), float(y));
      vec2 h = hash22(i+o+uSeed*13.0);
      float ph = hash21(i+o+uSeed*6.0)*6.2832;
      vec2 c = mix(vec2(0.5), 0.08+0.84*h, uQJitter);
      c += vec2(sin(uTime*1.3+ph), cos(uTime*1.1+ph))*uMorph*0.45*uQJitter;
      vec2 d = o+c-f;
      float m = mix(abs(d.x)+abs(d.y), max(abs(d.x),abs(d.y)), metric);
      if(m < best){
        best = m;
        hit = (i+o+c)*cell;
      }
    }
  }
  return origin + vec2(cs*hit.x + sn*hit.y, -sn*hit.x + cs*hit.y);
}

vec2 plateUV(vec2 spx){
  vec2 uv = spx / max(uRes, vec2(1.0));
  float sc = max(uPlateScale, 0.01);
  if(uPlateFit < 0.5) return (uv - 0.5) / sc + 0.5;
  vec2 pr = max(uPlateRes, vec2(1.0));
  float canvasA = uRes.x / max(uRes.y, 1.0);
  float plateA  = pr.x / max(pr.y, 1.0);
  vec2 fitXY = (uPlateFit < 1.5)
    ? (plateA > canvasA ? vec2(1.0, canvasA/plateA) : vec2(plateA/canvasA, 1.0))
    : (plateA > canvasA ? vec2(plateA/canvasA, 1.0) : vec2(1.0, canvasA/plateA));
  return (uv - 0.5) / (fitXY * sc) + 0.5;
}
vec4 plateSample(vec2 p){
  if(uPlateOn < 0.5) return vec4(0.0);
  vec2 uv = plateUV(p);
  if(min(uv.x, uv.y) < 0.0 || max(uv.x, uv.y) > 1.0) return vec4(0.0);
  return vec4(texture(uPlate, uv).rgb, 1.0);
}

void main(){
  vec2  px   = floor(gl_FragCoord.xy);
  float unit = max(1.0, floor(uUnit));
  vec2  qpx  = vec2(px.x, floor(px.y/unit)*unit);
  vec2  uvs  = qpx/uRes;

  float rid   = regionId(uvs*3.0);
  float pitch = max(1.0, floor(mix(1.0,4.0,hash11(rid*3.13))*uPitch));
  float nq    = floor(mix(0.35,1.0,hash11(rid*7.77))*uSteps) + 2.0;
  float phase = hash11(rid*11.11);
  float snap  = max(1.0, floor(mix(1.0,uSnap,hash11(rid*5.55))));
  bool  vert  = hash11(rid*17.17) < uVert;
  vec2  dir   = normalize(hash22(vec2(rid,rid*2.0))*2.0 - 1.0 + vec2(1e-3,1e-3));

  float rowi  = floor(px.y/unit);
  float shift = (hash11(rowi*0.137 + uSeed*3.0)*2.0-1.0)*uRowShift + (uvs.y-0.5)*uShear;

  mat3 M = rotY(uRotY + uTime*uSpinY) * rotX(uRotX + uTime*uSpinX);
  vec3 L = normalize(vec3(cos(uLightA), uLightY, sin(uLightA)));
  vec3 ro = vec3(0.0, 0.0, -uDist);

  vec3 col = vec3(0.0);
  vec3 pCol = vec3(0.0);
  float pA = 0.0;
  for(int c=0;c<3;c++){
    float cf  = float(c);
    float chs = (cf < 0.5) ? uShiftR : ((cf > 1.5) ? uShiftB : 0.0);

    vec2 spx = vec2(qpx.x + shift + chs, qpx.y) + dir*uOffset*(cf-1.0);
    spx = qSnap(spx, snap);
    if(uQMode < 0.5) spx.y = floor(spx.y/unit)*unit;

    vec4 p = plateSample(uPlateHold > 0.5 ? px : spx);
    pCol[c] = p[c];
    pA = max(pA, p.a);

    vec2 sp = (spx - 0.5*uRes)/uRes.y;
    vec3 rd = normalize(vec3(sp.x, sp.y, uFocal));

    float b  = dot(ro, rd);
    float c0 = dot(ro, ro);
    float v  = -9.0;
    vec3  nBand = vec3(0.0);      // object-space normal of the outermost hit
    float graze = 0.0;
    bool  got   = false;

    for(int i=0;i<4;i++){
      if(float(i) >= uShells) break;
      float R = uRadius*(1.0 - float(i)*uGap);
      if(R <= 0.02) break;
      float h = b*b - (c0 - R*R);
      if(h < 0.0) continue;                       // ray misses this shell
      h = sqrt(h);
      float fade = float(i)*uShellFade;

      vec3 nn = normalize(ro + rd*(-b - h));      // near face
      if(!got){ nBand = M*nn; graze = abs(dot(nn,-rd)); got = true; }
      float s = surface(M*nn, cf*0.37)
              + uLight*(max(dot(nn,L),0.0) - 0.5)
              + uRim*pow(1.0 - abs(dot(nn,-rd)), 2.0);
      v = max(v, s - fade);

      if(uXray > 0.5){
        vec3 nf = normalize(ro + rd*(-b + h));    // far face, seen through
        float sf = surface(M*nf, cf*0.37)
                 + uLight*(max(dot(nf,L),0.0) - 0.5);
        v = max(v, sf - fade - 0.22);
      }
    }

    if(v < -5.0){                                  // background
      if(uBack <= 0.001) continue;
      v = fbm2(uvs*uBackScale + uSeed + cf*0.9) * uBack - (1.0 - uBack)*0.5;
    }

    v = clamp((v-0.5)*uContrast + 0.5 + uLift, 0.0, 1.0);
    float qv = floor(v*nq + phase)/nq;

    // scanline position: screen grid, or planes frozen into the orb that
    // tumble with it. eased back to screen at the limb, where object-space
    // slices would otherwise compress past one pixel.
    float scoord = (vert ? spx.x : qpx.y)/unit;
    float ocoord = (vert ? nBand.x : nBand.y)*uSurfLines;
    float att    = got ? uAttach*smoothstep(0.0, 0.30, graze) : 0.0;
    float coord  = floor(mix(scoord, ocoord, att));
    float band   = (mod(coord + phase*pitch - uTime*uRoll*60.0, pitch) + 0.5)/pitch;

    col[c] = step(band, qv);
  }

  if(uNoYellow > 0.5 && col.r > 0.5 && col.g > 0.5 && col.b < 0.5){
    if(hash11(rid*23.0) < 0.5) col.g = 0.0; else col.r = 0.0;
  }

  // the three bits index the palette; black stays the ground colour
  float coverage = max(col.r,max(col.g,col.b));
  vec3 outc = col;
  if(uPalOn > 0.5){
    float code = (col.r>0.5?1.0:0.0) + (col.g>0.5?2.0:0.0) + (col.b>0.5?4.0:0.0);
    outc = uBg;
    if(code > 0.5) outc = uPal[int(mod(code-1.0, max(uPalN,1.0)))];
  }
  if(uPlateOn > 0.5){
    float hit = max(col.r, max(col.g, col.b));
    outc = mix(outc, pCol, pA * mix(uPlateMask, uPlateInfuse, hit));
    coverage = mix(coverage,1.0,pA * mix(uPlateMask,uPlateInfuse,hit));
  }
  outc = mix(outc, vec3(1.0) - outc, uPlateInvert);
  O = vec4(outc,mix(1.0,coverage,uBackgroundTransparent));
  if(uPremultiply>.5) O.rgb=clamp(O.rgb,0.0,1.0)*O.a;
}`,aZ=(a,b)=>Object.prototype.hasOwnProperty.call(a,b),a$=(a,b)=>{let d=a[b];return(0,c.F)(d)?d:{}},a_={config:{orb:{sourceMatch:!1,brightness:[42e-5,5e-5,.02,5e-5],positionX:[0,-2,6,.01],positionY:[0,-2,6,.01],positionZ:[2.8,-2,6,.01],fov:[1,.25,2.5,.01],steps:[68,8,150,1],radius:[1.08,.2,3,.01],twist:[.5,-2,3,.01],glow:[.16,.01,1,.005],paletteGlow:!0,glowColor:{type:"color",default:"#ff5a3c"},glowColorAmount:[.28,0,1,.01],density:[.5,0,2,.01],softness:[.024,.001,.4,.001],colorWave:[4.2,-12,12,.05],colorY:[3.1,-12,12,.05]},camera:{orbitDrag:!0,orbitX:[0,-3.14,3.14,.01],orbitY:[0,-1.55,1.55,.01],zoom:[1.2,.25,4,.01],lookX:[-.16,-2,2,.01],lookY:[0,-2,2,.01]},color:{backgroundMode:{type:"select",options:[{value:"palette",label:"Palette"},{value:"black",label:"Black"},{value:"white",label:"White"},{value:"transparent",label:"Transparent"},{value:"custom",label:"Custom"}],default:"black"},backgroundColor:{type:"color",default:"#000000"},stabilizeColors:!0,phaseMatch:[.82,0,1,.01],paletteMix:[.55,0,1,.01],paletteFlow:[2.7,.1,4,.01],phaseR:[.2,-6.28,8,.01],phaseG:[2.25,-6.28,8,.01],phaseB:[4.4,-6.28,8,.01]},quantize:{amount:[0,0,1,.01],mode:{type:"select",options:[{value:"0",label:"Stair"},{value:"1",label:"Square"},{value:"2",label:"Manhattan"}],default:"0"},contrast:[.98,.6,5,.05],levels:[12,2,16,1],cellSize:[1,1,96,1],jitter:[0,0,1,.01],twist:[0,0,1,.01],quantMetric:[0,0,1,.01],crush:[0,0,1,.01]},shift:{channelSkew:[0,0,24,.5],redX:[0,-48,48,1],blueX:[0,-48,48,1],rowJitter:[0,0,80,.5],shear:[0,-300,300,1]},motion:{animate:!0,speed:[.18,0,4,.01],frameHold:[0,0,24,1]},output:{seed:{type:"text",default:"707",placeholder:"Seed"},newSeed:{type:"action",label:"New seed"},resolution:{type:"select",options:["200","400","600","1000","1200","1800","2400"],default:"1200"},fps:{type:"select",options:["12","24","30"],default:"24"},duration:{type:"select",options:[{value:"2",label:"2 s"},{value:"4",label:"4 s"},{value:"8",label:"8 s"}],default:"4"},randomize:{type:"action"},savePng:{type:"action",label:"Save PNG"},saveMp4:{type:"action",label:"Save MP4"},saveGif:{type:"action",label:"Save GIF"},saveJson:{type:"action",label:"Save JSON"},loadJson:{type:"action",label:"Load JSON"},reset:{type:"action"}}},toDial:function(a){let b=(0,c.F)(a.P)?a.P:{};return{orb:{sourceMatch:!!b.sourceMatch,brightness:b.brightness??null,positionX:b.positionX??0,positionY:b.positionY??0,positionZ:b.positionZ??null,fov:b.fov??null,steps:b.steps??null,radius:b.radius??null,twist:b.twist??null,glow:b.glow??null,paletteGlow:!1!==b.paletteGlow,glowColor:b.glowColor||"#ff5a3c",glowColorAmount:b.glowColorAmount??.28,density:b.density??null,softness:b.softness??null,colorWave:b.colorWave??null,colorY:b.colorY??null},camera:{orbitDrag:!1!==b.orbitDrag,orbitX:b.orbitX??0,orbitY:b.orbitY??0,zoom:b.zoom??null,lookX:b.lookX??null,lookY:b.lookY??null},color:{backgroundMode:b.backgroundMode||"black",backgroundColor:b.backgroundColor||"#000000",stabilizeColors:!1!==b.stabilizeColors,phaseMatch:b.phaseMatch??.82,paletteMix:b.paletteMix??null,paletteFlow:b.paletteFlow??null,phaseR:b.phaseR??null,phaseG:b.phaseG??null,phaseB:b.phaseB??null},quantize:{amount:b.quantizeAmount??null,mode:String(0|Number(a.qMode)),contrast:b.contrast??null,levels:b.levels??null,cellSize:b.cellSize??null,jitter:b.jitter??null,twist:b.gridTwist??null,quantMetric:b.quantMetric??null,crush:b.crush??null},shift:{channelSkew:b.channelSkew??null,redX:b.redX??null,blueX:b.blueX??null,rowJitter:b.rowJitter??null,shear:b.shear??null},motion:{animate:!!a.anim,speed:b.speed??null,frameHold:b.frameHold??null},output:{seed:String(a.seed??707),resolution:String(a.resW||1200),fps:String(a.expFps||24),duration:String(a.expDur||4)}}},fromDial:function(a){var b,c,d,e,f,g;let h=a$(a,"quantize"),i=a$(a,"motion"),j=a$(a,"output");return{seed:parseInt(String(j.seed),10)||0,qMode:Number(h.mode),anim:!!i.animate,resW:Number(j.resolution),expFps:Number(j.fps),expDur:Number(j.duration),P:{...{sourceMatch:!!(b=a$(a,"orb")).sourceMatch,brightness:b.brightness??null,positionX:b.positionX??null,positionY:b.positionY??null,positionZ:b.positionZ??null,fov:b.fov??null,steps:b.steps??null,radius:b.radius??null,twist:b.twist??null,glow:b.glow??null,paletteGlow:!!b.paletteGlow,glowColor:b.glowColor??null,glowColorAmount:b.glowColorAmount??null,density:b.density??null,softness:b.softness??null,colorWave:b.colorWave??null,colorY:b.colorY??null},...(c=a$(a,"camera"),d=a$(a,"color"),{orbitDrag:!!c.orbitDrag,orbitX:c.orbitX??null,orbitY:c.orbitY??null,zoom:c.zoom??null,lookX:c.lookX??null,lookY:c.lookY??null,backgroundMode:d.backgroundMode??null,backgroundColor:d.backgroundColor??null,stabilizeColors:!!d.stabilizeColors,phaseMatch:d.phaseMatch??null,paletteMix:d.paletteMix??null,paletteFlow:d.paletteFlow??null,phaseR:d.phaseR??null,phaseG:d.phaseG??null,phaseB:d.phaseB??null}),...(e=h,f=a$(a,"shift"),g=i,{quantizeAmount:e.amount??null,contrast:e.contrast??null,levels:e.levels??null,cellSize:e.cellSize??null,jitter:e.jitter??null,gridTwist:e.twist??null,quantMetric:e.quantMetric??null,crush:e.crush??null,channelSkew:f.channelSkew??null,redX:f.redX??null,blueX:f.blueX??null,rowJitter:f.rowJitter??null,shear:f.shear??null,speed:g.speed??null,frameHold:g.frameHold??null})}}}},a0=`
#version 300 es
in vec2 a;
void main(){gl_Position=vec4(a,0.0,1.0);}
`,a1=`
#version 300 es
precision highp float;
/* "Orb - Expanded" by @XorDev \xb7 https://fragcoord.xyz/s/owl9v3tg
   FragCoord Commercial License FC-M9X3-MTKC \xb7 Standard, credit required */
out vec4 O;
uniform vec2 uRes;
uniform float uTime,uSourceMatch,uBrightness,uPositionX,uPositionY,uPositionZ,uFov,uSteps,uRadius,uTwist,uGlow,uDensity,uSoftness;
uniform float uColorWave,uColorY,uOrbitX,uOrbitY,uZoom,uLookX,uLookY;
uniform vec3 uRgb;
const float HPI=1.5707963268;
void main(){
  vec2 uv=(gl_FragCoord.xy*2.0-uRes)/uRes.y;
  uv=uv/max(uZoom,.05)-vec2(uLookX,uLookY)*.35;
  vec3 ray=normalize(vec3(uv,-uFov));
  vec3 col=vec3(0.0);
  float z=0.0;
  for(int j=0;j<150;j++){
    if(float(j)>=uSteps)break;
    vec3 p=z*ray+vec3(uPositionX,uPositionY,uPositionZ);
    p.yz*=mat2(cos(uOrbitY+vec4(0.0,-HPI,HPI,0.0)));
    p.xz*=mat2(cos(uOrbitX+vec4(0.0,-HPI,HPI,0.0)));
    p.zx*=mat2(cos(uTwist*p.y+uTime+vec4(0.0,-HPI,HPI,0.0)));
    float sphere=length(p)-uRadius;
    for(float f=1.0;f<100.0;f+=f)p+=sin(p.yzx*f)/f;
    float wave=cos(3.0*p.y);
    float rawD=uGlow*max(uSoftness+uDensity*abs(wave),sphere);
    float d=mix(max(.0005,rawD),max(1e-6,rawD),uSourceMatch);
    z+=d;
    float denom=mix(max(d*z,.0005),max(d*z,1e-8),uSourceMatch);
    col+=(cos(uColorWave*wave+uColorY*p.y+uRgb)+1.5)/denom;
  }
  col=1.0-exp(-uBrightness*col);
  float vignette=1.0-smoothstep(.5,1.05,length(uv));
  O=vec4(col*mix(vignette,1.0,uSourceMatch),1.0);
}
`,a2=`
#version 300 es
precision highp float;
out vec4 O;
uniform sampler2D uScene;
uniform vec2 uRes;
uniform float uSeed,uQAmount,uQMode,uContrast,uLevels,uSnap,uJitter,uGridTwist,uQuantMetric,uCrush;
uniform float uSourceMatch,uChannelSkew,uRedX,uBlueX,uRowJitter,uShear,uStabilize,uPhaseMatch,uPaletteMix,uPaletteFlow,uPalN,uTransparent,uPaletteGlow,uGlowColorAmount;
uniform float uPremultiply;
uniform vec3 uBg,uGlowColor,uPal[4];
float hash21(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7))+uSeed)*43758.5453);}
vec3 palAt(int i){if(i<=0)return uPal[0];if(i==1)return uPal[1];if(i==2)return uPal[2];return uPal[3];}
vec3 palette(float t){
  float n=max(uPalN,1.0),x=clamp(t,0.0,.9999)*max(n-1.0,1.0),i=floor(x),f=fract(x);
  return mix(palAt(int(i)),palAt(int(min(i+1.0,n-1.0))),smoothstep(0.0,1.0,f));
}
void main(){
  vec2 frag=gl_FragCoord.xy;
  if(uSourceMatch>.5){O=texture(uScene,frag/uRes);return;}
  float angle=uGridTwist*.785398,cs=cos(angle),sn=sin(angle);
  vec2 centered=frag-.5*uRes;
  centered=mat2(cs,-sn,sn,cs)*centered;
  vec2 cell=floor(centered/max(uSnap,1.0));
  vec2 snapped=(cell+.5+uJitter*(hash21(cell)-.5))*max(uSnap,1.0);
  snapped=mat2(cs,sn,-sn,cs)*snapped+.5*uRes;
  float metric=mix(length(fract(centered/max(uSnap,1.0))-.5),
    max(abs(fract(centered/max(uSnap,1.0)).x-.5),abs(fract(centered/max(uSnap,1.0)).y-.5)),uQuantMetric);
  snapped+=vec2(metric*uQMode*uSnap*.2);
  frag=mix(frag,snapped,uQAmount);
  frag.x+=uShear*(frag.y/uRes.y-.5)+uRowJitter*(hash21(vec2(floor(frag.y/max(uSnap,1.0)),3.0))-.5);
  vec2 uv=frag/uRes,px=vec2(1.0/uRes.x,0.0);
  float skew=uChannelSkew;
  vec3 base=texture(uScene,uv).rgb;
  vec3 shifted=vec3(texture(uScene,uv+px*(uRedX+skew)).r,base.g,texture(uScene,uv+px*(uBlueX-skew)).b);
  float contrast=mix(uContrast,1.0+(uContrast-1.0)*.2,uStabilize);
  vec3 color=(shifted-.5)*contrast+.5;
  float luma=dot(max(color,0.0),vec3(.2126,.7152,.0722));
  float flow=fract(((color.r-color.b)*.55+color.g*.35+.5)*uPaletteFlow);
  vec3 tint=palette(flow);
  vec3 mapped=mix(uBg,tint,smoothstep(.005,.2,luma));
  vec3 fullColor=mix(color,mapped,uPaletteMix);
  float tintLuma=dot(max(tint,0.0),vec3(.2126,.7152,.0722));
  vec3 phaseColor=tint*(luma/max(tintLuma,.06));
  phaseColor=clamp(phaseColor,0.0,1.2);
  float phaseAmount=uPhaseMatch*(.55+uPaletteMix*.45)*smoothstep(.01,.16,luma)*smoothstep(.02,.14,tintLuma);
  vec3 stableColor=mix(color,phaseColor,phaseAmount);
  stableColor/=1.0+max(stableColor-.72,0.0)*.8;
  float stableLuma=dot(max(stableColor,0.0),vec3(.2126,.7152,.0722));
  stableColor=mix(vec3(stableLuma),stableColor,.78);
  stableColor=pow(max(stableColor,0.0),vec3(.9))*.9;
  color=mix(fullColor,stableColor,uStabilize);
  vec3 quantized=floor(max(color,0.0)*max(uLevels-1.0,1.0)+.5)/max(uLevels-1.0,1.0);
  color=mix(color,quantized,uQAmount);
  color=mix(color,floor(color*6.0+.5)/6.0,uCrush);
  float glowBand=smoothstep(.0002,.004,luma)*(1.0-smoothstep(.1,.4,luma));
  vec3 glowHue=mix(uGlowColor,palette(fract(flow+.17)),uPaletteGlow);
  vec3 glowTone=glowHue*(.28+min(luma*2.2,.72));
  color=mix(color,glowTone,uGlowColorAmount*glowBand);
  float coverage=smoothstep(.001,.04,luma);
  color=mix(mix(uBg,color,coverage),color,uTransparent);
  O=vec4(clamp(color,0.0,1.0),mix(1.0,coverage,uTransparent));
  if(uPremultiply>.5) O.rgb*=O.a;
}
`,a3=[["uBrightness","brightness"],["uPositionX","positionX"],["uPositionY","positionY"],["uPositionZ","positionZ"],["uFov","fov"],["uSteps","steps"],["uRadius","radius"],["uTwist","twist"],["uGlow","glow"],["uDensity","density"],["uSoftness","softness"],["uColorWave","colorWave"],["uColorY","colorY"],["uOrbitX","orbitX"],["uOrbitY","orbitY"],["uZoom","zoom"],["uLookX","lookX"],["uLookY","lookY"]],a4=[["uQAmount","quantizeAmount"],["uContrast","contrast"],["uLevels","levels"],["uSnap","cellSize"],["uJitter","jitter"],["uGridTwist","gridTwist"],["uQuantMetric","quantMetric"],["uCrush","crush"],["uChannelSkew","channelSkew"],["uRedX","redX"],["uBlueX","blueX"],["uRowJitter","rowJitter"],["uShear","shear"],["uPhaseMatch","phaseMatch"],["uPaletteMix","paletteMix"],["uPaletteFlow","paletteFlow"],["uGlowColorAmount","glowColorAmount"]],a5=[...as,{id:"5-x",label:"Spectral orb",background:"#000000",marks:["#ff5a3c","#115EF3","#FFFF00","#F57EC3"]}],a6=a5.length-1,a7=a=>a5[a]??a5[0],a8={sourceMatch:!1,brightness:42e-5,positionX:0,positionY:0,positionZ:2.8,fov:1,steps:68,radius:1.08,twist:.5,glow:.16,paletteGlow:!0,glowColor:"#ff5a3c",glowColorAmount:.28,density:.5,softness:.024,colorWave:4.2,colorY:3.1,orbitDrag:!0,orbitX:0,orbitY:0,zoom:1.2,lookX:-.16,lookY:0,backgroundMode:"black",backgroundColor:"#000000",stabilizeColors:!0,phaseMatch:.82,paletteMix:.55,paletteFlow:2.7,phaseR:.2,phaseG:2.25,phaseB:4.4,quantizeAmount:0,contrast:.98,levels:12,cellSize:1,jitter:0,gridTwist:0,quantMetric:0,crush:0,channelSkew:0,redX:0,blueX:0,rowJitter:0,shear:0,speed:.18,frameHold:0},a9=(a,b)=>{let d=a[b];return(0,c.F)(d)?d:{}},ba={config:{portal:{twist:[.5,-2,2,.01],warp:[2,.25,6,.01],octaves:[5,0,5,.05],step:[.25,.02,.8,.005],density:[1.1,.1,3,.01],exposure:[200,20,800,1],wire:[0,0,1,.01],bands:[.12,0,1,.005],scatter:[.5,0,2,.01],blend:[.35,0,1,.01],burn:[.25,0,1,.01],crush:[0,0,1,.01],lookX:[0,-2,2,.01],lookY:[0,-2,2,.01]},quantize:{mode:{type:"select",options:[{value:"0",label:"Stair"},{value:"1",label:"Square"},{value:"2",label:"Manhattan"}],default:"0"},contrast:[2,.6,5,.05],levels:[8,2,16,1],cellSize:[4,1,96,1],jitter:[0,0,1,.01],twist:[0,0,1,.01],quantMetric:[0,0,1,.01]},shift:{channelSkew:[3,0,24,.5],redX:[0,-48,48,1],blueX:[0,-48,48,1],rowJitter:[0,0,80,.5],shear:[0,-300,300,1]},motion:{animate:!0,speed:[1,0,4,.01],frameHold:[0,0,24,1]},output:{seed:{type:"text",default:"1024",placeholder:"Seed"},newSeed:{type:"action",label:"New seed"},resolution:{type:"select",options:["200","400","600","1000","1200","1800","2400"],default:"1200"},fps:{type:"select",options:["12","24","30"],default:"24"},duration:{type:"select",options:[{value:"2",label:"2 s"},{value:"4",label:"4 s"},{value:"8",label:"8 s"}],default:"4"},randomize:{type:"action"},savePng:{type:"action",label:"Save PNG"},saveMp4:{type:"action",label:"Save MP4"},saveGif:{type:"action",label:"Save GIF"},saveJson:{type:"action",label:"Save JSON"},loadJson:{type:"action",label:"Load JSON"},reset:{type:"action"}}},toDial:function(a){let b=a.P;return{portal:{twist:b.uTwist??null,warp:b.uWarp??null,octaves:b.uOctaves??null,step:b.uStep??null,density:b.uGlow??null,exposure:b.uExposure??null,wire:b.uWire??null,bands:b.uBands??null,scatter:b.uScatter??null,blend:b.uBlend??null,burn:b.uBurn??null,crush:b.uCrush??0,lookX:b.uPanX??0,lookY:b.uPanY??0},quantize:{mode:String(0|Number(a.qMode)),contrast:b.uContrast??null,levels:b.uSteps??null,cellSize:b.uSnap??null,jitter:b.uQJitter??null,twist:b.uQTwist??null,quantMetric:b.uQMetric??null},shift:{channelSkew:b.uOffset??null,redX:b.uShiftR??null,blueX:b.uShiftB??null,rowJitter:b.uRowShift??null,shear:b.uShear??null},motion:{animate:!!a.anim,speed:b.uSpeed??null,frameHold:b.uHold??null},output:{seed:String(a.seed??1024),resolution:String(a.resW||1200),fps:String(a.expFps||24),duration:String(a.expDur||4)}}},fromDial:function(a){let b=a9(a,"portal"),c=a9(a,"quantize"),d=a9(a,"shift"),e=a9(a,"motion"),f=a9(a,"output");return{seed:parseInt(String(f.seed),10)||0,qMode:Number(c.mode),anim:!!e.animate,resW:Number(f.resolution),expFps:Number(f.fps),expDur:Number(f.duration),P:{uTwist:b.twist??null,uWarp:b.warp??null,uOctaves:b.octaves??null,uStep:b.step??null,uGlow:b.density??null,uExposure:b.exposure??null,uWire:b.wire??null,uBands:b.bands??null,uScatter:b.scatter??null,uBlend:b.blend??null,uBurn:b.burn??null,uCrush:b.crush??null,uPanX:b.lookX??null,uPanY:b.lookY??null,uContrast:c.contrast??null,uSteps:c.levels??null,uSnap:c.cellSize??null,uQJitter:c.jitter??null,uQTwist:c.twist??null,uQMetric:c.quantMetric??null,uOffset:d.channelSkew??null,uShiftR:d.redX??null,uShiftB:d.blueX??null,uRowShift:d.rowJitter??null,uShear:d.shear??null,uSpeed:e.speed??null,uHold:e.frameHold??null}}}},bb=Math.max(0,as.findIndex(a=>"5-g"===a.id));function bc(a){let b=a.marks,c=new Float32Array(12);for(let a=0;a<4;a++)c.set(au(b[Math.min(a,Math.max(b.length-1,0))]??"#000000"),3*a);return{colors:c,count:Math.min(b.length||1,4),background:au(a.background)}}let bd=`
#version 300 es
in vec2 a; void main(){ gl_Position = vec4(a,0.0,1.0); }
`,be=`
#version 300 es
precision highp float;
out vec4 O;

uniform vec2  uRes;
uniform float uTime;
uniform float uTwist, uWarp, uOctaves, uStep, uGlow, uExposure;
uniform float uWire, uBands, uScatter, uBlend, uBurn;
uniform float uPanX, uPanY;
uniform float uPalN;
uniform vec3  uBg;
uniform float uBackgroundTransparent;
uniform vec3  uPal[4];

float tanh1(float x){ float e=exp(-2.0*x); return (1.0-e)/(1.0+e); }
vec3  tanh3(vec3  x){ vec3  e=exp(-2.0*x); return (1.0-e)/(1.0+e); }

vec3 palAt(int i){
  if(i<=0) return uPal[0];
  if(i==1) return uPal[1];
  if(i==2) return uPal[2];
  return uPal[3];
}
vec3 palette(float t){
  float n = max(uPalN, 1.0);
  float x = fract(t) * n;
  float i = floor(x);
  vec3  a = palAt(int(i));
  vec3  b = palAt(int(mod(i+1.0, n)));
  return mix(a, mix(a, b, smoothstep(0.0, 1.0, fract(x))), uBlend);
}

vec4 portalAt(vec2 frag){
  vec3 dir = normalize(vec3(2.0*frag - uRes, -uRes.y));
  dir.xy += vec2(uPanX, uPanY);
  vec3  acc  = vec3(0.0);
  float wsum = 0.0;
  float z = 0.0, d;
  for(int i=0;i<70;i++){
    vec3 p = z * dir;
    vec4 cs = cos(z * uTwist + vec4(0.0, 33.0, 11.0, 0.0));
    p.xy = p.xy * mat2(cs.x, cs.y, cs.z, cs.w);
    p.z -= uTime;
    d = uWarp;
    for(int j=0;j<5;j++){
      d += d;
      p += sin(p.yzx * d + z) / d * clamp(uOctaves - float(j), 0.0, 1.0);
    }
    d = max(length(1.0 / tan(p.xz)), 1e-4);
    z += min(abs(cos(p.y)), d) * uStep;
    float w  = mix(1.0, 0.05, uWire);
    float em = uGlow * mix(1.0 / d, w / (d*d + w*w), uWire);
    acc  += palette(z * uBands + uScatter * dot(sin(p), vec3(0.3333))) * em;
    wsum += em;
  }
  float a     = tanh1(wsum / max(uExposure, 1.0));
  vec3  flatc = acc / max(wsum, 1e-5);
  vec3  hot   = tanh3(acc / max(uExposure, 1.0));
  return vec4(mix(uBg,mix(flatc,hot,uBurn),mix(a,1.0,uBackgroundTransparent)),a);
}

void main(){
  O = portalAt(gl_FragCoord.xy);
}
`,bf=`
#version 300 es
precision highp float;
out vec4 O;

uniform vec2  uRes;
uniform float uSeed;
uniform float uCrush;
uniform float uContrast, uSteps, uSnap, uQMode, uQJitter, uQTwist, uQMetric;
uniform float uOffset, uShiftR, uShiftB, uRowShift, uShear;
uniform float uPremultiply;
uniform float uPalOn, uPalN;
uniform vec3  uBg;
uniform float uBackgroundTransparent;
uniform vec3  uPal[4];
uniform sampler2D uScene;
uniform sampler2D uPlate;
uniform float uPlateOn, uPlateMask, uPlateInfuse, uPlateFit, uPlateScale, uPlateHold, uPlateInvert;
uniform vec2  uPlateRes;

float hash11(float p){ p=fract(p*0.1031); p*=p+33.33; p*=p+p; return fract(p); }
float hash21(vec2 p){
  vec3 p3=fract(vec3(p.xyx)*0.1031); p3+=dot(p3,p3.yzx+33.33);
  return fract((p3.x+p3.y)*p3.z);
}
vec2 hash22(vec2 p){
  vec3 p3=fract(vec3(p.xyx)*vec3(0.1031,0.1030,0.0973)); p3+=dot(p3,p3.yzx+33.33);
  return fract((p3.xx+p3.yz)*p3.zy);
}

vec3 palAt(int i){
  if(i<=0) return uPal[0];
  if(i==1) return uPal[1];
  if(i==2) return uPal[2];
  return uPal[3];
}

vec2 qSnap(vec2 p, float cell){
  if(uQMode < 0.5){
    p.x = floor(p.x/cell)*cell;
    return p;
  }
  float ang = uQTwist * 0.785398;
  float cs = cos(ang), sn = sin(ang);
  vec2 origin = 0.5 * uRes;
  vec2 q = p - origin;
  vec2 r = vec2(cs*q.x - sn*q.y, sn*q.x + cs*q.y);
  vec2 g = r / max(cell, 1.0);
  vec2 i = floor(g), f = fract(g);
  float best = 1e9;
  vec2 hit = r;
  float metric = uQMode < 1.5 ? 1.0 : uQMetric;
  for(int y=-1;y<=1;y++){
    for(int x=-1;x<=1;x++){
      vec2 o = vec2(float(x), float(y));
      vec2 h = hash22(i+o+uSeed*13.0);
      vec2 c = mix(vec2(0.5), 0.08+0.84*h, uQJitter);
      vec2 d = o+c-f;
      float m = mix(abs(d.x)+abs(d.y), max(abs(d.x),abs(d.y)), metric);
      if(m < best){
        best = m;
        hit = (i+o+c)*cell;
      }
    }
  }
  return origin + vec2(cs*hit.x + sn*hit.y, -sn*hit.x + cs*hit.y);
}

vec2 plateUV(vec2 spx){
  vec2 uv = spx / max(uRes, vec2(1.0));
  float sc = max(uPlateScale, 0.01);
  if(uPlateFit < 0.5) return (uv - 0.5) / sc + 0.5;
  vec2 pr = max(uPlateRes, vec2(1.0));
  float canvasA = uRes.x / max(uRes.y, 1.0);
  float plateA  = pr.x / max(pr.y, 1.0);
  vec2 fitXY = (uPlateFit < 1.5)
    ? (plateA > canvasA ? vec2(1.0, canvasA/plateA) : vec2(plateA/canvasA, 1.0))
    : (plateA > canvasA ? vec2(plateA/canvasA, 1.0) : vec2(1.0, canvasA/plateA));
  return (uv - 0.5) / (fitXY * sc) + 0.5;
}
vec4 plateSample(vec2 p){
  if(uPlateOn < 0.5) return vec4(0.0);
  vec2 uv = plateUV(p);
  if(min(uv.x, uv.y) < 0.0 || max(uv.x, uv.y) > 1.0) return vec4(0.0);
  return vec4(texture(uPlate, uv).rgb, 1.0);
}

vec4 sceneAt(vec2 spx){
  return texture(uScene, (spx + 0.5) / max(uRes, vec2(1.0)));
}

void main(){
  vec2  px   = floor(gl_FragCoord.xy);
  vec2  qpx  = px;
  vec2  uvs  = qpx/uRes;
  float rid  = hash21(floor(uvs*vec2(8.0,5.0))+uSeed);
  float nq   = max(2.0, floor(uSteps));
  float snap = max(1.0, floor(uSnap));
  vec2  dir  = normalize(hash22(vec2(rid,rid*2.0))*2.0 - 1.0 + vec2(1e-3,1e-3));
  float rowi = floor(px.y);
  float shift = (hash11(rowi*0.137 + uSeed*3.0)*2.0-1.0)*uRowShift + (uvs.y-0.5)*uShear;

  vec3 col = vec3(0.0);
  vec3 pCol = vec3(0.0);
  float pA = 0.0, coverage = 0.0;
  for(int c=0;c<3;c++){
    float cf  = float(c);
    float chs = (cf < 0.5) ? uShiftR : ((cf > 1.5) ? uShiftB : 0.0);
    vec2 spx = vec2(qpx.x + shift + chs, qpx.y) + dir*uOffset*(cf-1.0);
    spx = qSnap(spx, snap);
    vec4 p = plateSample(uPlateHold > 0.5 ? px : spx);
    pCol[c] = p[c];
    pA = max(pA, p.a);
    vec4 sampleColor = sceneAt(spx);
    vec3 f = sampleColor.rgb;
    coverage = max(coverage,sampleColor.a);
    float lum = dot(f, vec3(0.299, 0.587, 0.114));
    float v = clamp((lum-0.5)*uContrast + 0.5, 0.0, 1.0);
    float qv = floor(v*nq)/nq;
    col[c] = mix(f[c], qv, uCrush);
  }

  vec3 outc = col;
  if(uCrush > 0.85 && uPalOn > 0.5){
    float code = (col.r>0.5?1.0:0.0) + (col.g>0.5?2.0:0.0) + (col.b>0.5?4.0:0.0);
    coverage = step(0.5,code);
    outc = uBg;
    if(code > 0.5) outc = palAt(int(mod(code-1.0, max(uPalN,1.0))));
  }
  if(uPlateOn > 0.5){
    float hit = max(col.r, max(col.g, col.b));
    outc = mix(outc, pCol, pA * mix(uPlateMask, uPlateInfuse, hit));
    coverage = mix(coverage,1.0,pA * mix(uPlateMask,uPlateInfuse,hit));
  }
  outc = mix(outc, vec3(1.0) - outc, uPlateInvert);
  O = vec4(outc,mix(1.0,coverage,uBackgroundTransparent));
  if(uPremultiply>.5) O.rgb=clamp(O.rgb,0.0,1.0)*O.a;
}
`,bg={uTwist:{min:-2,max:2,def:.5},uWarp:{min:.25,max:6,def:2},uOctaves:{min:0,max:5,def:5},uStep:{min:.02,max:.8,def:.25},uGlow:{min:.1,max:3,def:1.1},uExposure:{min:20,max:800,def:200},uWire:{min:0,max:1,def:0},uBands:{min:0,max:1,def:.12},uScatter:{min:0,max:2,def:.5},uBlend:{min:0,max:1,def:.35},uBurn:{min:0,max:1,def:.25},uCrush:{min:0,max:1,def:0},uContrast:{min:.6,max:5,def:2},uSteps:{min:2,max:16,def:8},uSnap:{min:1,max:96,def:4},uQJitter:{min:0,max:1,def:0},uQTwist:{min:0,max:1,def:0},uQMetric:{min:0,max:1,def:0},uOffset:{min:0,max:24,def:3},uShiftR:{min:-48,max:48,def:0},uShiftB:{min:-48,max:48,def:0},uRowShift:{min:0,max:80,def:0},uShear:{min:-300,max:300,def:0},uPanX:{min:-2,max:2,def:0},uPanY:{min:-2,max:2,def:0},uSpeed:{min:0,max:4,def:1},uHold:{min:0,max:24,def:0}},bh=["uTwist","uWarp","uOctaves","uStep","uGlow","uExposure","uWire","uBands","uScatter","uBlend","uBurn","uPanX","uPanY"],bi=["uCrush","uContrast","uSteps","uSnap","uQJitter","uQTwist","uQMetric","uOffset","uShiftR","uShiftB","uRowShift","uShear"];function bj(a,b){let{min:c,max:d}=bg[a];return Math.min(d,Math.max(c,b))}let bk=["uPlateOn","uPlateMask","uPlateInfuse","uPlateFit","uPlateScale","uPlateHold","uPlateInvert"],bl=(a,b)=>{let d=a[b];return(0,c.F)(d)?d:{}},bm={config:{field:{rings:[4,1,10,1],radius:[.95,.25,1.5,.01],softness:[.5,.04,.8,.01],intensity:[1,.35,1.8,.01],centerX:[0,-.6,.6,.01],centerY:[0,-.6,.6,.01],oval:[1,.45,1.8,.01],warp:[0,0,.4,.005],grain:[0,0,.2,.005],blur:[.42,0,1.5,.01],bloom:[.18,0,1,.01]},orbs:{orbCount:[3,3,8,1],spread:[.55,0,1.5,.01],sizeVariation:[.22,0,.8,.01],merge:[.5,0,1,.01],diffusion:[.55,0,1,.01],phaseOffset:[.65,0,2,.01]},shader:{twist:[0,-2,2,.01],octaves:[3,0,5,.05],step:[.05,.01,.8,.005],density:[1,.1,3,.01],exposure:[1,.2,3,.01],bands:[0,0,1,.005],scatter:[0,0,2,.01],blend:[1,0,1,.01],burn:[0,0,1,.01],crush:[0,0,1,.01]},motion:{animate:!0,speed:[.05,0,.5,.005],pulse:[0,0,.15,.005],travel:[0,-.5,.5,.005],drift:[0,0,.5,.005]},output:{seed:{type:"text",default:"505",placeholder:"Seed"},newSeed:{type:"action",label:"New seed"},resolution:{type:"select",options:["200","400","600","1000","1200","1800","2400"],default:"1200"},fps:{type:"select",options:["12","24","30"],default:"24"},duration:{type:"select",options:[{value:"2",label:"2 s"},{value:"4",label:"4 s"},{value:"8",label:"8 s"}],default:"4"},randomize:{type:"action"},savePng:{type:"action",label:"Save PNG"},saveMp4:{type:"action",label:"Save MP4"},copySvg:{type:"action",label:"Copy SVG"},saveSvg:{type:"action",label:"Download SVG"},reset:{type:"action"}}},toDial:function(a){let b=a.P;return{field:{rings:b.rings??null,radius:b.radius??null,softness:b.softness??null,intensity:b.intensity??null,centerX:b.centerX??null,centerY:b.centerY??null,oval:b.oval??null,warp:b.warp??null,grain:b.grain??null,blur:b.blur??null,bloom:b.bloom??null},orbs:{orbCount:b.orbCount??3,spread:b.orbSpread??.55,sizeVariation:b.sizeVariation??.22,merge:b.merge??.5,diffusion:b.diffusion??.55,phaseOffset:b.phaseOffset??.65},shader:{twist:b.twist??null,octaves:b.octaves??null,step:b.step??null,density:b.density??null,exposure:b.exposure??null,bands:b.bands??null,scatter:b.scatter??null,blend:b.blend??null,burn:b.burn??null,crush:b.crush??null},motion:{animate:!!b.animate,speed:b.speed??null,pulse:b.pulse??null,travel:b.travel??null,drift:b.drift??null},output:{seed:String(a.seed??505),resolution:String(b.resolution||1200),fps:String(a.expFps||24),duration:String(a.expDur||4)}}},fromDial:function(a){let b=bl(a,"field"),c=bl(a,"orbs"),d=bl(a,"shader"),e=bl(a,"motion"),f=bl(a,"output"),g=Math.round(Number(f.seed));return{seed:Number.isFinite(g)?Math.max(0,g):505,expFps:Number(f.fps)||24,expDur:Number(f.duration)||4,P:{rings:b.rings??null,radius:b.radius??null,softness:b.softness??null,intensity:b.intensity??null,centerX:b.centerX??null,centerY:b.centerY??null,oval:b.oval??null,warp:b.warp??null,grain:b.grain??null,blur:b.blur??null,bloom:b.bloom??null,orbCount:c.orbCount??null,orbSpread:c.spread??null,sizeVariation:c.sizeVariation??null,merge:c.merge??null,diffusion:c.diffusion??null,phaseOffset:c.phaseOffset??null,twist:d.twist??null,octaves:d.octaves??null,step:d.step??null,density:d.density??null,exposure:d.exposure??null,bands:d.bands??null,scatter:d.scatter??null,blend:d.blend??null,burn:d.burn??null,crush:d.crush??null,animate:!!e.animate,speed:e.speed??null,pulse:e.pulse??null,travel:e.travel??null,drift:e.drift??null,resolution:Number(f.resolution)}}}},bn=a=>Math.max(-.6,Math.min(.6,a)),bo="#9acbd5",bp=["#ef9da1","#d9d7cc","#3fb5fe","#ab9be3"],bq=/^#[0-9a-f]{6}$/i,br=a=>au("string"==typeof a&&bq.test(a)?a:"#000000"),bs=`#version 300 es
in vec2 a;void main(){gl_Position=vec4(a,0.0,1.0);}`,bt=`#version 300 es
precision highp float;
out vec4 O;
uniform vec2 uRes,uCenter;
uniform float uTime,uSeed,uRings,uRadius,uSoftness,uIntensity,uOval,uWarp,uGrain,uPulse,uTravel,uDrift;
uniform float uOrbCount,uOrbSpread,uSizeVariation,uMerge,uDiffusion,uPhaseOffset;
uniform float uBlur,uBloom,uBackgroundTransparent;
uniform float uPremultiply;
uniform float uTwist,uOctaves,uStep,uDensity,uExposure,uBands,uScatter,uBlend,uBurn,uCrush;
uniform vec3 uBg,uPal[4];
float hash11(float p){return fract(sin(p*127.1+19.7)*43758.5453);}
float hash21(vec2 p){
  p+=mod(uSeed,10000.0)*vec2(.017,.031);
  return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);
}
float noise21(vec2 p){
  vec2 i=floor(p),f=fract(p);f=f*f*(3.0-2.0*f);
  return mix(mix(hash21(i),hash21(i+vec2(1,0)),f.x),
    mix(hash21(i+vec2(0,1)),hash21(i+vec2(1)),f.x),f.y);
}
float fbm(vec2 p){
  float value=0.0,amplitude=.5;
  for(int i=0;i<5;i++){
    value+=noise21(p)*amplitude*clamp(uOctaves-float(i),0.0,1.0);
    p=p*2.03+vec2(13.7,9.2);amplitude*=.5;
  }
  return value;
}
float smoothMin(float a,float b,float k){
  float h=max(k-abs(a-b),0.0)/max(k,.0001);
  return min(a,b)-h*h*k*.25;
}
vec3 palAt(int i){if(i<=0)return uPal[0];if(i==1)return uPal[1];if(i==2)return uPal[2];return uPal[3];}
vec3 fieldAt(int i){
  int m=i-int(floor(float(i)/5.0))*5;
  if(m==0)return uPal[0];if(m==1)return uPal[1];if(m==2)return uPal[2];
  if(m==3)return uPal[3];return uBg;
}
vec3 ramp(float x){
  x=max(x,0.0);float i=floor(x);float f=fract(x);
  float width=clamp(uSoftness,.04,.8);
  float soft=smoothstep(.5-width*.5,.5+width*.5,f);
  f=mix(step(.5,f),soft,uBlend);
  int a=int(i),b=a+1;
  return mix(fieldAt(a),fieldAt(b),f);
}
vec3 blurredRamp(float band){
  float spread=uBlur*(.16+uRings*.055);
  vec3 sharp=ramp(clamp(band,0.0,uRings));
  vec3 soft=ramp(clamp(band-spread*2.0,0.0,uRings))*.1+
    ramp(clamp(band-spread,0.0,uRings))*.2+sharp*.4+
    ramp(clamp(band+spread,0.0,uRings))*.2+
    ramp(clamp(band+spread*2.0,0.0,uRings))*.1;
  return mix(sharp,soft,smoothstep(0.0,.18,uBlur));
}
void main(){
  vec2 uv=(gl_FragCoord.xy-.5*uRes)/min(uRes.x,uRes.y);
  uv-=uCenter*.5;
  float count=clamp(floor(uOrbCount+.5),1.0,8.0);
  float field=10.0,weightedField=0.0,phaseSum=0.0,angleSin=0.0,angleCos=0.0,weightSum=0.0;
  float mergeWidth=.01+uMerge*.28+uDiffusion*.12;
  for(int i=0;i<8;i++){
    float fi=float(i);
    if(fi>=count)break;
    float sourceSeed=fi+1.0+mod(uSeed,10000.0)*.0137;
    float layoutAngle=sourceSeed*2.39996323+hash11(sourceSeed)*1.7;
    float layoutRadius=count<1.5?0.0:sqrt((fi+.42)/count)*uOrbSpread*.38;
    vec2 source=layoutRadius*vec2(cos(layoutAngle),sin(layoutAngle));
    float driftPhase=hash11(sourceSeed*3.17)*6.2831853;
    float driftRate=.16+hash11(sourceSeed*7.31)*.19;
    source+=uDrift*(.55+.45*hash11(sourceSeed*5.2))*vec2(
      sin(uTime*driftRate+driftPhase),
      cos(uTime*(driftRate*.81)+driftPhase*1.37)
    );
    vec2 p=uv-source;
    float rotation=layoutAngle*.47+hash11(sourceSeed*11.9)*3.14159265+
      uTime*uDrift*(hash11(sourceSeed*13.1)-.5);
    mat2 rotate=mat2(cos(rotation),-sin(rotation),sin(rotation),cos(rotation));
    p=rotate*p;
    float sizeScale=1.0+(hash11(sourceSeed*17.3)*2.0-1.0)*uSizeVariation;
    float sourceOval=max(.2,uOval*(1.0+(hash11(sourceSeed*23.7)*2.0-1.0)*uSizeVariation*.72));
    p.y/=sourceOval;
    float angle=atan(p.y,p.x);
    float baseRadius=length(p);
    float localTime=uTime*(.7+hash11(sourceSeed*31.1)*.6)+driftPhase;
    float n=fbm(p*(3.1+uScatter*2.0)+vec2(sourceSeed*4.7,sourceSeed*7.9)+
      vec2(localTime*.035,-localTime*.029))-.5;
    float breath=1.0+uPulse*sin(uTime*6.2831853+driftPhase);
    float spiral=sin(angle*3.0+sin(angle*2.0)*uScatter+
      baseRadius*uTwist*18.0+localTime);
    float r=baseRadius+n*(uWarp+uScatter*.06)*(1.0-uDiffusion*.32)+
      spiral*(uWarp*.12+abs(uTwist)*.018)*(1.0-uDiffusion*.25);
    float sourceRadius=max(uRadius*.5*sizeScale*mix(1.0,.72,smoothstep(1.0,6.0,count))*breath,.02);
    float sourceField=r/sourceRadius;
    field=smoothMin(field,sourceField,mergeWidth);
    float weight=exp(-max(sourceField,0.0)*mix(7.5,2.2,uDiffusion));
    weightedField+=sourceField*weight;
    float sourcePhase=(hash11(sourceSeed*41.3)-.5)*2.0*uPhaseOffset;
    phaseSum+=sourcePhase*weight;
    angleSin+=sin(angle)*weight;angleCos+=cos(angle)*weight;weightSum+=weight;
  }
  float diffuseField=weightedField/max(weightSum,.0001);
  float scaled=max(mix(field,diffuseField,uDiffusion*.22),0.0);
  float phase=phaseSum/max(weightSum,.0001);
  float angle=atan(angleSin,angleCos);
  float band=scaled*uRings*(1.0+uBands*1.5)+uTravel*uTime*uRings+
    sin(angle*2.0+uTime)*uScatter*.18+phase;
  band=floor(max(band,0.0)/max(uStep,.001))*max(uStep,.001);
  band=clamp(band,0.0,uRings);
  vec3 color=blurredRamp(band);
  float bloomSpread=(.3+uBlur)*(.2+uRings*.04);
  vec3 bloomColor=(blurredRamp(clamp(band-bloomSpread,0.0,uRings))+
    blurredRamp(clamp(band+bloomSpread,0.0,uRings)))*.5;
  color=mix(color,bloomColor,uBloom*.55)+bloomColor*uBloom*.08;
  float edge=smoothstep(.84+uSoftness*.2,1.18+uSoftness*.35,scaled);
  if(uBackgroundTransparent<.5){
    color=mix(uBg,color,1.0-edge);
    color=uBg+(color-uBg)*uIntensity*uDensity;
  }else color*=uIntensity*uDensity;
  color*=uExposure;
  color=mix(color,color*color*1.35+uPal[0]*.2,uBurn);
  color=mix(color,floor(color*6.0+.5)/6.0,uCrush);
  color+=(hash21(gl_FragCoord.xy+uTime)-.5)*uGrain;
  O=vec4(clamp(color,0.0,1.0),mix(1.0,1.0-edge,uBackgroundTransparent));
  if(uPremultiply>.5) O.rgb*=O.a;
}`,bu=[["uRings","rings"],["uRadius","radius"],["uSoftness","softness"],["uIntensity","intensity"],["uOval","oval"],["uWarp","warp"],["uGrain","grain"],["uPulse","pulse"],["uTravel","travel"],["uDrift","drift"],["uBlur","blur"],["uBloom","bloom"],["uOrbCount","orbCount"],["uOrbSpread","orbSpread"],["uSizeVariation","sizeVariation"],["uMerge","merge"],["uDiffusion","diffusion"],["uPhaseOffset","phaseOffset"],["uTwist","twist"],["uOctaves","octaves"],["uStep","step"],["uDensity","density"],["uExposure","exposure"],["uBands","bands"],["uScatter","scatter"],["uBlend","blend"],["uBurn","burn"],["uCrush","crush"]],bv=(a,b)=>Number(a[b]);function bw(a){let b={};for(let[c,d]of Object.entries(a))void 0!==d&&(b[c]=d);return b}let bx=(a,b)=>{let d=a[b];return(0,c.F)(d)?d:{}},by={config:{geometry:{rings:[4,1,16,1],concentric:[1,1,8,1],spacing:[.08,.01,.24,.01],ringDistance:[0,0,.6,.01],radius:[.72,.2,.92,.01],stroke:[.18,.01,.32,.005],roughness:[0,0,.18,.001],roughnessX:[0,0,.18,.001],roughnessY:[0,0,.18,.001],oval:[1,.45,1.35,.01],spread:[.78,0,1.5,.01],perspective:[.28,0,.75,.01],opacity:[.88,.1,1,.01]},camera:{pitch:[.24,-3.15,3.15,.01],turn:[-.3,-3.15,3.15,.01],roll:[0,-3.15,3.15,.01]},color:{backgroundTransparent:!1,background:{type:"color",default:"#ffffff"},ring1:{type:"color",default:"#ec0648"},ring2:{type:"color",default:"#ffc4d8"},ring3:{type:"color",default:"#5718c0"},ring4:{type:"color",default:"#3fb5fe"}},orbs:{enabled:!1,perRing:[1,1,6,1],size:[.045,.008,.35,.001],tilt:[0,-3.14,3.14,.01],shader:{type:"select",options:[{value:"gloss",label:"Gloss"},{value:"bloom",label:"Soft Bloom"},{value:"chrome",label:"Liquid Chrome"},{value:"pearl",label:"Pearl"},{value:"bubble",label:"Soap Bubble"},{value:"glass",label:"Glass"},{value:"prism",label:"Prism Glass"},{value:"portal",label:"Portal · Tab 3 Preset"},{value:"pixel",label:"Pixel Shift"},{value:"wire",label:"Portal Wire"}],default:"gloss"},portalPreset:{type:"select",options:[{value:"active",label:"Active / latest from Tab 3"},{value:"global:0",label:"Global · 00 · pure lattice"},{value:"global:1",label:"Global · Yellow Green Brown"},{value:"global:2",label:"Global · Blue Haze"}],default:"active"},randomPortal:{type:"action",label:"Random Portal Preset"},detail:[2,.5,5,.05],twist:[.5,-2,2,.01]},motion:{animate:!1,speed:[.25,-2,2,.01],concentricMotion:!1,concentricSpeed:[.8,-2,2,.01],orbMotion:!1,orbSpeed:[1.25,-3,3,.01]},output:{resolution:{type:"select",options:["200","400","600","1000","1200","1800","2400"],default:"1200"},cycles:[1,1,10,1],fps:{type:"select",options:["12","24","30","60"],default:"24"},randomize:{type:"action"},savePng:{type:"action",label:"Save PNG"},copySvg:{type:"action",label:"Copy SVG"},saveSvg:{type:"action",label:"Download SVG"},saveSolidMp4:{type:"action",label:"Save MP4"},saveGif:{type:"action",label:"Save GIF"},reset:{type:"action"}}},toDial:function(a){let{P:b}=a,c=Array.isArray(b.colors)?b.colors:[];return{geometry:bw({rings:b.rings,concentric:b.concentric,spacing:b.spacing,ringDistance:b.ringDistance,radius:b.radius,stroke:b.stroke,roughness:b.roughness,roughnessX:b.roughnessX,roughnessY:b.roughnessY,oval:b.oval,spread:b.spread,perspective:b.perspective,opacity:b.opacity}),camera:bw({pitch:b.pitch,turn:b.turn,roll:b.roll}),color:bw({background:b.background,backgroundTransparent:!!b.backgroundTransparent,ring1:c[0],ring2:c[1],ring3:c[2],ring4:c[3]}),orbs:bw({enabled:!!b.orbsEnabled,perRing:b.orbsPerRing,size:b.orbSize,tilt:b.orbTilt,shader:b.orbShader,portalPreset:b.portalPreset,detail:b.orbDetail,twist:b.orbTwist}),motion:bw({animate:!!b.animate,speed:b.speed,concentricMotion:!!b.concentricMotion,concentricSpeed:b.concentricSpeed,orbMotion:!!b.orbMotion,orbSpeed:b.orbSpeed}),output:{resolution:String(b.resolution||1200),cycles:b.exportCycles??1,fps:String(b.exportFps||24)}}},fromDial:function(a){let b=bx(a,"geometry"),c=bx(a,"camera"),d=bx(a,"color"),e=bx(a,"orbs"),f=bx(a,"motion"),g=bx(a,"output");return{P:bw({rings:b.rings,concentric:b.concentric,spacing:b.spacing,ringDistance:b.ringDistance,radius:b.radius,stroke:b.stroke,roughness:b.roughness,roughnessX:b.roughnessX,roughnessY:b.roughnessY,oval:b.oval,spread:b.spread,perspective:b.perspective,opacity:b.opacity,pitch:c.pitch,turn:c.turn,roll:c.roll,background:d.background,backgroundTransparent:!!d.backgroundTransparent,colors:[d.ring1,d.ring2,d.ring3,d.ring4].map(a=>a??null),orbsEnabled:!!e.enabled,orbsPerRing:e.perRing,orbSize:e.size,orbTilt:e.tilt,orbShader:e.shader,portalPreset:e.portalPreset,orbDetail:e.detail,orbTwist:e.twist,animate:!!f.animate,speed:f.speed,concentricMotion:!!f.concentricMotion,concentricSpeed:f.concentricSpeed,orbMotion:!!f.orbMotion,orbSpeed:f.orbSpeed,resolution:Number(g.resolution),exportCycles:g.cycles,exportFps:Number(g.fps)})}}},bz=["gloss","bloom","chrome","pearl","bubble","glass","prism","portal","pixel","wire"],bA=["#ec0648","#ffc4d8","#5718c0","#3fb5fe"];function bB(){return{rings:4,concentric:1,spacing:.08,ringDistance:0,radius:.72,stroke:.18,roughness:0,roughnessX:0,roughnessY:0,oval:1,spread:.78,perspective:.28,opacity:.88,pitch:.24,turn:-.3,roll:0,backgroundTransparent:!1,background:"#ffffff",colors:[...bA],orbsEnabled:!1,orbsPerRing:1,orbSize:.045,orbTilt:0,orbShader:"gloss",portalPreset:"active",orbDetail:2,orbTwist:.5,animate:!1,speed:.25,concentricMotion:!1,concentricSpeed:.8,orbMotion:!1,orbSpeed:1.25,resolution:1200,exportCycles:1,exportFps:24}}let bC=/^#[0-9a-f]{6}$/i;function bD(a,b){return"string"==typeof a&&bC.test(a)?a:b}let bE=a=>{let b;return(b=a.orbShader,bz.some(a=>a===b))?a.orbShader:"gloss"},bF=[12,24,30,60],bG=`#version 300 es
          in vec2 a; void main(){gl_Position=vec4(a,0.0,1.0);}`,bH=`#version 300 es
          precision highp float;
          out vec4 O;
          uniform vec2 uRes;
          uniform float uTime;
          uniform float uTwist,uWarp,uOctaves,uStep,uGlow,uExposure;
          uniform float uWire,uBands,uScatter,uBlend,uBurn;
          uniform float uPanX,uPanY,uTilt;
          uniform int uStyle;
          uniform float uPalN;
          uniform vec3 uBg;
          uniform vec3 uPal[4];
          float tanh1(float x){float e=exp(-2.0*x);return(1.0-e)/(1.0+e);}
          vec3 tanh3(vec3 x){vec3 e=exp(-2.0*x);return(1.0-e)/(1.0+e);}
          vec3 palAt(int i){
            if(i<=0)return uPal[0];if(i==1)return uPal[1];if(i==2)return uPal[2];return uPal[3];
          }
          vec3 palette(float t){
            float n=max(uPalN,1.0);float x=fract(t)*n;float i=floor(x);
            vec3 a=palAt(int(i));vec3 b=palAt(int(mod(i+1.0,n)));
            return mix(a,mix(a,b,smoothstep(0.0,1.0,fract(x))),uBlend);
          }
          float hash21(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
          float noise21(vec2 p){
            vec2 i=floor(p),f=fract(p);f=f*f*(3.0-2.0*f);
            return mix(mix(hash21(i),hash21(i+vec2(1,0)),f.x),
              mix(hash21(i+vec2(0,1)),hash21(i+vec2(1)),f.x),f.y);
          }
          vec2 tiltedUv(vec2 frag){
            vec2 uv=(frag-.5*uRes)/(uRes.y*.5);
            float c=cos(uTilt),s=sin(uTilt);
            return mat2(c,-s,s,c)*uv;
          }
          vec3 orbAt(vec2 frag){
            vec2 uv=tiltedUv(frag);
            float rr=dot(uv,uv),r=sqrt(rr),z=sqrt(max(0.0,1.0-rr));
            vec3 n=normalize(vec3(uv,z));
            vec3 light=normalize(vec3(-.55,.72,1.0));
            float diffuse=max(dot(n,light),0.0);
            float spec=pow(max(dot(reflect(-light,n),vec3(0,0,1)),0.0),30.0);
            float fres=pow(1.0-z,2.4);
            float angle=atan(uv.y,uv.x)/6.2831853;
            float t=uTime*.35;
            vec3 c;
            if(uStyle==0){
              c=palette(angle+.12*sin(r*9.0-t))*mix(.22,1.05,diffuse);
              c+=vec3(1.0)*spec*1.35+palette(angle+.25)*fres*.34;
            }else if(uStyle==1){
              float pulse=.5+.5*sin((r*uWarp*8.0)-t*4.0);
              float core=exp(-r*r*(3.0+uWarp));
              c=palette(pulse*.32+angle+t*.08)*(core*2.1+pulse*.62);
              c+=vec3(1.0)*pow(max(0.0,1.0-r),5.0);
            }else if(uStyle==2){
              float bands=.5+.5*sin((n.y+n.x*.36)*18.0+uTwist*5.0+t);
              bands=smoothstep(.18,.82,bands);
              c=mix(vec3(.015),palette(angle+bands*.38),bands);
              c+=vec3(1.0)*(spec*1.8+pow(1.0-abs(n.y),18.0)*.42);
            }else if(uStyle==3){
              float iri=.5+.5*sin(fres*22.0+angle*8.0-t);
              c=mix(vec3(.82,.86,.92),palette(iri),.48);
              c*=.62+.55*diffuse;c+=vec3(1.0)*(spec*.9+fres*.28);
            }else if(uStyle==4){
              float film=.5+.5*sin(fres*34.0+angle*13.0+t*1.7);
              c=mix(uBg,palette(film+angle),.16+fres*.72);
              c+=vec3(1.0)*(spec*.72+pow(fres,3.0)*.5);
            }else if(uStyle==5){
              vec2 refractUv=uv*(1.0+.14*z)+n.xy*.06*sin(t+uv.y*8.0);
              float flow=noise21(refractUv*(3.0+uWarp)+t);
              c=mix(uBg,palette(flow+angle),.22+fres*.58);
              c+=vec3(1.0)*(spec*1.1+pow(fres,2.0)*.36);
            }else if(uStyle==6){
              float prism=fract(angle*3.0+r*1.4+fres*.8-t*.12);
              c=palette(prism)*( .45+.72*diffuse);
              c+=palette(prism+.33)*fres*.75+vec3(1.0)*spec;
            }else if(uStyle==8){
              vec2 cells=floor((uv+1.0)*(5.0+uWarp*2.0));
              float h=hash21(cells+floor(t*4.0));
              c=palette(h+angle)*(.34+.9*step(.36,h));
              c+=vec3(1.0)*step(.88,h);
            }else{
              vec2 grid=abs(fract((uv+1.0)*(4.0+uWarp))-0.5);
              float line=1.0-smoothstep(.035,.11,min(grid.x,grid.y));
              float contour=1.0-smoothstep(.02,.08,abs(fract((z+t*.08)*7.0)-.5));
              c=mix(uBg,palette(angle+t*.08),max(line,contour)*(.65+.35*fres));
              c+=vec3(1.0)*spec*.65;
            }
            return mix(c,uBg,smoothstep(.99,1.08,r));
          }
          vec3 portalAt(vec2 frag){
            vec2 center=.5*uRes;
            vec2 q=frag-center;
            float ct=cos(uTilt),st=sin(uTilt);
            frag=center+mat2(ct,-st,st,ct)*q;
            vec3 dir=normalize(vec3(2.0*frag-uRes,-uRes.y));
            dir.xy+=vec2(uPanX,uPanY);
            vec3 acc=vec3(0.0);float wsum=0.0;float z=0.0,d;
            for(int i=0;i<70;i++){
              vec3 p=z*dir;vec4 cs=cos(z*uTwist+vec4(0.0,33.0,11.0,0.0));
              p.xy=p.xy*mat2(cs.x,cs.y,cs.z,cs.w);p.z-=uTime;d=uWarp;
              for(int j=0;j<5;j++){
                d+=d;p+=sin(p.yzx*d+z)/d*clamp(uOctaves-float(j),0.0,1.0);
              }
              d=max(length(1.0/tan(p.xz)),1e-4);
              z+=min(abs(cos(p.y)),d)*uStep;
              float w=mix(1.0,0.05,uWire);
              float em=uGlow*mix(1.0/d,w/(d*d+w*w),uWire);
              acc+=palette(z*uBands+uScatter*dot(sin(p),vec3(0.3333)))*em;wsum+=em;
            }
            float a=tanh1(wsum/max(uExposure,1.0));vec3 flatc=acc/max(wsum,1e-5);
            vec3 hot=tanh3(acc/max(uExposure,1.0));
            return mix(uBg,mix(flatc,hot,uBurn),a);
          }
          void main(){
            vec3 color=uStyle==7?portalAt(gl_FragCoord.xy):orbAt(gl_FragCoord.xy);
            O=vec4(color,1.0);
          }
        `,bI=["uTwist","uWarp","uOctaves","uStep","uGlow","uExposure","uWire","uBands","uScatter","uBlend","uBurn","uPanX","uPanY"],bJ=a=>au(bD(a,"#000000")),bK={uTwist:.5,uWarp:2,uOctaves:5,uStep:.25,uGlow:1.1,uExposure:200,uWire:0,uBands:.12,uScatter:.5,uBlend:.35,uBurn:.25,uPanX:0,uPanY:0},bL=[{id:"global:0",pal:"5-g",P:{uTwist:-1.56,uWarp:.88,uOctaves:0,uStep:.1,uGlow:1.44,uExposure:20,uBands:.09,uScatter:.35,uBlend:.2,uBurn:.15}},{id:"global:1",pal:"3-f",P:{uPanX:-.2367191773,uPanY:.1725587943}},{id:"global:2",pal:"2-m",P:{}}],bM=a=>JSON.stringify({P:a.P,pal:a.pal,palIndex:null,customPalette:null,seed:null,qMode:null}),bN=a=>"active"===a||bL.some(b=>b.id===a);function bO(a,b,c,d,e){let f=(180*d.tilt/Math.PI).toFixed(2),g=(50+18*Math.cos(d.tilt)).toFixed(2),h=(50+18*Math.sin(d.tilt)).toFixed(2);return`<radialGradient id="${e}orb-gradient-${a}" cx="50%" cy="50%" r="50%" fx="32%" fy="28%"><stop offset="0" stop-color="#ffffff"/><stop offset=".24" stop-color="#ffffff"/><stop offset=".52" stop-color="${b}"/><stop offset="1" stop-color="#000000" stop-opacity=".38"/></radialGradient><radialGradient id="${e}orb-glass-${a}" cx="50%" cy="50%" r="52%" fx="${g}%" fy="${h}%"><stop offset="0" stop-color="#ffffff" stop-opacity=".92"/><stop offset=".16" stop-color="#ffffff" stop-opacity=".18"/><stop offset=".48" stop-color="${b}" stop-opacity=".16"/><stop offset=".78" stop-color="${b}" stop-opacity=".58"/><stop offset=".94" stop-color="#ffffff" stop-opacity=".72"/><stop offset="1" stop-color="${b}" stop-opacity=".28"/></radialGradient><linearGradient id="${e}orb-prism-${a}" x1="0" y1="0" x2="1" y2="1" gradientTransform="rotate(${f} .5 .5)"><stop offset="0" stop-color="#ffffff" stop-opacity=".9"/><stop offset=".24" stop-color="${b}" stop-opacity=".42"/><stop offset=".52" stop-color="${c}" stop-opacity=".68"/><stop offset=".78" stop-color="#ffffff" stop-opacity=".36"/><stop offset="1" stop-color="${b}" stop-opacity=".88"/></linearGradient><radialGradient id="${e}orb-bloom-${a}" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#ffffff"/><stop offset=".16" stop-color="${b}"/><stop offset=".42" stop-color="${c}" stop-opacity=".92"/><stop offset=".7" stop-color="${b}" stop-opacity=".5"/><stop offset="1" stop-color="${b}" stop-opacity="0"/></radialGradient><linearGradient id="${e}orb-chrome-${a}" x1="0" y1="0" x2="1" y2="1" gradientTransform="rotate(${f} .5 .5)"><stop offset="0" stop-color="#050505"/><stop offset=".14" stop-color="#ffffff"/><stop offset=".28" stop-color="${b}"/><stop offset=".43" stop-color="#111111"/><stop offset=".58" stop-color="#ffffff"/><stop offset=".76" stop-color="${c}"/><stop offset="1" stop-color="#080808"/></linearGradient><radialGradient id="${e}orb-pearl-${a}" cx="50%" cy="50%" r="54%" fx="${g}%" fy="${h}%"><stop offset="0" stop-color="#ffffff"/><stop offset=".2" stop-color="#ffffff" stop-opacity=".94"/><stop offset=".45" stop-color="${c}" stop-opacity=".52"/><stop offset=".72" stop-color="${b}" stop-opacity=".68"/><stop offset="1" stop-color="#ffffff" stop-opacity=".88"/></radialGradient><radialGradient id="${e}orb-bubble-${a}" cx="50%" cy="50%" r="50%" fx="${g}%" fy="${h}%"><stop offset="0" stop-color="#ffffff" stop-opacity=".45"/><stop offset=".16" stop-color="#ffffff" stop-opacity=".04"/><stop offset=".58" stop-color="${b}" stop-opacity=".08"/><stop offset=".78" stop-color="#ffffff" stop-opacity=".14"/><stop offset=".92" stop-color="${c}" stop-opacity=".76"/><stop offset=".98" stop-color="#ffffff" stop-opacity=".92"/><stop offset="1" stop-color="${b}" stop-opacity=".22"/></radialGradient>`}function bP(a,b,c,d,e){let f=D(.12/d.detail,.018,.2),g=f.toFixed(4),h=(2*f).toFixed(4),i=(.5*f).toFixed(4),j=45*d.twist+18*d.phase,k=j.toFixed(2);return`<pattern id="${e}orb-portal-${a}" patternUnits="userSpaceOnUse" width="${g}" height="${g}" patternTransform="rotate(${k})"><rect width="100%" height="100%" fill="#050505"/><path d="M0 ${g} Q ${i} 0 ${g} ${g} M0 0 Q ${i} ${g} ${g} 0" fill="none" stroke="${b}" stroke-width="${(.13*f).toFixed(4)}"/><path d="M0 ${i} H ${g}" stroke="#ffffff" stroke-opacity=".48" stroke-width="${(.045*f).toFixed(4)}"/></pattern><pattern id="${e}orb-pixel-${a}" patternUnits="userSpaceOnUse" width="${h}" height="${h}" patternTransform="rotate(${(-(.35*j)).toFixed(2)})"><rect width="${h}" height="${h}" fill="#050505"/><rect width="${g}" height="${g}" fill="${b}"/><rect x="${g}" y="${g}" width="${g}" height="${g}" fill="${c}"/><rect x="${g}" width="${g}" height="${(.45*f).toFixed(4)}" fill="#ffffff"/></pattern><pattern id="${e}orb-wire-${a}" patternUnits="userSpaceOnUse" width="${g}" height="${g}" patternTransform="rotate(${k})"><rect width="100%" height="100%" fill="#050505"/><path d="M0 0 L ${g} ${g} M ${g} 0 L0 ${g}" stroke="${b}" stroke-width="${(.075*f).toFixed(4)}" fill="none"/></pattern>`}function bQ(a,b){let c=Math.cos(b),d=Math.sin(b);return[a[0],a[1]*c-a[2]*d,a[1]*d+a[2]*c]}function bR(a,b){let c=Math.cos(b),d=Math.sin(b);return[a[0]*c+a[2]*d,a[1],-a[0]*d+a[2]*c]}let bS=[[.08,.06],[1.03,.34],[.55,1.13],[1.38,-.48]];function bT(a,b,c,d,e){var f,g;let h,i,{o:j,distanceIndex:k,roughSeed:l,normal:m}=b,n=.55*Math.sin(13*d+l)+.3*Math.sin(29*d+1.7*l)+.15*Math.sin(53*d-.8*l),o=.65*Math.sin(7*d+.7*l)+.35*Math.sin(31*d-1.2*l),p=.6*Math.sin(11*d-.9*l)+.4*Math.sin(37*d+1.4*l),q=c*(1+n*a.roughness),r=[Math.cos(d)*q+c*o*a.roughnessX,Math.sin(d)*q+c*p*a.roughnessY,0];r=[(r=bR(r=bQ(r,j[0]*a.spread),j[1]*a.spread))[0]+m[0]*k*a.ringDistance,r[1]+m[1]*k*a.ringDistance,r[2]+m[2]*k*a.ringDistance],f=r=bQ(r=bR(r,a.turn+e),a.pitch),h=Math.cos(g=a.roll),i=Math.sin(g),r=[f[0]*h-f[1]*i,f[0]*i+f[1]*h,f[2]];let s=1/(1-a.perspective*r[2]*.6);return{x:r[0]*s,y:r[1]*s*a.oval,z:r[2],q:s}}let bU=new Map([["portal",.2],["glass",.1],["bubble",.06]]),bV=new Map([["bloom",.06],["chrome",.12],["pearl",.14],["bubble",.08],["glass",.2],["prism",.18],["portal",.36],["pixel",.32],["wire",.28]]);function bW(a,b){return{tilt:Number(a.orbTilt)||0,detail:D(Number(a.orbDetail)||2,.5,5),twist:Number(a.orbTwist)||0,phase:b}}let bX=0,bY={outerArm:[.66,.1,1,.01],middleArm:[.22,0,.6,.01],innerArm:[.085,0,.3,.005],outerRate:[1,-24,24,1],middleRate:[-8,-48,48,1],innerRate:[25,-96,96,1],phase:[0,0,360,1],rotation:[-90,-180,180,1],scale:[.85,.2,1.5,.01],stroke:[1.3,.3,6,.1],centerX:[0,-.6,.6,.01],centerY:[0,-.6,.6,.01]},bZ={flatView:!0,pitch:[0,-180,180,1],turn:[0,-180,180,1]},b$={animate:!0,speed:[.08,-.5,.5,.01],trail:[.72,.02,1,.01],mechanism:!1},b_=[bY,bZ,d,b$];function b0(a){let b={};for(let[c,d]of Object.entries(a))void 0!==d&&(b[c]=d);return b}let b1=(a,b,c={})=>b0(Object.fromEntries(Object.keys(b).map(b=>[b,a[b]??c[b]]))),b2=(a,b)=>{let d=a[b];return(0,c.F)(d)?d:{}},b3=2*Math.PI;function b4(a,b){a.beginPath(),b.forEach(([b,c],d)=>d?a.lineTo(b,c):a.moveTo(b,c))}let b5=ag[2],b6={flatView:!0,...e,outerArm:.66,middleArm:.22,innerArm:.085,outerRate:1,middleRate:-8,innerRate:25,pitch:0,turn:0,phase:0,rotation:-90,scale:.85,stroke:1.3,centerX:0,centerY:0,animate:!0,speed:.08,trail:.72,mechanism:!1,resolution:1200,backgroundTransparent:!1},b7=[200,400,600,1e3,1200,1800,2400],b8=a=>"string"==typeof a&&/^#[0-9a-f]{6}$/i.test(a);function b9(a){let b=Number(a.expFps);return{expFps:[24,30,60].includes(b)?b:24,expDur:Math.max(1,Math.min(20,Number(a.expDur)||6))}}let ca=2*Math.PI;function cb(a,b){let c=0,d=0,e=[[0,0]],f=[a.outerRate,a.middleRate,a.innerRate];return[a.outerArm,a.middleArm,a.innerArm].forEach((g,h)=>{let i=ca*b*f[h]+a.rotation*Math.PI/180+(2===h?a.phase*Math.PI/180:0);c+=g*Math.cos(i),d+=g*Math.sin(i),e.push([c,d])}),e}let cc=(a,b)=>parseInt(a.slice(b,b+2),16),cd=new Map([["graticule",{create:function(a){let b=aq(a.gpu),d=document.createElement("canvas"),e=r(d),f={target:ax(b,{filter:"linear",unit:0}),painter:function(a){let{gl:b}=a,c=null,d=new Float32Array(0);return{paint(e,f,g){let h=a.program("graticule-wire",aH,aI);c?.generation!==a.generation&&(c=function(a,b){let{gl:c}=a,d=c.createVertexArray();c.bindVertexArray(d);let e=c.createBuffer();c.bindBuffer(c.ARRAY_BUFFER,e),c.bufferData(c.ARRAY_BUFFER,new Float32Array([0,0,1,0,0,1,1,1]),c.STATIC_DRAW);let f=c.getAttribLocation(b,"aCorner");c.enableVertexAttribArray(f),c.vertexAttribPointer(f,2,c.FLOAT,!1,0,0);let g=c.createBuffer();c.bindBuffer(c.ARRAY_BUFFER,g);let h=c.getAttribLocation(b,"aSegment");c.enableVertexAttribArray(h),c.vertexAttribPointer(h,4,c.FLOAT,!1,20,0),c.vertexAttribDivisor(h,1);let i=c.getAttribLocation(b,"aKind");return c.enableVertexAttribArray(i),c.vertexAttribPointer(i,1,c.FLOAT,!1,20,16),c.vertexAttribDivisor(i,1),{generation:a.generation,vao:d,corners:e,instances:g}}(a,h)),b.clearColor(0,0,0,1),b.clear(b.COLOR_BUFFER_BIT);let i=function(a){let b=a.squares.length;for(let c of a.strokes)for(let a of c.runs)b+=a.length-1;return b}(e);if(!i)return;d.length<5*i&&(d=new Float32Array(5*i*2));var j=d;let k=0,l=(a,b,c,d,e)=>{j[k++]=a,j[k++]=b,j[k++]=c,j[k++]=d,j[k++]=e};for(let{runs:a,cap:b}of e.strokes){let c=+("square"===b);for(let b of a)for(let a=1;a<b.length;a++)l(b[a-1][0],b[a-1][1],b[a][0],b[a][1],c)}for(let[a,b]of e.squares)l(a,b,a,b,2);let m=a.uniforms(h);b.useProgram(h),b.bindVertexArray(c.vao),b.bindBuffer(b.ARRAY_BUFFER,c.instances),b.bufferData(b.ARRAY_BUFFER,d,b.STREAM_DRAW,0,5*i),b.uniform2f(m("uRes"),f,g),b.uniform1f(m("uHalf"),e.lineWidth/2),b.enable(b.BLEND),b.blendEquation(b.MAX),b.drawArraysInstanced(b.TRIANGLE_STRIP,0,4,i),b.blendEquation(b.FUNC_ADD),b.disable(b.BLEND)},release(){c?.generation===a.generation&&(b.deleteVertexArray(c.vao),b.deleteBuffer(c.corners),b.deleteBuffer(c.instances)),c=null}}}(b)},g={P:Object.fromEntries(aA.map(a=>[a.key,a.def])),pal:as[0],seed:1024,mode:0,qMode:0,xray:0,noYellow:1,lock:0,invert:0,outline:1,upright:1,lineStyle:"solid",backStyle:"match",viewName:"front",resW:1200,expFps:24,expDur:4,anim:!1},h=ao(a.frameDue);function i(){let c;s(d,g.P,g.resW,"graticule",a.maxDimension);let i=h.at(C(g.P,"uHold")),j=g.lock?1:(c=D((C(g.P,"uPhase")-.45)/.55,0,1))*c*(3-2*c),{width:k,height:l}=d,m={state:g,t:i,width:k,height:l,shapes:j<.999?function(a,b,c,d){let e,{P:f}=a,g=function(a){let b={front:[],back:[],ring:null};for(let c of function(a){let b=[],c=0,d=C(a,"uMeridians"),e=C(a,"uParallels");for(let a=0;a<d;a++){let e=a*Math.PI/d,f=Math.cos(e),g=Math.sin(e);b.push({fn:a=>[Math.cos(a)*f,Math.sin(a),Math.cos(a)*g],i:c++})}for(let a=0;a<e;a++){let d=-Math.PI/2+(a+1)*Math.PI/(e+1),f=Math.sin(d),g=Math.cos(d);b.push({fn:a=>[Math.cos(a)*g,f,Math.sin(a)*g],i:c++})}return b}(a.P))!function(a,b,c){let{P:d,seed:e,t:f,W:g,H:h}=a,i=C(d,"uRotX")+f*C(d,"uSpinX"),j=C(d,"uRotY")+f*C(d,"uSpinY"),k=Math.max(3,Math.round(C(d,"uResPts"))),l=C(d,"uRough")*(aN(d,h)/156)*2.2,m=-C(d,"uRadius")/C(d,"uDist"),{ox:n,oy:o}=aM(d,131*e+17*b.i+1,131*e+17*b.i+991,k),p=null,q=!0;for(let a=0;a<=k;a++){let e=a%k,f=function(a,b,c){let d=Math.cos(-c),e=Math.sin(-c),f=a[0]*d-a[2]*e,g=a[1],h=a[0]*e+a[2]*d,i=Math.cos(-b),j=Math.sin(-b);return[f,g*i-h*j,g*j+h*i]}(b.fn(e/k*aJ),i,j),r=function(a,b,c,d){let e=C(a,"uRadius"),f=C(a,"uDist"),g=C(a,"uFocal"),h=b[2]*e+f;return h<=.001?null:[c/2+g*b[0]*e/h*d,d/2-g*b[1]*e/h*d]}(d,f,g,h),s=f[2]<m;if(!r){p=null;continue}let t=[r[0]+l*n[e],r[1]+l*o[e]];p&&s===q?p.push(t):(p&&p.length>1&&(q?c.front:c.back).push(p),p=[t],q=s)}p&&p.length>1&&(q?c.front:c.back).push(p)}(a,c,b);return a.outline&&(b.ring=function(a){let{P:b,seed:c,W:d,H:e}=a,f=Math.max(3,Math.round(C(b,"uResPts"))),g=aN(b,e),h=C(b,"uRough")*(g/156)*2.2,i=Math.max(12,f),{ox:j,oy:k}=aM(b,131*c+7777,131*c+4242,i),l=[];for(let a=0;a<i;a++){let b=a/i*aJ;l.push([d/2+g*Math.cos(b)+h*j[a],e/2-g*Math.sin(b)+h*k[a]])}return l.push([l[0][0],l[0][1]]),l}(a)),b}({P:f,seed:a.seed,outline:a.outline,t:b,W:c,H:d}),h=Math.max(.5,C(f,"uWeight")*(d/400)),i={lineWidth:h,strokes:[],squares:[]},j=(e=[],"hidden"!==a.backStyle&&e.push([g.back,"dotted"===a.backStyle?"dotted":a.lineStyle]),e.push([g.front,a.lineStyle]),g.ring&&e.push([[g.ring],a.lineStyle]),e),k=Math.max(1,j.reduce((a,[b])=>a+b.length,0)),l=!(aE(f,"uTrim",1)>.995&&.001>aF(f,"uTrimStag")&&.001>aF(f,"uTrimOff")&&.5>aF(f,"uTrimTravel")),m=0;for(let[c,d]of j){let e=c.flatMap(a=>{if(!l)return m++,[a];let c=function(a,b,c,d){let e=aE(a,"uTrim",1),f=aE(a,"uTrimStag",0),g=Math.max(0,Math.min(1,e*(1+f)-f*(c<=1?0:b/(c-1)))),h=aE(a,"uTrimOff",0)+(C(a,"uTrimTravel")>=.5?.2*d:0);return{vis:g,off:h=(h%1+1)%1}}(f,m++,k,b);return function(a,b,c){if(b>=.999)return[a];if(b<=.001)return[];let d=aP(a);if(d<1e-4)return[];let e=(c%1+1)%1,f=e+b;return(f<=1?[aQ(a,e*d,f*d)]:[aQ(a,e*d,d),aQ(a,0,(f-1)*d)]).filter(a=>a.length>=2)}(a,c.vis,c.off)});if("squares"===d&&a.upright){for(let a of e)i.squares.push(...function(a,b,c){let d=[],e=c+Math.max(1.6,2.6*c*C(a,"uGapMul"));if(e<1e-6||b.length<2)return d;let f=b.length>2&&.5>Math.hypot(b[0][0]-b[b.length-1][0],b[0][1]-b[b.length-1][1]),g=aP(b),h=f?Math.max(0,g-.25*e):g+1e-8,i=0,j=0;for(let a=1;a<b.length;a++){let[c,f]=b[a-1],[g,k]=b[a],l=Math.hypot(g-c,k-f);if(!(l<1e-8)){for(;j<=i+l+1e-8;){if(j>h)return d;let a=Math.max(0,Math.min(1,(j-i)/l));d.push([c+(g-c)*a,f+(k-f)*a]),j+=e}i+=l}}return d}(f,a,h));continue}let g=function(a,b,c){let d=C(a,"uGapMul");return"dotted"===c||"squares"===c?[.01,Math.max(1.6,2.6*b*d)]:"dashed"===c?[Math.max(2.4,3.4*b*d),Math.max(2,2.4*b*d)]:[]}(f,h,d);i.strokes.push({runs:g.length?e.flatMap(a=>(function(a,[b,c]){let d=b+c,e=[],f=[a[0]],g=0;for(let c=1;c<a.length;c++){let[h,i]=a[c-1],[j,k]=a[c],l=Math.hypot(j-h,k-i);if(l<1e-8)continue;let m=0;for(;m<l;){let a=g<b,c=a?b:d,n=Math.min(l-m,c-g);m+=n,g+=n;let o=m/l,p=[h+(j-h)*o,i+(k-i)*o];a&&f?.push(p),g<c-1e-9||(a?(f&&f.length>=2&&e.push(f),f=null):(f=[p],g=0))}}return f&&f.length>=2&&e.push(f),e})(a,g)):e,cap:aO(d)})}return i}(g,i,k,l):null};b.render(e,k,l,()=>(function(a,b,c){let{gl:d}=a;d.disable(d.SCISSOR_TEST);let e=b.target.bind(c.width,c.height);c.shapes&&b.painter.paint(c.shapes,c.width,c.height),d.bindFramebuffer(d.FRAMEBUFFER,null),d.viewport(0,0,c.width,c.height),function(a,b,c){let{gl:d}=a,e=a.program("graticule",ay,az),f=a.uniforms(e),{state:g}=b;for(let h of(d.useProgram(e),a.bindFullscreenTriangle(e,"a"),d.disable(d.BLEND),d.disable(d.DEPTH_TEST),d.disable(d.SCISSOR_TEST),d.activeTexture(d.TEXTURE0),d.bindTexture(d.TEXTURE_2D,c),d.uniform1i(f("uWire"),0),d.uniform1f(f("uPremultiply"),1),d.uniform2f(f("uRes"),b.width,b.height),d.uniform1f(f("uSeed"),g.seed%1e4*.0137),aB))d.uniform1f(f(h),C(g.P,h));d.uniform1f(f("uTime"),b.t),d.uniform1f(f("uMode"),g.mode),d.uniform1f(f("uQMode"),g.qMode),d.uniform1f(f("uXray"),g.xray),d.uniform1f(f("uNoYellow"),g.noYellow),d.uniform1f(f("uLock"),g.lock),d.uniform1f(f("uInvert"),g.invert),function(a,b,c){let d=av(c),e=new Float32Array(12);for(let a=0;a<4;a++)e.set(au(d[a%d.length]),3*a);a.uniform1f(b("uPalOn"),1),a.uniform1f(b("uPalN"),Math.min(d.length,4)),a.uniform1f(b("uBackgroundTransparent"),+!!c.transparent),a.uniform3fv(b("uBg"),au(c.background)),a.uniform3fv(b("uPal[0]"),e)}(d,f,g.pal),d.uniform1i(f("uPlate"),1),d.uniform1f(f("uPlateOn"),0),d.uniform1f(f("uPlateMask"),1),d.uniform1f(f("uPlateInfuse"),.45),d.uniform1f(f("uPlateFit"),2),d.uniform1f(f("uPlateScale"),1),d.uniform1f(f("uPlateHold"),0),d.uniform1f(f("uPlateInvert"),0),d.uniform2f(f("uPlateRes"),0,0),d.drawArrays(d.TRIANGLES,0,3)}(a,c,e)})(b,f,m))}function j(a){Object.hasOwn(a,"pal")?g.pal=aG(null==a.pal?null:at(a.pal),a.customPalette):null!=a.palIndex?g.pal=aG(a.palIndex,a.customPalette):Object.hasOwn(a,"customPalette")&&(g.pal=aG(at(g.pal.id),a.customPalette)),null!=a.seed&&(g.seed=0|Number(a.seed)),null!=a.mode&&(g.mode=0|Number(a.mode)),null!=a.qMode&&(g.qMode=0|Number(a.qMode)),null!=a.xray&&(g.xray=+!!a.xray),null!=a.noYellow&&(g.noYellow=+!!a.noYellow),null!=a.lock&&(g.lock=+!!a.lock),null!=a.invert&&(g.invert=+!!a.invert),null!=a.outline&&(g.outline=+!!a.outline),null!=a.upright&&(g.upright=+!!a.upright),a.lineStyle&&(g.lineStyle=a.lineStyle),a.backStyle&&(g.backStyle=a.backStyle),function(a,b){let d=!!b.viewName&&b.viewName!==a.viewName,e=(0,c.F)(b.P)?b.P:null;if(d){let c=aC.get(b.viewName);if(c&&(a.viewName=b.viewName,[a.P.uRotX,a.P.uRotY]=c),e&&!Object.hasOwn(b,"pal")){let{uRotX:a,uRotY:b,...c}=e;e=c}}e&&Object.assign(a.P,e)}(g,a);a.resW&&a.resW!==g.resW&&(g.resW=0|Number(a.resW)),null!=a.expFps&&(g.expFps=0|Number(a.expFps)),null!=a.expDur&&Number.isFinite(Number(a.expDur))&&(g.expDur=Math.max(.5,Math.min(60,Number(a.expDur)))),(0,c.F)(a.P)&&null!=a.P.uHold&&h.invalidate(),null!=a.anim&&!!a.anim!==g.anim&&(g.anim=!!a.anim,g.anim&&h.restart()),g.anim||i()}let k=G(d,{start:a=>({x:a.clientX,y:a.clientY,rotX:C(g.P,"uRotX"),rotY:C(g.P,"uRotY")}),move(a,b){let c=d.getBoundingClientRect().width||1;g.P.uRotY=aD("uRotY",b.rotY+(a.clientX-b.x)/c*4),g.P.uRotX=aD("uRotX",b.rotX+(a.clientY-b.y)/c*2.4),g.anim||i()}}),l=()=>{let a;return a=x(g.pal),{P:{...g.P},pal:g.pal.id,customPalette:a&&{background:a.background,colors:a.colors,...a.transparent?{transparent:!0}:{}},palIndex:at(g.pal.id),seed:g.seed,mode:g.mode,qMode:g.qMode,xray:g.xray,noYellow:g.noYellow,anim:g.anim,resW:g.resW,expFps:g.expFps,expDur:g.expDur,lock:g.lock,invert:g.invert,outline:g.outline,upright:g.upright,lineStyle:g.lineStyle,backStyle:g.backStyle,viewName:g.viewName}};return{element:d,applyRaw:j,getRaw:l,getPalette:()=>v(g.pal),setPaletteColors(a){g.pal=aG(at(g.pal.id),y(a)),i()},tick(a){if(!g.anim)return;let{P:b}=g;h.advance(a,C(b,"uSpeed"),C(b,"uHold"))&&i()},resize:()=>j(l()),destroy(){k(),f.target.release(),f.painter.release()}}},dial:an,pixelated:!0}],["orb",{create:function(a){let b=aq(a.gpu),d=document.createElement("canvas"),e=r(d),f={P:Object.fromEntries(aU.map(a=>[a.key,a.default])),palette:as[0],seed:1024,mode:0,qMode:0,xray:0,noYellow:1,anim:!1,resW:1200,expFps:24,expDur:4},g=ao(a.frameDue),h=()=>s(d,f.P,f.resW,a.worldId,a.maxDimension),i=()=>{h();let a=g.at(C(f.P,"uHold")),{width:c,height:i}=d;b.render(e,c,i,d=>(function(a,b,c){let d=a.program("orb",aX,aY),e=a.uniforms(d),f=(a,c)=>b.uniform1f(e(a),c);for(let g of(b.useProgram(d),a.bindFullscreenTriangle(d,"a"),b.disable(b.BLEND),b.disable(b.DEPTH_TEST),b.disable(b.SCISSOR_TEST),b.uniform2f(e("uRes"),c.width,c.height),f("uSeed",c.seed%1e4*.0137),aV))f(g,Number(c.P[g]));f("uTime",c.time),f("uMode",c.mode),f("uQMode",c.qMode),f("uXray",c.xray),f("uNoYellow",c.noYellow);let{colors:g,count:h}=function(a){let b=av(a),c=new Float32Array(12);for(let a=0;a<4;a++)c.set(au(b[a%b.length]),3*a);return{colors:c,count:Math.min(b.length,4)}}(c.palette);f("uPalOn",1),f("uPalN",h),f("uBackgroundTransparent",+!!c.palette.transparent),b.uniform3fv(e("uBg"),au(c.palette.background)),b.uniform3fv(e("uPal[0]"),g),f("uPremultiply",1),b.activeTexture(b.TEXTURE0),b.bindTexture(b.TEXTURE_2D,null),b.uniform1i(e("uPlate"),0),f("uPlateOn",0),f("uPlateInvert",0),b.drawArrays(b.TRIANGLES,0,3)})(b,d,{...f,time:a,width:c,height:i}))},j=G(d,{start:a=>({x:a.clientX,y:a.clientY,turn:Number(f.P.uRotY),pitch:Number(f.P.uRotX)}),move(a,b){let c=d.getBoundingClientRect().width||1,{P:e}=f;e.uRotY=aW("uRotY",b.turn+(a.clientX-b.x)/c*4),e.uRotX=aW("uRotX",b.pitch+(a.clientY-b.y)/c*2.4),f.anim||i()}});h();let k={element:d,applyRaw(a){let{resized:b,toggled:d}=function(a,b){let d,e=(d=b.customPalette,(0,c.F)(d)?d:null);if(aZ(b,"pal")){let c=b.pal;a.palette=aw(null==c?null:at(c),e,0)}else null!==b.palIndex&&void 0!==b.palIndex?a.palette=aw(b.palIndex,e,0):aZ(b,"customPalette")&&(a.palette=aw(at(a.palette.id),e,0));b.P&&Object.assign(a.P,b.P),null!=b.seed&&(a.seed=0|Number(b.seed)),null!=b.mode&&(a.mode=0|Number(b.mode)),null!=b.qMode&&(a.qMode=0|Number(b.qMode)),null!=b.xray&&(a.xray=+!!b.xray),null!=b.noYellow&&(a.noYellow=+!!b.noYellow);let f=!!b.resW&&b.resW!==a.resW;f&&(a.resW=0|Number(b.resW)),null!=b.expFps&&(a.expFps=0|Number(b.expFps)),null!=b.expDur&&(a.expDur=0|Number(b.expDur));let g=null!=b.anim&&!!b.anim!==a.anim;return g&&(a.anim=!!b.anim),{resized:f,toggled:g}}(f,a);b&&h(),a.P&&null!==a.P.uHold&&void 0!==a.P.uHold&&g.invalidate(),d&&f.anim&&g.restart(),f.anim||i()},getRaw:()=>(function(a){let{palette:b}=a;return{P:{...a.P},pal:b.id,customPalette:y(x(b)),palIndex:at(b.id),seed:a.seed,mode:a.mode,qMode:a.qMode,xray:a.xray,noYellow:a.noYellow,anim:a.anim,resW:a.resW,expFps:a.expFps,expDur:a.expDur}})(f),getPalette:()=>v(f.palette),setPaletteColors(a){f.palette=aw(at(f.palette.id),a,0),i()},tick(a){if(!f.anim)return;let{P:b}=f;g.advance(a,C(b,"uSpeed"),C(b,"uHold"))&&i()},resize:()=>k.applyRaw(k.getRaw()),destroy:j};return k},dial:aS,pixelated:!0}],["portal",{create:function(a){var b;let d=aq(a.gpu),e=document.createElement("canvas"),f=r(e),g=ax(d,{filter:"nearest",unit:1}),h=Object.fromEntries(Object.entries(bg).map(([a,b])=>[a,b.def])),i=1024,j=1200,k=0,l=24,m=4,n=as[bb],o=!0,p=ao(a.frameDue),q=(a,b)=>{n=aw(a,b,bb)},t=()=>s(e,h,j,a.worldId,a.maxDimension),v=()=>{t();let a=p.at(C(h,"uHold")),b={width:e.width,height:e.height,time:a,P:h,seed:i,qMode:k,palette:n};d.render(f,b.width,b.height,()=>{var a;let c;(a=d.gl).disable(a.BLEND),a.disable(a.DEPTH_TEST),a.disable(a.STENCIL_TEST),a.disable(a.SCISSOR_TEST),a.disable(a.CULL_FACE),a.colorMask(!0,!0,!0,!0),c=g.bind(b.width,b.height),!function(a,b){let{gl:c}=a,d=a.program("portal:portal",bd,be),e=a.uniforms(d),f=bc(b.palette);for(let f of(c.viewport(0,0,b.width,b.height),c.useProgram(d),a.bindFullscreenTriangle(d,"a"),c.uniform2f(e("uRes"),b.width,b.height),c.uniform1f(e("uTime"),b.time),bh))c.uniform1f(e(f),C(b.P,f));c.uniform1f(e("uPalN"),f.count),c.uniform1f(e("uBackgroundTransparent"),+!!b.palette.transparent),c.uniform3fv(e("uBg"),f.background),c.uniform3fv(e("uPal[0]"),f.colors),c.drawArrays(c.TRIANGLES,0,3)}(d,b),function(a,b,c){let{gl:d}=a,e=a.program("portal:shift",bd,bf),f=a.uniforms(e),g=bc(b.palette);for(let g of(d.bindFramebuffer(d.FRAMEBUFFER,null),d.viewport(0,0,b.width,b.height),d.useProgram(e),a.bindFullscreenTriangle(e,"a"),d.activeTexture(d.TEXTURE1),d.bindTexture(d.TEXTURE_2D,c),d.uniform1i(f("uScene"),1),d.uniform1i(f("uPlate"),1),d.uniform1f(f("uPremultiply"),1),d.uniform2f(f("uRes"),b.width,b.height),d.uniform1f(f("uSeed"),b.seed%1e4*.0137),bi))d.uniform1f(f(g),C(b.P,g));for(let a of(d.uniform1f(f("uQMode"),b.qMode),d.uniform1f(f("uPalOn"),1),d.uniform1f(f("uPalN"),g.count),d.uniform1f(f("uBackgroundTransparent"),+!!b.palette.transparent),d.uniform3fv(f("uBg"),g.background),d.uniform3fv(f("uPal[0]"),g.colors),bk))d.uniform1f(f(a),0);d.uniform2f(f("uPlateRes"),0,0),d.drawArrays(d.TRIANGLES,0,3)}(d,b,c)})},w=(b={pan:()=>({x:Number(h.uPanX),y:Number(h.uPanY)}),look(a,b){h.uPanX=bj("uPanX",a),h.uPanY=bj("uPanY",b),o||v()}},G(e,{start:a=>({x:a.clientX,y:a.clientY,pan:b.pan()}),move(a,c){let d=e.getBoundingClientRect().width||1;b.look(c.pan.x+(a.clientX-c.x)/d*2,c.pan.y-(a.clientY-c.y)/d*2)}}));return t(),{element:e,applyRaw(a){let b,d;b=a.customPalette,d=(0,c.F)(b)?b:null,Object.hasOwn(a,"pal")?q(null==a.pal?null:at(a.pal),d):null!=a.palIndex?q(a.palIndex,d):Object.hasOwn(a,"customPalette")&&q(at(n.id),d),Object.assign(h,a.P),null!=a.seed&&(i=0|Number(a.seed)),null!=a.qMode&&(k=0|Number(a.qMode)),a.resW&&a.resW!==j&&(j=0|Number(a.resW),t()),null!=a.expFps&&(l=0|Number(a.expFps)),null!=a.expDur&&(m=0|Number(a.expDur)),null!=a.P.uHold&&p.invalidate(),null!=a.anim&&!!a.anim!==o&&(o=!!a.anim)&&p.restart(),o||v()},getRaw:()=>({P:{...h},pal:n.id,customPalette:y(x(n)),palIndex:at(n.id),seed:i,qMode:k,anim:o,resW:j,expFps:l,expDur:m}),getPalette:()=>u({background:n.background,colors:n.marks,transparent:n.transparent}),setPaletteColors(a){q(at(n.id),a),v()},tick(a){o&&p.advance(a,C(h,"uSpeed"),C(h,"uHold"))&&v()},resize(){},destroy(){w(),g.release()}}},dial:ba,pixelated:!0}],["graph",{create:function(a){let b,d,e,f,g=document.createElement("canvas"),h=r(g),i=(b={nodes:[],edges:[]},d="",e=[],f="",{graph(a,c){let e=[a,c.nodes,c.clusters,c.depth,c.branching,c.spread,c.radius,c.crosslinks,c.hub].join("|");return e!==d&&(b=function(a,b){let c={rand:aa(a),t:b,nodes:[],edges:[],groups:[]},d=Math.round(b.nodes),e=Math.round(b.clusters);for(!function(a,b){let{rand:c,t:d,nodes:e,edges:f,groups:g}=a;e.push({id:0,cluster:0,level:0,x:0,y:0,z:0,parent:-1,value:c()});for(let a=0;a<b;a++){let b=ab(c),h=d.radius*Math.min(.92,.42+.32*c()+.15*d.hub),i={id:e.length,cluster:a,level:0,x:b[0]*h,y:b[1]*h,z:b[2]*h,parent:-1,value:c()};e.push(i),g.push([i.id]),d.hub>.02&&f.push({a:0,b:i.id,cross:!0})}}(c,e);c.nodes.length<d;)!function(a,b){let{rand:c,t:d,nodes:e,edges:f,groups:g}=a,h=(e.length-1-b)%b,i=g[h],j=function(a,b){let{rand:c,t:d,nodes:e}=a,f=e[b[Math.floor(Math.pow(c(),Math.max(1,.65*d.branching))*b.length)]];for(let a=0;a<8&&f.level>=d.depth;a++)f=e[b[Math.floor(c()*b.length)]];return f.level>=d.depth?e[b[0]]:f}(a,i),k=ab(c),l=ab(c),m=l[0]*k[0]+l[1]*k[1]+l[2]*k[2],n=l[0]-k[0]*m,o=l[1]-k[1]*m,p=l[2]-k[2]*m,q=Math.hypot(n,o,p)||1;n/=q,o/=q,p/=q;let r=d.spread*(.42+.9*c())*(1-j.level/Math.max(1,d.depth)*.55),s=j.x+n*r+k[0]*(c()-.46)*r*.45,t=j.y+o*r+k[1]*(c()-.46)*r*.45,u=j.z+p*r+k[2]*(c()-.46)*r*.45,v=Math.hypot(s,t,u),w=.96*d.radius;v>w&&(s=s/v*w,t=t/v*w,u=u/v*w);let x={id:e.length,cluster:h,level:Math.min(d.depth,j.level+1),x:s,y:t,z:u,parent:j.id,value:c()};e.push(x),i.push(x.id),f.push({a:j.id,b:x.id,cross:!1})}(c,e);return!function(a){let{rand:b,t:c,nodes:d,edges:e,groups:f}=a,g=Math.floor(d.length*c.crosslinks);for(let a=0;a<g;a++){let a=Math.floor(b()*d.length),c=.72>b(),g=c?f[d[a].cluster]:null,h=c&&g?g[Math.floor(b()*g.length)]:Math.floor(b()*d.length);a!==h&&e.push({a,b:h,cross:!0})}for(let a=1;a<d.length;a++)b()<.18*c.hub&&e.push({a:0,b:a,cross:!0})}(c),{nodes:c.nodes,edges:c.edges}}(a,c),d=e),b},ratios(a,c){let g=`${d}|${c.join("|")}`;return g!==f&&(e=function(a,b,c){let d=a.map(a=>a*b),e=d.map(Math.floor),f=b-e.reduce((a,b)=>a+b,0),g=[0,1,2,3].sort((a,b)=>d[b]-e[b]-(d[a]-e[a]));for(let a=0;a<f;a++)e[g[a%4]]++;let h=[];e.forEach((a,b)=>{for(let c=0;c<a;c++)h.push(b)});let i=aa(0x6d2b79f5^c);for(let a=h.length-1;a>0;a--){let b=Math.floor(i()*(a+1));[h[a],h[b]]=[h[b],h[a]]}return h}(c,b.nodes.length,a),f=g),e}}),j={...ai,backgroundTransparent:!1,background:aj.background,colors:[...aj.colors],colorRatios:[...ah]},k=606,l={},m=0,n=performance.now();function o(){var b,c;let d,e,f,n,o,{width:p,height:r}=q(g,a.pixelRatio,a.maxDimension);(g.width!==p||g.height!==r)&&(g.width=p,g.height=r);let s=(b=j,d=a=>B(b[a]),e=a=>!!b[a],{nodes:d("nodes"),clusters:d("clusters"),depth:d("depth"),branching:d("branching"),spread:d("spread"),crosslinks:d("crosslinks"),hub:d("hub"),radius:d("radius"),perspective:d("perspective"),distance:d("distance"),shell:e("shell"),showGuides:e("showGuides"),guides:d("guides"),guideTilt:d("guideTilt"),guideRoughness:d("guideRoughness"),guideWidth:d("guideWidth"),shape:b.shape,size:d("size"),variation:d("variation"),depthScale:d("depthScale"),connections:e("connections"),edgeOpacity:d("edgeOpacity"),edgeWidth:d("edgeWidth"),lineRoughness:d("lineRoughness"),lineRoundness:B(b.lineRoundness??.65),dash:d("dash"),dashGap:d("dashGap"),colorMode:b.colorMode,pitch:d("pitch"),turn:d("turn"),zoom:d("zoom"),drift:d("drift"),backgroundTransparent:e("backgroundTransparent"),background:b.background,colors:b.colors}),t=i.graph(k,s);!function(a,b,c,d){let{P:e}=d,f=Math.min(b,c)/800;if(a.clearRect(0,0,b,c),!e.backgroundTransparent){let d=ae(e.background);d&&(a.fillStyle=d),a.fillRect(0,0,b,c)}!function(a,b,c,d,e){let{P:f,scene:g}=b;a.save();let h=ae(f.colors[2]);h&&(a.strokeStyle=h),a.globalAlpha=.42,af(a,f,Math.max(.1,f.guideWidth*e),e),f.showGuides&&g.guides.forEach((c,d)=>{a.beginPath(),ad(a,function(a,b,c,d,e){if(d<=0)return a;let f=8*d*c;return a.map((c,d)=>{if(0===d||d===a.length-1)return c;let g=a[d-1],h=a[d+1],i=h.x-g.x,j=h.y-g.y,k=Math.hypot(i,j)||1,l=ac(e+317*b+53*d)*f;return{x:c.x-j/k*l,y:c.y+i/k*l}})}(c,d,e,f.guideRoughness,b.seed),f.lineRoundness),a.stroke()}),f.shell&&(a.beginPath(),a.arc(.5*c,.5*d,g.radius,0,2*Math.PI),a.stroke()),a.restore()}(a,d,b,c,f),e.connections&&function(a,b,c){let{P:d,scene:e}=b;a.save();let f=ae(d.colors[0]);f&&(a.strokeStyle=f),a.globalAlpha=d.edgeOpacity,af(a,d,Math.max(.3,d.edgeWidth*c),c),a.beginPath(),b.graph.edges.forEach((f,g)=>{ad(a,function(a,b,c,d,e,f){if(e<=0)return[a,b];let g=b.x-a.x,h=b.y-a.y,i=Math.hypot(g,h)||1,j=-h/i,k=g/i,l=14*e*d,m=[a];for(let b=1;b<4;b++){let d=b/4,e=ac(f+17*c+101*b)*l*Math.sin(d*Math.PI);m.push({x:a.x+g*d+j*e,y:a.y+h*d+k*e})}return m.push(b),m}(e.points[f.a],e.points[f.b],g,c,d.lineRoughness,b.seed),d.lineRoundness)}),a.stroke(),a.restore()}(a,d,f),d.scene.points.slice().sort((a,b)=>a.z-b.z).forEach(b=>(function(a,b,c){let{P:d}=b,{size:e}=c,f=ae(function(a,b,c,d){if(Object.hasOwn(c,a.id)){let d=c[a.id];return 4===d?b.background:b.colors[B(d)%4]}return"cluster"===b.colorMode?b.colors[a.cluster%4]:"random"===b.colorMode?b.colors[Math.floor(4*a.value)%4]:"ratio"===b.colorMode?b.colors[d[a.id]??0]:b.colors[Math.floor(a.level/Math.max(1,b.depth+1)*4)%4]}(c.node,d,b.paint,b.ratios));f&&(a.fillStyle=f),"dot"===d.shape?(a.beginPath(),a.arc(c.x,c.y,.55*e,0,2*Math.PI),a.fill()):"cross"===d.shape?(a.fillRect(c.x-.65*e,c.y-.16*e,1.3*e,.32*e),a.fillRect(c.x-.16*e,c.y-.65*e,.32*e,1.3*e)):a.fillRect(c.x-.5*e,c.y-.5*e,e,e)})(a,d,b))}(h,p,r,{P:s,seed:k,paint:l,graph:t,scene:(c=m,f=s.turn+c,n=s.pitch+Math.sin(.31*c)*s.drift,o={P:s,cy:Math.cos(f),sy:Math.sin(f),cx:Math.cos(n),sx:Math.sin(n),w:p,h:r},{points:t.nodes.map(a=>(function(a,b){let{P:c,w:d,h:e}=a,f=al(a,b.x,b.y,b.z),g=Math.max(.45,c.size*(1+(b.value-.5)*c.variation)*(1+f.z/c.radius*c.depthScale*.5)*Math.min(d,e)/800);return{...f,size:g,node:b}})(o,a)),guides:function(a){let{P:b}=a,c=[];for(let d=0;d<Math.round(b.guides);d++){let e=[],f=b.guideTilt+d*Math.PI/Math.max(1,b.guides);for(let c=0;c<=96;c++){let d=c/96*Math.PI*2,g=Math.cos(d)*b.radius,h=Math.sin(d)*b.radius;e.push(al(a,g,h*Math.sin(f),h*Math.cos(f)))}c.push(e)}return c}(o),radius:s.radius*Math.min(p,r)*.88*s.zoom*s.perspective/s.distance}),ratios:"ratio"===s.colorMode?i.ratios(k,ak(j).normalized):[]})}function p(){return{seed:k,P:{...j,colors:[...j.colors],colorRatios:ak(j).values},paint:{...l}}}function s(a){if((0,c.F)(a.P)){var b;k=parseInt(String(a.seed),10)||k,j=function(a,b){let c={...a};b.background&&b.colors&&(c.backgroundTransparent=!!b.backgroundTransparent);let{colors:d,colorRatios:e}=b,f={...c,...b,colors:Array.isArray(d)?d.slice(0,4):c.colors,colorRatios:Array.isArray(e)?e.slice(0,4):c.colorRatios};return f.nodes=Math.round(Math.max(100,Math.min(4e3,B(f.nodes)||1400))),f.clusters=Math.round(B(f.clusters)),f.depth=Math.round(B(f.depth)),f.guides=Math.round(B(f.guides)),f.resolution=B(f.resolution)||1200,{...f,...W(f)}}(j,a.P),a.paint&&"object"==typeof a.paint&&(b=a.paint,l=(0,c.F)(b)?{...b}:Array.isArray(b)?Object.fromEntries(b.map((a,b)=>[String(b),a])):{}),o()}}let t=G(g,{start:a=>({x:a.clientX,y:a.clientY,pitch:B(j.pitch),turn:B(j.turn)}),move(a,b){j.turn=b.turn+(a.clientX-b.x)*.006,j.pitch=Math.max(-1.5,Math.min(1.5,b.pitch+(a.clientY-b.y)*.006)),o()}}),v=()=>{j.pitch=-.18,j.turn=.35,j.zoom=1,m=0,o()};return g.addEventListener("dblclick",v),o(),{element:g,applyRaw:s,getRaw:p,getPalette:()=>u(p().P),setPaletteColors(a){s({P:{background:a.background,colors:a.colors,backgroundTransparent:!!a.transparent}})},tick(b){let c=Math.min(.05,(b-n)/1e3);n=b,j.animate&&(m+=c*B(j.speed),a.frameDue("native",b)&&o())},resize:o,destroy(){t(),g.removeEventListener("dblclick",v)}}},dial:{config:X,toDial:function(a){let{P:b}=a,c=W(b);return{seed:String(a.seed??606),topology:Y({nodes:b.nodes,clusters:b.clusters,depth:b.depth,branching:b.branching,spread:b.spread,crosslinks:b.crosslinks,hub:b.hub}),sphere:Y({radius:b.radius,perspective:b.perspective,distance:b.distance,shell:!!b.shell,showGuides:!1!==b.showGuides,guides:b.guides,guideTilt:b.guideTilt,guideRoughness:b.guideRoughness,guideStrokeSize:b.guideWidth}),pixels:Y({shape:b.shape,nodeThickness:b.size,variation:b.variation,depthScale:b.depthScale,colorMode:b.colorMode}),lines:Y({connections:!1!==b.connections,opacity:b.edgeOpacity,width:b.edgeWidth,roughness:b.lineRoughness,roughRoundness:b.lineRoundness??.65,dash:b.dash,dashGap:b.dashGap}),edit:Y({enabled:!!b.editEnabled,brush:b.brush,paintColor:String(b.paintColor??0)}),camera:Y({pitch:b.pitch,turn:b.turn,zoom:b.zoom}),motion:Y({animate:!!b.animate,speed:b.speed,drift:b.drift}),output:{resolution:String(b.resolution||1200),timing:c.exportMode,duration:V(c.exportDuration),cycles:V(c.exportCycles),fps:String(c.exportFps)}}},fromDial:function(a,b){let c,d,e,f,g,h=Z(a,"topology"),i=Z(a,"sphere"),j=Z(a,"pixels"),k=Z(a,"lines"),l=Z(a,"edit"),m=Z(a,"camera"),n=Z(a,"motion");return{seed:parseInt(String(a.seed),10)||0,P:{...Y({nodes:h.nodes,clusters:h.clusters,depth:h.depth,branching:h.branching,spread:h.spread,crosslinks:h.crosslinks,hub:h.hub,radius:i.radius,perspective:i.perspective,distance:i.distance,shell:!!i.shell,showGuides:!!i.showGuides,guides:i.guides,guideTilt:i.guideTilt,guideRoughness:i.guideRoughness,guideWidth:i.guideStrokeSize,shape:j.shape,size:j.nodeThickness,variation:j.variation,depthScale:j.depthScale,colorMode:j.colorMode,connections:!!k.connections,edgeOpacity:k.opacity,edgeWidth:k.width,lineRoughness:k.roughness,lineRoundness:k.roughRoundness,dash:k.dash,dashGap:k.dashGap,editEnabled:!!l.enabled,brush:l.brush,paintColor:Number(l.paintColor),pitch:m.pitch,turn:m.turn,zoom:m.zoom,animate:!!n.animate,speed:n.speed,drift:n.drift,resolution:Number(Z(a,"output").resolution)}),...(c=Z(a,"output"),d=W(b.P),e=$(c.duration),f=$(c.cycles),(g=c.timing)===d.exportMode&&(_(e,d.exportDuration)?g="duration":_(f,d.exportCycles)&&(g="cycles")),W(Y({speed:Z(a,"motion").speed,exportMode:g,exportFps:Number(c.fps),exportDuration:_(e,d.exportDuration)?e:d.exportDuration,exportCycles:_(f,d.exportCycles)?f:d.exportCycles})))}}}}}],["rings",{create:function(a){var b,d;let e,f,g,h,i,j,k,l,m=`rings${++bX}-`,n=document.createElementNS("http://www.w3.org/2000/svg","svg");n.style.isolation="isolate";let o=(b=a.gpu,(e=document.createElement("canvas")).width=96,e.height=96,f=e.getContext("2d"),g=!!(b&&f),h="",i="",j=0,{invalidate(){i=""},get(a){if(!b||!f||!g)return"";let c=performance.now(),{look:d}=a,k=[a.style,d.id,JSON.stringify(d.params),d.colors.join(","),d.background,a.tiltKey,b.generation].join("|");if(k===i&&(!a.moving||c-j<125))return h;i=k,j=c;try{b.render(f,96,96,()=>(function(a,b){let{gl:c}=a,d=a.program("rings:orb",bG,bH),e=a.uniforms(d),{look:f}=b;for(let g of(c.disable(c.BLEND),c.disable(c.DEPTH_TEST),c.disable(c.STENCIL_TEST),c.disable(c.SCISSOR_TEST),c.disable(c.CULL_FACE),c.colorMask(!0,!0,!0,!0),c.bindFramebuffer(c.FRAMEBUFFER,null),c.viewport(0,0,96,96),c.useProgram(d),a.bindFullscreenTriangle(d,"a"),c.uniform2f(e("uRes"),96,96),c.uniform1f(e("uTime"),b.time),bI))c.uniform1f(e(g),C(f.params,g));c.uniform1f(e("uTilt"),b.tilt),c.uniform1f(e("uPalN"),4),c.uniform1i(e("uStyle"),Math.max(0,bz.indexOf(b.style))),c.uniform3fv(e("uBg"),new Float32Array(bJ(f.background))),c.uniform3fv(e("uPal[0]"),new Float32Array(f.colors.flatMap(bJ))),c.drawArrays(c.TRIANGLES,0,3)})(b,a))}catch{return g=!1,""}return h=e.toDataURL("image/png")}}),q=bB(),r=null,s={phase:0,orbPhase:0},t=performance.now(),v=()=>r?function(a){let{params:b,colors:d}=a;return{id:a.id??null,params:(0,c.F)(b)?b:{},background:a.background??null,colors:Array.isArray(d)?d:[]}}(r):function(a){let b=a||"active",c=bL.find(a=>"active"!==b&&a.id===b)??bL[0],d=as[at(c.pal)??0],{marks:e}=d;return{id:"active"===b?bM(bL[0]):`${String(b)}|${bM(c)}`,params:{...bK,...c.P},background:d.background,colors:Array.from({length:4},(a,b)=>e[b%e.length])}}(q.portalPreset);function w(){var b,c;let d,e,f=p(q.aspectRatio,a.worldId),g=2*Math.max(1,f),h=2*Math.max(1,1/f);n.setAttribute("viewBox",[-g/2,-h/2,g,h].join(" ")),n.innerHTML=function(a,b,c,d,e){var f,g;let h,i=function(a,b){let c,d=Math.round(D(B(a.rings),1,16)),e=Math.round(D(B(a.concentric),1,8));return{shape:{spread:B(a.spread),ringDistance:B(a.ringDistance),roughness:B(a.roughness),roughnessX:B(a.roughnessX),roughnessY:B(a.roughnessY),turn:B(a.turn),pitch:B(a.pitch),roll:B(a.roll),perspective:B(a.perspective),oval:B(a.oval)},colors:bA.map((b,c)=>bD(a.colors[c],b)),count:d,nested:e,spacing:B(a.spacing),radius:B(a.radius),stroke:B(a.stroke).toFixed(4),opacity:B(a.opacity).toFixed(3),blend:((c=parseInt(bD(a.background,"#ffffff").slice(1),16))>>16)*.299+(c>>8&255)*.587+(255&c)*.114<105?"screen":"multiply",concentricMotion:!!a.concentricMotion,concentricSpeed:B(a.concentricSpeed),orbs:a.orbsEnabled?{shader:bE(a),perRing:Math.max(1,Math.min(Math.round(D(B(a.orbsPerRing),1,6)),Math.floor(160/(d*e)))),size:B(a.orbSize),texture:b}:null}}(a,d),j=d?`<pattern id="${e}orb-shader-actual" patternUnits="objectBoundingBox" patternContentUnits="objectBoundingBox" width="1" height="1"><image href="${d}" x="0" y="0" width="1" height="1" preserveAspectRatio="xMidYMid slice"/></pattern>`:"",k=`<defs>${(f=i.colors,g=bW(a,b.phase),(h=a=>f.map((b,c)=>a(c,b,f[(c+1)%4],g,e)).join(""))(bO)+h(bP))}${j}</defs>`,l=a.backgroundTransparent?"none":bD(a.background,"#ffffff"),{vw:m,vh:n}=c;return k+`<rect x="${-m/2}" y="${-n/2}" width="${m}" height="${n}" fill="${l}"/>`+function(a,b,c){let{shape:d,count:e,nested:f,orbs:g}=a,h=[],i=[];for(let j=f-1;j>=0;j--){let k=(j-(f-1)/2)*a.spacing,l=D(a.radius+k,.08,.96),m=1===f?0:(j-(f-1)/2)/((f-1)/2),n=a.concentricMotion?b.phase*(1+m*a.concentricSpeed):b.phase;for(let f=0;f<e;f++){let k=function(a,b,c,d){let e=a<4?bS[a]:[Math.acos(D(1-a/Math.max(1,b-1)*2,-1,1)),2.399963229728653*a],f=1===b?0:(a-(b-1)/2)/((b-1)/2),g=1.61803398875*a+2.41421356237*c,h=bQ([0,0,1],e[0]*d);return h=bR(h,e[1]*d),{o:e,distanceIndex:f,roughSeed:g,normal:h}}(f,e,j,d.spread);if(h.push(`<path d="${function(a,b,c,d){let e="";for(let f=0;f<=112;f++){let g=bT(a,b,c,f/112*Math.PI*2,d);e+=(f?"L":"M")+g.x.toFixed(4)+" "+g.y.toFixed(4)}return e+"Z"}(d,k,l,n)}" fill="none" stroke="${a.colors[f%4]}" stroke-width="${a.stroke}" stroke-linecap="round" stroke-linejoin="round" opacity="${a.opacity}" style="mix-blend-mode:${a.blend}"/>`),g)for(let a=0;a<g.perRing;a++){let e=bT(d,k,l,a/g.perRing*Math.PI*2+1.713*f+.821*j+b.orbPhase,n);i.push(function(a,b,c,d){let{shader:e,texture:f}=a,g=D(.58+(b.z+.8)*.25,.38,1).toFixed(3),h=a.size*b.q,i=h.toFixed(4),j=b.x.toFixed(4),k=b.y.toFixed(4),l=`url(#${d}orb-gradient-${c%4})`;if("gloss"===e&&!f)return`<circle cx="${j}" cy="${k}" r="${i}" fill="${l}" opacity="${g}"/>`;let m=f?"shader-actual":`${e}-${c%4}`,n=f?bU.get(e)??.08:bV.get(e)??.24,o="";return"bubble"===e?o=`<circle cx="${j}" cy="${k}" r="${(.91*h).toFixed(4)}" fill="none" stroke="#ffffff" stroke-opacity=".55" stroke-width="${(.055*h).toFixed(4)}" pointer-events="none"/>`:"bloom"===e&&(o=`<circle cx="${j}" cy="${k}" r="${(.82*h).toFixed(4)}" fill="none" stroke="#ffffff" stroke-opacity=".2" stroke-width="${(.04*h).toFixed(4)}" pointer-events="none"/>`),`<g opacity="${g}"><circle cx="${j}" cy="${k}" r="${i}" fill="url(#${d}orb-${m})"/><circle cx="${j}" cy="${k}" r="${i}" fill="${l}" opacity="${n}" pointer-events="none"/>${o}</g>`}(g,e,f,c))}}}return h.join("")+i.join("")}(i,b,e)}(q,s,{vw:g,vh:h},q.orbsEnabled?(d=bE(q),e=bW(q,s.phase),o.get({style:d,look:"portal"===d?v():{id:"rings",params:(b=e.twist,c=e.detail,{...bK,uTwist:b,uWarp:c}),colors:q.colors,background:q.background},tilt:e.tilt,tiltKey:q.orbTilt,time:s.orbPhase,moving:!!(q.orbMotion||q.animate)})):"",m)}function x(){return{P:{...q,colors:[...q.colors]},..."portal"===q.orbShader?{portalSnapshot:r??v()}:{}}}function y(a){var b;if(!(0,c.F)(a.P))return;let d=(b=a.portalSnapshot,(0,c.F)(b)&&b.params?b:null);d&&(r=d,o.invalidate()),q=function(a,b,c){let d={...a};b.background&&b.colors&&(d.backgroundTransparent=!!b.backgroundTransparent);let e={...d,...b,colors:Array.isArray(b.colors)?b.colors.slice(0,4):[...d.colors]};for(;e.colors.length<4;)e.colors.push(bA[e.colors.length]);return e.rings=Math.round(D(Number(e.rings)||4,1,16)),e.concentric=Math.round(D(Number(e.concentric)||1,1,8)),e.orbsPerRing=Math.round(D(Number(e.orbsPerRing)||1,1,6)),e.orbShader=bE(e),"active"===e.portalPreset||c(e.portalPreset)||(e.portalPreset="active"),e.portalPreset!==a.portalPreset&&(e.orbShader="portal"),e.orbDetail=D(Number(e.orbDetail)||2,.5,5),e.resolution=Number(e.resolution)||1200,e.exportCycles=Math.round(D(Number(e.exportCycles)||1,1,10)),e.exportFps=bF.includes(B(e.exportFps))?B(e.exportFps):24,e}(q,a.P,bN),w()}let z=(d={get:()=>({turn:B(q.turn),pitch:B(q.pitch)}),set(a,b){q.turn=a,q.pitch=b,w()},reset(){let a=bB();q.pitch=a.pitch,q.turn=a.turn,q.roll=a.roll,s.phase=0,s.orbPhase=0,w()}},k=G(n,{start:a=>({x:a.clientX,y:a.clientY,...d.get()}),move(a,b){d.set(b.turn+(a.clientX-b.x)*.009,D(b.pitch-(a.clientY-b.y)*.009,-Math.PI,Math.PI))}}),l=()=>d.reset(),n.addEventListener("dblclick",l),()=>{k(),n.removeEventListener("dblclick",l)});return w(),{element:n,applyRaw:y,getRaw:x,getPalette:()=>u(x().P),setPaletteColors(a){y({P:{background:a.background,colors:a.colors,backgroundTransparent:!!a.transparent}})},tick(b){let c=Math.min(.05,(b-t)/1e3);t=b,q.animate&&(s.phase+=c*B(q.speed)),q.orbMotion&&(s.orbPhase+=c*B(q.orbSpeed)),(q.animate||q.orbMotion)&&a.frameDue("native",b)&&w()},resize(){},destroy:z}},dial:by}],["pulse",{create:function(a){let b,d,e=aq(a.gpu),f=document.createElement("canvas"),g=r(f),h={P:{rings:4,radius:.95,softness:.62,intensity:1,centerX:0,centerY:0,oval:1,orbCount:3,orbSpread:.55,sizeVariation:.22,merge:.5,diffusion:.55,phaseOffset:.65,warp:.04,grain:0,blur:.42,bloom:.18,twist:0,octaves:3,step:.05,density:1,exposure:1,bands:0,scatter:0,blend:1,burn:0,crush:0,animate:!0,speed:.05,pulse:0,travel:0,drift:.02,resolution:1200,backgroundTransparent:!1,background:bo,colors:[...bp]},seed:505,expFps:24,expDur:4},i=new Float32Array(12),j=0,k=performance.now(),l=()=>{let{width:b,height:c}=q(f,a.pixelRatio,a.maxDimension);(f.width!==b||f.height!==c)&&(f.width=b,f.height=c);let{P:d,seed:k}=h;e.render(g,b,c,a=>(function(a,b,c){var d;let e=a.program("pulse",bs,bt),f=a.uniforms(e),{P:g}=c;for(let[d,h]of(b.useProgram(e),a.bindFullscreenTriangle(e,"a"),b.disable(b.BLEND),b.disable(b.DEPTH_TEST),b.disable(b.SCISSOR_TEST),b.uniform2f(f("uRes"),c.width,c.height),b.uniform2f(f("uCenter"),bv(g,"centerX"),bv(g,"centerY")),b.uniform1f(f("uTime"),c.time),b.uniform1f(f("uSeed"),c.seed),bu))b.uniform1f(f(d),bv(g,h));b.uniform1f(f("uBackgroundTransparent"),+!!g.backgroundTransparent),b.uniform1f(f("uPremultiply"),1),b.uniform3fv(f("uBg"),br(g.background)),d=c.palette,g.colors.forEach((a,b)=>d.set(br(a),3*b)),b.uniform3fv(f("uPal[0]"),c.palette),b.drawArrays(b.TRIANGLES,0,3)})(e,a,{P:d,seed:k,time:j,width:b,height:c,palette:i}))},m=(b=G(f,{start:a=>({x:a.clientX,y:a.clientY,cx:Number(h.P.centerX),cy:Number(h.P.centerY)}),move(a,b){let{P:c}=h;c.centerX=bn(b.cx+(a.clientX-b.x)/f.clientWidth*2),c.centerY=bn(b.cy-(a.clientY-b.y)/f.clientHeight*2),l()}}),d=()=>{h.P.centerX=0,h.P.centerY=0,l()},f.addEventListener("dblclick",d),()=>{b(),f.removeEventListener("dblclick",d)});l();let n={element:f,applyRaw(a){if((0,c.F)(a.P)){if(h.P=function(a,b){let c={...a};b.background&&b.colors&&(c.backgroundTransparent=!!b.backgroundTransparent);let{colors:d}=b,e={...c,...b,colors:Array.isArray(d)?d.slice(0,4):c.colors};return e.rings=Math.round(D(Number(e.rings)||4,1,10)),e.orbCount=Math.round(D(Number(e.orbCount)||3,3,8)),e.resolution=Number(e.resolution)||1200,e}(h.P,a.P),null!=a.seed){let b=Math.round(Number(a.seed));h.seed=Number.isFinite(b)?Math.max(0,b):505}a.expFps&&(h.expFps=Math.max(1,Math.round(Number(a.expFps)))),a.expDur&&(h.expDur=Math.max(1,Number(a.expDur)))}l()},getRaw:()=>({P:{...h.P,colors:[...h.P.colors]},seed:h.seed,expFps:h.expFps,expDur:h.expDur}),getPalette:()=>u(h.P),setPaletteColors(a){n.applyRaw({P:{background:a.background,colors:a.colors,backgroundTransparent:!!a.transparent}})},tick(b){let c=Math.min(.05,(b-k)/1e3);k=b,h.P.animate&&(j+=c*Number(h.P.speed),a.frameDue("native",b)&&l())},resize:()=>n.applyRaw(n.getRaw()),destroy:m};return n},dial:bm}],["orb7",{create:function(a){var b;let d,e,f=aq(a.gpu),g=document.createElement("canvas"),h=r(g),i=ax(f,{filter:"linear",unit:0}),j={P:{...a8},seed:1408,qMode:0,anim:!0,resW:1200,expFps:24,expDur:4,palIndex:a6,palLock:!1,customPalette:null},k=ao(a.frameDue),l=()=>s(g,j.P,j.resW,a.worldId,a.maxDimension),m=()=>{l();let{P:a}=j,b={width:g.width,height:g.height,time:k.at(C(a,"frameHold")),P:a,seed:j.seed,qMode:j.qMode,palette:function(a,b,c){let d,e=w(a7(b),c),f=e.marks,g=new Float32Array(12);for(let a=0;a<4;a++)g.set(au(f[Math.min(a,f.length-1)]||"#ffffff"),3*a);return{background:au("white"===(d=a.backgroundMode||"palette")?"#ffffff":"black"===d||"transparent"===d?"#000000":"custom"===d?String(a.backgroundColor||"#000000"):e.background),colors:g,count:Math.min(4,f.length),transparent:"transparent"===a.backgroundMode}}(a,j.palIndex,j.customPalette)};f.render(h,b.width,b.height,()=>{var a;let c;(a=f.gl).disable(a.BLEND),a.disable(a.DEPTH_TEST),a.disable(a.STENCIL_TEST),a.disable(a.SCISSOR_TEST),a.disable(a.CULL_FACE),a.colorMask(!0,!0,!0,!0),c=i.bind(b.width,b.height),!function(a,b){let{gl:c}=a,d=a.program("orb7:orb",a0,a1),e=a.uniforms(d),{P:f}=b;for(let[g,h]of(c.viewport(0,0,b.width,b.height),c.useProgram(d),a.bindFullscreenTriangle(d,"a"),c.uniform2f(e("uRes"),b.width,b.height),c.uniform1f(e("uTime"),b.time),c.uniform1f(e("uSourceMatch"),+!!f.sourceMatch),a3))c.uniform1f(e(g),C(f,h));c.uniform3f(e("uRgb"),C(f,"phaseR"),C(f,"phaseG"),C(f,"phaseB")),c.drawArrays(c.TRIANGLES,0,3)}(f,b),function(a,b,c){let{gl:d}=a,e=a.program("orb7:post",a0,a2),f=a.uniforms(e),{P:g,palette:h}=b;for(let[h,i]of(d.bindFramebuffer(d.FRAMEBUFFER,null),d.viewport(0,0,b.width,b.height),d.useProgram(e),a.bindFullscreenTriangle(e,"a"),d.activeTexture(d.TEXTURE0),d.bindTexture(d.TEXTURE_2D,c),d.uniform1i(f("uScene"),0),d.uniform1f(f("uPremultiply"),1),d.uniform1f(f("uSourceMatch"),+!!g.sourceMatch),d.uniform2f(f("uRes"),b.width,b.height),d.uniform1f(f("uSeed"),b.seed%1e4*.0137),d.uniform1f(f("uQMode"),b.qMode),a4))d.uniform1f(f(h),C(g,i));d.uniform1f(f("uStabilize"),+(!1!==g.stabilizeColors)),d.uniform1f(f("uPaletteGlow"),+(!1!==g.paletteGlow)),d.uniform1f(f("uPalN"),h.count),d.uniform1f(f("uTransparent"),+!!h.transparent),d.uniform3fv(f("uBg"),h.background),d.uniform3fv(f("uGlowColor"),au(String(g.glowColor||"#ff5a3c"))),d.uniform3fv(f("uPal[0]"),h.colors),d.drawArrays(d.TRIANGLES,0,3)}(f,b,c)})},n=(b=j.P,d=G(g,{start:a=>({x:a.clientX,y:a.clientY,lookX:Number(b.lookX),lookY:Number(b.lookY),orbitX:Number(b.orbitX),orbitY:Number(b.orbitY),moved:!1}),move(a,c){let d=g.getBoundingClientRect().width,e=a.clientX-c.x,f=a.clientY-c.y;Math.hypot(e,f)>3&&(c.moved=!0),!1!==b.orbitDrag?(b.orbitX=c.orbitX+e/d*6.28,b.orbitY=D(c.orbitY+f/d*3.14,-1.55,1.55)):(b.lookX=D(c.lookX+e/d*2,-2,2),b.lookY=D(c.lookY-f/d*2,-2,2)),m()},end(a,c,d){d&&(c.moved||(b.zoom=D(Number(b.zoom)*(a.shiftKey?.8:1.25),.25,4)),m())}}),e=a=>{a.preventDefault(),b.orbitX=0,b.orbitY=0,b.zoom=1.2,b.lookX=-.16,b.lookY=0,m()},g.addEventListener("dblclick",e),()=>{d(),g.removeEventListener("dblclick",e)});l();let o={element:g,applyRaw(a){(0,c.F)(a.P)&&Object.assign(j.P,a.P),null!=a.seed&&(j.seed=0|Number(a.seed)),null!=a.qMode&&(j.qMode=0|Number(a.qMode)),function(a,b){let d=b.pal?a5.findIndex(a=>a.id===b.pal):-1;if(d>=0)a.palIndex=d;else null!=b.palIndex&&(a.palIndex=Math.max(0,Math.min(a5.length-1,0|Number(b.palIndex))));if(Object.hasOwn(b,"customPalette")){let d;a.customPalette=u((d=b.customPalette,(0,c.F)(d)?d:null))}else(null!=b.pal||null!=b.palIndex)&&(a.customPalette=null)}(j,a),null!=a.palLock&&(j.palLock=!!a.palLock),a.expFps&&(j.expFps=0|Number(a.expFps)),a.expDur&&(j.expDur=0|Number(a.expDur)),a.resW&&a.resW!==j.resW&&(j.resW=0|Number(a.resW)),null!=a.anim&&(j.anim=!!a.anim),m(),k.restart()},getRaw:()=>({P:{...j.P},seed:j.seed,qMode:j.qMode,anim:j.anim,resW:j.resW,expFps:j.expFps,expDur:j.expDur,pal:a5[j.palIndex].id,palIndex:j.palIndex,palLock:j.palLock,customPalette:y(u(j.customPalette))}),getPalette:()=>{var a,b,c;let d,e,f,g;return a=j.P,b=j.palIndex,c=j.customPalette,d=a7(b),e=c??{background:d.background,colors:d.marks},f=a.backgroundMode,g=e.background,"white"===f?g="#ffffff":"custom"===f?g=String(a.backgroundColor):"black"===f&&(g="#000000"),{...e,background:g,transparent:"transparent"===f}},setPaletteColors(a,b){!function(a,b,c){let{P:d}=a;a.customPalette=u(b),-1===c&&(d.backgroundMode=b.transparent?"transparent":"custom",d.backgroundColor=b.background),d.sourceMatch=!1}(j,a,b),m()},tick(a){if(!j.anim)return;let{P:b}=j;k.advance(a,C(b,"speed"),C(b,"frameHold"))&&m()},resize:()=>o.applyRaw(o.getRaw()),destroy(){n(),i.release()}};return o},dial:a_}],["spirograph",{create:function(a){let b=document.createElement("canvas"),d=r(b),e={...b6,background:b5.background,colors:[...b5.colors]},f=b9({}),g=0,i=performance.now();function j(){let c,f,i,j,k,l,m,{width:n,height:o}=q(b,a.pixelRatio,a.maxDimension);b.width!==n&&(b.width=n),b.height!==o&&(b.height=o);let p=(r=e,c=a=>B(r[a]),{flatView:!!r.flatView,roughness:c("roughness"),roughDetail:c("roughDetail"),roughRoundness:c("roughRoundness"),outerArm:c("outerArm"),middleArm:c("middleArm"),innerArm:c("innerArm"),outerRate:c("outerRate"),middleRate:c("middleRate"),innerRate:c("innerRate"),pitch:c("pitch"),turn:c("turn"),phase:c("phase"),rotation:c("rotation"),scale:c("scale"),stroke:c("stroke"),centerX:c("centerX"),centerY:c("centerY"),trail:c("trail"),mechanism:!!r.mechanism,backgroundTransparent:!!r.backgroundTransparent,background:r.background,colors:r.colors});var r,s,t=(s=g,f=.43*Math.min(n,o)*p.scale/(p.outerArm+p.middleArm+p.innerArm),i=(p.flatView?0:p.pitch)*Math.PI/180,j=(p.flatView?0:p.turn)*Math.PI/180,k=([a,b])=>{let[c,d]=h(a,b,p),e=-c*Math.sin(j),g=c*Math.cos(j),k=d*Math.cos(i)-e*Math.sin(i);return[n*(.5+p.centerX/2)+g*f,o*(.5+p.centerY/2)+k*f]},l=cb(p,s),m=[p.outerArm+p.middleArm+p.innerArm,p.middleArm+p.innerArm,p.innerArm].map((a,b)=>Array.from({length:257},(c,d)=>{let e=d/256*ca;return k([l[b][0]+a*Math.cos(e),l[b][1]+a*Math.sin(e)])})),{segments:function(a,b,c){let d=Math.max(2400,180*Math.max(Math.abs(a.outerRate),Math.abs(a.middleRate),Math.abs(a.innerRate))),e=[],f=b-a.trail;for(let b=0;b<128;b++){let g=[],h=Math.max(2,Math.ceil(d*a.trail/128));for(let d=0;d<=h;d++)g.push(c(cb(a,f+a.trail*(b+d/h)/128)[3]));e.push({pts:g,color:function(a,b){let c=b/128*4,d=Math.floor(c),e=c-d,f=a[d%4],g=a[(d+1)%4],h=[1,3,5].map(a=>Math.round(cc(f,a)*(1-e)+cc(g,a)*e));return`rgb(${h.join(",")})`}(a.colors,b)})}return e}(p,s,k),centers:l.map(k),guides:m,line:p.stroke*Math.min(n,o)/1200});for(let{pts:a,color:b}of(d.clearRect(0,0,n,o),p.backgroundTransparent||(d.fillStyle=p.background,d.fillRect(0,0,n,o)),d.lineWidth=t.line,d.lineJoin="round",d.lineCap="round",t.segments))b4(d,a),d.strokeStyle=b,d.stroke();p.mechanism&&function(a,b){for(let c of(a.lineWidth=Math.max(1,b.line),a.strokeStyle="#ffffff99",b.guides))b4(a,c),a.stroke();for(let[c,d]of(a.strokeStyle="#ffff00",b4(a,b.centers),a.stroke(),a.fillStyle="#ffffff",b.centers))a.beginPath(),a.arc(c,d,Math.max(2,2*b.line),0,b3),a.fill()}(d,t)}function k(){return{P:{...e,colors:[...e.colors]},...f}}function l(a){(0,c.F)(a.P)&&(e=function(a,b){let c={...a,...b};for(let a of(b.background&&b.colors&&(c.backgroundTransparent=!!b.backgroundTransparent),b_))for(let[b,d]of Object.entries(a))c[b]=function(a,b,c){if(!Array.isArray(b))return!!a;let[,d,e,f]=b.map(Number),g=Number(a),h=Number.isFinite(g)?Math.max(d,Math.min(e,g)):Number(b6[c]);return 1===f?Math.round(h):h}(c[b],d,b);let d=Array.isArray(c.colors)?c.colors:[],e=Number(c.resolution);return{...c,background:b8(c.background)?c.background:b5.background,colors:b5.colors.map((a,b)=>{let c=d[b];return b8(c)?c:a}),resolution:b7.includes(e)?e:1200}}(e,a.P),f=b9(a),j())}let m=H(b,()=>e,j),n=()=>{e.flatView=!0,e.pitch=0,e.turn=0,e.centerX=0,e.centerY=0,j()};return b.addEventListener("dblclick",n),j(),{element:b,applyRaw:l,getRaw:k,getPalette:()=>u(k().P),setPaletteColors(a){l({P:{background:a.background,colors:a.colors,backgroundTransparent:!!a.transparent}})},tick(b){let c=Math.min(.05,(b-i)/1e3);i=b,e.animate&&(g+=c*B(e.speed),a.frameDue("native",b)&&j())},resize:j,destroy(){m(),b.removeEventListener("dblclick",n)}}},dial:{config:{geometry:bY,camera:bZ,texture:d,color:{backgroundTransparent:!1,background:{type:"color",default:"#000000"},color1:{type:"color",default:"#ffb43a"},color2:{type:"color",default:"#ab77ff"},color3:{type:"color",default:"#ff5a3c"},color4:{type:"color",default:"#f57ec3"}},motion:b$,output:{resolution:{type:"select",options:["200","400","600","1000","1200","1800","2400"],default:"1200"},fps:{type:"select",options:["24","30","60"],default:"24"},duration:[6,1,20,1],randomize:{type:"action"},savePng:{type:"action",label:"Save PNG"},saveSvg:{type:"action",label:"Download SVG"},copySvg:{type:"action",label:"Copy SVG"},saveMp4:{type:"action",label:"Save MP4"},saveGif:{type:"action",label:"Save GIF"},reset:{type:"action"}}},toDial:function(a){let{P:b}=a,c=Array.isArray(b.colors)?b.colors:[];return{geometry:b1(b,bY),camera:{flatView:!1!==b.flatView,pitch:b.pitch??0,turn:b.turn??0},texture:b1(b,d,{...e}),color:{backgroundTransparent:!!b.backgroundTransparent,...b0({background:b.background}),...Object.fromEntries(c.map((a,b)=>[`color${b+1}`,a]))},motion:b1(b,b$),output:{resolution:String(b.resolution),fps:String(a.expFps??24),duration:a.expDur??6}}},fromDial:function(a){let b=b2(a,"color"),c=b2(a,"output");return{P:{...b2(a,"geometry"),...b2(a,"texture"),...b2(a,"camera"),...b2(a,"motion"),background:b.background,backgroundTransparent:!!b.backgroundTransparent,colors:[b.color1,b.color2,b.color3,b.color4],resolution:Number(c.resolution)},expFps:Number(c.fps),expDur:Number(c.duration)}}}}],["blend",R]]);a.s(["f",0,function(a){return cd.get(a)}],874011),a.s(["f",0,function(a){let b=new Map;return(c,d)=>{let e=1e3/a(),f=b.get(c);return(void 0===f||!(d-f<e-.5))&&(b.set(c,void 0===f?d:f+Math.max(1,Math.floor((d-f+.5)/e))*e),!0)}}],923090);let ce=new Set,cf=0;function cg(a){for(let b of(cf=ce.size?requestAnimationFrame(cg):0,ce))try{b.callback(a)}catch(a){ce.delete(b),b.onError(a)}}a.s(["f",0,function(a,b){let c={callback:a,onError:b};return ce.add(c),cf||(cf=requestAnimationFrame(cg)),()=>{ce.delete(c),!ce.size&&cf&&(cancelAnimationFrame(cf),cf=0)}}],134135);let ch=(a,b,c)=>Math.min(c,Math.max(b,a)),ci=(a,b)=>b.split(".").reduce((a,b)=>(0,c.F)(a)?a[b]:void 0,a);function cj(a,b,d){let e=b.split("."),f=a;for(let a of e.slice(0,-1)){let b=f[a],d=(0,c.F)(b)?b:{};f[a]=d,f=d}f[e[e.length-1]]=d}let ck=(a,b,c,d)=>+ch(b.min+Math.round((a-b.min)/b.step)*b.step,c,d).toFixed(8);function cl(a,b,c){let d,e,f=new Map(b.map(a=>[a.path,a])),g={},h=(d=ch(c,0,1),e="pingpong"===a.mode?1-Math.abs(2*d-1):d,"smooth"===a.easing?e*e*(3-2*e):e);for(let b of a.tracks){let a=f.get(b.path);if(!a)continue;let c=b.from+(b.to-b.from)*h;cj(g,b.path,ck(c,a,a.min,a.max))}return g}a.s(["f",0,function(a,b,d){let e,f,g=function a(b,d=""){return Object.entries(b).flatMap(([b,e])=>{if("output"===b||b.startsWith("_"))return[];let f=d?`${d}.${b}`:b;if(Array.isArray(e)&&e.length>=3&&e.every(a=>"number"==typeof a&&Number.isFinite(a))){let[,a,b,c=.01]=e;return[{path:f,min:a,max:b,step:c}]}return(0,c.F)(e)&&!e.type?a(e,f):[]})}(a.dial.config),h=(e=new Map(g.map(a=>[a.path,a])),f=new Set,{tracks:(b?.tracks??[]).flatMap(a=>{let b=e.get(a.path);return!b||f.has(a.path)?[]:(f.add(a.path),[{path:a.path,...a.drag?{drag:!0}:{},from:ch(a.from,b.min,b.max),to:ch(a.to,b.min,b.max)}])}).slice(0,8),duration:b?ch(b.duration,.5,120):6,mode:b?.mode??"pingpong",easing:b?.easing??"smooth"});if(!h.tracks.length)return null;let i=b?ch(b.progress,0,1):0,j=b?.enabled===!0,k=!1,l=0,m=b=>{let d=a.getRaw(),e=a.dial.toDial(d),f=a.dial.fromDial(e,d),g=a.dial.fromDial(function a(b,d){let e={...b};for(let[f,g]of Object.entries(d)){let d=b[f];e[f]=(0,c.F)(g)?a((0,c.F)(d)?d:{},g):g}return e}(e,b),d);a.applyRaw({P:{},...function a(b,d){let e={};for(let[f,g]of Object.entries(d)){let d=b[f];JSON.stringify(g)!==JSON.stringify(d)&&(e[f]=(0,c.F)(g)?a((0,c.F)(d)?d:{},g):g)}return e}(f,g)})},n=null,o=a=>{a.preventDefault(),a.stopImmediatePropagation()},p=b=>{if(n||0!==b.button||!b.isPrimary||!h.tracks.some(a=>a.drag))return;let c=d.getBoundingClientRect().width;c&&(n={id:b.pointerId,x:b.clientX,width:c,values:a.dial.toDial(a.getRaw())},j=!1,o(b),d.setPointerCapture(b.pointerId))},q=a=>{n&&a.pointerId===n.id&&(o(a),m(function(a,b,c,d){let e={};for(let f of a.tracks.filter(a=>a.drag)){let a=b.find(a=>a.path===f.path);if(!a)continue;let g=Math.min(f.from,f.to),h=Math.max(f.from,f.to),i=ci(c,f.path),j=ch(("number"==typeof i&&Number.isFinite(i)?i:f.from)+d*(f.to-f.from),g,h);cj(e,f.path,ck(j,a,g,h))}return e}(h,g,n.values,(a.clientX-n.x)/n.width)))},r=a=>{if(!n||a.pointerId!==n.id)return;let{id:b}=n;n=null,o(a),d.hasPointerCapture(b)&&d.releasePointerCapture(b)},s={capture:!0};for(let a of(d.addEventListener("pointerdown",p,s),d.addEventListener("pointermove",q,s),["pointerup","pointercancel","lostpointercapture"]))d.addEventListener(a,r,s);return{setAllowed(a){a&&!k&&j&&m(cl(h,g,i)),k=a,l=0},tick(a,b){if(!k||!j)return;if(!l){l=a;return}if(a-l<1e3/Math.min(30,b)-.5)return;let c=Math.min(.1,(a-l)/1e3);l=a;let d=i+c/h.duration;"once"===h.mode?(i=Math.min(1,d),d>=1&&(j=!1)):i=d%1,m(cl(h,g,i))},destroy(){for(let a of(d.removeEventListener("pointerdown",p,s),d.removeEventListener("pointermove",q,s),["pointerup","pointercancel","lostpointercapture"]))d.removeEventListener(a,r,s)}}}],471598)},361387,a=>{var b=a.i(979175);a.s(["f",0,function(){let a=new Set,c=new Set,d=new Set,e=0,f=0,g=()=>{e=0;let g=[...c],h=(0,b.$)(g.length,Math.random).map(a=>g[a]);c.clear();let i=performance.now();for(let b of(f=Math.max(i,f),h)){if(!b.element.isConnected)continue;a.add(b.key),b.element.style.opacity="1";let c=b.element.animate([{opacity:0},{opacity:1}],{duration:200,delay:f-i,easing:"cubic-bezier(0.25, 0.46, 0.45, 0.94)",fill:"backwards"});b.animation=c,d.add(b),c.finished.then(()=>{c.cancel(),d.delete(b)},()=>d.delete(b)),f+=200}};return{reveal(b,f){let h=b.getBoundingClientRect(),i=h.bottom<0||h.top>innerHeight,j=matchMedia("(prefers-reduced-motion: reduce)").matches;if(a.has(f)||i||j)return a.add(f),b.style.opacity="1",()=>{};let k={element:b,key:f};return c.add(k),e||(e=requestAnimationFrame(g)),()=>{c.delete(k),k.animation?.cancel(),d.delete(k)}},destroy(){for(let a of(cancelAnimationFrame(e),c.clear(),d))a.animation?.cancel();d.clear()}}}])},979175,a=>{a.s(["$",0,function(a,b){let c=Array.from({length:a},(a,b)=>b);for(let d=a-1;d>0;d--){let a=Math.floor(b()*(d+1));[c[d],c[a]]=[c[a],c[d]]}return c},"r",0,function(a){let b=0x811c9dc5;for(let c of a)b=Math.imul(b^c.charCodeAt(0),0x1000193);return()=>{let a=b+=0x6d2b79f5;return a=Math.imul(a^a>>>15,1|a),(((a^=a+Math.imul(a^a>>>7,61|a))^a>>>14)>>>0)/0x100000000}}])}]);})()

//# debugId=d1020b73-22fc-e728-9d28-b090223ce599
