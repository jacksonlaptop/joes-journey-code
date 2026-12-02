/* jj-tidy.js — the cleaning crew, site-wide (build t-1201a, 1 Dec 2026)
   Leftover-code stickers ('</div>', '// TODO', '[object Object]', 'Lorem ipsum') sit on the page. Hover one: a 'Clean' pill. Click: one of the crew
   (Mop, Bucket, Dusty; two of them for a pair of tags) runs in, scrubs it into foam or sweeps it away, a '!', '?' or anger mark pops over a head, and off they run.
   Once per visitor per spot (localStorage 'jj-tidy', shared with the homepage's <title> spot in homepage-footer.js); ?tidy=reset brings them back, ?tidy=0 hides them.
   COST: a sticker at rest is still DOM (no animation, no loop, no canvas). It appears through an IntersectionObserver when its area is on screen and settled.
   The crew art loads on the first hover; the crew exist only for the ~2-3 s of a clean (Web Animations), then are removed.

   API  window.jjTidy.spot({
          id:     'myway',                          storage key (one clean per visitor)
          host:   el | selector | fn,               the sticker layer lives in here (moves and scrolls with it)
          anchor: el | selector | fn -> rect,       what the pieces sit round (default host). text: true uses the anchor's text lines
          pieces: [{ html, cls, at: ['after','below-end'], dx, dy, rot }],   at: before | after | above | below | start | end | below-end | center (first that fits wins)
          note:   'Clean me!' | false,              the scribbled note by the last piece
          ready:  fn -> bool,                       the page is settled (no intro, tale, loader or modal)
          avoid:  '.cap,.sub',                      more things in the host a sticker must not sit on
          watch:  el,                               what must be on screen (default the anchor, else the host)
          ratio:  .6,  delay: 900,  z: 5,  bounds: fn -> rect (default the screen)
        })  -> { clean(), remove(), on }
        jjTidy.reset()  forgets every clean on this browser */
(function () {
  if (window.jjTidy) return;
  var BASE = window.JJ_SCORE_BASE || 'https://rawcdn.githack.com/jacksonlaptop/joes-journey-code/50efbb480da54f2a61e9dc5dcf2444adfd5598e2/';
  var KEY = 'jj-tidy', Q = location.search, RESET = /[?&]tidy=reset/.test(Q), OFF = /[?&]tidy=0/.test(Q), FONT = '"Joes Journey Headline",sans-serif';
  var CREW = function (k, p) { return BASE + 'crew-' + k + '-' + p + '.webp'; }, crewLoaded = false, spots = [];
  function crewLoad() { if (crewLoaded) return; crewLoaded = true; ['mop', 'bucket', 'dusty'].forEach(function (k) { ['run', 'work', 'bow', 'blame', 'idle'].forEach(function (p) { var im = new Image(); im.decoding = 'async'; im.src = CREW(k, p); }); }); }
  function get() { try { return JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch (e) { return {}; } }
  function mark(id) { try { var o = get(); o[id] = Date.now(); localStorage.setItem(KEY, JSON.stringify(o)); } catch (e) {} }
  function forget(id) { try { var o = get(); delete o[id]; localStorage.setItem(KEY, JSON.stringify(o)); } catch (e) {} }
  function $(x) { return typeof x === 'function' ? x() : typeof x === 'string' ? document.querySelector(x) : x; }
  var H = document.documentElement;

  function css() { if (document.getElementById('jjtd-css')) return; var st = document.createElement('style'); st.id = 'jjtd-css';
    st.textContent =
      '.jjtd{position:absolute;left:0;top:0;right:0;bottom:0;pointer-events:none;font-family:' + FONT + ';opacity:0;visibility:hidden;transition:opacity .6s ease,visibility 0s linear .6s;}' +
      '.jjtd.on{opacity:1;visibility:visible;transition:opacity .6s ease,visibility 0s;}' +
      /* hidden while a cut-scene, the quiz, the black hole, the credits game, the chooser or a locked intro is up */
      'html.jjms-lb .jjtd,html.jjms-quiz .jjtd,html.jjms-suck .jjtd,html.jj-credits-on .jjtd,html.jj-scroll-locked .jjtd,body.jj-choose-open .jjtd{opacity:0!important;visibility:hidden!important;}' +
      '.jjtd .pc{position:absolute;left:0;top:0;pointer-events:auto;cursor:pointer;margin:0;padding:.2em .45em;border:0;border-radius:.5em;font:inherit;font-weight:700;font-size:clamp(28px,3.6vw,64px);line-height:1;white-space:nowrap;color:#9fdcff;' +
        'background:radial-gradient(closest-side,rgba(8,6,24,.55),rgba(8,6,24,.28) 60%,rgba(8,6,24,0));text-shadow:0 2px 10px rgba(0,0,0,.7);transition:scale .25s cubic-bezier(.3,1.5,.5,1);}' +
      '.jjtd .pc b{font-weight:inherit;color:#ff7df4;}.jjtd .pc i{font-style:normal;color:#ffd479;}.jjtd .pc.ob{font-size:clamp(22px,2.6vw,46px);}.jjtd .pc.cm{color:#a8f0b8;font-size:clamp(22px,2.5vw,44px);}.jjtd .pc.ph{color:#e6dcff;font-size:clamp(22px,2.6vw,46px);text-decoration:underline wavy rgba(255,90,120,.85);text-decoration-thickness:2px;text-underline-offset:.22em;}' +
      '.jjtd .pc:hover,.jjtd .pc:focus-visible{background:radial-gradient(closest-side,rgba(255,255,255,.13),rgba(255,255,255,0)),radial-gradient(closest-side,rgba(8,6,24,.55),rgba(8,6,24,.28) 60%,rgba(8,6,24,0));scale:1.06;outline:none;}' +
      '.jjtd .note{position:absolute;left:0;top:0;display:flex;align-items:flex-end;gap:2px;color:#ffe9ff;font-size:clamp(15px,1.35vw,24px);rotate:7deg;white-space:nowrap;text-shadow:0 2px 10px rgba(0,0,0,.7);transition:opacity .4s ease;}' +
      '.jjtd .note svg{width:clamp(34px,3vw,52px);height:auto;overflow:visible;fill:none;stroke:#ff7df4;stroke-width:2.6;stroke-linecap:round;stroke-linejoin:round;}.jjtd .note.dn svg{scale:1 -1;}' +
      '.jjtd .cl{position:absolute;left:0;top:0;display:flex;align-items:center;gap:.4em;padding:.45em .9em;border-radius:999px;border:1px solid rgba(255,255,255,.5);background:rgba(0,0,0,.55);color:#fff;font-size:clamp(12px,.95vw,16px);font-weight:700;white-space:nowrap;opacity:0;translate:0 6px;transition:opacity .2s ease,translate .25s ease;}' +
      '.jjtd.hov .cl{opacity:1;translate:0 0;}.jjtd .cl svg{width:1.1em;height:1.1em;}.jjtd.busy .note,.jjtd.busy .cl{opacity:0!important;}.jjtd.busy .pc{pointer-events:none;}' +
      '.jjtd .crew{position:absolute;left:0;top:0;width:clamp(60px,5.6vw,104px);pointer-events:none;}.jjtd .crew img.bd{display:block;width:100%;height:auto;filter:drop-shadow(0 4px 6px rgba(0,0,0,.35));}' +
      '.jjtd .emo{position:absolute;left:50%;bottom:96%;transform:translate(-50%,0);opacity:0;pointer-events:none;line-height:1;}.jjtd .emo b{display:block;font:900 clamp(22px,2vw,34px)/1 ' + FONT + ';color:#fff;-webkit-text-stroke:2px #2b2238;paint-order:stroke;text-shadow:0 2px 4px rgba(0,0,0,.4);}' +
      '.jjtd .emo svg{display:block;width:clamp(22px,2vw,32px);height:auto;fill:none;stroke:#ff3b5c;stroke-width:4.5;stroke-linecap:round;filter:drop-shadow(0 1px 2px rgba(0,0,0,.4));}' +
      '@media (prefers-reduced-motion:reduce){.jjtd .pc{transition:none;}}';
    document.head.appendChild(st); }

  /* the anchor's box: an element (its text lines when text:true), or a function returning a rect */
  function box(o) { var a = $(o.anchor || o.host); if (!a) return null; var r, lines = null;
    if (a.getBoundingClientRect) { r = a.getBoundingClientRect();
      if (o.text) { var rg = document.createRange(); rg.selectNodeContents(a); lines = [].slice.call(rg.getClientRects()).filter(function (q) { return q.width > 2 && q.height > 2; }); }
    } else r = a;
    if (!r || (!r.width && !r.height && r.right === undefined)) return null;
    var R = { l: r.left, t: r.top, r: r.right, b: r.bottom };
    if (lines && lines.length) { R.l = Math.min.apply(null, lines.map(function (q) { return q.left; })); R.r = Math.max.apply(null, lines.map(function (q) { return q.right; })); R.t = lines[0].top; R.b = lines[lines.length - 1].bottom; }
    var f = lines && lines.length ? lines[0] : r, z = lines && lines.length ? lines[lines.length - 1] : r;
    R.first = { l: f.left, t: f.top, r: f.right, b: f.bottom }; R.last = { l: z.left, t: z.top, r: z.right, b: z.bottom }; R.lines = lines || []; return R; }
  function at(k, A, w, h, g) { var cx = (A.l + A.r) / 2, cy = (A.t + A.b) / 2, F = A.first, Z = A.last;
    switch (k) {
      case 'before': return [F.l - w - g, F.t + (F.b - F.t - h) / 2];
      case 'after': case 'end': return [Z.r + g, Z.t + (Z.b - Z.t - h) / 2];
      case 'above': return [cx - w / 2, A.t - h - g];
      case 'below': return [cx - w / 2, A.b + g];
      case 'start': return [F.l - w * .3, F.t - h - 2];
      case 'below-end': return [Z.r - w, Z.b + g];
      case 'above-start': return [F.l, A.t - h - g];
      default: return [cx - w / 2, cy - h / 2];
    } }
  /* what a sticker must never sit on: buttons, links and the fixed chrome (HUD, menu, Next/Skip, prompts) */
  var AVOID = 'button,a[href],[role=button],input,textarea,select,#jj-next,#jj-sc-hud,.nav,.menu-wrap,#jjms-nav,#jj-space-cta,#jj-spacebar,#jj-caption,.next-section-button,.w-webflow-badge';
  function blockers(lay, own) { var vw = innerWidth, vh = innerHeight, out = [];
    [].forEach.call(document.querySelectorAll(AVOID), function (e) { if (lay.contains(e) || e.closest('.jjtd') || (own && own.some(function (x) { return e.contains(x); }))) return; var r = e.getBoundingClientRect();
      if (r.width < 2 || r.height < 2 || r.right < 0 || r.bottom < 0 || r.left > vw || r.top > vh || r.width * r.height > vw * vh * .4) return;
      var cs = getComputedStyle(e); if (cs.visibility === 'hidden' || +cs.opacity < .05 || cs.pointerEvents === 'none' && !/next|hud|nav|menu|space|caption/i.test(e.id + ' ' + e.className)) return;
      out.push({ left: r.left, top: r.top, right: r.right, bottom: r.bottom, who: e.tagName.toLowerCase() + (e.id ? '#' + e.id : '') + (typeof e.className === 'string' && e.className ? '.' + e.className.trim().split(/\s+/)[0] : '') }); });
    return out; }
  function hit(a, b, m) { return a[0] < b.right + m && a[0] + a[2] > b.left - m && a[1] < b.bottom + m && a[1] + a[3] > b.top - m; }

  function spot(o) {
    if (!o || !o.id || OFF) return null;
    if (RESET) forget(o.id);
    if (get()[o.id] || document.querySelector('.jjtd[data-id="' + o.id + '"]')) return null;
    var host = $(o.host); if (!host) return null;
    css();
    var lay = document.createElement('div'); lay.className = 'jjtd'; lay.setAttribute('data-id', o.id); lay.style.zIndex = o.z == null ? 5 : o.z;
    var html = o.pieces.map(function (p, i) { return '<button type="button" class="pc ' + (p.cls || '') + '" data-i="' + i + '" data-cursor="hover" aria-label="Clean up the leftover code" style="rotate:' + (p.rot || 0) + 'deg">' + p.html + '</button>'; }).join('');
    if (o.note !== false) html += '<span class="note"><svg viewBox="0 0 50 40" aria-hidden="true"><path d="M47 6C33 2 15 8 9 28"/><path d="M4 20l5 9 8-6"/></svg>' + (o.note || 'Clean me!') + '</span>';
    html += '<span class="cl"><svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="6" cy="12" r="4" fill="#bfe9ff"/><circle cx="13" cy="7" r="3" fill="#e9d4ff"/><circle cx="14" cy="14" r="2.2" fill="#fff"/></svg>Clean</span>';
    lay.innerHTML = html; host.appendChild(lay);
    var pcs = [].slice.call(lay.querySelectorAll('.pc')), note = lay.querySelector('.note'), cl = lay.querySelector('.cl');
    var api = { id: o.id, el: lay, on: false, why: '', clean: clean, remove: bye, pieces: pcs }; spots.push(api);

    function place() {   /* returns false when it cannot sit anywhere without covering something (it then stays hidden) */
      var A = box(o); if (!A) { api.why = 'no anchor'; return false; }
      var L = lay.getBoundingClientRect(), B = o.bounds ? o.bounds() : { left: 0, top: 0, right: innerWidth, bottom: innerHeight }, m = 8;
      var anc = $(o.anchor); var bl = blockers(lay, anc && anc.getBoundingClientRect ? [anc] : null), done = [], txt = A.lines.concat([].filter.call(document.querySelectorAll('.jjtd.on .pc:not(.gone)'), function (e) { return !lay.contains(e); }).map(function (e) { return e.getBoundingClientRect(); })).concat(o.avoid ? [].map.call(host.querySelectorAll(o.avoid), function (e) { return e.getBoundingClientRect(); }) : []);   /* txt: the words themselves (and other spots' stickers) are never covered either */
      for (var i = 0; i < pcs.length; i++) { var pe = pcs[i], p = o.pieces[i]; if (pe.classList.contains('gone')) continue;
        var w = pe.offsetWidth, h = pe.offsetHeight, ks = [].concat(p.at || 'center'), ok = null, why = [], g = p.gap == null ? 10 : p.gap;
        for (var k = 0; k < ks.length && !ok; k++) { var xy = at(ks[k], A, w, h, g), r = [xy[0] + (p.dx || 0), xy[1] + (p.dy || 0), w, h];
          var no = (r[0] < B.left + m || r[1] < B.top + m || r[0] + w > B.right - m || r[1] + h > B.bottom - m) ? 'edge' : bl.filter(function (b) { return hit(r, b, 6); }).map(function (b) { return b.who; })[0] || (txt.some(function (b) { return hit(r, b, 2); }) ? 'words' : done.some(function (d) { return hit(r, { left: d[0], top: d[1], right: d[0] + d[2], bottom: d[1] + d[3] }, 4); }) ? 'itself' : '');
          if (no) { why.push(ks[k] + ':' + no); continue; }
          ok = r; }
        if (!ok) { api.why = 'piece ' + i + ' has no room (' + why.join(', ') + ')'; return false; }
        done.push(ok); pe.style.left = (ok[0] - L.left) + 'px'; pe.style.top = (ok[1] - L.top) + 'px'; }
      if (note && done.length) { var z = done[done.length - 1], nw = note.offsetWidth, nh = note.offsetHeight, nl = z[0] + z[2] * .25, nt = z[1] - nh - 8, dn = false;
        if (nt < B.top + m || bl.concat(txt).some(function (b) { return hit([nl, nt, nw, nh], b, 4); })) { nt = z[1] + z[3] + 8; dn = true; }
        if (nl + nw > B.right - m) nl = B.right - m - nw; if (nl < B.left + m) nl = B.left + m;
        var nr = [nl, nt, nw, nh]; note.style.display = (nt + nh > B.bottom - m || done.some(function (d) { return hit(nr, { left: d[0], top: d[1], right: d[0] + d[2], bottom: d[1] + d[3] }, 0); }) || bl.concat(txt).some(function (b) { return hit(nr, b, 4); })) ? 'none' : '';
        note.classList.toggle('dn', dn); note.style.left = (nl - L.left) + 'px'; note.style.top = (nt - L.top) + 'px'; }
      api.why = ''; return true; }

    /* show only when the area is on screen and the page is settled; checked again (1 s, 2 s, 4 s) while it waits, never while it is away */
    var vis = false, tShow = 0, wait = 1000, io = null;
    function hide() { clearTimeout(tShow); if (lay.classList.contains('busy')) return; lay.classList.remove('on', 'hov'); api.on = false; }
    function tryShow() { clearTimeout(tShow); if (!vis || lay.classList.contains('busy')) return;
      if ((o.ready && !o.ready()) || !place()) { tShow = setTimeout(tryShow, wait); wait = Math.min(wait * 2, 4000); return; }
      wait = 1000; lay.classList.add('on'); api.on = true; }
    var watch = $(o.watch) || ($(o.anchor) && $(o.anchor).getBoundingClientRect ? $(o.anchor) : host);
    if ('IntersectionObserver' in window) { io = new IntersectionObserver(function (es) { var e = es[es.length - 1]; vis = e.isIntersecting && e.intersectionRatio >= (o.ratio || .6) - .01;
        if (vis) { clearTimeout(tShow); tShow = setTimeout(tryShow, o.delay == null ? 900 : o.delay); } else hide(); }, { threshold: [0, .3, .6, .9, 1] }); io.observe(watch); }
    else { vis = true; tShow = setTimeout(tryShow, 1500); }
    var rz = 0; function onResize() { clearTimeout(rz); rz = setTimeout(function () { if (api.on && !lay.classList.contains('busy') && !place()) hide(); }, 250); }
    window.addEventListener('resize', onResize);

    pcs.forEach(function (t) {
      t.addEventListener('pointerenter', crewLoad); t.addEventListener('pointerdown', crewLoad); t.addEventListener('focus', crewLoad);
      t.addEventListener('pointerenter', function () { var L = lay.getBoundingClientRect(), tr = t.getBoundingClientRect(), cw = cl.offsetWidth, ch = cl.offsetHeight, x = tr.right + 8, y = tr.top + (tr.height - ch) / 2;   /* the Clean pill beside the sticker (above it if the screen ends) */
        if (x + cw > innerWidth - 8) { x = tr.left + tr.width / 2 - cw / 2; y = tr.top - ch - 6; } cl.style.left = (x - L.left) + 'px'; cl.style.top = (y - L.top) + 'px'; lay.classList.add('hov'); });
      t.addEventListener('pointerleave', function () { lay.classList.remove('hov'); });
      t.addEventListener('click', function (e) { e.preventDefault(); e.stopPropagation(); clean(); });
    });

    function bye() { clearTimeout(tShow); clearTimeout(rz); if (io) io.disconnect(); window.removeEventListener('resize', onResize); lay.remove(); api.on = false; var i = spots.indexOf(api); if (i > -1) spots.splice(i, 1); }
    function clean() {
      if (lay.classList.contains('busy')) return; lay.classList.add('busy'); lay.classList.remove('hov'); mark(o.id); crewLoad();
      var live = pcs.filter(function (t) { return !t.classList.contains('gone'); }), reduce = false; try { reduce = matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) {}
      if (reduce || !lay.animate) { live.forEach(function (t) { t.style.transition = 'opacity .5s ease'; t.style.opacity = '0'; }); setTimeout(bye, 600); return; }
      var L = lay.getBoundingClientRect(), fx = window.jjFx, rs = live.map(function (t) { return t.getBoundingClientRect(); });
      var team = ['mop', 'bucket', 'dusty'].sort(function () { return Math.random() - .5; }).slice(0, live.length > 1 && Math.random() < .5 ? 2 : 1);
      var mk = function (k) { var d = document.createElement('div'); d.className = 'crew ' + k; d.innerHTML = '<img class="bd" alt="" src="' + CREW(k, 'run') + '" style="transform:scaleX(-1)"><i class="emo"></i>'; lay.appendChild(d); return d; };
      var pose = function (d, k, p, flip) { var im = d.querySelector('.bd'); im.src = CREW(k, p); im.style.transform = flip ? 'scaleX(-1)' : ''; };
      var crew = team.map(mk), W = crew[0].offsetWidth, Hh = W * 1.1, offR = innerWidth - L.left + 40;
      var spotAt = function (r, side) { var x = side < 0 ? r.left - W * .55 : side > 0 ? r.right - W * .45 : r.left + r.width / 2 - W / 2; return [x - L.left, r.top - L.top + r.height / 2 - Hh * .62]; };
      var go = function (el, from, to, ms, delay) { el.style.transform = 'translate(' + to[0] + 'px,' + to[1] + 'px)';
        el.animate([{ transform: 'translate(' + from[0] + 'px,' + from[1] + 'px)' }, { transform: 'translate(' + to[0] + 'px,' + to[1] + 'px)' }], { duration: ms, delay: delay || 0, easing: 'cubic-bezier(.3,.8,.35,1)', fill: 'backwards' });
        el.animate([{ translate: '0 0' }, { translate: '0 -6px' }, { translate: '0 0' }], { duration: 170, iterations: Math.max(2, Math.round(ms / 170)), delay: delay || 0 }); };
      var drops = function (x, y, sweep) { if (fx && fx.drops) fx.drops(x, y, sweep ? { n: 5, c: ['#b9a98f', '#d9ccb4'], dir: Math.PI * .1, spread: 1.4, sp: 60, z: 2, gr: 300, life: 600 } : { n: 7, c: ['#ffffff', '#bfe9ff', '#e9d4ff'], dir: -Math.PI / 2, spread: 2, sp: 70, z: 3.4, gr: -60, life: 1000 }); };
      var foam = function (t, r, sweep, ms) { t.classList.add('gone');
        t.animate(sweep ? [{ opacity: 1, transform: 'translate(0,0) rotate(0)' }, { opacity: 0, transform: 'translate(26px,22px) rotate(18deg) scale(.4)' }] : [{ opacity: 1, transform: 'scale(1)', filter: 'blur(0)' }, { opacity: 0, transform: 'scale(.8)', filter: 'blur(3px)' }], { duration: ms || 750, easing: 'ease-in', fill: 'forwards' });
        drops(r.left + r.width / 2, r.top + r.height / 2, sweep); };
      var work = function (d, k, n) { pose(d, k, 'work'); d.querySelector('.bd').animate([{ rotate: '0deg' }, { rotate: '-6deg' }, { rotate: '5deg' }, { rotate: '0deg' }], { duration: 280, iterations: n || 2 }); };
      var EMO = { '!': '<b>!</b>', '?': '<b>?</b>', 'x': '<svg viewBox="0 0 40 40"><path d="M15 5c0 6-4 10-10 10M25 5c0 6 4 10 10 10M15 35c0-6-4-10-10-10M25 35c0-6 4-10 10-10"/></svg>' };
      var react = function (d, k, i) { var e = ['!', '?', 'x'][Math.floor(Math.random() * 3)], em = d.querySelector('.emo'); em.innerHTML = EMO[e];
        pose(d, k, e === 'x' ? 'blame' : e === '?' ? 'idle' : 'bow', e === '?' && i % 2 === 1);
        em.animate([{ opacity: 0, transform: 'translate(-50%,6px) scale(.3)' }, { opacity: 1, transform: 'translate(-50%,-4px) scale(1.2)', offset: .45 }, { opacity: 1, transform: 'translate(-50%,0) scale(1)' }], { duration: 380, delay: i * 120, easing: 'cubic-bezier(.3,1.6,.5,1)', fill: 'both' }); };
      var T;   /* when they leave */
      if (live.length === 1) {   /* one sticker, one of the crew, about two seconds */
        var r = rs[0], wide = r.width > W * 2.4, sweep = Math.random() < .5, A = spotAt(r, wide ? 1 : 0), Bp = spotAt(r, -1);
        go(crew[0], [offR, A[1] + 8], A, 560);
        setTimeout(function () { work(crew[0], team[0], wide ? 1 : 2); if (!wide) foam(live[0], r, sweep); }, 600);
        if (wide) {   /* a long line: scrub along it, right to left, the words foaming away behind */
          setTimeout(function () { pose(crew[0], team[0], 'work', true); go(crew[0], A, Bp, 620); foam(live[0], r, false, 800);
            [0, 1, 2].forEach(function (j) { setTimeout(function () { drops(r.right - r.width * (.2 + .3 * j), r.top + r.height / 2, false); }, 160 + j * 190); }); }, 880); }
        setTimeout(function () { react(crew[0], team[0], 0); }, wide ? 1560 : 1340);
        T = wide ? 2150 : 1900;
      } else if (crew.length === 2) {   /* two stickers, two of the crew, at the same time */
        var P = rs.map(function (r, i) { return spotAt(r, i ? 1 : -1); });
        go(crew[0], [offR, P[0][1] + 10], P[0], 650); go(crew[1], [offR + 60, P[1][1]], P[1], 700, 80);
        setTimeout(function () { work(crew[0], team[0], 3); work(crew[1], team[1], 3); foam(live[0], rs[0], false); foam(live[1], rs[1], true); }, 760);
        setTimeout(function () { react(crew[0], team[0], 0); react(crew[1], team[1], 1); }, 1700);
        T = 2650;
      } else {   /* two or more stickers, one of the crew: the right-most first, then along to the next */
        var ord = rs.map(function (r, i) { return i; }).sort(function (a, b) { return rs[b].left - rs[a].left; }), t = 640, prev = null;
        ord.forEach(function (ix, n) { var to = spotAt(rs[ix], n ? -1 : 1);
          if (!n) go(crew[0], [offR, to[1]], to, 600); else (function (fr, to2, at2) { setTimeout(function () { pose(crew[0], team[0], 'run', true); go(crew[0], fr, to2, 420); }, at2); })(prev, to, t - 450);
          (function (ix2, at3) { setTimeout(function () { work(crew[0], team[0], 2); foam(live[ix2], rs[ix2], n % 2 === 0); }, at3); })(ix, t);
          prev = to; t += 1060; });
        setTimeout(function () { react(crew[0], team[0], 0); }, t - 400);
        T = t + 200;
      }
      setTimeout(function () {   /* and off they run, right */
        crew.forEach(function (d, i) { pose(d, team[i], 'run'); var em = d.querySelector('.emo'); em.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 200, fill: 'forwards' });
          var m = /translate\(([-\d.]+)px,\s*([-\d.]+)px\)/.exec(d.style.transform) || [0, 0, 0];
          d.animate([{ transform: d.style.transform }, { transform: 'translate(' + offR + 'px,' + m[2] + 'px)' }], { duration: 650, delay: i * 80, easing: 'cubic-bezier(.5,0,.8,.4)', fill: 'forwards' }); });
        if (fx && fx.sparkle) { var u = rs.reduce(function (a, r) { return { l: Math.min(a.l, r.left), r: Math.max(a.r, r.right), t: Math.min(a.t, r.top) }; }, { l: 1e9, r: -1e9, t: 1e9 }); fx.sparkle((u.l + u.r) / 2, u.t, true); }
        setTimeout(bye, 900);
      }, T);
    }
    return api;
  }

  /* ---------------------------------------------------------------- the spots */
  var cls = function (c) { return H.classList.contains(c); };
  function tag(n, close) { return '<b>&lt;' + (close ? '/' : '') + '</b>' + n + '<b>&gt;</b>'; }
  function tries(fn, ms) { var i = 0; (function t() { if (fn() || i >= ms.length) return; setTimeout(t, ms[i++]); })(); }

  /* HOMEPAGE: a stray </div> under the last line of the journey ('I did it my way!'), riding on its panel */
  function home() {
    var line = document.querySelector('.horizontal-scroll-content_wrapper .text-align-wrapper.right.sixth'); if (!line) return false;
    var panel = line.closest('.horizontal-scroll-content_wrapper');
    spot({ id: 'myway', host: panel, anchor: line, text: true, z: 4, ratio: .9, delay: 1100,
      pieces: [{ html: tag('div', true), at: ['below-end', 'below'], gap: 14, dx: -10, rot: 4 }],
      ready: function () { return /did it my way!\s*$/i.test(line.textContent.trim()) && !document.querySelector('#jj-next.on') && !cls('jj-scroll-locked'); } });
    return true; }

  /* MY STORY: '[object Object]' as the missing subtitle of 'In my spare time I'm still travelling when I can...' (the passport map), and
     '// TODO: finish this era' under the Figma canvas slide's words. Found by their words and the canvas, not by slide number. */
  var msDone = false;
  function mystory() {
    if (msDone) return true;
    var caps = [].slice.call(document.querySelectorAll('#jjms [id^="jjms-step-"] .cap')), trav = caps.filter(function (c) { return /still travelling/i.test(c.textContent); })[0], fg = document.querySelector('#jjms .fgm');
    var s8 = fg && fg.closest('[id^="jjms-step-"]'), sub8 = s8 && s8.querySelector('.sub'); if (!trav || !sub8) return false;
    msDone = true;
    var settled = function () { var st = document.getElementById('jjst'); return !(window.jjTale && window.jjTale.active) && !(window.jjMyStory && window.jjMyStory.dormant) && !(st && st.offsetParent !== null && +getComputedStyle(st).opacity > .05) && !cls('jjms-lb') && !cls('jjms-quiz') && !cls('jjms-suck') && !document.getElementById('jjld'); };
    spot({ id: 'ms-object', host: trav.closest('[id^="jjms-step-"]'), anchor: trav, text: true, z: 5, delay: 1200, avoid: '.cap',
      pieces: [{ html: '<b>[</b>object <i>Object</i><b>]</b>', cls: 'ob', at: ['below', 'below-end'], gap: 6, rot: -2 }], ready: settled });
    spot({ id: 'ms-todo', host: s8, anchor: sub8, text: true, z: 5, delay: 1400, avoid: '.cap,.sub,.fgm-sticky,.fgm-bar,.fgm-btn',
      pieces: [{ html: '<b>//</b> TODO: finish this era', cls: 'cm', at: ['below', 'below-end', 'above-start'], gap: 12, rot: -2 }], ready: settled });
    return true; }

  /* CONTACT: 'Lorem ipsum dolor sit amet' left where the heading was (the middle of the orbit), and an empty <h1> ... </h1> round it */
  function contact() {
    var cw = document.getElementById('jj-contacts'), intro = document.getElementById('jj-intro'); if (!cw || !intro) return false;
    var mid = function () { var r = cw.getBoundingClientRect(), x = r.left + r.width * .48, y = r.top + r.height * .43; return { left: x - 1, right: x + 1, top: y - 1, bottom: y + 1, width: 2, height: 2 }; };
    var seen = function () { try { return localStorage.getItem('jjContactSeen') === '1'; } catch (e) { return true; } };   /* contact.js marks the intro seen once it has played out (r14) */
    var settled = function () { return cw.classList.contains('on') && seen() && !cls('jj-credits-on'); };
    var lorem = spot({ id: 'ct-lorem', host: intro, anchor: mid, watch: intro, z: 6, delay: 1500, note: false,
      pieces: [{ html: 'Lorem ipsum dolor sit amet', cls: 'ph', at: 'center', rot: -2 }], ready: settled });
    var wid = 0, hgt = 0;   /* the h1 tags wrap the lorem line (or the gap where it was) */
    var round = function () { var m = mid(), x = (m.left + m.right) / 2, y = (m.top + m.bottom) / 2, lp = lorem && lorem.pieces[0];
      if (lp && lp.isConnected && !lp.classList.contains('gone') && lorem.on) { var r = lp.getBoundingClientRect(); wid = r.width; hgt = r.height; return { left: r.left, right: r.right, top: r.top, bottom: r.bottom, width: r.width, height: r.height }; }
      if (!wid) { var t = document.createElement('div'); t.className = 'jjtd on'; t.style.cssText = 'position:fixed;visibility:hidden;opacity:0'; t.innerHTML = '<span class="pc ph" style="rotate:-2deg">Lorem ipsum dolor sit amet</span>'; document.body.appendChild(t); var q = t.firstChild.getBoundingClientRect(); wid = q.width; hgt = q.height; t.remove(); }
      return { left: x - wid / 2, right: x + wid / 2, top: y - hgt / 2, bottom: y + hgt / 2, width: wid, height: hgt }; };
    spot({ id: 'ct-h1', host: intro, anchor: round, watch: intro, z: 6, delay: 1900,
      pieces: [{ html: tag('h1'), at: ['before', 'above'], gap: 6, rot: -5 }, { html: tag('h1', true), at: ['after', 'below'], gap: 6, rot: 4 }],
      ready: function () { return settled() && (!lorem || !lorem.el.isConnected || lorem.on); } });   /* the line first, then its tags */
    return true; }

  window.jjTidy = { spot: spot, tag: tag, spots: spots, load: crewLoad, reset: function () { try { localStorage.removeItem(KEY); } catch (e) {} } };

  function boot() { if (OFF) return; var p = location.pathname.replace(/\/+$/, '') || '/';
    if (p === '/' || p === '/journey') tries(home, [800, 2000, 4000, 8000, 16000]);
    else if (/^\/(storytime|my-story)/.test(p)) { tries(mystory, [1500, 3000, 6000, 12000, 24000]); ['jj:mystory-ready', 'jj:mystory-lift'].forEach(function (n) { window.addEventListener(n, function () { setTimeout(mystory, 800); }); }); }
    else if (/^\/contact/.test(p)) tries(contact, [1000, 2000, 4000, 8000]);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
