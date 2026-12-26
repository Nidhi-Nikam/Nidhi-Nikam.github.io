/* Festival decorations. Edit only this file for each festival.
   To turn off: set enabled to false. */
(function () {
  const FESTIVAL = {
    enabled: true,
    message: 'Merry Christmas & Happy New Year 2027',
    shortMessage: 'Happy Holidays',           // phones
    colors: ['#e5484d', '#3fb950', '#f2c94c'] // red, green, gold
  };
  if (!FESTIVAL.enabled) return;

  const style = document.createElement('style');
  style.textContent = `
    .fest-lights{position:fixed;top:0;left:0;right:0;height:14px;display:flex;justify-content:space-around;pointer-events:none;z-index:70;border-top:1px solid #8886}
    .fest-lights i{width:6px;height:9px;border-radius:50%;animation:festTwinkle 1.6s ease-in-out infinite alternate}
    .fest-msg{position:absolute;right:16px;top:50%;transform:translateY(-50%);font-size:12px;color:var(--ac);white-space:nowrap}
    .fest-msg .short{display:none}
    .fest-bit{position:fixed;top:-12px;width:6px;height:10px;pointer-events:none;z-index:80;animation:festFall 2.6s ease-in forwards}
    @keyframes festTwinkle{from{opacity:.35}to{opacity:1}}
    @keyframes festFall{to{transform:translateY(70vh) rotate(540deg);opacity:0}}
    @media(max-width:767px){.fest-msg{right:64px;font-size:11px}.fest-msg .full{display:none}.fest-msg .short{display:inline}}
    @media(prefers-reduced-motion:reduce){.fest-lights i{animation:none}.fest-bit{display:none}}
  `;
  document.head.appendChild(style);

  const color = i => FESTIVAL.colors[i % FESTIVAL.colors.length];

  const lights = document.createElement('div');
  lights.className = 'fest-lights';
  lights.setAttribute('aria-hidden', 'true');
  for (let i = 0; i < 18; i++) {
    const bulb = document.createElement('i');
    bulb.style.cssText = `background:${color(i)};box-shadow:0 0 7px 2px ${color(i)}88;animation-delay:-${(i % 4) * .4}s`;
    lights.appendChild(bulb);
  }
  document.body.appendChild(lights);

  const msg = document.createElement('span');
  msg.className = 'fest-msg';
  for (const [cls, text] of [['full', FESTIVAL.message], ['short', FESTIVAL.shortMessage]]) {
    const part = document.createElement('span');
    part.className = cls;
    part.textContent = text;
    msg.appendChild(part);
  }
  const header = document.getElementById('siteHeader');
  if (getComputedStyle(header).position === 'static') header.style.position = 'relative';
  header.appendChild(msg);

  // one short confetti burst on load
  for (let i = 0; i < 40; i++) {
    const bit = document.createElement('span');
    bit.className = 'fest-bit';
    bit.setAttribute('aria-hidden', 'true');
    bit.style.cssText = `left:${Math.random() * 100}vw;background:${color(i)};animation-delay:${Math.random() * 1.2}s`;
    document.body.appendChild(bit);
    setTimeout(() => bit.remove(), 4200);
  }
})();
