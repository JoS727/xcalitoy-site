/* Calitoy Window menu: square menu + Calitoy logo, top-left. Pops the four doors back out.
   Usage: <div data-calitoy-window></div> + <script src="https://calitoy.com/assets/calitoy-window.js" defer></script>
   data-calitoy-window="inline" keeps it in place (absolute inside its container); otherwise it floats top-left. */
(function () {
  if (window.__calitoyWindow) return; window.__calitoyWindow = 1;
  var BASE = 'https://calitoy.com';
  var DOORS = [
    { n: '01', label: 'Agency', href: 'https://calitoy.org', host: ['calitoy.org', 'agency.calitoy.com'], img: '/assets/id-agency.jpg' },
    { n: '02', label: 'Music', href: 'https://xcalitoy.com', host: ['xcalitoy.com'], img: '/assets/id-songwriter.jpg' },
    { n: '03', label: 'Author', href: 'https://author.calitoy.com', host: ['author.calitoy.com'], img: '/assets/id-author.jpg' },
    { n: '04', label: 'Consultant', href: 'https://josephcalitoy.com', host: ['josephcalitoy.com'], img: '/assets/id-consultant.jpg' }
  ];
  var css = '' +
    '.cw{position:fixed;top:10px;left:10px;z-index:9999;display:flex;align-items:stretch;gap:0;font-family:"Space Grotesk",Inter,-apple-system,sans-serif}' +
    '.cw.cw-inline{position:absolute;top:12px;left:12px;z-index:40}' +
    '.cw-btn{width:44px;height:44px;display:grid;place-items:center;background:rgba(8,9,18,.88);border:1px solid rgba(216,182,106,.55);border-right:0;color:#d6a63b;cursor:pointer;padding:0;backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);transition:background .2s,border-color .2s}' +
    '.cw-btn:hover,.cw.open .cw-btn{background:rgba(214,166,59,.16);border-color:#d6a63b}' +
    '.cw-btn:focus-visible,.cw-logo:focus-visible,.cw-door:focus-visible{outline:2px solid #a970ff;outline-offset:2px}' +
    '.cw-glyph{width:18px;height:18px;display:grid;grid-template-columns:1fr 1fr;grid-template-rows:1fr 1fr;gap:2px}' +
    '.cw-glyph i{display:block;border:1.5px solid currentColor;transition:transform .3s}' +
    '.cw.open .cw-glyph i:nth-child(1){transform:translate(-2px,-2px)}.cw.open .cw-glyph i:nth-child(2){transform:translate(2px,-2px)}' +
    '.cw.open .cw-glyph i:nth-child(3){transform:translate(-2px,2px)}.cw.open .cw-glyph i:nth-child(4){transform:translate(2px,2px)}' +
    '.cw-logo{height:44px;display:flex;align-items:center;padding:0 12px;background:rgba(8,9,18,.88);border:1px solid rgba(216,182,106,.55);backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px)}' +
    '.cw-logo img{height:22px;width:auto;display:block}' +
    '.cw-pop{position:absolute;top:52px;left:0;width:min(360px,calc(100vw - 20px));display:grid;grid-template-columns:1fr 1fr;gap:2px;background:rgba(255,255,255,.14);border:1px solid rgba(216,182,106,.45);box-shadow:0 18px 50px rgba(0,0,0,.6);transform-origin:top left;transform:scale(.2);opacity:0;pointer-events:none;transition:transform .35s cubic-bezier(.2,.9,.2,1.15),opacity .2s}' +
    '.cw.open .cw-pop{transform:scale(1);opacity:1;pointer-events:auto}' +
    '.cw-door{position:relative;aspect-ratio:1/1;display:flex;flex-direction:column;justify-content:flex-end;padding:10px;color:#fff;text-decoration:none;overflow:hidden;background:#0d0f1c}' +
    '.cw-door::before{content:"";position:absolute;inset:0;background:linear-gradient(180deg,rgba(8,9,18,.25),rgba(8,9,18,.9)),var(--cw-bg) center/cover no-repeat;transition:transform .4s}' +
    '.cw-door:hover::before{transform:scale(1.08)}' +
    '.cw-door>*{position:relative}' +
    '.cw-door small{font-size:.58rem;letter-spacing:.2em;color:rgba(255,255,255,.55)}' +
    '.cw-door b{font-size:.82rem;letter-spacing:.2em;text-transform:uppercase;font-weight:500}' +
    '.cw-door.cw-here{box-shadow:inset 0 0 0 2px #d6a63b}' +
    '.cw-door.cw-here small::after{content:" \u00b7 HERE";color:#d6a63b}' +
    '@media (prefers-reduced-motion:reduce){.cw-pop{transition:none}}';
  function mount() {
    var host = location.hostname.replace(/^www\./, '');
    var slot = document.querySelector('[data-calitoy-window]');
    var inline = slot && slot.getAttribute('data-calitoy-window') === 'inline';
    var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
    var w = document.createElement('div');
    w.className = 'cw' + (inline ? ' cw-inline' : '');
    var doors = DOORS.map(function (d) {
      var here = d.host.indexOf(host) > -1;
      return '<a class="cw-door' + (here ? ' cw-here' : '') + '" role="menuitem" href="' + d.href + '" style="--cw-bg:url(\'' + BASE + d.img + '\')"' + (here ? ' aria-current="page"' : '') + '><small>' + d.n + '</small><b>' + d.label + '</b></a>';
    }).join('');
    w.innerHTML = '<button class="cw-btn" type="button" aria-haspopup="menu" aria-expanded="false" aria-label="Open the Calitoy window"><span class="cw-glyph" aria-hidden="true"><i></i><i></i><i></i><i></i></span></button>' +
      '<a class="cw-logo" href="' + BASE + '/" aria-label="Calitoy \u2014 back outside the window"><img src="' + BASE + '/assets/calitoy-graffiti-mark.png" alt="Calitoy"></a>' +
      '<div class="cw-pop" role="menu" aria-label="The four doors">' + doors + '</div>';
    if (slot && inline) { slot.replaceWith(w); } else { if (slot) slot.remove(); document.body.appendChild(w); }
    var btn = w.querySelector('.cw-btn');
    function set(open) { w.classList.toggle('open', open); btn.setAttribute('aria-expanded', open ? 'true' : 'false'); }
    btn.addEventListener('click', function (e) { e.stopPropagation(); set(!w.classList.contains('open')); });
    document.addEventListener('click', function (e) { if (!w.contains(e.target)) set(false); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') set(false); });
    if (!inline) {
      var hdr = document.querySelector('body > header, header');
      if (hdr && hdr.getBoundingClientRect().top < 60) {
        var base = parseFloat(getComputedStyle(hdr).paddingLeft) || 0;
        var fit = function () {
          hdr.style.paddingLeft = '';
          var need = w.getBoundingClientRect().right + 12;
          var first = hdr.querySelector('a, img, svg, h1, .logo, [class*=logo], [class*=brand]');
          var left = first ? first.getBoundingClientRect().left : base;
          if (left < need) hdr.style.paddingLeft = (base + need - left) + 'px';
        };
        fit(); window.addEventListener('resize', fit);
      }
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount); else mount();
})();
