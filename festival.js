// Festival decor. New festival: edit this file. Remove decor: delete its <script> tag in index.html.
(() => {
  const scene = `<svg viewBox="0 0 120 60" aria-hidden="true">
<path d="M32 6L20 24h6L14 40h7L9 54h46L43 40h7L38 24h6z" fill="#4f7f64"/><path d="M29 54h6v5h-6z" fill="#7a5a44"/>
<path d="M32 1l1.5 4h4l-3 2.500 1 4-3.500-2.500-3.500 2.500 1-4-3-2.500h4z" fill="#d9b86c"/>
<g fill="#b4555b"><circle cx="27" cy="25" r="2"/><circle cx="37" cy="37" r="2"/><circle cx="22" cy="48" r="2"/><circle cx="43" cy="49" r="2"/></g>
<g fill="#eef1f2" stroke="#8a979d"><circle cx="88" cy="46" r="12"/><circle cx="88" cy="27" r="8"/></g>
<path d="M80 20h16M83 20v-8h10v8" stroke="#667" stroke-width="2" fill="#667"/><path d="M81 34h14l2 8" stroke="#b4555b" stroke-width="3" fill="none"/>
<g fill="#333"><circle cx="85" cy="26" r="1"/><circle cx="91" cy="26" r="1"/><circle cx="88" cy="45" r="1"/><circle cx="88" cy="50" r="1"/></g><path d="M88 29l7 1.500-7 1z" fill="#d08a4a"/></svg>`;
  const style = document.createElement('style');
  style.textContent = `.app>nav{position:relative}.fest{display:block;pointer-events:none;width:110px;margin:auto}.fest svg{display:block;width:100%}
.app>nav .fest{position:absolute;bottom:6px;left:0;right:0}#statusBar .fest{display:none}
.fest-sky{position:fixed;inset:0;pointer-events:none;z-index:40;overflow:hidden;color:#8fa9b8}
.fest-sky::before{content:"";position:absolute;top:0;left:0;right:0;height:5px;background:radial-gradient(circle at 12px 2px,#a8545a 2px,transparent 3px) 0 0/48px 5px,radial-gradient(circle at 36px 2px,#5f9e7a 2px,transparent 3px) 0 0/48px 5px}
.fest-sky i{position:absolute;top:-20px;font-style:normal;opacity:.45;animation:fall linear infinite}
@keyframes fall{to{transform:translateY(105vh) rotate(180deg)}}
@media(max-width:767px){.app>nav .fest{display:none}#statusBar .fest{display:block;width:56px}}
@media(prefers-reduced-motion:reduce){.fest-sky i{display:none}}`;
  document.head.append(style);
  ['.app>nav', '#statusBar'].forEach(target => {
    const box = document.createElement('span');
    box.className = 'fest'; box.innerHTML = scene;
    const parent = document.querySelector(target);
    if (target === '#statusBar') parent.insertBefore(box, parent.lastElementChild); else parent.append(box);
  });
  const sky = document.createElement('div');
  sky.className = 'fest-sky'; sky.setAttribute('aria-hidden', 'true');
  sky.innerHTML = Array.from({ length: 14 }, (_, i) =>
    `<i style="left:${(i * 7.3 + 2) % 98}%;font-size:${8 + i % 4 * 2}px;animation-duration:${14 + i % 5 * 3}s;animation-delay:-${i * 2.3}s">❄</i>`).join('');
  document.body.append(sky);
})();
