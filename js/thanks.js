/* OOPIA · envío del formulario sin salir de la web + mensaje de gracias animado */
(function () {
  var ENDPOINT = 'https://formsubmit.co/ajax/oopiaestudio@gmail.com';
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

  var css = `
#oo-thx{position:fixed;inset:0;z-index:9999;background:#2536C9;color:#FAFAF7;display:flex;align-items:center;justify-content:center;padding:28px;box-sizing:border-box;font-family:'Inter Tight','Helvetica Neue',Arial,sans-serif;clip-path:circle(0px at var(--x,50%) var(--y,50%));transition:clip-path 900ms cubic-bezier(.77,0,.175,1);overflow:auto}
#oo-thx.on{clip-path:circle(150vmax at var(--x,50%) var(--y,50%))}
#oo-thx.off{transition:opacity 260ms ease;opacity:0}
#oo-thx::before{content:"";position:absolute;inset:0;pointer-events:none;opacity:.16;background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")}
#oo-thx .in{position:relative;max-width:620px;width:100%;display:flex;flex-direction:column;align-items:center;text-align:center;gap:18px}
#oo-thx .lab{font-size:11px;font-weight:800;letter-spacing:.2em;color:#8FA0FF}
#oo-thx h2{margin:0;font-weight:500;font-size:clamp(46px,9vw,96px);line-height:.92;letter-spacing:-.06em}
#oo-thx h2 em{font-style:normal;color:#8FA0FF}
#oo-thx p{margin:0;font-size:clamp(17px,2.2vw,21px);line-height:1.4;max-width:34ch;text-wrap:balance}
#oo-thx .note{font-family:'Biro Script',cursive;font-size:clamp(24px,3.4vw,32px);color:#FAFAF7;transform:rotate(-3deg);margin-top:2px;line-height:1.15;text-wrap:balance}
#oo-thx button{margin-top:10px;background:#FAFAF7;color:#111;border:0;border-radius:999px;min-height:52px;padding:0 28px;font:800 12px/1 'Inter Tight',sans-serif;letter-spacing:.16em;cursor:pointer;transition:transform 160ms cubic-bezier(.23,1,.32,1),background 200ms ease}
#oo-thx button:hover{background:#fff}
#oo-thx button:active{transform:scale(.97)}
#oo-thx button:focus-visible{outline:2px solid #8FA0FF;outline-offset:4px}
#oo-thx .rise{opacity:0;transform:translateY(14px)}
#oo-thx.on .rise{animation:oo-rise 700ms cubic-bezier(.23,1,.32,1) forwards}
@keyframes oo-rise{to{opacity:1;transform:none}}
#oo-thx svg{width:clamp(120px,20vw,168px);height:auto;overflow:visible}
#oo-thx .draw{stroke-dasharray:1;stroke-dashoffset:1;opacity:0}
#oo-thx.on .draw{animation:oo-draw 1100ms cubic-bezier(.77,0,.175,1) 500ms forwards}
@keyframes oo-draw{0%{opacity:1}to{opacity:1;stroke-dashoffset:0}}
#oo-thx .fill{transform:translateY(100%);transform-box:fill-box}
#oo-thx.on .fill{animation:oo-fill 1200ms cubic-bezier(.23,1,.32,1) 1200ms forwards}
@keyframes oo-fill{to{transform:translateY(0)}}
#oo-thx .steam{opacity:0;stroke-dasharray:1;stroke-dashoffset:1}
#oo-thx.on .steam{animation:oo-steam 2.8s ease-in-out 2.1s infinite}
#oo-thx.on .s2{animation-delay:2.6s}#oo-thx.on .s3{animation-delay:3.1s}
@keyframes oo-steam{0%{opacity:0;stroke-dashoffset:1;transform:translateY(6px)}30%{opacity:.9}70%{opacity:.6;stroke-dashoffset:0}100%{opacity:0;stroke-dashoffset:-1;transform:translateY(-14px)}}
@media (prefers-reduced-motion: reduce){
 #oo-thx{transition:opacity 200ms ease;clip-path:none;opacity:0}#oo-thx.on{opacity:1}
 #oo-thx .rise,#oo-thx .draw,#oo-thx .fill{animation:none!important;opacity:1;transform:none;stroke-dashoffset:0}
 #oo-thx .steam{animation:none!important;opacity:.7;stroke-dashoffset:0}
}`;

  function txt(en, name) {
    var n = name ? (name.trim().split(/\s+/)[0]) : '';
    n = n.charAt(0).toUpperCase() + n.slice(1);
    return en ? {
      lab: 'MESSAGE RECEIVED', h: n ? 'Thanks, <em>' + n + '.</em>' : 'Thanks<em>.</em>',
      p: 'We’ll get back to you in less than 24 hours.', note: 'grab a coffee while we reply', b: 'BACK TO THE SITE'
    } : {
      lab: 'MENSAJE RECIBIDO', h: n ? 'Gracias, <em>' + n + '.</em>' : 'Gracias<em>.</em>',
      p: 'Te respondemos en menos de 24 horas.', note: 'tómate un café mientras te respondemos', b: 'VOLVER A LA WEB'
    };
  }

  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }

  function show(btn, name) {
    if (!document.getElementById('oo-thx-css')) {
      var st = document.createElement('style'); st.id = 'oo-thx-css'; st.textContent = css; document.head.appendChild(st);
    }
    var en = /LET'S TALK/.test(document.body.innerText);
    var t = txt(en, esc(name || ''));
    var r = btn ? btn.getBoundingClientRect() : null;
    var el = document.createElement('div');
    el.id = 'oo-thx'; el.setAttribute('role', 'dialog'); el.setAttribute('aria-modal', 'true'); el.setAttribute('aria-labelledby', 'oo-thx-h');
    if (r) { el.style.setProperty('--x', (r.left + r.width / 2) + 'px'); el.style.setProperty('--y', (r.top + r.height / 2) + 'px'); }
    el.innerHTML =
      '<div class="in">' +
      '<svg viewBox="0 0 120 120" aria-hidden="true" fill="none" stroke="#FAFAF7" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">' +
      '<defs><clipPath id="oo-cup"><path d="M28 50h56l-6 44a10 10 0 0 1-10 8H44a10 10 0 0 1-10-8z"/></clipPath></defs>' +
      '<g clip-path="url(#oo-cup)"><rect class="fill" x="20" y="62" width="72" height="44" fill="#8FA0FF" stroke="none"/></g>' +
      '<path class="draw" pathLength="1" d="M28 50h56l-6 44a10 10 0 0 1-10 8H44a10 10 0 0 1-10-8z"/>' +
      '<path class="draw" pathLength="1" d="M83 60h6a10 10 0 0 1 0 20h-8"/>' +
      '<path class="draw" pathLength="1" d="M18 110h76"/>' +
      '<path class="steam" pathLength="1" d="M44 40c-6-6 6-10 0-18"/>' +
      '<path class="steam s2" pathLength="1" d="M56 40c-6-6 6-10 0-18"/>' +
      '<path class="steam s3" pathLength="1" d="M68 40c-6-6 6-10 0-18"/>' +
      '</svg>' +
      '<div class="lab rise" style="animation-delay:650ms">' + t.lab + '</div>' +
      '<h2 id="oo-thx-h" class="rise" style="animation-delay:750ms">' + t.h + '</h2>' +
      '<p class="rise" style="animation-delay:880ms">' + t.p + '</p>' +
      '<div class="note rise" style="animation-delay:1000ms">' + t.note + '</div>' +
      '<button type="button" class="rise" style="animation-delay:1120ms">' + t.b + '</button>' +
      '</div>';
    document.body.appendChild(el);
    var prevOverflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = 'hidden';
    var closeBtn = el.querySelector('button');
    requestAnimationFrame(function () { requestAnimationFrame(function () { el.classList.add('on'); closeBtn.focus({ preventScroll: true }); }); });
    function close() {
      el.classList.add('off');
      document.removeEventListener('keydown', onKey);
      setTimeout(function () { el.remove(); document.documentElement.style.overflow = prevOverflow; if (btn) btn.focus({ preventScroll: true }); }, reduce ? 10 : 270);
    }
    function onKey(e) { if (e.key === 'Escape') close(); if (e.key === 'Tab') { e.preventDefault(); closeBtn.focus(); } }
    closeBtn.addEventListener('click', close);
    document.addEventListener('keydown', onKey);
  }
  window.ooThanks = show;

  document.addEventListener('submit', function (e) {
    var form = e.target;
    if (!form || !/formsubmit\.co/.test(form.action || '')) return;
    e.preventDefault();
    var hp = form.querySelector('[name="_honey"]');
    var btn = form.querySelector('[type="submit"]');
    var data = {};
    new FormData(form).forEach(function (v, k) { data[k] = data[k] ? data[k] + ', ' + v : v; });
    if (hp && hp.value) { show(btn, ''); form.reset(); return; }
    var label = btn ? btn.textContent : '';
    if (btn) { btn.disabled = true; btn.textContent = label === 'SEND' ? 'SENDING…' : 'ENVIANDO…'; btn.style.opacity = '.7'; }
    fetch(ENDPOINT, { method: 'POST', headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' }, body: JSON.stringify(data) })
      .then(function (r) { return r.json().then(function (j) { return { ok: r.ok, j: j }; }); })
      .then(function (res) {
        if (!res.ok || String(res.j.success) !== 'true') throw new Error('fail');
        if (btn) { btn.disabled = false; btn.textContent = label; btn.style.opacity = ''; }
        show(btn, data.nombre);
        form.reset();
      })
      .catch(function () {
        if (btn) { btn.disabled = false; btn.textContent = label; btn.style.opacity = ''; }
        HTMLFormElement.prototype.submit.call(form); // plan B: envío normal
      });
  }, true);
})();
