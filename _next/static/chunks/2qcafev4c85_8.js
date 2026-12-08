;!function(){try { var e="undefined"!=typeof globalThis?globalThis:"undefined"!=typeof global?global:"undefined"!=typeof window?window:"undefined"!=typeof self?self:{},n=(new e.Error).stack;n&&((e._debugIds|| (e._debugIds={}))[n]="9a261b3f-515c-9816-0cf9-e7bbb3ce055c")}catch(e){}}();
(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,(()=>{"use strict";return[582205,a=>{var b=a.i(271645),c=a.i(19631);a.s(["AdminUserListsGuard",0,function({staff:a}){return(0,b.useEffect)(()=>{(0,c.u)(),a||(0,c.P)()},[a]),null}])},315117,a=>{var b=a.i(843476),c=a.i(3303),d=a.i(271645);let e=`
:host(.dg-consent-banner) {
  --dg-primary-font: var(--font-public-sans), ui-sans-serif, system-ui, sans-serif;
  --dg-secondary-font: var(--font-public-sans), ui-sans-serif, system-ui, sans-serif;
  --dg-consent-background-color: rgb(var(--surface-200));
  --dg-consent-background-border: 1px solid var(--stroke-light);
  --consent-border-radius: 4px;
  --dg-title-font-size: 13px;
  --dg-title-font-weight: 600;
  --dg-title-font-color: var(--content-strong);
  --dg-title-line-height: 17px;
  --dg-heading-font-size: 12px;
  --dg-heading-font-weight: 600;
  --dg-heading-font-color: var(--content-strong);
  --dg-heading-line-height: 16px;
  --dg-body-font-size: 10px;
  --dg-body-font-weight: 400;
  --dg-body-font-color: var(--content-light);
  --dg-body-line-height: 15px;
  --dg-policy-option-heading-size: 11px;
  --dg-policy-option-heading-weight: 600;
  --dg-policy-option-heading-color: var(--content-strong);
  --dg-policy-option-heading-enabled-color: var(--content-strong);
  --dg-policy-option-description-font-size: 10px;
  --dg-policy-option-description-font-weight: 400;
  --dg-policy-option-description-font-color: var(--content-light);
  --dg-policy-option-essential-label-font-size: 10px;
  --dg-policy-option-essential-label-font-weight: 500;
  --dg-policy-option-essential-label-font-color: var(--content-lighter);
  --dg-slider-primary: rgb(var(--surface-300));
  --dg-slider-secondary: var(--stroke-strongest);
  --dg-slider-enabled-primary: rgb(var(--surface-300));
  --dg-slider-enabled-secondary: var(--content-strong);
  --dg-button-font-size: 12px;
  --dg-button-font-weight: 600;
  --dg-button-color: var(--content-strong);
  --dg-button-background: rgb(var(--surface-300));
  --dg-button-border: 1px solid var(--stroke-strong);
  --dg-button-radius: 4px;
  box-shadow: none !important;
  box-sizing: border-box !important;
  pointer-events: auto !important;
  position: fixed !important;
  text-align: left !important;
  z-index: 2147483646 !important;
}

:host(.dg-consent-banner.dg-left),
:host(.dg-consent-banner.dg-right),
:host(.dg-consent-banner.dg-bottom) {
  background: transparent !important;
  bottom: 16px !important;
  height: auto !important;
  left: 16px !important;
  max-height: calc(100vh - 32px) !important;
  max-width: min(280px, calc(100vw - 32px)) !important;
  right: auto !important;
  top: auto !important;
  width: min(280px, calc(100vw - 32px)) !important;
}

:host(.dg-consent-banner.dg-modal),
:host(.dg-consent-banner:not(.dg-left):not(.dg-right):not(.dg-bottom)) {
  align-items: center !important;
  background: rgb(0 0 0 / 0.48) !important;
  bottom: auto !important;
  height: 100vh !important;
  justify-content: center !important;
  left: 0 !important;
  max-height: none !important;
  max-width: none !important;
  padding: 16px !important;
  right: auto !important;
  top: 0 !important;
  width: 100vw !important;
}

:host(.dg-consent-banner.dg-modal) .dg-app,
:host(.dg-consent-banner:not(.dg-left):not(.dg-right):not(.dg-bottom)) .dg-app {
  left: 50% !important;
  max-height: min(720px, calc(100vh - 32px)) !important;
  max-width: min(520px, calc(100vw - 32px)) !important;
  padding: 16px !important;
  position: fixed !important;
  top: 50% !important;
  transform: translate(-50%, -50%) !important;
  width: min(520px, calc(100vw - 32px)) !important;
}

:host(.dg-consent-banner) .dg-app:has(.dg-main-content-policies) {
  bottom: 16px !important;
  box-sizing: border-box !important;
  display: grid !important;
  column-gap: 8px !important;
  row-gap: 0 !important;
  grid-template-columns: auto 1fr auto auto !important;
  grid-template-rows: auto auto auto minmax(0, 1fr) auto !important;
  height: min(500px, calc(100vh - 64px)) !important;
  left: auto !important;
  max-height: calc(100vh - 64px) !important;
  max-width: min(680px, calc(100vw - 32px)) !important;
  overflow: hidden !important;
  padding: 16px !important;
  position: fixed !important;
  right: 16px !important;
  top: auto !important;
  width: min(680px, calc(100vw - 32px)) !important;
}

:host(.dg-consent-banner) .dg-app:has(.dg-main-content-policies) > .dg-header,
:host(.dg-consent-banner) .dg-app:has(.dg-main-content-policies) > .dg-main-content-explanation,
:host(.dg-consent-banner) .dg-app:has(.dg-main-content-policies) > .dg-links,
:host(.dg-consent-banner) .dg-app:has(.dg-main-content-policies) > .dg-main-content-policies {
  grid-column: 1 / -1 !important;
  min-width: 0 !important;
}

:host(.dg-consent-banner) .dg-app {
  background: rgb(var(--surface-200)) !important;
  border: 1px solid var(--stroke-light) !important;
  border-radius: 4px !important;
  box-shadow:
    0 10px 10px -5px rgb(0 0 0 / 0.04),
    0 20px 25px -5px rgb(0 0 0 / 0.1) !important;
  box-sizing: border-box !important;
  color: var(--content-light) !important;
  display: flex !important;
  flex-direction: column !important;
  font-family: var(--font-public-sans), ui-sans-serif, system-ui, sans-serif !important;
  gap: 0 !important;
  max-height: calc(100vh - 32px) !important;
  overflow: auto !important;
  padding: 12px !important;
  pointer-events: auto !important;
  position: relative !important;
  width: min(280px, calc(100vw - 32px)) !important;
}

:host(.dg-consent-banner:has(.dg-main-content-policies)) {
  align-items: center !important;
  background: rgb(0 0 0 / 0.48) !important;
  bottom: auto !important;
  height: 100vh !important;
  justify-content: center !important;
  left: 0 !important;
  max-height: none !important;
  max-width: none !important;
  padding: 16px !important;
  right: auto !important;
  top: 0 !important;
  width: 100vw !important;
}

:host(.dg-consent-banner:has(.dg-main-content-policies)) .dg-app:has(.dg-main-content-policies) {
  bottom: auto !important;
  height: min(600px, calc(100vh - 32px)) !important;
  left: 50% !important;
  max-height: calc(100vh - 32px) !important;
  max-width: min(680px, calc(100vw - 32px)) !important;
  position: fixed !important;
  right: auto !important;
  top: 50% !important;
  transform: translate(-50%, -50%) !important;
  width: min(680px, calc(100vw - 32px)) !important;
}

:host(.dg-consent-banner) .dg-header {
  align-items: flex-start !important;
  display: flex !important;
  gap: 8px !important;
  justify-content: space-between !important;
  margin: 0 !important;
  padding: 0 !important;
}

:host(.dg-consent-banner) .dg-header .dg-main-content-explanation {
  margin: 0 !important;
  max-width: 220px !important;
}

:host(.dg-consent-banner.dg-modal) .dg-header .dg-main-content-explanation {
  max-width: calc(100% - 36px) !important;
}

:host(.dg-consent-banner) .dg-header-close {
  align-items: center !important;
  background: transparent !important;
  border: 1px solid transparent !important;
  border-radius: 4px !important;
  color: var(--content-lighter) !important;
  display: inline-flex !important;
  height: 24px !important;
  justify-content: center !important;
  margin: -5px -5px 0 auto !important;
  padding: 0 !important;
  width: 24px !important;
}

:host(.dg-consent-banner) .dg-header-close svg {
  height: 16px !important;
  width: 16px !important;
}

:host(.dg-consent-banner) .dg-header-close path,
:host(.dg-consent-banner) .language-dropdown-trigger path,
:host(.dg-consent-banner) .language-dropdown-menu path {
  fill: currentColor !important;
}

:host(.dg-consent-banner) .dg-header-close:hover {
  background: var(--surface-alpha-strong) !important;
  color: var(--content-strong) !important;
}

:host(.dg-consent-banner) .dg-main-language-dropdown {
  display: none !important;
}

:host(.dg-consent-banner) .dg-text-title {
  color: var(--content-strong) !important;
  font-size: 13px !important;
  font-weight: 600 !important;
  letter-spacing: -0.01em !important;
  line-height: 17px !important;
}

:host(.dg-consent-banner) .dg-text-body {
  color: var(--content-light) !important;
  font-size: 10px !important;
  font-weight: 400 !important;
  line-height: 15px !important;
}

:host(.dg-consent-banner) .dg-toggle-collapse-button {
  display: none !important;
}

:host(.dg-consent-banner) .dg-app.dg-collapsed > .dg-main-content-explanation.dg-text-body,
:host(.dg-consent-banner) .dg-app.dg-collapsed .dg-main-content-explanation.dg-text-body,
:host(.dg-consent-banner) .dg-app.dg-collapsed .dg-text-body {
  display: block !important;
  max-height: none !important;
  overflow: visible !important;
  visibility: visible !important;
}

:host(.dg-consent-banner) .dg-main-content-explanation {
  margin: 8px 0 0 !important;
}

:host(.dg-consent-banner.dg-modal) > .dg-app > .dg-main-content-explanation.dg-text-body {
  max-height: none !important;
  overflow: visible !important;
  padding-right: 4px !important;
}

:host(.dg-consent-banner) .dg-app:has(.dg-main-content-policies) > .dg-main-content-explanation.dg-text-body {
  max-height: none !important;
  overflow: visible !important;
  padding-right: 4px !important;
}

:host(.dg-consent-banner) .dg-main-content-explanation p {
  margin: 0 !important;
}

:host(.dg-consent-banner) .dg-main-content-explanation a,
:host(.dg-consent-banner) .dg-link,
:host(.dg-consent-banner) .dg-tracking-details-back-link-text {
  color: var(--content-strong) !important;
  font-weight: 500 !important;
  text-decoration: underline !important;
  text-underline-offset: 3px !important;
}

:host(.dg-consent-banner) .dg-links {
  margin: 8px 0 0 !important;
}

:host(.dg-consent-banner) .dg-link {
  font-size: 11px !important;
  line-height: 16px !important;
  margin: 0 !important;
  max-width: 100% !important;
}

:host(.dg-consent-banner) .dg-button {
  align-items: center !important;
  border-radius: 4px !important;
  box-sizing: border-box !important;
  cursor: pointer !important;
  display: inline-flex !important;
  font-family: var(--font-public-sans), ui-sans-serif, system-ui, sans-serif !important;
  font-size: 12px !important;
  font-weight: 600 !important;
  gap: 4px !important;
  height: 32px !important;
  justify-content: center !important;
  letter-spacing: -0.01em !important;
  line-height: 16px !important;
  margin: 8px 0 0 !important;
  min-height: 32px !important;
  padding: 0 12px !important;
  pointer-events: auto !important;
  transition:
    background-color 160ms cubic-bezier(.25, .46, .45, .94),
    border-color 160ms cubic-bezier(.25, .46, .45, .94),
    color 160ms cubic-bezier(.25, .46, .45, .94),
    transform 160ms cubic-bezier(.25, .46, .45, .94),
    opacity 160ms cubic-bezier(.25, .46, .45, .94) !important;
  width: 100% !important;
}

:host(.dg-consent-banner) .dg-button:active {
  transform: scale(0.98) !important;
}

:host(.dg-consent-banner) .dg-header-close,
:host(.dg-consent-banner) .clickable,
:host(.dg-consent-banner) .dg-option-info {
  pointer-events: auto !important;
}

:host(.dg-consent-banner.dg-modal) .dg-button {
  margin-top: 10px !important;
}

:host(.dg-consent-banner) .dg-app:has(.dg-main-content-policies) > .dg-button {
  align-self: end !important;
  bottom: auto !important;
  grid-row: 5 !important;
  left: auto !important;
  margin-top: 12px !important;
  min-width: 0 !important;
  position: static !important;
  right: auto !important;
  top: auto !important;
  width: auto !important;
}

:host(.dg-consent-banner) .dg-app:has(.dg-main-content-policies) > .dg-button.custom {
  grid-column: 3 !important;
}

:host(.dg-consent-banner) .dg-app:has(.dg-main-content-policies) > .dg-button.accept_all {
  grid-column: 4 !important;
}

:host(.dg-consent-banner) .dg-app:has(.dg-main-content-policies) > .dg-button.reject_all {
  grid-column: 1 !important;
}

:host(.dg-consent-banner) .dg-button.accept_all {
  background: var(--content-strong) !important;
  border: 1px solid transparent !important;
  color: rgb(var(--surface-300)) !important;
}

:host(.dg-consent-banner) .dg-button.accept_all:hover {
  opacity: 0.86 !important;
}

:host(.dg-consent-banner) .dg-button.reject_all,
:host(.dg-consent-banner) .dg-button.accept_some {
  background: rgb(var(--surface-300)) !important;
  border: 1px solid var(--stroke-strong) !important;
  color: var(--content-strong) !important;
}

:host(.dg-consent-banner) .dg-button.reject_all:hover,
:host(.dg-consent-banner) .dg-button.accept_some:hover {
  background: rgb(var(--surface-100)) !important;
  border-color: var(--stroke-stronger) !important;
}

:host-context(.dark) .dg-button.reject_all,
:host-context(.dark) .dg-button.accept_some {
  background: rgb(var(--surface-100)) !important;
  border-color: var(--stroke-strong) !important;
  color: var(--content-strong) !important;
}

:host-context(.dark) .dg-button.reject_all:hover,
:host-context(.dark) .dg-button.accept_some:hover {
  background: rgb(var(--surface-50)) !important;
  border-color: var(--stroke-stronger) !important;
}

:host(.dg-consent-banner) .dg-app:has(.dg-main-content-policies) > .dg-button.reject_all {
  background: transparent !important;
  border: 1px solid transparent !important;
  color: var(--content-strong) !important;
}

:host(.dg-consent-banner) .dg-app:has(.dg-main-content-policies) > .dg-button.reject_all:hover {
  background: var(--surface-alpha-strong) !important;
  border-color: transparent !important;
}

:host-context(.dark) .dg-app:has(.dg-main-content-policies) > .dg-button.reject_all {
  background: transparent !important;
  border-color: transparent !important;
  color: var(--content-strong) !important;
}

:host-context(.dark) .dg-app:has(.dg-main-content-policies) > .dg-button.reject_all:hover {
  background: var(--surface-alpha-strong) !important;
  border-color: transparent !important;
}

:host(.dg-consent-banner) .dg-button.open_layer,
:host(.dg-consent-banner) .dg-button.custom {
  background: transparent !important;
  border: 1px solid transparent !important;
  color: var(--content-strong) !important;
}

:host(.dg-consent-banner) .dg-button.open_layer:hover,
:host(.dg-consent-banner) .dg-button.custom:hover {
  background: var(--surface-alpha-strong) !important;
  border-color: transparent !important;
}

:host(.dg-consent-banner) .dg-app:has(.dg-main-content-policies) > .dg-button.custom {
  background: rgb(var(--surface-300)) !important;
  border: 1px solid var(--stroke-strong) !important;
  color: var(--content-strong) !important;
}

:host(.dg-consent-banner) .dg-app:has(.dg-main-content-policies) > .dg-button.custom:hover {
  background: rgb(var(--surface-100)) !important;
  border-color: var(--stroke-stronger) !important;
}

:host-context(.dark) .dg-app:has(.dg-main-content-policies) > .dg-button.custom {
  background: rgb(var(--surface-100)) !important;
  border-color: var(--stroke-strong) !important;
}

:host-context(.dark) .dg-app:has(.dg-main-content-policies) > .dg-button.custom:hover {
  background: rgb(var(--surface-50)) !important;
  border-color: var(--stroke-stronger) !important;
}

:host(.dg-consent-banner) .dg-main-content-policies {
  margin: 10px 0 0 !important;
  padding: 0 !important;
}

:host(.dg-consent-banner.dg-modal) .dg-main-content-policies {
  display: grid !important;
  gap: 8px !important;
  margin-top: 12px !important;
  max-height: none !important;
  min-height: 0 !important;
  overflow-x: hidden !important;
  overflow-y: auto !important;
  scrollbar-gutter: stable !important;
}

:host(.dg-consent-banner) .dg-app:has(.dg-main-content-policies) .dg-main-content-policies {
  align-content: start !important;
  align-items: start !important;
  box-sizing: border-box !important;
  display: grid !important;
  gap: 8px !important;
  grid-auto-rows: max-content !important;
  margin-top: 12px !important;
  max-height: none !important;
  min-height: 0 !important;
  overflow-x: hidden !important;
  overflow-y: auto !important;
  padding: 0 0 0 0 !important;
  scrollbar-gutter: stable !important;
}

:host(.dg-consent-banner) .dg-main-content-policy-option {
  background: rgb(var(--surface-200)) !important;
  border: 1px solid var(--stroke-light) !important;
  border-radius: 4px !important;
  box-sizing: border-box !important;
  flex: 0 0 auto !important;
  height: auto !important;
  margin: 0 0 6px !important;
  min-height: 0 !important;
  padding: 8px !important;
  width: 100% !important;
}

:host(.dg-consent-banner.dg-modal) .dg-main-content-policy-option {
  margin: 0 !important;
  padding: 10px !important;
}

:host(.dg-consent-banner) .dg-app:has(.dg-main-content-policies) .dg-main-content-policy-option {
  background: rgb(var(--surface-200)) !important;
  border: 1px solid var(--stroke-base) !important;
  border-radius: 4px !important;
  align-self: start !important;
  flex: 0 0 auto !important;
  height: auto !important;
  margin: 0 !important;
  min-height: 0 !important;
  padding: 10px 12px !important;
}

:host(.dg-consent-banner) .dg-main-content-policy-option .dg-collapsible {
  display: grid !important;
  grid-template-rows: 0fr !important;
  height: auto !important;
  margin: 0 !important;
  min-height: 0 !important;
  overflow: hidden !important;
}

:host(.dg-consent-banner) .dg-main-content-policy-option .dg-collapsible.isOpen {
  grid-template-rows: 1fr !important;
  margin-top: 8px !important;
}

:host(.dg-consent-banner) .dg-main-content-policy-option .dg-collapsible:not(.isOpen) {
  display: none !important;
  grid-template-rows: 0fr !important;
  height: 0 !important;
  margin: 0 !important;
  min-height: 0 !important;
  overflow: hidden !important;
  padding: 0 !important;
}

:host(.dg-consent-banner) .dg-main-content-policy-option .dg-collapsible:not(.isOpen) > *,
:host(.dg-consent-banner) .dg-main-content-policy-option .dg-collapsible:not(.isOpen) .dg-main-content-policy-option-description {
  display: none !important;
  height: 0 !important;
  margin: 0 !important;
  min-height: 0 !important;
  overflow: hidden !important;
  padding: 0 !important;
}

:host(.dg-consent-banner) .dg-main-content-policy-option .dg-collapsible[aria-hidden="true"],
:host(.dg-consent-banner) .dg-main-content-policy-option .dg-collapsible[inert] {
  display: none !important;
  grid-template-rows: 0fr !important;
  height: 0 !important;
  margin: 0 !important;
  min-height: 0 !important;
  overflow: hidden !important;
}

:host(.dg-consent-banner) .dg-main-content-policy-option .dg-collapsible[aria-hidden="true"] > *,
:host(.dg-consent-banner) .dg-main-content-policy-option .dg-collapsible[inert] > * {
  display: none !important;
  height: 0 !important;
  min-height: 0 !important;
}

:host(.dg-consent-banner) .dg-main-content-policy-option:has(.dg-collapsible:not(.isOpen)) {
  height: fit-content !important;
}

:host(.dg-consent-banner) .dg-main-content-policy-option-heading {
  color: var(--content-strong) !important;
  display: flex !important;
  gap: 6px !important;
  height: auto !important;
  min-height: 0 !important;
  padding: 0 !important;
}

:host(.dg-consent-banner) .dg-app:has(.dg-main-content-policies) .dg-main-content-policy-option-heading {
  align-items: center !important;
  min-height: 0 !important;
}

:host(.dg-consent-banner) .dg-main-content-policy-option-heading button {
  align-items: center !important;
  color: var(--content-strong) !important;
  display: inline-flex !important;
  font-family: var(--font-public-sans), ui-sans-serif, system-ui, sans-serif !important;
  font-size: 12px !important;
  font-weight: 600 !important;
  gap: 6px !important;
  line-height: 16px !important;
  margin: 0 !important;
  min-width: 0 !important;
  padding: 0 !important;
}

:host(.dg-consent-banner) .dg-main-content-policy-option-heading strong {
  color: var(--content-strong) !important;
  overflow: hidden !important;
  text-overflow: ellipsis !important;
}

:host(.dg-consent-banner) .dg-main-content-policy-option.dg-essential,
:host(.dg-consent-banner) .dg-main-content-policy-option.dg-essential .dg-main-content-policy-option-heading,
:host(.dg-consent-banner) .dg-main-content-policy-option.dg-essential .clickable,
:host(.dg-consent-banner) .dg-main-content-policy-option.dg-essential strong {
  color: var(--content-strong) !important;
  opacity: 1 !important;
}

:host(.dg-consent-banner) .dg-main-content-policy-option.dg-essential .dg-chevron {
  color: var(--content-lighter) !important;
  opacity: 1 !important;
}

:host(.dg-consent-banner) .dg-chevron {
  color: var(--content-lighter) !important;
  flex: none !important;
  height: 14px !important;
  padding-right: 0 !important;
  width: 14px !important;
}

:host(.dg-consent-banner) .dg-chevron path {
  fill: currentColor !important;
}

:host(.dg-consent-banner) .dg-main-content-policy-option-description {
  color: var(--content-light) !important;
  margin-top: 4px !important;
  padding: 0 0 0 18px !important;
}

:host(.dg-consent-banner.dg-modal) .dg-main-content-policy-option-description {
  font-size: 11px !important;
  font-weight: 500 !important;
  line-height: 16px !important;
}

:host(.dg-consent-banner) .dg-app:has(.dg-main-content-policies) .dg-main-content-policy-option-description {
  font-size: 11px !important;
  font-weight: 500 !important;
  line-height: 16px !important;
  margin-top: 8px !important;
  padding-left: 20px !important;
}

:host(.dg-consent-banner) .dg-option-info {
  min-height: 20px !important;
}

:host(.dg-consent-banner) .dg-slider.essential-label {
  color: var(--content-lighter) !important;
  font-size: 10px !important;
  font-weight: 500 !important;
  line-height: 14px !important;
  white-space: nowrap !important;
}

:host(.dg-consent-banner) input[type=checkbox]:not(:disabled) + label .dg-slider {
  background: var(--indicator-muted) !important;
  border-radius: 9999px !important;
  height: 24px !important;
  width: 44px !important;
}

:host(.dg-consent-banner) input[type=checkbox]:not(:disabled) + label .dg-slider::after {
  background: rgb(var(--surface-300)) !important;
  border-radius: 9999px !important;
  box-shadow: 0 1px 2px rgb(0 0 0 / 0.16) !important;
  height: 20px !important;
  left: 2px !important;
  top: 2px !important;
  width: 20px !important;
}

:host(.dg-consent-banner) input[type=checkbox]:not(:disabled):checked + label .dg-slider {
  background: var(--content-strong) !important;
}

:host(.dg-consent-banner) input[type=checkbox]:not(:disabled):checked + label .dg-slider::after {
  background: var(--content-inverse-strong) !important;
  left: 22px !important;
}

:host(.dg-consent-banner) .dg-tracking-details {
  background: rgb(var(--surface-300)) !important;
  color: var(--content-light) !important;
}

:host(.dg-consent-banner) .dg-tracking-details-search-input,
:host(.dg-consent-banner) .dg-tracking-details-category-dropdown {
  background: rgb(var(--surface-300)) !important;
  border: 1px solid var(--stroke-strong) !important;
  border-radius: 4px !important;
  color: var(--content-strong) !important;
  font-size: 12px !important;
  min-height: 32px !important;
}

@media (max-width: 640px) {
  :host(.dg-consent-banner),
  :host(.dg-consent-banner.dg-left),
  :host(.dg-consent-banner.dg-right),
  :host(.dg-consent-banner.dg-bottom) {
    bottom: 12px !important;
    left: 12px !important;
    max-width: calc(100% - 24px) !important;
    right: 12px !important;
    width: auto !important;
  }

  :host(.dg-consent-banner.dg-modal),
  :host(.dg-consent-banner:not(.dg-left):not(.dg-right):not(.dg-bottom)) {
    bottom: auto !important;
    height: 100vh !important;
    left: 0 !important;
    max-height: none !important;
    max-width: none !important;
    padding: 12px !important;
    top: 0 !important;
    width: 100vw !important;
  }

  :host(.dg-consent-banner:has(.dg-main-content-policies)) {
    align-items: center !important;
    background: rgb(0 0 0 / 0.48) !important;
    bottom: auto !important;
    height: 100% !important;
    justify-content: center !important;
    left: 0 !important;
    max-height: none !important;
    max-width: none !important;
    padding: 12px !important;
    right: auto !important;
    top: 0 !important;
    width: 100% !important;
  }

  :host(.dg-consent-banner.dg-modal) .dg-app,
  :host(.dg-consent-banner:not(.dg-left):not(.dg-right):not(.dg-bottom)) .dg-app {
    left: 12px !important;
    max-height: calc(100vh - 24px) !important;
    max-width: calc(100vw - 24px) !important;
    padding: 12px !important;
    position: fixed !important;
    top: 12px !important;
    transform: none !important;
    width: calc(100vw - 24px) !important;
  }

  :host(.dg-consent-banner) .dg-app:has(.dg-main-content-policies) {
    bottom: 12px !important;
    grid-template-columns: 1fr !important;
    grid-template-rows: auto auto auto minmax(0, 1fr) auto auto auto !important;
    height: calc(100vh - 24px) !important;
    left: 12px !important;
    max-height: calc(100vh - 24px) !important;
    max-width: none !important;
    overflow: hidden !important;
    padding: 12px !important;
    right: 12px !important;
    top: auto !important;
    transform: none !important;
    width: auto !important;
  }

  :host(.dg-consent-banner) .dg-app:has(.dg-main-content-policies) > .dg-button.custom,
  :host(.dg-consent-banner) .dg-app:has(.dg-main-content-policies) > .dg-button.accept_all,
  :host(.dg-consent-banner) .dg-app:has(.dg-main-content-policies) > .dg-button.reject_all {
    grid-column: 1 !important;
    margin-left: 0 !important;
    width: 100% !important;
  }

  :host(.dg-consent-banner) .dg-app:has(.dg-main-content-policies) > .dg-button.accept_all {
    grid-row: 5 !important;
  }

  :host(.dg-consent-banner) .dg-app:has(.dg-main-content-policies) > .dg-button.custom {
    grid-row: 6 !important;
  }

  :host(.dg-consent-banner) .dg-app:has(.dg-main-content-policies) > .dg-button.reject_all {
    grid-row: 7 !important;
  }

  :host(.dg-consent-banner) .dg-app {
    max-width: none !important;
    padding: 12px !important;
    width: 100% !important;
  }

  :host(.dg-consent-banner) .dg-header .dg-main-content-explanation {
    max-width: calc(100% - 36px) !important;
  }

  :host(.dg-consent-banner) .dg-app.dg-collapsed:not(:has(> .dg-main-content-explanation.dg-text-body)) > .dg-header {
    column-gap: 8px !important;
    display: grid !important;
    grid-template-columns: minmax(0, 1fr) auto !important;
  }

  :host(.dg-consent-banner) .dg-app.dg-collapsed:not(:has(> .dg-main-content-explanation.dg-text-body)) > .dg-header .dg-main-content-explanation {
    max-width: none !important;
  }

  :host(.dg-consent-banner) .dg-app.dg-collapsed:not(:has(> .dg-main-content-explanation.dg-text-body)) > .dg-header::after {
    color: var(--content-light) !important;
    content: "We and our vendors use cookies and similar technologies to enhance your experience, analyze site traffic, personalize content, and deliver targeted advertising. We need your consent to use non-essential cookies. You can choose which categories to allow below. For more details, please see our Cookie Policy.";
    display: block !important;
    font-size: 10px !important;
    font-weight: 400 !important;
    grid-column: 1 / -1 !important;
    line-height: 15px !important;
    margin-top: 8px !important;
  }

}
`,f=`
(function() {
  var styleId = 'dg-consent-custom-style';
  var css = ${JSON.stringify(e.trim())};
  var existing = document.getElementById(styleId);
  if (existing) {
    existing.textContent = css;
    return;
  }
  var style = document.createElement('style');
  style.id = styleId;
  style.textContent = css;
  document.head.appendChild(style);
})();
`,g=`
(function() {
  window.DG_CONSENT_BLOCK_RELOAD = true;
  window.dgEvent = window.dgEvent || [];
  var previous;
  function snapshot() {
    try {
      var options = window.DG_BANNER_API.getConsentPreferences().cookieOptions;
      var enabledByKey = {};
      for (var i = 0; i < options.length; i++) {
        enabledByKey[options[i].gtm_key] = options[i].isEnabled === true;
      }
      return enabledByKey;
    } catch (error) {
      return undefined;
    }
  }
  window.dgEvent.push({
    event: 'initial_preference_callback',
    params: function() { previous = snapshot(); }
  });
  window.dgEvent.push({
    event: 'preference_callback',
    params: function() {
      var next = snapshot();
      if (!next) return;
      var revoked = false;
      for (var key in next) {
        // Missing baseline counts as previously-enabled: a redundant reload
        // is cheaper than leaving a revoked tracker running.
        var wasEnabled = previous ? previous[key] === true : true;
        if (wasEnabled && next[key] === false) revoked = true;
      }
      previous = next;
      // Deferred: this runs inside the same callback batch that issues
      // DataGrail's /save_preferences receipt POST (no keepalive); reloading
      // synchronously would drop the vendor-side revocation record. 1s covers
      // the single-attempt path the vendor's own post-await reload guaranteed.
      if (revoked) {
        window.setTimeout(function() { window.location.reload(); }, 1000);
      }
    }
  });
})();
`;a.s(["DataGrailConsent",0,function(){let[a,e]=(0,d.useState)(!1);return((0,d.useEffect)(()=>{e(!0)},[]),a)?(0,b.jsxs)(b.Fragment,{children:[(0,b.jsx)(c.default,{id:"datagrail-consent-custom-style",strategy:"afterInteractive",dangerouslySetInnerHTML:{__html:f.trim()}}),(0,b.jsx)(c.default,{id:"datagrail-consent-reload-policy",strategy:"afterInteractive",dangerouslySetInnerHTML:{__html:g.trim()}}),(0,b.jsx)(c.default,{id:"datagrail-consent",src:"https://api.consentjs.datagrail.io/e7629088-3c96-47aa-ba20-69c62c5380b2/28a197c6-d7d5-4aad-95ac-f8832736cf89/consent-loader.js",strategy:"afterInteractive"})]}):null}],315117)},824958,a=>{var b=a.i(271645),c=a.i(862312);function d(a){if(a.dataset.original)return!1;let b=(0,c.z)(a.currentSrc||a.src);return!(!b||(0,c.D)(b))&&(a.dataset.original="1",a.removeAttribute("srcset"),a.removeAttribute("sizes"),a.src=b,!0)}window.addEventListener("error",a=>{a.target instanceof HTMLImageElement&&d(a.target)},!0),a.s(["RefineryImageFallback",0,function(){return(0,b.useEffect)(()=>{for(let a of Array.from(document.images))a.complete&&0===a.naturalWidth&&a.currentSrc&&d(a)},[]),null}])},343562,a=>{var b=a.i(271645),c=a.i(648598);a.s(["TimezoneCapture",0,function(){let{current:a,update:d}=(0,c.N)();return(0,b.useEffect)(()=>{if(!a.timezone){let a=function(){try{return Intl.DateTimeFormat().resolvedOptions().timeZone}catch(a){return console.warn("Failed to detect timezone",a),null}}();a&&d({timezone:a})}},[a.timezone,d]),null}])},539733,a=>{var b=a.i(843476),c=a.i(247167),d=a.i(271645);function e(){return"u">typeof window}function f(){return"production"}function g(){return"development"===((e()?window.vam:f())||"production")}function h(a){return(0,d.useEffect)(()=>{var b;a.beforeSend&&(null==(b=window.va)||b.call(window,"beforeSend",a.beforeSend))},[a.beforeSend]),(0,d.useEffect)(()=>{!function(a={debug:!0}){var b;if(!e())return;!function(a="auto"){if("auto"===a){window.vam=f();return}window.vam=a}(a.mode),window.va||(window.va=function(...a){(window.vaq=window.vaq||[]).push(a)}),a.beforeSend&&(null==(b=window.va)||b.call(window,"beforeSend",a.beforeSend));let c=a.scriptSrc?a.scriptSrc:g()?"https://va.vercel-scripts.com/v1/script.debug.js":a.basePath?`${a.basePath}/insights/script.js`:"/_vercel/insights/script.js";if(document.head.querySelector(`script[src*="${c}"]`))return;let d=document.createElement("script");d.src=c,d.defer=!0,d.dataset.sdkn="@vercel/analytics"+(a.framework?`/${a.framework}`:""),d.dataset.sdkv="1.6.1",a.disableAutoTrack&&(d.dataset.disableAutoTrack="1"),a.endpoint?d.dataset.endpoint=a.endpoint:a.basePath&&(d.dataset.endpoint=`${a.basePath}/insights`),a.dsn&&(d.dataset.dsn=a.dsn),d.onerror=()=>{let a=g()?"Please check if any ad blockers are enabled and try again.":"Be sure to enable Web Analytics for your project and deploy again. See https://vercel.com/docs/analytics/quickstart for more information.";console.log(`[Vercel Web Analytics] Failed to load script from ${c}. ${a}`)},g()&&!1===a.debug&&(d.dataset.debug="false"),document.head.appendChild(d)}({framework:a.framework||"react",basePath:a.basePath??function(){if(void 0!==c.default&&void 0!==c.default.env)return c.default.env.REACT_APP_VERCEL_OBSERVABILITY_BASEPATH}(),...void 0!==a.route&&{disableAutoTrack:!0},...a})},[]),(0,d.useEffect)(()=>{a.route&&a.path&&function({route:a,path:b}){var c;null==(c=window.va)||c.call(window,"pageview",{route:a,path:b})}({route:a.route,path:a.path})},[a.route,a.path]),null}var i=a.i(337210);let j=a=>({...a,url:(0,i.s)(a.url)});a.s(["VercelAnalytics",0,function(){return(0,b.jsx)(h,{beforeSend:j})}],539733)},142939,a=>{var b=a.i(183330);let c=!1;function d(){let{className:a,lang:b}=document.documentElement;return/\btranslated-(?:ltr|rtl)\b/.test(a)||""!==b&&!b.toLowerCase().startsWith("en")}function e(a){b.f({category:"translation-dom-guard",level:"warning",message:`${a} recovered on a translated page`})}!function(){if(c||"function"!=typeof Node)return;c=!0;let a=Node.prototype.removeChild;Node.prototype.removeChild=function(b){return b.parentNode!==this&&d()?(e("removeChild"),b.parentNode&&this.contains(b)&&a.call(b.parentNode,b)):a.call(this,b),b};let b=Node.prototype.insertBefore;Node.prototype.insertBefore=function(a,c){let f=c;if(f&&f.parentNode!==this&&d())for(e("insertBefore");f&&f.parentNode!==this;)f=f.parentNode;return b.call(this,a,f),a}}(),a.s(["TranslationDomGuard",0,function(){return null}],142939)},19631,a=>{var b=a.i(545985);let c="admin-recent-users",d="admin-favorite-users",e=[c,d];a.s(["P",0,function(){for(let a of e)(0,b.Q)("sessionStorage",a),(0,b.Q)("localStorage",a)},"Q",0,c,"u",0,function(){(0,b.Q)("localStorage",c)},"w",0,d])},808341,(a,b,c)=>{Object.defineProperty(c,"__esModule",{value:!0});var d={cancelIdleCallback:function(){return g},requestIdleCallback:function(){return f}};for(var e in d)Object.defineProperty(c,e,{enumerable:!0,get:d[e]});let f="u">typeof self&&self.requestIdleCallback&&self.requestIdleCallback.bind(window)||function(a){let b=Date.now();return self.setTimeout(function(){a({didTimeout:!1,timeRemaining:function(){return Math.max(0,50-(Date.now()-b))}})},1)},g="u">typeof self&&self.cancelIdleCallback&&self.cancelIdleCallback.bind(window)||function(a){return clearTimeout(a)};("function"==typeof c.default||"object"==typeof c.default&&null!==c.default)&&void 0===c.default.__esModule&&(Object.defineProperty(c.default,"__esModule",{value:!0}),Object.assign(c.default,c),b.exports=c.default)},479520,(a,b,c)=>{Object.defineProperty(c,"__esModule",{value:!0});var d={default:function(){return u},handleClientScriptLoad:function(){return r},initScriptLoader:function(){return s}};for(var e in d)Object.defineProperty(c,e,{enumerable:!0,get:d[e]});let f=a.r(555682),g=a.r(190809),h=a.r(843476),i=f._(a.r(174080)),j=g._(a.r(271645)),k=a.r(742732),l=a.r(9872),m=a.r(808341),n=a.r(519083),o=new Map,p=new Set,q=a=>{let{src:b,id:c,onLoad:d=()=>{},onReady:e=null,dangerouslySetInnerHTML:f,children:g="",strategy:h="afterInteractive",onError:j,stylesheets:k}=a,m=c||b;if(m&&p.has(m))return;if(o.has(b)){p.add(m),o.get(b).then(d,j);return}let n=()=>{e&&e(),p.add(m)},q=document.createElement("script"),r=new Promise((a,b)=>{q.addEventListener("load",function(b){a(),d&&d.call(this,b),n()}),q.addEventListener("error",function(a){b(a)})}).catch(function(a){j&&j(a)});f?(q.innerHTML=f.__html||"",n()):g?(q.textContent="string"==typeof g?g:Array.isArray(g)?g.join(""):"",n()):b&&(q.src=b,o.set(b,r)),(0,l.setAttributesFromProps)(q,a),"worker"===h&&q.setAttribute("type","text/partytown"),q.setAttribute("data-nscript",h),k&&(a=>{if(i.default.preinit)return a.forEach(a=>{i.default.preinit(a,{as:"style"})});if("u">typeof window){let b=document.head;a.forEach(a=>{let c=document.createElement("link");c.type="text/css",c.rel="stylesheet",c.href=a,b.appendChild(c)})}})(k),document.body.appendChild(q)};function r(a){let{strategy:b="afterInteractive"}=a;"lazyOnload"===b?window.addEventListener("load",()=>{(0,m.requestIdleCallback)(()=>q(a))}):q(a)}function s(a){a.forEach(r),[...document.querySelectorAll('[data-nscript="beforeInteractive"]'),...document.querySelectorAll('[data-nscript="beforePageRender"]')].forEach(a=>{let b=a.id||a.getAttribute("src");p.add(b)})}function t(a){let{id:b,src:c="",onLoad:d=()=>{},onReady:e=null,strategy:f="afterInteractive",onError:g,stylesheets:l,...o}=a,{updateScripts:r,scripts:s,getIsSsr:t,appDir:u,nonce:v}=(0,j.useContext)(k.HeadManagerContext);v=o.nonce||v;let w=(0,j.useRef)(!1);(0,j.useEffect)(()=>{let a=b||c;w.current||(e&&a&&p.has(a)&&e(),w.current=!0)},[e,b,c]);let x=(0,j.useRef)(!1);if((0,j.useEffect)(()=>{if(!x.current){if("afterInteractive"===f)q(a);else"lazyOnload"===f&&("complete"===document.readyState?(0,m.requestIdleCallback)(()=>q(a)):window.addEventListener("load",()=>{(0,m.requestIdleCallback)(()=>q(a))}));x.current=!0}},[a,f]),("beforeInteractive"===f||"worker"===f)&&(r?(s[f]=(s[f]||[]).concat([{id:b,src:c,onLoad:d,onReady:e,onError:g,...o,nonce:v}]),r(s)):t&&t()?p.add(b||c):t&&!t()&&q({...a,nonce:v})),u){if(l&&l.forEach(a=>{i.default.preinit(a,{as:"style"})}),"beforeInteractive"===f)if(!c)return o.dangerouslySetInnerHTML&&(o.children=o.dangerouslySetInnerHTML.__html,delete o.dangerouslySetInnerHTML),(0,h.jsx)("script",{nonce:v,dangerouslySetInnerHTML:{__html:`(self.__next_s=self.__next_s||[]).push(${(0,n.htmlEscapeJsonString)(JSON.stringify([0,{...o,id:b}]))})`}});else return i.default.preload(c,o.integrity?{as:"script",integrity:o.integrity,nonce:v,crossOrigin:o.crossOrigin}:{as:"script",nonce:v,crossOrigin:o.crossOrigin}),(0,h.jsx)("script",{nonce:v,dangerouslySetInnerHTML:{__html:`(self.__next_s=self.__next_s||[]).push(${(0,n.htmlEscapeJsonString)(JSON.stringify([c,{...o,id:b}]))})`}});"afterInteractive"===f&&c&&i.default.preload(c,o.integrity?{as:"script",integrity:o.integrity,nonce:v,crossOrigin:o.crossOrigin}:{as:"script",nonce:v,crossOrigin:o.crossOrigin})}return null}Object.defineProperty(t,"__nextScript",{value:!0});let u=t;("function"==typeof c.default||"object"==typeof c.default&&null!==c.default)&&void 0===c.default.__esModule&&(Object.defineProperty(c.default,"__esModule",{value:!0}),Object.assign(c.default,c),b.exports=c.default)},519083,(a,b,c)=>{Object.defineProperty(c,"__esModule",{value:!0});var d={ESCAPE_REGEX:function(){return g},htmlEscapeAttributeString:function(){return k},htmlEscapeJsonString:function(){return j}};for(var e in d)Object.defineProperty(c,e,{enumerable:!0,get:d[e]});let f={"&":"\\u0026",">":"\\u003e","<":"\\u003c","\u2028":"\\u2028","\u2029":"\\u2029"},g=/[&><\u2028\u2029]/g,h={"&":"&amp;",'"':"&quot;","'":"&#39;","<":"&lt;",">":"&gt;"},i=/[&"'<>]/g;function j(a){return a.replace(g,a=>f[a])}function k(a){return a.replace(i,a=>h[a])}},12985,a=>{var b=a.i(924540),c=a.i(873571),d=a.i(271645),e=a.i(618566);let f=0;function g(){f=0,(0,c.t)()}function h(){--f<=0&&(f=0,queueMicrotask(c.t))}function i(){return(0,d.useEffect)(()=>(!function(){var a;if(a="next/app","u"<typeof history||(history.nuqs?.version&&"2.8.4"!==history.nuqs.version?(console.error((0,b.s)(409),history.nuqs.version,"2.8.4",a),!0):!!history.nuqs?.adapters?.includes(a)))return;let c=history.replaceState,d=history.pushState;history.replaceState=function(a,b,d){return h(),c.call(history,a,b,d)},history.pushState=function(a,b,c){return h(),d.call(history,a,b,c)},history.nuqs=history.nuqs??{version:"2.8.4",adapters:[]},history.nuqs.adapters.push("next/app")}(),window.addEventListener("popstate",g),()=>window.removeEventListener("popstate",g)),[]),null}let j=(0,b.n)(function(){let a=(0,e.useRouter)(),[c,g]=(0,d.useOptimistic)((0,e.useSearchParams)());return{searchParams:c,updateUrl:(0,d.useCallback)((c,e)=>{(0,d.startTransition)(()=>{e.shallow||g(c);let d=function(a){let{origin:c,pathname:d,hash:e}=location;return c+d+(0,b.o)(a)+e}(c);(0,b.c)("[nuqs next/app] Updating url: %s",d);let h="push"===e.history?history.pushState:history.replaceState;f=3,h.call(history,null,"",d),e.scroll&&window.scrollTo(0,0),e.shallow||a.replace(d,{scroll:!1})})},[]),rateLimitFactor:3,autoResetQueueOnUpdate:!1}});a.s(["NuqsAdapter",0,function({children:a,...b}){return(0,d.createElement)(j,{...b,children:[(0,d.createElement)(d.Suspense,{key:"nuqs-adapter-suspense-navspy",children:(0,d.createElement)(i)}),a]})}],12985)},873571,a=>{var b=a.i(150361),c=a.i(924540);let d=0;function e(){(0,c.c)("[nuqs] Aborting queues"),b.t.abortAll(),b.n.abort().forEach(a=>b.t.queuedQuerySync.emit(a))}a.s(["r",0,function(){(d=Math.max(0,d-1))>0||e()},"t",0,e])}]})(),3303,(a,b,c)=>{b.exports=a.r(479520)}]);

//# debugId=9a261b3f-515c-9816-0cf9-e7bbb3ce055c
