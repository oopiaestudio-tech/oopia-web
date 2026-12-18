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
#oo-thx svg{width:clamp(170px,26vw,230px);height:auto;overflow:visible}
#oo-thx .draw{stroke-dasharray:1;stroke-dashoffset:1;opacity:0}
#oo-thx.on .draw{animation:oo-draw var(--t,700ms) cubic-bezier(.65,0,.35,1) var(--d,400ms) forwards}
@keyframes oo-draw{0%{opacity:1}to{opacity:1;stroke-dashoffset:0}}
#oo-thx .fill{transform:translateY(100%);transform-box:fill-box}
#oo-thx.on .fill{animation:oo-fill 1300ms cubic-bezier(.23,1,.32,1) 1350ms forwards}
@keyframes oo-fill{to{transform:translateY(0)}}
#oo-thx .steam{opacity:0;stroke-dasharray:1;stroke-dashoffset:1}
#oo-thx.on .steam{animation:oo-steam 3s ease-in-out 2.4s infinite}
#oo-thx.on .s2{animation-delay:2.9s}#oo-thx.on .s3{animation-delay:3.4s}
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
      p: 'We’ll get back to you in less than 24 hours.', note: 'go grab a coffee while we reply', b: 'BACK TO THE SITE'
    } : {
      lab: 'MENSAJE RECIBIDO', h: n ? 'Gracias, <em>' + n + '.</em>' : 'Gracias<em>.</em>',
      p: 'Te respondemos en menos de 24 horas.', note: 've por un cafe mientras te respondemos', b: 'VOLVER A LA WEB'
    };
  }

  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }

  function show(btn, name) {
    if (!document.getElementById('oo-thx-css')) {
      var st = document.createElement('style'); st.id = 'oo-thx-css'; st.textContent = css; document.head.appendChild(st);
    }
    var en = /LET'S TALK/.test((document.querySelector('nav') || document.body).textContent);
    var t = txt(en, esc(name || ''));
    var r = btn ? btn.getBoundingClientRect() : null;
    var el = document.createElement('div');
    el.id = 'oo-thx'; el.setAttribute('role', 'dialog'); el.setAttribute('aria-modal', 'true'); el.setAttribute('aria-labelledby', 'oo-thx-h');
    if (r) { el.style.setProperty('--x', (r.left + r.width / 2) + 'px'); el.style.setProperty('--y', (r.top + r.height / 2) + 'px'); }
    el.innerHTML =
      '<div class="in">' +
      '<svg viewBox="0 0 220 200" aria-hidden="true" fill="none" stroke="#FAFAF7" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round">' +
      '<defs><filter id="oo-boil" x="-10%" y="-10%" width="120%" height="120%"><feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="1"/><feDisplacementMap in="SourceGraphic" scale="3.2"/></filter>' +
      '<clipPath id="oo-cup"><path d="M51 88 C53 114 57 142 71 157 C84 167 119 167 132 156 C146 140 150 112 152 88 Z"/></clipPath></defs>' +
      '<g filter="url(#oo-boil)">' +
      '<g clip-path="url(#oo-cup)"><path class="fill" d="M40 92 C70 99 132 99 160 91 L160 170 L40 170 Z" fill="#8FA0FF" stroke="none"/></g>' +
      '<path class="draw" style="--d:400ms;--t:650ms" pathLength="1" d="M30 162 C40 176 162 178 190 162 C178 154 46 153 30 162"/>' +
      '<path class="draw" style="--d:600ms;--t:500ms" pathLength="1" stroke-width="2" opacity=".7" d="M26 165 C62 183 158 181 194 160"/>' +
      '<path class="draw" style="--d:650ms;--t:800ms" pathLength="1" d="M48 88 C80 84 120 83 155 86 M152 88 C149 115 144 141 131 157 C118 167 84 168 71 158 C57 142 53 116 50 90"/>' +
      '<path class="draw" style="--d:1150ms;--t:450ms" pathLength="1" stroke-width="2.2" d="M51 89 C72 99 132 99 151 88"/>' +
      '<path class="draw" style="--d:1250ms;--t:600ms" pathLength="1" d="M151 100 C171 95 178 118 161 129 C155 133 147 133 141 130 M149 109 C162 106 165 120 153 123"/>' +
      '<path class="draw" style="--d:1500ms;--t:250ms" pathLength="1" stroke-width="2" d="M139 104 l-8 10"/>' +
      '<path class="draw" style="--d:1580ms;--t:250ms" pathLength="1" stroke-width="2" d="M141 116 l-9 11"/>' +
      '<path class="draw" style="--d:1660ms;--t:250ms" pathLength="1" stroke-width="2" d="M138 130 l-8 9"/>' +
      '<path class="draw" style="--d:1740ms;--t:250ms" pathLength="1" stroke-width="2" d="M132 142 l-6 7"/>' +
      '<path class="draw" style="--d:1900ms;--t:700ms" pathLength="1" stroke-width="2.4" d="M101 92 c3 -1 5 1 3 3 c-3 2 -8 0 -7 -3 c1 -4 9 -5 12 -1 c3 4 -2 8 -9 7"/>' +
      '<path class="draw" style="--d:1700ms;--t:600ms" pathLength="1" stroke-width="2.6" d="M193 132 C203 126 214 137 208 147 C202 156 188 151 190 140 C190 136 191 134 193 132 Z M197 132 C204 139 197 145 203 152"/>' +
      '<path class="draw" style="--d:2100ms;--t:300ms" pathLength="1" stroke-width="2.4" d="M38 58 v14 M31 65 h14"/>' +
      '<path class="draw" style="--d:2250ms;--t:300ms" pathLength="1" stroke-width="2.4" d="M176 46 v10 M171 51 h10"/>' +
      '<path class="draw" style="--d:2350ms;--t:300ms" pathLength="1" stroke-width="2.4" d="M28 120 l6 2 M30 130 l7 0"/>' +
      '<path class="steam" pathLength="1" d="M82 76 C74 66 90 60 82 48 C76 40 86 34 84 26"/>' +
      '<path class="steam s2" pathLength="1" d="M103 78 C97 68 113 64 105 54 C99 46 92 38 102 33 C112 28 115 42 105 43 C96 43 98 30 109 20"/>' +
      '<path class="steam s3" pathLength="1" d="M124 76 C118 66 132 60 124 48 C120 42 128 36 126 28"/>' +
      '</g></svg>' +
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
      clearInterval(boil); el.classList.add('off');
      document.removeEventListener('keydown', onKey);
      setTimeout(function () { el.remove(); document.documentElement.style.overflow = prevOverflow; if (btn) btn.focus({ preventScroll: true }); }, reduce ? 10 : 270);
    }
    function onKey(e) { if (e.key === 'Escape') close(); if (e.key === 'Tab') { e.preventDefault(); closeBtn.focus(); } }
    var turb = el.querySelector('feTurbulence'), seed = 1, boil = reduce ? 0 : setInterval(function () { seed = seed % 4 + 1; turb.setAttribute('seed', seed); }, 140);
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
    var en = /LET'S TALK/.test((document.querySelector('nav') || document.body).textContent);
    show(btn, data.nombre); // el gracias sale de una vez; el envio sigue por detras
    var ctrl = window.AbortController ? new AbortController() : null;
    var timer = setTimeout(function () { ctrl && ctrl.abort(); }, 25000);
    fetch(ENDPOINT, { method: 'POST', keepalive: true, signal: ctrl ? ctrl.signal : undefined, headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' }, body: JSON.stringify(data) })
      .then(function (r) { return r.json().then(function (j) { return { ok: r.ok, j: j }; }); })
      .then(function (res) {
        clearTimeout(timer);
        if (!res.ok || String(res.j.success) !== 'true') throw new Error('fail');
        form.reset();
      })
      .catch(function () {
        clearTimeout(timer);
        var o = document.getElementById('oo-thx'), n = o && o.querySelector('.note');
        if (n) n.textContent = en ? 'one sec, sending it again' : 'un segundo, lo estamos reenviando';
        setTimeout(function () { HTMLFormElement.prototype.submit.call(form); }, 1200); // plan B: envio normal
      });
  }, true);
})();
