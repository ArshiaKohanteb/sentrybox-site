/* Accessibility options: a button in the corner that opens a small panel. Choices are saved in this browser
   only (nothing is sent anywhere) and applied as classes on <html>, which the styles below act on. */
(function () {
  'use strict';
  var KEY = 'sb.a11y', root = document.documentElement;
  var state = { text: 0, contrast: false, motion: false, links: false, font: false };
  try { var saved = JSON.parse(localStorage.getItem(KEY) || '{}'); for (var k in state) if (k in saved) state[k] = saved[k]; } catch (e) {}

  function apply() {
    root.classList.toggle('a11y-text-1', state.text === 1);
    root.classList.toggle('a11y-text-2', state.text === 2);
    root.classList.toggle('a11y-contrast', !!state.contrast);
    root.classList.toggle('a11y-motion', !!state.motion);
    root.classList.toggle('a11y-links', !!state.links);
    root.classList.toggle('a11y-font', !!state.font);
    try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) {}
  }

  var css = [
    '.a11y-btn{position:fixed;z-index:60;left:max(14px,env(safe-area-inset-left,0px));bottom:calc(var(--a11y-b,16px) + env(safe-area-inset-bottom,0px));width:50px;height:50px;border-radius:50%;border:2px solid #fff;background:#1b4fd8;color:#fff;cursor:pointer;display:grid;place-items:center;box-shadow:0 8px 24px rgb(0 0 0/.5);padding:0}',
    '.a11y-btn svg{width:28px;height:28px;fill:currentColor}',
    '.a11y-btn:focus-visible,.a11y-panel button:focus-visible{outline:3px solid #fff;outline-offset:3px}',
    '.a11y-panel{position:fixed;z-index:61;left:max(14px,env(safe-area-inset-left,0px));bottom:calc(var(--a11y-b,16px) + 62px + env(safe-area-inset-bottom,0px));width:min(320px,calc(100vw - 28px));max-height:calc(100vh - 110px);overflow:auto;padding:16px;border-radius:20px;background:#111318;border:1px solid rgb(255 255 255/.25);box-shadow:0 24px 60px rgb(0 0 0/.7);color:#f4f3ef;font:500 16px/1.3 Figtree,"Helvetica Neue",Arial,sans-serif}',
    '.a11y-panel h2{margin:0 0 12px;font:700 18px/1.2 "Schibsted Grotesk",Arial,sans-serif;letter-spacing:-.01em;text-transform:none;color:#fff}',
    '.a11y-panel .opt{display:flex;align-items:center;justify-content:space-between;gap:12px;width:100%;min-height:48px;margin:0 0 8px;padding:10px 14px;border-radius:12px;border:1.5px solid rgb(255 255 255/.25);background:rgb(255 255 255/.06);color:#fff;font:inherit;text-align:left;cursor:pointer}',
    '.a11y-panel .opt span{flex:none;padding:4px 9px;border-radius:999px;background:rgb(255 255 255/.14);font-size:13px;font-weight:600}',
    '.a11y-panel .opt[aria-pressed="true"]{border-color:#fff;background:#1b4fd8}',
    '.a11y-panel .opt[aria-pressed="true"] span{background:#fff;color:#111318}',
    '.a11y-panel .row{display:flex;gap:8px;margin-top:4px}',
    '.a11y-panel .row button{flex:1;min-height:44px;border-radius:12px;border:1.5px solid rgb(255 255 255/.25);background:transparent;color:#fff;font:inherit;cursor:pointer}',
    '.a11y-panel[hidden]{display:none}',
    '@media print{.a11y-btn,.a11y-panel{display:none!important}}',
    /* bigger text: every page sizes type in rem, so this scales the lot */
    'html.a11y-text-1{font-size:112.5%}html.a11y-text-2{font-size:128%}',
    /* high contrast: brighter secondary text, solid surfaces, stronger edges, a dark plate behind text on pictures */
    'html.a11y-contrast{--soft:#fff;--ink:#fff;--line:rgb(255 255 255/.6)}',
    'html.a11y-contrast body{background:#000}',
    'html.a11y-contrast p,html.a11y-contrast li,html.a11y-contrast small,html.a11y-contrast dt,html.a11y-contrast td,html.a11y-contrast th,html.a11y-contrast label{color:#fff!important}',
    'html.a11y-contrast .glass,html.a11y-contrast .card,html.a11y-contrast form,html.a11y-contrast details,html.a11y-contrast .facts li,html.a11y-contrast .steps li,html.a11y-contrast .bx,html.a11y-contrast .nav,html.a11y-contrast .bar,html.a11y-contrast .done{background:#000!important;border-color:#fff!important;-webkit-backdrop-filter:none!important;backdrop-filter:none!important}',
    'html.a11y-contrast .scene .pane,html.a11y-contrast .solar .pane,html.a11y-contrast .hero .wrap{background:rgb(0 0 0/.86);padding:18px;border-radius:18px}',
    'html.a11y-contrast input,html.a11y-contrast textarea,html.a11y-contrast .chip span{border-color:#fff!important}',
    /* stop animations, and show anything that was waiting to animate in */
    'html.a11y-motion *,html.a11y-motion *::before,html.a11y-motion *::after{animation:none!important;transition:none!important;scroll-behavior:auto!important}',
    'html.a11y-motion .w>*,html.a11y-motion .rv,html.a11y-motion .scene .pane>*,html.a11y-motion .shot{opacity:1!important;transform:none!important}',
    'html.a11y-motion .ticker{display:none}',
    'html.a11y-links a:not(.btn):not(.mark){text-decoration:underline!important;text-decoration-thickness:2px!important;text-underline-offset:3px}',
    /* plain, widely spaced type */
    'html.a11y-font body,html.a11y-font h1,html.a11y-font h2,html.a11y-font h3,html.a11y-font em,html.a11y-font b,html.a11y-font button,html.a11y-font input,html.a11y-font textarea,html.a11y-font .btn{font-family:Arial,Helvetica,sans-serif!important;letter-spacing:.01em!important;font-style:normal!important}',
    'html.a11y-font h1 em,html.a11y-font h2 em{font-size:1em!important;font-weight:inherit!important}',
    'html.a11y-font p,html.a11y-font li{line-height:1.75!important;word-spacing:.08em}'
  ].join('\n');
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
  apply();

  function build() {
    var btn = document.createElement('button');
    btn.type = 'button'; btn.className = 'a11y-btn'; btn.setAttribute('aria-label', 'Accessibility options'); btn.setAttribute('aria-expanded', 'false'); btn.setAttribute('aria-controls', 'a11y-panel');
    btn.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="4.6" r="2.3"/><path d="M4.2 8.1a1 1 0 0 1 1.2-.8c2 .5 4.300.8 6.600.8s4.600-.3 6.600-.8a1 1 0 1 1 .5 2c-1.600.4-3.200.7-4.900.8v3.300l2.300 6.300a1.100 1.100 0 0 1-2.100.8L12 14.900l-2.400 5.600a1.100 1.100 0 0 1-2.100-.8l2.300-6.300v-3.300c-1.700-.1-3.300-.4-4.900-.8a1 1 0 0 1-.7-1.200z"/></svg>';
    var panel = document.createElement('div');
    panel.className = 'a11y-panel'; panel.id = 'a11y-panel'; panel.hidden = true; panel.setAttribute('role', 'dialog'); panel.setAttribute('aria-label', 'Accessibility options');
    var h = document.createElement('h2'); h.textContent = 'Accessibility'; panel.appendChild(h);

    var TEXT = ['Normal', 'Large', 'Larger'], opts = [];
    function opt(label, read, press) {
      var b = document.createElement('button'), name = document.createElement('b'), val = document.createElement('span');
      b.type = 'button'; b.className = 'opt'; name.textContent = label; name.style.fontWeight = '600'; b.appendChild(name); b.appendChild(val);
      b.addEventListener('click', function () { press(); apply(); refresh(); });
      opts.push(function () { var v = read(); val.textContent = v.text; b.setAttribute('aria-pressed', v.on ? 'true' : 'false'); });
      panel.appendChild(b); return b;
    }
    var flag = function (label, key) { opt(label, function () { return { text: state[key] ? 'On' : 'Off', on: state[key] }; }, function () { state[key] = !state[key]; }); };
    var first = opt('Text size', function () { return { text: TEXT[state.text], on: state.text > 0 }; }, function () { state.text = (state.text + 1) % 3; });
    flag('High contrast', 'contrast');
    flag('Stop animations', 'motion');
    flag('Underline links', 'links');
    flag('Simple font', 'font');
    function refresh() { opts.forEach(function (f) { f(); }); }

    var row = document.createElement('div'); row.className = 'row';
    var reset = document.createElement('button'); reset.type = 'button'; reset.textContent = 'Reset';
    reset.addEventListener('click', function () { state = { text: 0, contrast: false, motion: false, links: false, font: false }; apply(); refresh(); });
    var close = document.createElement('button'); close.type = 'button'; close.textContent = 'Close';
    row.appendChild(reset); row.appendChild(close); panel.appendChild(row);

    function show(on) { panel.hidden = !on; btn.setAttribute('aria-expanded', on ? 'true' : 'false'); if (on) { refresh(); first.focus(); } else btn.focus(); }
    btn.addEventListener('click', function () { show(panel.hidden); });
    close.addEventListener('click', function () { show(false); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !panel.hidden) show(false); });
    document.addEventListener('click', function (e) { if (!panel.hidden && !panel.contains(e.target) && !btn.contains(e.target)) { panel.hidden = true; btn.setAttribute('aria-expanded', 'false'); } });
    document.body.appendChild(btn); document.body.appendChild(panel);
  }
  if (document.body) build(); else document.addEventListener('DOMContentLoaded', build);
})();
