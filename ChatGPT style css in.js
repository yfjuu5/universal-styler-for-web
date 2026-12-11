// ==UserScript==
// @name         ChatGPT Styler for Berry Browser updated
// @namespace    http://yourdomain.example
// @version      3
// @description  Enhanced CSS styling for Berry Browser
// @match        https://chatgpt.com/*
// @run-at       document-end
// @grant        none
// ==/UserScript==
(function () {
    'use strict';
    // Configuration
    const CONFIG = {
        STYLE_ID: 'chatgpt-enhanced-styles',
        DEBUG_MODE: false,
        RETRY_DELAY: 100,   // used only while waiting for <html> to exist
        MAX_RETRIES: 50,
        WATCHDOG_INTERVAL: 1000, // ms between safety re-checks after start
        WATCHDOG_TICKS: 60,      // ~60 s of safety re-checks, then stop
        USE_ADOPTED_SHEET: true  // extra copy of the CSS that survives <style> removal
    };
    const USER_CSS = String.raw`
/* Overall scrollbar dimensions */
::-webkit-scrollbar {
  width: 8px;
  height: 8px;
}
/* Scrollbar track (background) */
::-webkit-scrollbar-track {
  background: #003597;
  border-radius: 9px;
}
/* Scrollbar thumb (draggable handle) */
::-webkit-scrollbar-thumb {
  background: #00af21;
}
/* Scrollbar thumb on hover / active */
::-webkit-scrollbar-thumb:hover {
  background: #cf00d9;
}
/*----------------------------------------*/
.bg-transparent > .group\/titlebar
,div.text-center.text-xs.text-pretty.text-codex-description.select-none.min-h-6.px-toolbar.pb-2
,.py-4
,#_r_13o_ .group\/titlebar
,button[data-sidebar-destination='builtin:skills']
,button[data-sidebar-destination='builtin:codex']
,.mt-3
,.isolate > .contents > .contents > div:nth-child(1)
,button[data-sidebar-destination='builtin:automations']
,.mt-1
,#radix-_R_16atqdakrll8aqn75ccgud5hl75_
,.border-button-outline
,button[aria-label='Scroll to bottom']
,div.rounded-lg > button.no-drag
,.group\/titlebar
,.banner-cPVvz7
,.self-start
,.transition-opacity
{
    display: none !important;
}

.text-user-message {
    color: #00bdff;
    border: 1px #e10000 solid;
}
.text-start {
    text-align: center;
}
.bg-user-message {
    background-color: #000000;
}
.max-w-\(--user-chat-width\) {
        max-width: -webkit-fill-available;
}
.text-size-chat {
    font-size: 19px;
}
.px-\(--thread-content-margin\) {
    padding-inline: 2px
        ;
}
.pt-3 {
    padding-top: 2px;
}
.px-3 {
    padding-inline: 3px;
}
.mb-2 {
    margin-bottom: 0;
}
:is(.\*\:text-size-chat>*) {
    font-size: 19px;
}
.RichTextInput-j_tVa5 {
    color: #d40000;
    text-align: center;
    background-color: black;
}
.font-content {
    Font-weight: 500;
}
div.group\/user-message.flex.w-full.flex-col.gap-1.items-end
{
    border: 1px #00c207 solid;
}
.pb-3 {
    padding-bottom: 0;
    border-top: 1px #cbb3b3 solid;
    justify-content: center;
}
.pb-8 {
    padding-bottom: 0px;
    margin: 0;
}
.Text-lIMP0_ {
    --text-base-color: #e7a900;
    text-align: center;
}
.TextBase-hXhSqg[data-d-default-strong] {
    Color: #d100e1;
}
.TextBase-hXhSqg[data-d-font-style=italic] {
    font-style: normal;
    Color: #b6bcff;
}
:is(.DilRenderer-tB76Jj.DilResponseRoot-HfQrEh,.DilRenderer-tB76Jj [data-d-list-item-content])>:not([data-d-component=title])+[data-d-component=title] {
    margin-block-start: 0;
}
h1
{
    text-align: Center;
    Color: #d00000;
}
.Divider-WkGDyu {
    height: 1px;
    background-color: #09ab00;
    padding-block: 6px;
}
:is(.DilRenderer-tB76Jj.DilResponseRoot-HfQrEh,.DilRenderer-tB76Jj [data-d-list-item-content])>[data-d-component=text]+[data-d-component=text] {
    margin-block-start: 0;
}
.DilRenderer-tB76Jj.DilResponseRoot-HfQrEh {
    text-align: Center;
}
:is(.DilRenderer-tB76Jj.DilResponseRoot-HfQrEh,.DilRenderer-tB76Jj [data-d-list-item-content])>* {
    margin-block-start: 0;
}
.TextBase-hXhSqg {
    Font-size: 20px;
}
h2.TextBase-hXhSqg.Title-HRvkwB{
/*     text-align: Center; */
    Color: #dbcece;
}
.\[--thread-content-max-width\:var\(--thread-content-responsive-max-width\,inherit\)\] {
    margin: 0;
}
.\[--thread-body-max-width\:calc\(var\(--thread-content-max-width\)\+var\(--thread-body-inline-padding\,0px\)\*2\)\] {
/*     --thread-body-max-width: 1000px; */
}
.MarkdownRoot-rZKhxa :is(.Paragraph-kKnbIo,.List-kOVW5V,.ListItem-ncLgmg,.Table-LqdUhs) {
    justify-items: center;
    Color: #e58200;
}
.pt-\(--thread-content-top-inset\) {
    padding-top: 0;
}
/* .contents .flex-col {
    border: 1px #980091 solid;
} */
.pb-\(--thread-composer-bottom-inset\) {
    padding-bottom: 0;
    border: 1px #e10000 solid;
/*     width: 1090px; */
}
.mt-1\.5 {
    margin-top: 0;
    align-self: center;
    border: 1px #5eb2ba solid;
}
.flex-row-reverse {
    align-self: center;
    border: 1px #8f8aff solid;
}
.me-1 {
    opacity: 1;
}
.turn-action-controls:where([data-codex-window-type=browser] .turn-action-controls) button:not([data-turn-action-width=content]) {
    width: calc(var(--spacing) * 9);
    border: 1px #e20000 solid;
}
.bg-primary-ghost-hover {
    border: 2px #b300e8 solid !important;
}
.ps-\[var\(--padding-row-cell-x\,var\(--padding-row-x\)\)\] {
    padding-inline-start: 0;
    border: 1px #00809d solid;
    text-align: center;
}
.ps-\[var\(--padding-row-cell-x\,var\(--padding-row-x\)\)\]:hover {
    border: 2px #00c911 solid;
}
.py-row-y {
    padding-block: 2px;
}
.z-20 > .shrink-0{
    border: 1px #9f7700 solid;
}.Code-kbs71c {
    color: #00c7ff;
}
.TextBase-hXhSqg[data-d-weight=semibold]{
    Color:#d20020;
}
.ComposerModeSurface-lVLm7j {
    border: 1px #00a0cc solid;
}
/*----------------------------------------*/
:is(.overflow-auto,.overflow-scroll,.overflow-x-auto,.overflow-y-auto,.overflow-x-scroll,.overflow-y-scroll,:where(.messaging-root) .messages-scroll):hover, :is(.overflow-auto,.overflow-scroll,.overflow-x-auto,.overflow-y-auto,.overflow-x-scroll,.overflow-y-scroll,:where(.messaging-root) .messages-scroll):active {
    scrollbar-color: #00cf00 transparent;
}
.overflow-auto, .overflow-scroll, .overflow-x-auto, .overflow-y-auto, .overflow-x-scroll, .overflow-y-scroll, :where(.messaging-root) .messages-scroll {
    scrollbar-color: #c300ee transparent;
}
/*----------------------------------------*/
.px-\[var\(--thread-body-inline-padding\,var\(--padding-toolbar\)\)\] {
    padding-inline: 0;
    margin-inline: 0 !important;
}
.py-2\.5 {
    padding-block: 0;
}
.List-rH8nmc[data-d-marker-layout=native][data-d-marker=number] {
    align-items: center;
}
.MainContentFrame-sss8BP {
    margin-top: 0;
}
.List-rH8nmc[data-d-marker-layout=native][data-d-marker=bullet] {
    list-style-type: decimal;
    align-items: center;
}
.List-rH8nmc[data-d-marker-layout=native] {
    padding-inline-start: 30px;
}
.Title-HRvkwB[data-d-size=sm] {
    Color: #1cc300 !important;
}
/*----------------------------------------*/
.TextBase-qM5iDq {
    color: #de9500;
    font-size: 19px;
}

.Title-mwq_Iy[data-d-size=xl] {
    Color: #e10000 !important;
}
.TextBase-qM5iDq[data-d-default-strong] {
    Color: #eb2cde !important;
}
.Title-mwq_Iy[data-d-size=lg] {
    Color: #02d200 !important;
}
.Divider-__JU1b {
    background-color: #7a89ff;
    padding-block: 3px;
}
.TextBase-qM5iDq[data-d-font-style=italic] {
    font-style: normal;
    Color: #00e9ff !important;
}
.Code-mbuvRp {
    color: #e7dbdb;
    font-size: 19px;
    padding: 2px 2px;
}
.Table-FT6n8d[data-d-dividers] tr:not([data-d-component=table-row-label]) {
/*     border: 1px #15df00 solid; */
}
.Table-FT6n8d th {
    border: 1px #e10000 solid;
    justify-items: center;
}
.Table-FT6n8d[data-d-column-sizing=auto] td {
    border: 1px #15df00 solid;
    text-align: center;
}
.List-GOP23i[data-d-marker-layout=native][data-d-marker=bullet] {
    list-style-type: decimal;
    align-items: center;
}
.TextBase-qM5iDq[data-d-weight=medium] {
    Color: #c6dad7 !important;
}
.Title-mwq_Iy[data-d-size=md] {
    Color: #e10000 !important;
}
code {
    color: #e40000;
}
/*----------------------------------------*/
.ms-auto {
    margin-inline-start: 0;
}
.w-65 {
    width: 320px;
    border-right: 1px #e10000 solid;
}
.ComposerLayoutFooter-_8IVRO[data-composer-rows=responsive]>.AdaptiveFooterInput-zji599 .ComposerLayoutInput-KwIAr_[data-composer-layout=single-line][data-composer-spacing=default] {
    padding-block: 5px;
    padding-inline: 5px;
}
.Title-mwq_Iy[data-d-size=sm] {
    Color: #7cc792 !important;
}
.Badge-_iijmO[data-variant=soft] {
    border: 1px #09f solid;
    Font-size: 17px;
    height: 30px;
    align-self: center;
}
[data-d-direction=col]:not([data-d-align])>.Badge-zy7QDL {
    align-self: center;
}
.Box-IGz62a[data-d-align=center] {
    align-self: center;
}
.max-w-\(--thread-body-max-width\) {
    max-width: -webkit-fill-available;
}
.List-GOP23i[data-d-marker-layout=native][data-d-marker=number] {
    align-items: center;
}
/*lst v yfjuu5----------------------------------------*/
.TextBase-kDAqPL {
    text-align: center;
}
.Text-dOmvsS {
    color: #de9500;
    Font-size:20px;
}
.Title-ij922C[data-d-size=lg] {
    Color: #02d200;
}
:is(.DilRenderer-temL23.DilResponseRoot-fdCmoC,.DilRenderer-temL23 [data-d-list-item-content])>* {
    margin-block-start: 0;
}
.TextBase-kDAqPL[data-d-default-strong] {
    Color: #e300ff !important;
}
.TextBase-kDAqPL[data-d-font-style=italic] {
    font-style: normal;
    Color: #00e9ff;
}
.List-bYalj1[data-d-marker-layout=native][data-d-marker=bullet] {
    list-style-type: decimal;
    align-items: center;
}
.Divider-aIXBUs {
    height: 2px;
    background-color: green;
    padding-block: 3px;
}
.katex-display {
    margin: 0;
}
/*lst v yfjuu6----------------------------------------*/
.kDAqPLZc {
    color: #e0a000;
    font-size: 20px;
    text-align: center;
}
.ij922CZO[data-d-size=lg]{
    Color: #02d200;
}
:is(.temL2304.fdCmoCjM,.temL2304 [data-d-list-item-content])>[data-d-component=text]+[data-d-component=text] {
    margin-block-start: 0;
}
.kDAqPLZc[data-d-default-strong]{
    Color: #e300ff;
}
:is(.temL2304.fdCmoCjM,.temL2304 [data-d-list-item-content])>* {
    margin-block-start: 0;
}
.kDAqPLZc[data-d-font-style=italic]{
    font-style: normal;
    Color: #00e9ff;
}
.aIXBUsFA {
    height: 2px;
    background-color: green;
    padding-block: 3px;
}
.bYalj1om[data-d-marker-layout=native][data-d-marker=bullet] {
    list-style-type: decimal;
    align-items: center;
}
.ij922CZO[data-d-size=xl]{
    Color: #d00000;
}
.pb-5 {
    padding-bottom: 0;
}
._8IVROOk[data-composer-layout=single-line] {
    padding-block: 2px;
    padding-inline: 0;
    border: 1px #10af00 solid;
}
:is(.\*\:py-\[calc\(\(var\(--composer-editor-single-line-height\,calc\(var\(--spacing\)\*9\)\)-1lh\)\/2\)\]>*) {
    padding-block: 0;
}
.A8ZvKVlK {
    border: 1px #2652ff solid;
}
.ProseMirror {
    text-align: center;
    Color:#dbd0d0;
}
:where([data-composer-body]:has([data-composer-expand-toggle])) .in-\[\[data-composer-body\]\:has\(\[data-composer-expand-toggle\]\)\]\:pe-10 {
    padding-inline-end: 0;
}
.motion-reduce\:h-auto\!:where(:root[data-reduced-motion=true] .motion-reduce\:h-auto\!) {
/*     height: 100px!important; */
    border: 1px #2ab900 solid;
}
.leading-\[var\(--composer-editor-line-height\,1\.35\)\] {
    line-height: 22px;
}
._8IVROOk[data-composer-layout=multiline] {
    margin-bottom: 0;
}
.-mx-2 {
    border-Bottom: 1px #2ab900 solid;
}
/*----------------------------------------*/
.ComposerLayoutFooter-_8IVRO[data-composer-rows=responsive] {
    padding-block: 0;
}
.ComposerLayoutFooter-_8IVRO[data-composer-layout=single-line] {
    padding-block:0;
    padding-inline: 0;
}
.pt-\[calc\(var\(--thread-content-top-inset\)-var\(--thread-frame-scrollbar-inset\)\)\] {
    padding-top: 0;
}
.opacity-\(--actions-opacity\) {
    opacity: 1;
}
.\[\@container_style\(--actions-opacity\:0\)\]\:\[content-visibility\:hidden\] {
    content-visibility: visible;
}
.aria-\[current\=page\]\:bg-secondary-ghost-hover[aria-current=page] {
    border: 2px #d5bcbc solid;
}
.kDAqPLZc[data-d-weight=semibold] {
    Color: #d0ded4 !important;
}
/*lst----------------------------------------*/
.n3cZaLQt.KhNDILuf {
    text-align: center;
}
.UIYHyvih{
    color: #ea8800;
    font-size: 20px;
}
:is(.n3cZaLQt.KhNDILuf,.n3cZaLQt [data-d-list-item-content])>* {
    margin-block-start: 0;
}
.xPqnN842[data-d-size=lg]{
    color: #00de18;
}
._ZVyQqIr[data-d-default-strong] {
    Color: #da00eb;
}
.ol1raXxE[data-d-marker-layout=native][data-d-marker=bullet] {
    list-style-type: decimal;
    align-items: center;
}
.s24f0lf2 {
    height: 1px;
    background-color: #22bc00;
    padding-block: 1px;
}
._ZVyQqIr[data-d-font-style=italic] {
    font-style: normal;
    Color: #00e9ff;
}
.xPqnN842[data-d-size=md] {
    Color: #bacbb4;
}
.yCxyxVkK[data-d-direction=col] {
    align-items: center;
}
[data-d-direction=col]:not([data-d-align])>.qGUWaL_4 {
    align-self: center;
    border: 1px #e10000 solid;
    Font-size: large;
    height: fit-content;
}
.YBTdIrcd th {
    border: 1px #e10000 solid;
    Color:#e10000;
}
.YBTdIrcd[data-d-column-sizing=auto] td {
    border: 1px #00aee1 solid;
    text-align: center;
}
.bN9CK1dB{
    color: #ea8800;
    font-size: 20px;
}
:is(.JtuR4yVf.VU2sKvrb,.JtuR4yVf [data-d-list-item-content])>:not([data-d-component=title])+[data-d-component=title] {
    margin-block-start: 0;
}
.zyimsYvC[data-d-size=lg]{
    Color: #02d200;
}
.JtuR4yVf.VU2sKvrb {
    align-items: center;
    text-align: center;
}
.XNsZXWPz[data-d-default-strong]{
    Color: #e300ff;
}
.pee9wrCv {
    height: 1px;
    background-color: #22bc00;
    padding-block: 1px;
}
:is(.JtuR4yVf.VU2sKvrb,.JtuR4yVf [data-d-list-item-content])>* {
    margin-block-start: 7px;
}
.XNsZXWPz[data-d-font-style=italic]{
    font-style: normal;
    Color: #00e9ff;
}
.ZwudcsiY[data-d-marker-layout=native][data-d-marker=bullet]{
    list-style-type: decimal;
    align-items: center;
}
.wYmJMwYj {
    padding-top: 0;
    scroll-padding-top: 0;
}
.IM0RqOMY {
    padding-inline-end: 0;
}
.VJE7tYwB {
    padding: 0;
    border-Bottom: 1px #00ace1 solid;
}
.lVLm7jHx {
    border: 1px #9540a4 solid;
}
.min-h-\[var\(--composer-editor-min-height\,2\.5rem\)\] {
    min-height: var(--composer-editor-min-height,4.5rem);
}
.A8ZvKVlK {
    border: 1px #2652ff solid;
    Bottom: -27px;
}
`;
    // State
    const state = {
        styleElement: null,
        observer: null,        // watches direct children of <html>
        observedRoot: null,    // the <html> node the observer is bound to
        docObserver: null,     // watches <document> itself (html created/replaced)
        adoptedSheet: null,
        retryCount: 0,
        watchdogTicks: 0
    };
    const utils = {
        log(message) {
            if (!CONFIG.DEBUG_MODE) return;
            console.log(`ChatGPT Styler: ${message}`);
        }
    };
    // Style management
    //
    // The <style> element is a direct child of <html>, placed AFTER <head> and
    // <body>. In document order it therefore comes after every stylesheet the
    // page adds in <head> or <body>, including lazily loaded ones. For rules of
    // equal specificity (and equal layer status) the later one wins, so the
    // page can no longer override these rules by loading CSS after the script.
    const styleManager = {
        create() {
            const el = document.createElement('style');
            el.id = CONFIG.STYLE_ID;
            el.textContent = USER_CSS;
            state.styleElement = el;
            return el;
        },
        // Ensures the element exists, is attached, and is the LAST child of <html>.
        // Idempotent and safe to call at any time and from any number of triggers.
        ensureLast() {
            const root = document.documentElement;
            if (!root) return false;
            let el = state.styleElement;
            // Reuse an existing element (e.g. from a duplicate run) or make a new one
            // if ours belongs to a previous, replaced document.
            if (!el || el.ownerDocument !== document) {
                el = document.getElementById(CONFIG.STYLE_ID) || this.create();
                state.styleElement = el;
            }
            // Restore content if something emptied the element.
            if (el.textContent !== USER_CSS) {
                el.textContent = USER_CSS;
            }
            if (root.lastElementChild !== el) {
                root.appendChild(el); // appendChild moves the node if already attached
                utils.log('Style element (re)positioned as last child of <html>');
            }
            return true;
        },
        // Extra safety net: a constructable stylesheet that lives in the document's
        // adoptedStyleSheets (not in the DOM tree), so DOM clean-ups during page
        // hydration cannot remove it. Identical rules; adopted sheets sort after
        // regular stylesheets, so it wins ties the same way the <style> does.
        applyAdopted() {
            if (!CONFIG.USE_ADOPTED_SHEET) return;
            try {
                if (typeof CSSStyleSheet !== 'function' || !('adoptedStyleSheets' in document)) return;
                if (!state.adoptedSheet) {
                    const sheet = new CSSStyleSheet();
                    sheet.replaceSync(USER_CSS);
                    state.adoptedSheet = sheet;
                }
                const current = document.adoptedStyleSheets;
                if (!current.includes(state.adoptedSheet)) {
                    document.adoptedStyleSheets = [...current, state.adoptedSheet];
                    utils.log('Adopted stylesheet attached');
                }
            } catch (err) {
                utils.log(`Adopted stylesheet unavailable: ${err && err.message}`);
            }
        }
    };
    // Observers.
    // 1) rootObserver: watches ONLY direct children of <html> (no subtree), so it
    //    is cheap and does not fire during chat streaming. It fires when <body> is
    //    inserted by the parser, or if something is appended after / removes our element.
    // 2) docObserver: watches ONLY direct children of the document, so it notices
    //    when <html> is first created or replaced (common during cold start) and
    //    re-attaches everything.
    const observerManager = {
        setup() {
            const root = document.documentElement;
            if (root && state.observedRoot !== root) {
                this.cleanupRoot();
                state.observer = new MutationObserver(() => {
                    styleManager.ensureLast();
                });
                state.observer.observe(root, { childList: true });
                state.observedRoot = root;
                utils.log('Root observer started');
            }
            if (!state.docObserver) {
                state.docObserver = new MutationObserver(() => {
                    app.attach();
                });
                state.docObserver.observe(document, { childList: true });
                utils.log('Document observer started');
            }
        },
        cleanupRoot() {
            if (state.observer) {
                state.observer.disconnect();
                state.observer = null;
            }
            state.observedRoot = null;
        }
    };
    // Main initialization
    const app = {
        // One idempotent "make everything right" step, used by every trigger.
        attach() {
            if (!styleManager.ensureLast()) return false;
            styleManager.applyAdopted();
            observerManager.setup();
            return true;
        },
        init() {
            utils.log('Initializing ChatGPT Styler');
            // Observe the document first so we cannot miss <html> appearing.
            observerManager.setup();
            this.applyWithRetry();
            this.bindLifecycleEvents();
            this.startWatchdog();
        },
        applyWithRetry() {
            if (this.attach()) {
                state.retryCount = 0;
                return;
            }
            state.retryCount++;
            if (state.retryCount < CONFIG.MAX_RETRIES) {
                setTimeout(() => app.applyWithRetry(), CONFIG.RETRY_DELAY);
            } else {
                utils.log('Max retries reached, giving up');
            }
        },
        // Re-assert on browser lifecycle moments. After a cold start the page is
        // often restored/shown only after the first load, so these matter.
        bindLifecycleEvents() {
            const handler = () => app.attach();
            document.addEventListener('readystatechange', handler);
            document.addEventListener('DOMContentLoaded', handler);
            document.addEventListener('visibilitychange', handler);
            window.addEventListener('load', handler);
            window.addEventListener('pageshow', handler);
            window.addEventListener('focus', handler);
        },
        // Cheap, bounded safety net for the first minute after launch.
        startWatchdog() {
            const timer = setInterval(() => {
                app.attach();
                state.watchdogTicks++;
                if (state.watchdogTicks >= CONFIG.WATCHDOG_TICKS) {
                    clearInterval(timer);
                    utils.log('Watchdog finished');
                }
            }, CONFIG.WATCHDOG_INTERVAL);
        }
    };
    // Start immediately. The logic is timing-agnostic: it works whether the script
    // runs at document-start, document-end or document-idle, and whether or not
    // <html> exists yet.
    app.init();
})();
