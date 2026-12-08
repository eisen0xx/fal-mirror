;!function(){try { var e="undefined"!=typeof globalThis?globalThis:"undefined"!=typeof global?global:"undefined"!=typeof window?window:"undefined"!=typeof self?self:{},n=(new e.Error).stack;n&&((e._debugIds|| (e._debugIds={}))[n]="b74e50ca-2dee-87e4-e7ba-94f81d647f67")}catch(e){}}();
(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,931823,a=>{"use strict";var b=a.i(843476),c=a.i(662537),d=a.i(648722);let e={className:d.default.className,style:{fontFamily:"'publicSansRounded', 'publicSansRounded Fallback'"}};null!=d.default.variable&&(e.variable=d.default.variable);var f=a.i(162300);let g={className:f.default.className,style:{fontFamily:"'focal', 'focal Fallback'"}};null!=f.default.variable&&(g.variable=f.default.variable);var h=a.i(271645),i=a.i(854711);let j=`
  :root {
    color-scheme: light dark;
    --emergency-background: #ece8ff;
    --emergency-code: #48169c;
    --emergency-title: #202022;
    --emergency-copy: #494950;
    --emergency-primary-background: #202022;
    --emergency-primary-foreground: #fafafa;
    --emergency-primary-hover: #494950;
    --emergency-secondary-background: rgba(22, 22, 24, 0.05);
    --emergency-secondary-foreground: #19191a;
    --emergency-secondary-hover: rgba(22, 22, 24, 0.1);
    --emergency-ambient-purple: #48169c;
    --emergency-ambient-lime: #f0fccb;
  }

  * { box-sizing: border-box; }
  html, body { min-height: 100%; margin: 0; }

  body {
    min-height: 100dvh;
    display: flex;
    flex-direction: column;
    overflow-x: hidden;
    background: var(--emergency-background);
    color: var(--emergency-title);
    font-family: var(--font-public-sans-rounded, "Public Sans Rounded"),
      ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI",
      sans-serif;
  }

  .emergency-header {
    position: relative;
    z-index: 10;
    height: 67px;
    flex: 0 0 67px;
    display: flex;
    align-items: center;
    padding: 0 16px;
    background: var(--emergency-background);
  }

  .emergency-logo {
    display: block;
    width: 100px;
    height: 40px;
    color: var(--emergency-title);
    text-decoration: none;
  }

  .emergency-logo svg {
    display: block;
    width: 100%;
    height: 100%;
  }

  .emergency-main {
    --emergency-viewport-height: calc(100dvh - 67px);
    --emergency-track-height: min(800px, var(--emergency-viewport-height));
    --emergency-code-height: 156px;
    --emergency-copy-gap: 40px;
    --emergency-content-top: clamp(
      32px,
      calc(var(--emergency-track-height) / 2 - 168.8046875px),
      231.1953125px
    );
    position: relative;
    isolation: isolate;
    flex: 1;
    display: flex;
    min-height: var(--emergency-viewport-height);
    width: 100%;
    align-items: flex-start;
    justify-content: center;
    overflow-x: hidden;
    overflow-y: auto;
    background: var(--emergency-background);
  }

  .emergency-decor {
    position: absolute;
    z-index: -1;
    inset: 0;
    pointer-events: none;
  }

  .emergency-decor-item {
    position: absolute;
    z-index: 0;
    display: block;
    background-position: center;
    background-repeat: no-repeat;
    background-size: 100% 100%;
  }

  .emergency-decor-item--top-left {
    top: -86px;
    left: -192px;
    width: 555px;
    aspect-ratio: 555.126 / 474.403;
    background-image: url("/assets/error-pages/decor-top-left.svg");
  }

  .emergency-decor-item--bottom-right {
    right: -70px;
    bottom: 20px;
    width: 266px;
    aspect-ratio: 264.874 / 172.213;
    background-image: url("/assets/error-pages/decor-bottom-right.svg");
  }

  .emergency-pixels {
    position: absolute;
    z-index: 2;
    display: block;
    overflow: hidden;
    background: var(--emergency-background);
    box-shadow: 0 0 0 1px var(--emergency-background);
  }

  .emergency-pixels--top-right {
    top: 63px;
    right: 88px;
    width: 89px;
    height: 33px;
  }

  .emergency-pixels--left-middle {
    bottom: 241px;
    left: 57px;
    width: 24px;
    height: 16px;
  }

  .emergency-pixels--left-bottom {
    bottom: 93px;
    left: 188px;
    width: 8px;
    height: 8px;
  }

  .emergency-pixel-base { fill: var(--emergency-ambient-purple); }
  .emergency-pixel-accent { fill: var(--emergency-ambient-lime); }

  .emergency-track {
    position: relative;
    width: min(100%, 480px);
    height: var(--emergency-track-height);
    flex: 0 0 auto;
  }

  .emergency-content {
    position: absolute;
    top: var(--emergency-content-top);
    left: 0;
    display: flex;
    width: 100%;
    flex-direction: column;
    align-items: center;
    padding: 0 16px;
    text-align: center;
  }

  .emergency-code {
    position: relative;
    width: 100%;
    height: var(--emergency-code-height);
    flex: 0 0 auto;
  }

  .emergency-code::before {
    content: "";
    position: absolute;
    inset: 0;
    background: var(--emergency-code);
    mask-image: url("/assets/error-pages/code-500.svg");
    mask-position: 50% 50%;
    mask-repeat: no-repeat;
    mask-size: auto 100%;
    -webkit-mask-image: url("/assets/error-pages/code-500.svg");
    -webkit-mask-position: 50% 50%;
    -webkit-mask-repeat: no-repeat;
    -webkit-mask-size: auto 100%;
  }

  .emergency-copy {
    display: flex;
    width: 100%;
    flex-direction: column;
    align-items: center;
    margin-top: var(--emergency-copy-gap);
  }

  .emergency-title {
    margin: 0;
    color: var(--emergency-title);
    font-family: var(--font-heading, "Focal"), ui-sans-serif, system-ui,
      sans-serif;
    font-size: 30px;
    font-weight: 500;
    line-height: 1;
    letter-spacing: -0.02em;
  }

  .emergency-message {
    margin: 12px 0 0;
    color: var(--emergency-copy);
    font-size: 18px;
    font-weight: 400;
    line-height: 1;
    letter-spacing: -0.02em;
  }

  .emergency-actions {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: center;
    gap: 16px;
    margin-top: 27.609375px;
  }

  .emergency-button {
    display: inline-flex;
    min-height: 36px;
    align-items: center;
    justify-content: center;
    border: 1px solid transparent;
    border-radius: 4px;
    padding: 8px 16px;
    font: inherit;
    font-size: 16px;
    font-weight: 600;
    line-height: 1.125;
    letter-spacing: -0.01em;
    text-decoration: none;
    cursor: pointer;
    transition: none;
    white-space: normal;
  }

  .emergency-button--primary {
    min-width: 98px;
    background: var(--emergency-primary-background);
    color: var(--emergency-primary-foreground);
  }

  .emergency-button--secondary {
    min-width: 173px;
    background: var(--emergency-secondary-background);
    color: var(--emergency-secondary-foreground);
  }

  .emergency-button--primary:hover {
    background: var(--emergency-primary-hover);
  }

  .emergency-button--secondary:hover {
    background: var(--emergency-secondary-hover);
  }

  .emergency-button:focus-visible,
  .emergency-logo:focus-visible {
    outline: 2px solid var(--emergency-code);
    outline-offset: 3px;
  }

  .emergency-sr-only {
    position: absolute;
    width: 1px;
    height: 1px;
    padding: 0;
    margin: -1px;
    overflow: hidden;
    clip: rect(0, 0, 0, 0);
    white-space: nowrap;
    border: 0;
  }

  @media (prefers-color-scheme: dark) {
    :root {
      --emergency-background: #19191a;
      --emergency-code: #c0b1ff;
      --emergency-title: #f4f4f5;
      --emergency-copy: #a6a6ae;
      --emergency-primary-background: #fafafa;
      --emergency-primary-foreground: #161618;
      --emergency-primary-hover: #e4e4e7;
      --emergency-secondary-background: rgba(255, 255, 255, 0.1);
      --emergency-secondary-foreground: #fafafa;
      --emergency-secondary-hover: rgba(255, 255, 255, 0.15);
      --emergency-ambient-purple: #a284ff;
      --emergency-ambient-lime: #f1ffc4;
    }
  }

  @media (max-width: 1023px) {
    .emergency-header {
      height: 64px;
      flex-basis: 64px;
    }

    .emergency-main {
      --emergency-viewport-height: calc(100dvh - 64px);
    }
  }

  @media (min-width: 768px) and (max-height: 700px) {
    .emergency-main {
      --emergency-content-top: clamp(
        16px,
        calc(var(--emergency-track-height) / 2 - 177.8px),
        137px
      );
    }

    .emergency-copy { margin-top: 24px; }
    .emergency-actions { margin-top: 20px; }
  }

  @media (max-width: 767px) {
    .emergency-main {
      --emergency-track-height: min(756px, var(--emergency-viewport-height));
      --emergency-code-height: 95px;
      --emergency-copy-gap: 35px;
      --emergency-content-top: clamp(
        32px,
        calc(var(--emergency-track-height) / 2 - 129.6015625px),
        248.3984375px
      );
    }

    .emergency-decor-item--top-left {
      top: -56px;
      left: -135px;
      width: 326px;
    }

    .emergency-decor-item--bottom-right {
      right: -44px;
      bottom: 6px;
      width: 150px;
    }

    .emergency-pixels--top-right {
      top: 52px;
      right: 36px;
      width: 53px;
      height: 19px;
    }

    .emergency-pixels--left-middle {
      bottom: 136px;
      left: 28px;
      width: 14px;
      height: 10px;
    }

    .emergency-pixels--left-bottom {
      bottom: 49px;
      left: 105px;
      width: 5px;
      height: 5px;
    }

    .emergency-track { width: 100%; }
    .emergency-title {
      font-size: 20px;
      letter-spacing: -0.03em;
    }
    .emergency-message { font-size: 16px; }
    .emergency-actions { margin-top: 29.203125px; }
  }

  @media (max-height: 560px) {
    .emergency-track {
      height: auto;
      min-height: var(--emergency-track-height);
    }

    .emergency-content {
      position: relative;
      top: auto;
      left: auto;
      padding-top: 32px;
      padding-bottom: 32px;
    }
  }

  @media (max-width: 320px) {
    .emergency-actions { flex-direction: column; }
    .emergency-button { width: 100%; }
  }
`;function k(){return(0,b.jsxs)("svg",{viewBox:"0 0 120 48",fill:"currentColor",xmlns:"http://www.w3.org/2000/svg","aria-hidden":"true",children:[(0,b.jsx)("path",{d:"M0 4H26V10H6V21H22V27H6V38H26V44H0Z M0 4H6V44H0Z"}),(0,b.jsx)("path",{d:""}),(0,b.jsx)("path",{d:""}),(0,b.jsx)("path",{fillRule:"evenodd",clipRule:"evenodd",d:""})]})}function l(){return(0,b.jsxs)("div",{className:"emergency-decor","aria-hidden":"true",children:[(0,b.jsx)("span",{className:"emergency-decor-item emergency-decor-item--top-left"}),(0,b.jsxs)("svg",{className:"emergency-pixels emergency-pixels--top-right",viewBox:"0 0 11 4",children:[(0,b.jsx)("rect",{className:"emergency-pixel-base",x:"0",y:"3",width:"1",height:"1"}),(0,b.jsx)("rect",{className:"emergency-pixel-base",x:"3",y:"0",width:"1",height:"1"}),(0,b.jsx)("rect",{className:"emergency-pixel-base",x:"4",y:"0",width:"1",height:"1"}),(0,b.jsx)("rect",{className:"emergency-pixel-base",x:"9",y:"0",width:"1",height:"1"}),(0,b.jsx)("rect",{className:"emergency-pixel-base",x:"10",y:"0",width:"1",height:"1"})]}),(0,b.jsxs)("svg",{className:"emergency-pixels emergency-pixels--left-middle",viewBox:"0 0 3 2",children:[(0,b.jsx)("rect",{className:"emergency-pixel-accent",x:"0",y:"0",width:"1",height:"1"}),(0,b.jsx)("rect",{className:"emergency-pixel-base",x:"0",y:"1",width:"1",height:"1"}),(0,b.jsx)("rect",{className:"emergency-pixel-base",x:"2",y:"0",width:"1",height:"1"}),(0,b.jsx)("rect",{className:"emergency-pixel-base",x:"2",y:"1",width:"1",height:"1"})]}),(0,b.jsx)("svg",{className:"emergency-pixels emergency-pixels--left-bottom",viewBox:"0 0 1 1",children:(0,b.jsx)("rect",{className:"emergency-pixel-base",width:"1",height:"1"})}),(0,b.jsx)("span",{className:"emergency-decor-item emergency-decor-item--bottom-right"})]})}function m({onRetry:a,connectionLost:c=!1}){return(0,b.jsxs)(b.Fragment,{children:[(0,b.jsx)("header",{className:"emergency-header",children:(0,b.jsx)("a",{className:"emergency-logo",href:"/","aria-label":"eisencode home",children:(0,b.jsx)(k,{})})}),(0,b.jsxs)("main",{className:"emergency-main",children:[(0,b.jsx)(l,{}),(0,b.jsx)("div",{className:"emergency-track",children:(0,b.jsxs)("section",{className:"emergency-content","aria-labelledby":"emergency-error-title",children:[(0,b.jsx)("div",{className:"emergency-code","aria-hidden":"true"}),(0,b.jsx)("span",{className:"emergency-sr-only",children:c?"Connection lost":"Error 500"}),(0,b.jsxs)("div",{className:"emergency-copy",children:[(0,b.jsx)("h1",{className:"emergency-title",id:"emergency-error-title",tabIndex:-1,autoFocus:!0,children:c?"Connection lost.":"Something broke on our end."}),(0,b.jsxs)("p",{className:"emergency-message",children:[c?"Check your internet connection.":"Our engineers are on it. Try refreshing,",(0,b.jsx)("br",{}),c?"Try again once you’re back online.":"or check the status page for updates."]}),(0,b.jsxs)("div",{className:"emergency-actions",children:[(0,b.jsx)("a",{className:"emergency-button emergency-button--primary",href:"",role:"button",onClick:b=>{b.preventDefault(),a()},children:"Try again"}),(0,b.jsx)("a",{className:"emergency-button emergency-button--secondary",href:"https://eisencode.tech/dashboard",children:"Check status page"})]})]})]})})]})]})}var n=a.i(925689);a.s(["default",0,function({error:a,reset:d,retry:f}){let k=(0,n.P)(a),l=(0,i.$)(k,f??d);return(0,h.useEffect)(()=>{(console.error("Global error:",a),k)?(0,i.q)(a,"global"):c.y(a,a.digest?{tags:{digest:a.digest}}:void 0)},[a,k]),(0,b.jsxs)("html",{lang:"en",className:`${g.variable} ${e.variable}`,children:[(0,b.jsxs)("head",{children:[(0,b.jsx)("meta",{name:"viewport",content:"width=device-width, initial-scale=1"}),(0,b.jsx)("meta",{name:"robots",content:"noindex, nofollow"}),(0,b.jsx)("title",{children:k?"Connection lost. | eisencode":"Something broke on our end. | eisencode"}),(0,b.jsx)("style",{dangerouslySetInnerHTML:{__html:j}})]}),(0,b.jsx)("body",{children:(0,b.jsx)(m,{onRetry:l,connectionLost:k})})]})}],931823)},854711,a=>{"use strict";let b;var c=a.i(662537),d=a.i(673664),e=a.i(271645);function f(){return{attempts:0,lastAttemptAt:-1/0,reported:!1}}let g=f();a.s(["$",0,function(a,c){let{reset:h}=(0,d.f)();return(0,e.useEffect)(()=>{if(a)return function(a,c=window){let d;clearTimeout(b),b=void 0;let e=()=>{var b;void 0!==d||g.attempts>=5||(d=setTimeout(()=>{d=void 0,g.attempts+=1,g.lastAttemptAt=Date.now(),a()},Math.max(1500,g.lastAttemptAt+(0===(b=g.attempts)?1500:3e4*2**(b-1))-Date.now())))},h=()=>{g.attempts=0,g.lastAttemptAt=-1/0,clearTimeout(d),d=void 0,e()};return c.navigator.onLine&&e(),c.addEventListener("online",h),()=>{clearTimeout(d),c.removeEventListener("online",h),b=setTimeout(()=>{b=void 0,g=f()},12e4)}}(()=>{h(),c()})},[a,c,h]),()=>{h(),c()}},"q",0,function(a,b){g.reported||(g.reported=!0,c.T("Error boundary: connection lost",{level:"warning",fingerprint:["error-boundary-connection-lost"],tags:{error_boundary:b,error_area:"network"},extra:{message:a.message,online:"u"<typeof navigator?null:navigator.onLine}}))}])},162300,a=>{a.v({className:"EnzZPq_className",variable:"EnzZPq_variable"})},648722,a=>{a.v({className:"UoPfiG_className",variable:"UoPfiG_variable"})}]);

//# debugId=b74e50ca-2dee-87e4-e7ba-94f81d647f67
