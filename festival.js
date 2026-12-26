/* Subtle Christmas decorations. Edit only this file for seasonal visuals.
   To turn off: set enabled to false. */
(function () {
  const FESTIVAL = { enabled: true };
  if (!FESTIVAL.enabled) return;

  const style = document.createElement('style');
  style.textContent = `
    .fest-lights{position:fixed;top:0;left:0;right:0;height:14px;display:flex;justify-content:space-around;pointer-events:none;z-index:70;border-top:1px solid #8886}
    .fest-lights i{width:6px;height:9px;border-radius:50%;animation:festTwinkle 1.6s ease-in-out infinite alternate}
    @keyframes festTwinkle{from{opacity:.35}to{opacity:1}}

    .fest-decoration{position:fixed;bottom:13px;pointer-events:none;z-index:65;user-select:none;filter:drop-shadow(0 2px 5px #0004)}
    .fest-snowman{left:18px;width:48px;height:68px;animation:festSnowBob 3.8s ease-in-out infinite}
    .fest-snowman .body{position:absolute;bottom:0;left:5px;width:38px;height:38px;border-radius:50%;background:linear-gradient(135deg,#fff 0%,#e8f1f5 78%,#c8d9e2 100%);border:1px solid #c4d5df}
    .fest-snowman .head{position:absolute;bottom:32px;left:11px;width:27px;height:27px;border-radius:50%;background:linear-gradient(135deg,#fff,#e6f0f4);border:1px solid #c4d5df}
    .fest-snowman .eye{position:absolute;top:9px;width:3px;height:3px;border-radius:50%;background:#293746}
    .fest-snowman .eye.left{left:7px}.fest-snowman .eye.right{right:7px}
    .fest-snowman .nose{position:absolute;top:13px;left:13px;width:0;height:0;border-top:3px solid transparent;border-bottom:3px solid transparent;border-left:9px solid #e78b3d;transform:rotate(-8deg)}
    .fest-snowman .scarf{position:absolute;bottom:30px;left:10px;width:29px;height:6px;border-radius:4px;background:#b94b4b;transform:rotate(-5deg)}
    .fest-snowman .scarf:after{content:"";position:absolute;right:3px;top:3px;width:6px;height:12px;border-radius:0 0 3px 3px;background:#b94b4b;transform:rotate(-8deg)}
    .fest-snowman .hat{position:absolute;bottom:55px;left:12px;width:24px;height:4px;border-radius:2px;background:#33485b}
    .fest-snowman .hat:before{content:"";position:absolute;left:4px;bottom:3px;width:16px;height:11px;border-radius:3px 3px 0 0;background:#33485b}
    .fest-snowman .button{position:absolute;left:22px;width:3px;height:3px;border-radius:50%;background:#526575}
    .fest-snowman .button.one{bottom:23px}.fest-snowman .button.two{bottom:15px}
    @keyframes festSnowBob{0%,100%{transform:translateY(0) rotate(-2deg)}50%{transform:translateY(-5px) rotate(2deg)}}

    .fest-tree{right:19px;width:52px;height:73px;animation:festTreeSway 4.5s ease-in-out infinite;transform-origin:bottom center}
    .fest-tree .tier{position:absolute;left:50%;transform:translateX(-50%);width:0;height:0;border-left:var(--w) solid transparent;border-right:var(--w) solid transparent;border-bottom:var(--h) solid #28734f;filter:drop-shadow(0 2px 1px #173e30)}
    .fest-tree .tier.one{--w:13px;--h:22px;top:17px}
    .fest-tree .tier.two{--w:19px;--h:27px;top:27px;border-bottom-color:#246847}
    .fest-tree .tier.three{--w:25px;--h:31px;top:39px;border-bottom-color:#1e5b40}
    .fest-tree .trunk{position:absolute;bottom:0;left:22px;width:9px;height:13px;background:#805334;border-radius:1px}
    .fest-tree .ornament{position:absolute;width:5px;height:5px;border-radius:50%;background:#d7ad55;box-shadow:0 0 5px #e7c878}
    .fest-tree .ornament.a{top:36px;left:15px}.fest-tree .ornament.b{top:48px;right:12px}.fest-tree .ornament.c{top:57px;left:24px}
    .fest-tree .star{position:absolute;top:0;left:20px;color:#f0cc70;font:17px/1 Georgia,serif;animation:festStarGlow 1.8s ease-in-out infinite alternate}
    @keyframes festTreeSway{0%,100%{transform:rotate(-1deg)}50%{transform:rotate(1.5deg)}}
    @keyframes festStarGlow{from{opacity:.65;transform:scale(.88)}to{opacity:1;transform:scale(1.12)}}
    @media(max-width:480px){.fest-snowman{left:10px;transform:scale(.86);transform-origin:bottom left}.fest-tree{right:10px;transform:scale(.88);transform-origin:bottom right}}
    @media(prefers-reduced-motion:reduce){.fest-lights i,.fest-snowman,.fest-tree,.fest-tree .star{animation:none}}
  `;
  document.head.appendChild(style);

  const colors = ['#e5484d', '#3fb950', '#f2c94c'];
  const lights = document.createElement('div');
  lights.className = 'fest-lights';
  lights.setAttribute('aria-hidden', 'true');
  for (let i = 0; i < 18; i++) {
    const bulb = document.createElement('i');
    const color = colors[i % colors.length];
    bulb.style.cssText = `background:${color};box-shadow:0 0 7px 2px ${color}88;animation-delay:-${(i % 4) * .4}s`;
    lights.appendChild(bulb);
  }
  document.body.appendChild(lights);

  const snowman = document.createElement('div');
  snowman.className = 'fest-decoration fest-snowman';
  snowman.setAttribute('aria-hidden', 'true');
  snowman.innerHTML = '<span class="body"><i class="button one"></i><i class="button two"></i></span><span class="head"><i class="eye left"></i><i class="eye right"></i><i class="nose"></i></span><i class="scarf"></i><i class="hat"></i>';
  document.body.appendChild(snowman);

  const tree = document.createElement('div');
  tree.className = 'fest-decoration fest-tree';
  tree.setAttribute('aria-hidden', 'true');
  tree.innerHTML = '<i class="star">★</i><i class="tier one"></i><i class="tier two"></i><i class="tier three"></i><i class="ornament a"></i><i class="ornament b"></i><i class="ornament c"></i><i class="trunk"></i>';
  document.body.appendChild(tree);
})();
