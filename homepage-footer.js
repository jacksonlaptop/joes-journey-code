/* BUILD h-1007c (2026-10-07) · the Rive sleeper: each Webflow Rive canvas is paused while it cannot be seen and woken one panel ahead of arriving; c: the waves sleep while they are parked below the screen (landing, Big Bang). See the last block of this file. `/?rivesleep=0` turns it off. */
window.JJ_HOME_BUILD = 'h-1202d';   // h-1202d: the four scroll backgrounds, Mars and the Big Bang no longer load Rive during the landing (rv-scenes / the planets draw them; the Big Bang starts when Click to begin shows) · h-1202c: finished dust animations let go · h-1202b   // h-1202b (lag audit, 2 Dec): the panel texts' reveal / dust / re-form run from ONE check on cached positions (no per-text ScrollTriggers, no per-frame box reads); the matrix rain stamps glyphs from a sheet ·   // h-1202a (Joe, 2 Dec: Home = Intro + Big Bang & Journey): / is the intro, /journey the Big Bang and the scroll. Both pages run this file. Click to begin on / plays straight on (no reload, so the sound is allowed) and the address becomes /journey; Back from there returns to the intro. /journey opened directly shows Click to begin at once; every picker address is /journey?choose=...
window.JJ_JOURNEY = (function () { try { if (!/\/journey\/?$/.test(location.pathname) && /[?&]choose=/.test(location.search)) history.replaceState(history.state, '', '/journey' + location.search + location.hash); } catch (e) {} return /\/journey\/?$/.test(location.pathname); })();

/* h-1202d (lag audit, 2 Dec: eight Rive files all loading and starting during the landing title): Webflow's Rive plugin starts every [data-animation-type="rive"]
   when the page is ready; this file runs before that. The four scroll backgrounds (waves, roads, code rain, rocket: drawn by rv-scenes.js since October) and Mars
   (drawn by the planets code) never need Rive, and the Big Bang is not needed until Click to begin. Their mark is taken off so Webflow leaves them alone:
   jjRiveLater(el) starts one exactly as Webflow would (same settings), used for the Big Bang once Click to begin shows (or on the press), and as the fallback
   for a background if rv-scenes cannot show it. /?rive=1 keeps every Rive, as before. */
(function () {
  if (/[?&]rive=1\b/.test(location.search)) return;
  var RX = /waves|roads|code-|rocke|mars-|bigbang/i;
  var els = document.querySelectorAll('[data-animation-type="rive"]');
  for (var i = 0; i < els.length; i++) { var u = els[i].getAttribute('data-rive-url') || ''; if (RX.test(u)) { els[i].removeAttribute('data-animation-type'); els[i].setAttribute('data-jj-rive-later', '1'); } }
  window.jjRiveLater = function (e) {
    if (!e || !e.hasAttribute('data-jj-rive-later') || e._jjRiveStarted) return; e._jjRiveStarted = true;
    var g = function (k) { return e.getAttribute('data-rive-' + k); };
    try { var P = window.Webflow && Webflow.require && Webflow.require('rive'); if (!P || !P.createInstance) { e._jjRiveStarted = false; return; }
      e.setAttribute('data-animation-type', 'rive');
      P.createInstance({ container: e, src: g('url'), stateMachine: g('state-machine') || undefined, artboard: g('artboard') || undefined, autoBind: true, fit: g('fit') || undefined, alignment: g('alignment') || undefined,
        autoplay: g('autoplay') === 'true', isTouchScrollEnabled: g('is-touch-scroll-enabled') === 'true', automaticallyHandleEvents: g('automatically-handle-events') === 'true' });
    } catch (x) { e._jjRiveStarted = false; }
  };
  window.jjBigBangRive = function () { var b = document.querySelector('.big-bang-animation[data-jj-rive-later]'); if (b) window.jjRiveLater(b); };
})();//   // h-1201c: Back from Storytime or a case study lands on the instant /?choose= picker; Back steps through the picker and Work view instead of leaving the site; no Skip pill on /?choose= · h-1201a: the crew: one or two of them, ~3 s, no speech, a ! ? or anger mark pops instead · h-1128k: a skip fades out Webflow\'s black Big Bang panel (.big-bang-sequence), its dark gradient (.radial-blur) and the 3D section; they hid the swirl until ~28 s · h-1128j: after a skip the waves scene\'s black intro is hidden until its own clock ends, so the swirl shows at once · h-1128i: the end of the scroll shows a What next prompt instead of dropping you into the chooser; Back to the story on the chooser; Back from Storytime or a case study returns to the chooser · h-1128h: a skip shows the swirl at once (the intro\'s three.js scene drew black over it until ~34 s); the landing after a Back is no longer black; the <title> tags come sooner · h-1128g: a skip also hides Webflow\'s own Big Bang animation (its white flash kept playing) · h-1128f: the cleaning crew drawn by ChatGPT (15 poses: run, work, bow, blame, idle) · h-1128e: the chooser wizard is capped by width on squarer screens, and Take your pick! starts past him · h-1128d: the Big Bang always ends when the page unlocks (no late white flash after a pause) · h-1128c: the cleaning crew (leftover <title> tags round Hey, I\'m Joe.; hover Clean, click: Mop, Bucket and Dusty scrub them away, bow and run) · h-1128b: the intro's three.js scene is taken out once you scroll (it kept drawing unseen; +6 fps on a weak laptop) · h-1128a: the progress bar is liquid and glossy like Storytime's (bead, splashes) and its loop sleeps between scrolls · h-1127d: the letters' dust and re-forming as Web Animations (no per-letter GSAP reads) · h-1127c: h-1127c: the skip pill counts down, and the landing has one too (Click to begin straight up) · h-1127b: h-1127b: Skip intro (the Big Bang and the speech) · h-1127a: h-1127a: the floating letters on the right half (a 1 to 2 px drift) are left still (lag audit) · h-1107a: the four picture levels (Ultra lite, Lite, Medium, Full power) and the free wins: see 'h-1107a' notes
window.jjQL = window.jjQL || function () { var Q = window.jjQuality; return Q ? Q.level : ((window.jjLite && window.jjLite.on) ? 1 : 3); };   /* the site's picture level, 0 Ultra lite .. 3 Full power (site-footer f-1107a) */

/* jjClipSrc(base[, query]): ONE <source> per clip, the format this browser should use (Safari: the HEVC-alpha .mov; everyone else: the VP9-alpha .webm), so nothing downloads or probes the other */
if (!window.jjClipSrc) window.jjClipSrc = (function () { var hevc = null; return function (b, q) { if (hevc === null) { try { hevc = !window.chrome && !!document.createElement('video').canPlayType('video/mp4; codecs="hvc1"'); } catch (e) { hevc = false; } } q = q || ''; return hevc ? '<source src="' + b + '.mov' + q + '" type=\'video/mp4; codecs="hvc1"\'>' : '<source src="' + b + '.webm' + q + '" type="video/webm">'; }; })();
(function () {
  var ASSET_STAR   = 'https://cdn.prod.website-files.com/69c2e676c74b81c8dcbd3651/6a0d67bb5517ed8efe956552_Star%2016.svg';
  var ASSET_MOON   = 'https://cdn.prod.website-files.com/69c2e676c74b81c8dcbd3651/6a0d67bbb86603f359ae1311_289a8c92ed8a9b7dd3efdae788f3d0ae_Moon.svg';
  var ASSET_GALAXY = 'https://cdn.prod.website-files.com/69c2e676c74b81c8dcbd3651/6a0d67bbf7e371947907a091_Galaxy%2010.svg';

  var SPRITE_TR = 'https://cdn.prod.website-files.com/69c2e676c74b81c8dcbd3651/6a0d815469fc93c75834b57d_Spright%20top%20right.svg';
  var SPRITE_TL = 'https://cdn.prod.website-files.com/69c2e676c74b81c8dcbd3651/6a0d8154cab30401d9e344dd_Sprite%20top%20left.svg';
  var SPRITE_TM = 'https://cdn.prod.website-files.com/69c2e676c74b81c8dcbd3651/6a0d8154e295fd12e49f8f0e_Sprite%20top%20middle.svg';
  var SPRITE_BR = 'https://cdn.prod.website-files.com/69c2e676c74b81c8dcbd3651/6a0d81545b3a4debe2e04d43_Sprite%20bottom%20right.svg';
  var SPRITE_BL = 'https://cdn.prod.website-files.com/69c2e676c74b81c8dcbd3651/6a0d815428068a6a58035973_Sprite%20bottom%20left.svg';
  var SPRITE_BM = 'https://cdn.prod.website-files.com/69c2e676c74b81c8dcbd3651/6a0d8154f8c9d157143146cf_Sprite%20bottom%20middle.svg';

  var SITTING_ALIEN_SAD   = 'https://cdn.prod.website-files.com/69c2e676c74b81c8dcbd3651/6a1020606c5b65a83f63a171_sassy%20boy%201.svg';
  var SITTING_ALIEN_HAPPY = 'https://cdn.prod.website-files.com/69c2e676c74b81c8dcbd3651/6a102060d6130fe4145e128e_happy%20boy.svg';
  /* the Seedance alien clips (keyed, repo root): the five peeking aliens play their full clip once when they peer in; the sitting alien has four states */
  var ABASE = window.JJ_SCORE_BASE || 'https://rawcdn.githack.com/jacksonlaptop/joes-journey-code/50efbb480da54f2a61e9dc5dcf2444adfd5598e2/';
  var PEEK = { TL: 'alien-peek-tl', TM: 'alien-peek-tm', BR: 'alien-peek-br', BL: 'alien-peek-bl', BM: 'alien-peek-bm' };   // TR has no clip yet — it keeps the SVG
  function clipVideo(name, loop) {
    var v = document.createElement('video'); v.muted = true; v.loop = !!loop; v.playsInline = true; v.preload = 'auto'; v.setAttribute('muted', ''); v.setAttribute('playsinline', '');
    v.poster = ABASE + name + '-poster.webp';
    v.innerHTML = '' + jjClipSrc(ABASE + name) + '';
    v.addEventListener('playing', function () { v.removeAttribute('poster'); }, { once: true });   // no poster flash when a loop wraps
    return v;
  }
  function mkPeek(cfg, loop) { if (!cfg.clip) { var im = document.createElement('img'); im.src = cfg.src; return im; } return clipVideo(cfg.clip, loop); }
  function playFrom0(v) { if (v.tagName !== 'VIDEO') return; try { v.currentTime = 0; } catch (e) {} var p = v.play(); if (p && p.catch) p.catch(function () {}); }
  /* One gate for every peeking alien on the page (landing, the horizontal-scroll one, the Big Bang pair):
     only ONE out at a time now (Joe, 11 Sep: the companions and flying Joe fill the screen enough) — the Big Bang's
     "gazed back upon us?" trio is the one allowed exception. Never two arriving, or two leaving, at the same moment.
     `out` counts an alien from the moment it starts in until it has fully slid away. */
  var PK = { out: 0, lastIn: -1e9, lastOut: -1e9, MAX: 1, GAP: 1100 };
  function pkCanEnter() { return PK.out < PK.MAX && performance.now() - PK.lastIn >= PK.GAP; }
  function pkEnter() { PK.out++; PK.lastIn = performance.now(); }
  function pkExitWait() { return Math.max(0, PK.GAP - (performance.now() - PK.lastOut)); }   // hold a leaver until the last exit is a beat behind it
  function pkLeft() { PK.lastOut = performance.now(); }
  function pkGone() { PK.out = Math.max(0, PK.out - 1); }
  function peekHold(el, fallbackMs, cb) {                       // a clip peeks for as long as it plays; an image for the given time
    var done = false, fin = function () { if (done) return; done = true; cb(); };
    if (el.tagName === 'VIDEO') { el.addEventListener('ended', fin, { once: true }); setTimeout(fin, 6500); } else setTimeout(fin, fallbackMs);
  }
  var MATRIX_GUY = 'https://cdn.prod.website-files.com/6a19b8f4191d4fbca532591e/6a218a72b3fe2da2dabfa4e5_Matrix.png';

  var LANDING_ALIEN_AT = 3000;
  var LANDING_SPEECH_AT = 6500;
  var SPEECH_POST_TYPE_PAUSE = 1000;
  var SPEECH_POST_REVEAL_PAUSE = 4000;
  var SPEECH_BETWEEN_PARTS = 6000;
  var SPEECH_PART2_HOLD = 4000;
  var POST_CLICK_DELAY = 1000;
  var ALIEN_HIDE_AFTER_CLICK = 4300;   // the send-off clip runs 4.1s and ends on an empty frame
  var STICKY_REVEAL_AT = 25400;
  var NEXT_SCENE_AT = 28400;
  var TYPEWRITER_AT = 28900;
  var UNLOCK_SCROLL_AT = 28900;
  var SPEECH_PART_1 = "It’d be great if you kept the sound on…";
  var SPEECH_PART_2 = "We spent a lot of time on that";
  var SPEECH_PART_3 = "Whenever you’re ready";
  var SPEECH_PART_4 = "Any day now";

  var backWrap  = document.getElementById('jj-bg-back-wrap');
  var frontWrap = document.getElementById('jj-bg-front-wrap');
  var back      = document.getElementById('jj-bg-back');
  var front     = document.getElementById('jj-bg-front');
  if (!backWrap || !frontWrap || !back || !front) return;
  document.body.appendChild(backWrap);

  var BACK_SPEED  = 0.3;
  var FRONT_SPEED = 0.6;
  var ANIM_STARS_SPEED = 0.45;
  var bgEnabled = false;
  var triggered = false;
  var alienShown = false;
  var audioLineSaid = false;   // true once he's delivered the sound-on line (PART_1)
  var alienBaseExpression = 'sad';
  var speechLockedWidth = null;
  var landingTimers = [];
  var speechTypeTimers = [];
  var update = function () {};
  var animStarsWrap = null;
  /* ===== h-1127b · SKIP INTRO (Joe, 27 Nov: 'we do need some skips', 'skip big bang too'): a glass pill while the Big Bang and the wizard's speech play
     (from 2.5 s after the press until the scroll unlocks). Press it (or Escape): black for a moment, the speech fades out, the Big Bang is put at its end,
     the panels, the first lines and the scroll come straight up, and the black lifts. ===== */
  var introSkipRun = null, progressSkip = null, skipPill = null, introEndsAt = 0;
  function introSkipShow() {
    if (skipPill || !introSkipRun) return;
    skipPill = skipPillMake(introEndsAt, introSkip);
  }
  function skipCss() {
    if (!document.getElementById('jj-skip-css')) { var sc = document.createElement('style'); sc.id = 'jj-skip-css';
      sc.textContent = '#jj-skip{position:fixed;left:50%;bottom:max(28px,4vh);z-index:9995;translate:-50% 0;font-family:inherit;font-size:15px;font-weight:700;color:#fff;padding:11px 22px;border-radius:999px;' +
        'background:rgba(0,0,0,.4);-webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px);border:1.5px solid rgba(255,255,255,.5);cursor:pointer;overflow:hidden;isolation:isolate;opacity:0;scale:.7;transition:opacity .45s ease,scale .6s cubic-bezier(.34,1.56,.64,1);}' +
        '#jj-skip.on{opacity:1;scale:1;}#jj-skip::before{content:"";position:absolute;inset:0;z-index:-1;background:rgba(255,255,255,.5);border-radius:inherit;transform:translateX(-101%);transition:transform .35s cubic-bezier(.22,1,.36,1);}' +
        '#jj-skip:hover::before{transform:none;}#jj-skip:active{background:#FF00F5;}#jj-skip.gone{opacity:0;scale:.85;pointer-events:none;}' +
        'html.jj-intro-skipped #jj-subtitle,html.jj-intro-skipped #jj-caption{opacity:0!important;visibility:hidden!important;}' +
        '#jj-skip-black{position:fixed;inset:0;z-index:9994;background:#000;opacity:0;pointer-events:none;transition:opacity .35s ease;}' +
        '#jj-skip{display:inline-flex;align-items:center;gap:10px;}#jj-skip span{position:relative;z-index:1;}#jj-skip .t{min-width:2.4em;padding:2px 8px;border-radius:999px;background:rgba(255,255,255,.16);font-size:13px;font-variant-numeric:tabular-nums;text-align:center;}';
      document.head.appendChild(sc); }
  }
  /* h-1127c (Joe: 'tell the user how long is left of the skip'): the pill counts down to where the skip would take you */
  function skipPillMake(endsAt, onPress) {
    skipCss();
    var b = document.createElement('button'); b.type = 'button'; b.id = 'jj-skip'; b.setAttribute('data-cursor', 'hover'); b.setAttribute('data-jj', 'btn');
    b.innerHTML = '<span>Skip intro</span><span class="t"></span>'; var t = b.querySelector('.t');
    var tick = function () { if (!b.isConnected) return; var left = Math.max(1, Math.ceil((endsAt - Date.now()) / 1000)); t.textContent = left + 's'; setTimeout(tick, 250); };
    document.body.appendChild(b); tick(); requestAnimationFrame(function () { b.classList.add('on'); });
    b.addEventListener('click', function (e) { e.stopPropagation(); onPress(); });
    window.addEventListener('keydown', function esc(e) { if (e.key !== 'Escape') return; window.removeEventListener('keydown', esc); if (b.isConnected && !b.classList.contains('gone')) onPress(); });
    return b;
  }
  function skipPillHide(p) { if (!p) return; p.classList.add('gone'); setTimeout(function () { if (p.parentNode) p.remove(); }, 500); }
  function introSkipHide() { skipPillHide(skipPill); }
  var introSkipped = false;
  function introSkip() {
    if (!introSkipRun || (skipPill && skipPill.classList.contains('gone'))) return; introSkipHide();
    var blk = document.createElement('div'); blk.id = 'jj-skip-black'; document.body.appendChild(blk); void blk.offsetWidth; blk.style.opacity = '1';
    setTimeout(function () {
      try { (window.Howler ? Howler._howls : []).forEach(function (h) { var src = String((h._src && h._src.join ? h._src.join(' ') : h._src) || ''); if (/wizard-speech/i.test(src) && h.playing()) { h.fade(h.volume(), 0, 300); setTimeout(function () { try { h.stop(); } catch (e) {} }, 320); } }); } catch (e) {}
      introSkipped = true; threeDone(); document.documentElement.classList.add('jj-intro-skipped'); setTimeout(function () { document.documentElement.classList.remove('jj-intro-skipped'); }, 34000);   /* the speech's own subtitle cues run out by ~30 s */
      if (window.jjBB && window.jjBB.skip) window.jjBB.skip();
      var spi = document.getElementById('jj-spiral'); if (spi && spi.parentNode) spi.parentNode.removeChild(spi);   /* the wand's gold spiral waits for the flash: it goes too */
      var run = introSkipRun; introSkipRun = null; run();
      setTimeout(function () { blk.style.transition = 'opacity .6s ease'; blk.style.opacity = '0'; setTimeout(function () { if (blk.parentNode) blk.remove(); }, 650); }, 250);
    }, 380);
  }
  var animStarsInner = null;

  var jjUserMuted = false;
  function getOfficialUserVolume() {
    return (window.jjAudio && window.jjAudio.volume != null) ? window.jjAudio.volume : 1.0;
  }
  function applyMasterMute() {
    if (typeof window.Howler === 'undefined') return;
    try {
      Howler.volume(jjUserMuted ? 0 : getOfficialUserVolume());
    } catch (e) {}
  }

  // Back/forward navigation is handled in intro.js (it has the Lenis instance to snap to the top
  // first, so the reload window shows the blue first panel instead of the black end-of-scroll).
  try { history.scrollRestoration = 'manual'; } catch (e) {}

  // Homepage nav + logo: not shown on first load, then fade + drop in after 3s (matches the contact page)
  // Entrance gate: when jj-loader.js is running (see site-footer.js), load-timed
  // sequences wait for its jj:entrance event instead of counting from page load.
  // Decision is deferred to DOMContentLoaded so script order can't race the check.
  function jjWhenEntrance(fn) {
    function decide() {
      if (!window.JJLoader || window.__jjEntranceDone) { fn(); return; }
      document.addEventListener('jj:entrance', function () { fn(); }, { once: true });
    }
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', decide);
    else decide();
  }

  /* The "Next scene" button sits invisible (Webflow's opacity 0) over the bottom-right of the landing long
     before it is needed — still hit-testable, so the cursor lit up over empty space above the sound button
     and a click there would jump a scene. It is dead until the journey actually reveals it. */
  (function () { var st = document.createElement('style');
    st.textContent = '.next-section-button:not(.jj-next-scene-revealing),.next-section-button:not(.jj-next-scene-revealing) *{pointer-events:none!important}';
    (document.head || document.documentElement).appendChild(st); })();

  /* The flyer, built locally (was the Webflow Rive blob, fly-2.riv): Joe's flying head (joe-fly-loop, keyed, loops).
     - horizontal scroll: he sits INSIDE .fly-rive, so every existing show/hide/fade of that element still applies;
       the Rive canvas is hidden and its instance released
     - landing flyover: he takes the SVG's place on #character-path before intro.js starts its motionPath tween */
  /* "Click to begin" fades the landing to black FIRST; only then do the speech, the Big Bang and everything else
     start (the real click is re-dispatched once it is black). The landing's leftovers — the red alien, the peekers,
     the landing flyover — are cleared under the black, and the black lifts as the story begins. The audio context
     is resumed inside the real click so the speech is still allowed to play after the fade. */
  /* "Click to begin" is a spell. The bubble cursor stays the bubble (same shape everywhere): over the button it becomes the
     orb of the wand, with three gold sparks circling it; the press pulses it and a gold spiral leaves it, draws itself
     across the dark where the flash will be born, keeps turning and breathing on the black through "Long, long ago", and
     winds into the point of light just before it bursts on "flash". Registered BEFORE the gate so it sees the press (the gate stops propagation). */
  (function jjWandFlick() {
    var css = document.createElement('style'); css.id = 'jj-wand-style';
    css.textContent = '.custom-cursor .jj-sparks{position:absolute;left:50%;top:50%;width:6px;height:6px;margin:-3px 0 0 -3px;border-radius:50%;opacity:0;transition:opacity .25s ease;pointer-events:none;}' +
      '.custom-cursor.is-wand .jj-sparks{opacity:1;animation:jjSparkOrbit 1.6s linear infinite;}' +
      '.custom-cursor .jj-sparks::before,.custom-cursor .jj-sparks::after,.custom-cursor .jj-sparks{background:#f6dc7a;}' +
      '.custom-cursor .jj-sparks{box-shadow:0 -34px 0 0 #f6dc7a,29px 17px 0 -1px #f6dc7a,-29px 17px 0 -1px #f6dc7a;background:transparent;}' +   /* three sparks on a ring, one element */
      '@keyframes jjSparkOrbit{to{transform:rotate(360deg);}}' +
      '.custom-cursor.is-wand.is-hovering{border-color:rgba(246,220,122,.8)!important;box-shadow:0 0 0 1px rgba(246,220,122,.25),0 0 22px rgba(246,220,122,.25)!important;}' +
      '.custom-cursor.is-cast{transition:transform .32s cubic-bezier(.34,1.56,.64,1)!important;transform:translate(-50%,-50%) scale(1.35)!important;}' +
      '#jj-spiral{position:fixed;inset:0;z-index:9990;pointer-events:none;opacity:0;transform-origin:50% 50%;}' +
      '#jj-spiral.on{opacity:1;transition:opacity .3s ease;}#jj-spiral.gone{opacity:0;transform:scale(.02);transition:opacity .55s ease,transform .6s cubic-bezier(.6,0,1,.5);}' +
      '#jj-spiral svg{position:absolute;inset:0;width:100%;height:100%;overflow:visible;}#jj-spiral .soft{stroke:#f2d36b;stroke-width:13;opacity:.32;filter:blur(3px);}#jj-spiral .line{stroke:#f6dc7a;stroke-width:5.5;}' +
      '#jj-spiral path{fill:none;stroke-linecap:round;stroke-linejoin:round;stroke-dasharray:var(--len);stroke-dashoffset:var(--len);}#jj-spiral.on .lead path{animation:jjSpiralDraw .38s ease-out .05s forwards,jjLeadOut .5s ease 1.9s forwards;}#jj-spiral.on .spin path{animation:jjSpiralDraw 1.5s cubic-bezier(.3,.6,.2,1) .4s forwards;}@keyframes jjSpiralDraw{to{stroke-dashoffset:0;}}@keyframes jjLeadOut{to{opacity:0;}}' +
      '#jj-spiral .spin{transform-box:view-box;transform-origin:var(--cx) var(--cy);}#jj-spiral.on .spin{animation:jjSpiralSpin 16s linear infinite,jjSpiralBreathe 3.4s ease-in-out infinite alternate;}@keyframes jjSpiralSpin{to{rotate:360deg;}}@keyframes jjSpiralBreathe{from{scale:.97;}to{scale:1.05;}}' +
      '#jj-spiral .bead{fill:#fff;opacity:0;}#jj-spiral.on .bead{animation:jjBeadIn .4s ease 1.9s forwards;}@keyframes jjBeadIn{to{opacity:.95;}}' +
            '#jj-spiral .glint{position:absolute;left:50%;top:50%;width:10px;height:10px;margin:-5px 0 0 -5px;border-radius:50%;background:#fff;opacity:0;}#jj-spiral.on .glint{animation:jjGlint 1.6s ease-in-out 1.6s infinite alternate;}@keyframes jjGlint{from{opacity:.35;transform:scale(.7);}to{opacity:.9;transform:scale(1.3);}}';
    document.head.appendChild(css);
    var mx = -100, my = -100, fired = false, cur = null;
    function bubble() { if (!cur || !cur.isConnected) { cur = document.querySelector('.custom-cursor'); if (cur && !cur.querySelector('.jj-sparks')) { var sp = document.createElement('i'); sp.className = 'jj-sparks'; cur.appendChild(sp); } } return cur; }
    window.addEventListener('mousemove', function (e) { mx = e.clientX; my = e.clientY; }, { passive: true });
    function isCta(t) { var c = t && t.closest ? t.closest('.enter-link_wrapper') : null; return c && (c.textContent || '').trim().toLowerCase() === 'click to begin' ? c : null; }
    document.addEventListener('mouseover', function (e) { if (fired) return; if (isCta(e.target)) { var b = bubble(); if (b) b.classList.add('is-wand'); } }, true);
    document.addEventListener('mouseout', function (e) { if (fired) return; if (isCta(e.target) && !isCta(e.relatedTarget)) { var b = bubble(); if (b) b.classList.remove('is-wand'); } }, true);
    function spiral(x0, y0) {
      var box = document.createElement('div'); box.id = 'jj-spiral';
      var vw = window.innerWidth, vh = window.innerHeight, cx = vw / 2, cy = vh * 0.5, R = Math.min(vw, vh) * 0.23, pts = [], turns = 2.6, N = 240;
      for (var i = 0; i <= N; i++) { var t = i / N, ang = -Math.PI * 0.5 + turns * Math.PI * 2 * (1 - t), r = 4 + (R - 4) * (1 - t); pts.push([cx + Math.cos(ang) * r, cy + Math.sin(ang) * r * 0.92]); }   // outside in: the eye of it is where the light is born
      /* the lead-in: from the orb, a curve into the spiral's outer end */
      var p0 = pts[0], qx = (x0 + p0[0]) / 2 + (p0[1] - y0) * 0.35, qy = (y0 + p0[1]) / 2 - (p0[0] - x0) * 0.35;
      var dLead = 'M' + x0.toFixed(1) + ' ' + y0.toFixed(1) + 'Q' + qx.toFixed(1) + ' ' + qy.toFixed(1) + ' ' + p0[0].toFixed(1) + ' ' + p0[1].toFixed(1);
      var dSp = 'M' + pts.map(function (p) { return p[0].toFixed(1) + ' ' + p[1].toFixed(1); }).join('L');
      var lenL = Math.hypot(p0[0] - x0, p0[1] - y0) * 1.15, len = 0; for (var j = 1; j < pts.length; j++) len += Math.hypot(pts[j][0] - pts[j - 1][0], pts[j][1] - pts[j - 1][1]);
      /* the lead-in draws first and fades once the spiral is on; the spiral turns slowly and breathes, two beads run the line (SMIL, so they turn with it) */
      var bead = function (begin) { return '<circle class="bead" r="5"><animateMotion dur="5.5s" begin="' + begin + '" repeatCount="indefinite" path="' + dSp + '"/></circle>'; };
      box.innerHTML = '<svg viewBox="0 0 ' + vw + ' ' + vh + '" preserveAspectRatio="none"><g class="lead"><path class="soft" d="' + dLead + '" style="--len:' + lenL.toFixed(0) + '"/><path class="line" d="' + dLead + '" style="--len:' + lenL.toFixed(0) + '"/></g>' +
        '<g class="spin" style="--cx:' + cx.toFixed(0) + 'px;--cy:' + cy.toFixed(0) + 'px"><path class="soft" d="' + dSp + '" style="--len:' + len.toFixed(0) + '"/><path class="line" d="' + dSp + '" style="--len:' + len.toFixed(0) + '"/>' + bead('1.9s') + bead('4.65s') + '</g></svg><b class="glint"></b>';
      document.body.appendChild(box); void box.offsetWidth; box.classList.add('on');
      return box; }
    window.addEventListener('click', function (e) {
      if (fired) return; var c = isCta(e.target); if (!c) return; fired = true;
      var b = bubble(); if (b) { b.classList.add('is-wand', 'is-cast'); setTimeout(function () { b.classList.remove('is-cast'); }, 340); setTimeout(function () { b.classList.remove('is-wand'); }, 1500); }   // the orb pulses, the spell leaves it
      var x0 = e.clientX || mx, y0 = e.clientY || my, sp = null;
      setTimeout(function () { sp = spiral(x0, y0); }, 120);
      /* it never sits still while it is up (turning, breathing, beads running it); the real click fires at 1400ms, the point of light appears at +6500 and bursts at +2200: it winds into it just before */
      setTimeout(function () { if (sp) sp.classList.add('gone'); }, 1400 + 6500 + 2200 - 650);
      setTimeout(function () { if (sp && sp.parentNode) sp.parentNode.removeChild(sp); }, 1400 + 6500 + 2200 + 400);
    }, true);
  })();

  (function jjBeginGate() {
    var passing = false, done = false;
    window.addEventListener('click', function (e) {
      if (passing || done) return;
      var cta = e.target && e.target.closest ? e.target.closest('.enter-link_wrapper') : null;
      if (!cta || (cta.textContent || '').trim().toLowerCase() !== 'click to begin') return;
      done = true; e.preventDefault(); e.stopPropagation(); e.stopImmediatePropagation();
      try { if (window.Howler && Howler.ctx && Howler.ctx.state !== 'running') Howler.ctx.resume(); } catch (x) {}
      /* the pink press first — you see the button fill before anything else happens */
      cta._jjPink = true;
      if (getComputedStyle(cta).position === 'static') cta.style.setProperty('position', 'relative', 'important');
      cta.style.setProperty('overflow', 'hidden', 'important');
      var pink = document.createElement('div');
      pink.style.cssText = 'position:absolute;left:50%;top:50%;width:300%;height:300%;border-radius:50%;background:#FF00F5;z-index:1;pointer-events:none;transform:translate(-50%,-50%) scale(0);transition:transform .45s cubic-bezier(0.2,0.7,0.3,1);';
      cta.appendChild(pink);
      void pink.offsetWidth; pink.style.transform = 'translate(-50%,-50%) scale(1)';
      var black = document.createElement('div'); black.id = 'jj-begin-black';
      black.style.cssText = 'position:fixed;inset:0;background:#000;opacity:0;z-index:9989;pointer-events:none;transition:opacity .9s ease;';
      document.body.appendChild(black);
      setTimeout(function () { void black.offsetWidth; black.style.opacity = '1'; }, 380);   // the pink lands, then the world goes dark (no rAF — it can stall in a background tab)
      setTimeout(function () {
        passing = true; cta.click(); passing = false;                  // now it all begins, on black
        ['#jj-sitting-alien', '#jj-sitting-alien-lines', '#jj-sitting-alien-speech'].forEach(function (sel) { var el = document.querySelector(sel); if (el) el.style.visibility = 'hidden'; });
        document.querySelectorAll('.jj-alien-sprite, .jj-flyover, .rive').forEach(function (el) { el.style.visibility = 'hidden'; });   // the CTA and the title are gone before the black lifts
        document.querySelectorAll('.enter-link_wrapper').forEach(function (el) { el.style.setProperty('display', 'none', 'important'); });   // no pink pressed state, no fade — just gone
        /* hold the black until the landing has finished clearing itself (its fade-outs run ~1.7s), so nothing of it shows through */
        setTimeout(function () { black.style.transition = 'opacity 1.4s ease'; black.style.opacity = '0'; setTimeout(function () { if (black.parentNode) black.parentNode.removeChild(black); }, 1500); }, 2000);
      }, 1400);
    }, true);
  })();

  (function jjFlyer() {
    /* Joe's flying head replaces the Webflow Rive blob. He is his own element now (not inside .fly-rive), so he is
       NOT shown when "Click to begin" is pressed: he flies in from the left when "Hey, I'm Joe" types in and settles
       just left of that text, in front of it. Click him and he dives down, shrinks and is gone — then comes back in
       from the left like the first time. The landing flyover (the SVG on #character-path) is Joe too. Half size. */
    var st = document.createElement('style');
    st.textContent = '.fly-rive canvas{display:none!important;}' +
      '#jj-flyer{position:fixed;left:0;top:0;z-index:1000;width:clamp(45px,6.25vw,105px);aspect-ratio:442/420;visibility:hidden;opacity:0;pointer-events:none!important;' +
        'transition:transform 1.2s cubic-bezier(.22,1,.36,1),opacity .6s ease;}' +
      '#jj-flyer.on{opacity:1;}' +
      '.jj-flyover{display:block;width:84px;height:auto;}' +
      '.jj-flyover video{display:block;width:100%;height:auto;filter:drop-shadow(0 6px 12px rgba(0,0,0,.35));transform-origin:50% 62%;transition:transform .55s cubic-bezier(.3,0,.3,1);}' +
      '.jj-flyover.lean video{transform:rotate(11deg);}' +   /* happy, and still flying: the clip sits him upright after the logo, so he is tipped back into the flight */
      'html.jj-lite .jj-flyover video{filter:none;}' +
      '#jj-flyer.on.over-text{opacity:.22;}';   /* he steps back while words pass under him, so a line is never hidden behind his head */
    (document.head || document.documentElement).appendChild(st);
    (function () {                                             /* the watcher: any panel line crossing flying Joe fades him down */
      return;   /* h-1107a: #jj-flyer has been an unseen marker since h-1013c, so there is nothing to fade: the 140 ms scan of every letter is off */
      var boxes = [], lastScan = 0;
      setInterval(function () { var f = document.getElementById('jj-flyer'); if (!f || !f.classList.contains('on')) return;
        var now = Date.now(); if (now - lastScan > 1500) { lastScan = now; var set = []; document.querySelectorAll('.jj-panel-char').forEach(function (c) { var p = c.parentElement; if (p && set.indexOf(p) < 0) set.push(p); }); boxes = set; }
        var r = f.getBoundingClientRect(), ix = r.width * .18, iy = r.height * .18, hit = false;
        for (var i = 0; i < boxes.length && !hit; i++) { var b = boxes[i]; if (!b.isConnected) continue; var rs = b.getClientRects();
          var bb = b.getBoundingClientRect(); if (!(bb.right > r.left && bb.left < r.right && bb.bottom > r.top && bb.top < r.bottom) || parseFloat(getComputedStyle(b).opacity) < .2) continue;
          var cs = b.querySelectorAll('.jj-panel-char');                                          /* the box crosses him: now the actual letters */
          for (var j = 0; j < cs.length; j++) { var q = cs[j].getBoundingClientRect(); if (q.width > 1 && q.right > r.left + ix && q.left < r.right - ix && q.bottom > r.top + iy && q.top < r.bottom - iy && parseFloat(getComputedStyle(cs[j]).opacity) > .3) { hit = true; break; } } }
        f.classList.toggle('over-text', hit); }, 140);
    })();
    /* h-1013a: the landing fly-through is the blue alien now (Joe: Joe himself is only introduced in Storytime). ONE clip, played once, in step with intro.js's
       5 s flight along #character-path: determined on the way in, a jolt as he goes through the logo, happy on the way out. The clip's own clock follows the
       flight's (gsap's), so a slow start or a held frame cannot leave him smiling before he has got there. */
    /* Measured in the page (1440 wide): he loops round the left side, then crosses level through the logo from about 2.9 s (the logo shows at 3.0 s, he is at its
       middle at 3.3 s) and is off the right edge by 4.2 s. So: determined until 2.9 s; the jolt and the blink (2.6 to 3.6 s of the clip) at double speed across
       the logo; happy, and tipped into the flight, from 3.4 s to the edge. */
    function alClip(t) { return t < 2.9 ? Math.max(0, t - .3) : t < 3.4 ? 2.6 + (t - 2.9) * 2 : 3.6 + (t - 3.4); }
    function alRate(t) { return t >= 2.9 && t < 3.4 ? 2 : 1; }
    var AL_LEAN = 3.3;                                                 /* flight time from which he is tipped forward */
    /* h-1013b (Joe: 'too fast once he has finished the reveal: slow him down before he goes off screen so we can see him happy'). The flight's own easing has him
       gone 0.7 s after the logo. From AL_SLOW (he is over the last letters, which write themselves behind him) the flight itself is slowed to AL_PACE of its speed, eased in
       over 0.3 s, so the last stretch to the edge takes about three seconds; from then on his clip runs on its own clock at normal speed (happy all the way out). */
    var AL_SLOW = 3.36, AL_PACE = .28;
    function alienOver() {
      var w = document.createElement('div'); w.className = 'flying-character jj-flyover';
      var v = document.createElement('video'); v.muted = true; v.playsInline = true; v.preload = 'auto'; v.setAttribute('muted', ''); v.setAttribute('playsinline', '');
      v.poster = ABASE + 'alien-fly-poster.webp'; v.innerHTML = '' + jjClipSrc(ABASE + 'alien-fly') + ''; w.appendChild(v);
      var tw = null, done = false, slow = false, iv = setInterval(function () {
        if (!tw) { try { tw = window.gsap && gsap.getTweensOf(w)[0]; } catch (e) {} if (!tw) return; }
        var t = tw.time(), want = alClip(t), rate = alRate(t);
        if (t <= 0) { if (done || slow) { done = false; slow = false; try { tw.timeScale(1); } catch (e) {} w.classList.remove('lean'); try { v.pause(); v.currentTime = 0; } catch (e) {} } return; }   /* waiting to set off (or set back to the start) */
        if (tw.progress() >= 1) { if (!done) { done = true; try { v.pause(); } catch (e) {} } return; }                                       /* off the far side: nothing left to play */
        if (!slow && t >= AL_SLOW) { slow = true; try { gsap.to(tw, { timeScale: AL_PACE, duration: .3, ease: 'power1.out' }); } catch (e) {} }
        if (slow) { if (v.playbackRate !== 1) v.playbackRate = 1; }
        else { if (v.playbackRate !== rate) v.playbackRate = rate; if (Math.abs(v.currentTime - want) > .25) { try { v.currentTime = want; } catch (e) {} } }
        if (v.paused && !v.ended && !tw.paused()) { var p = v.play(); if (p && p.catch) p.catch(function () {}); } else if (!v.paused && tw.paused()) v.pause();
        w.classList.toggle('lean', t >= AL_LEAN);
      }, 60);
      return w;
    }
    var fly = null, home = null;
    function place(x, y, animate) { fly.style.transition = animate ? '' : 'none'; fly.style.transform = 'translate(' + Math.round(x) + 'px,' + Math.round(y) + 'px)'; if (!animate) void fly.offsetWidth; }
    function target(texts) {                                          // well left of the text, level with its TOP line ("Hey, I'm Joe")
      var L = 1e9, first = null;
      (texts || []).forEach(function (el) {
        var r = el.getBoundingClientRect(); if (!r.width) return;
        L = Math.min(L, r.left);
        var rg = document.createRange(); rg.selectNodeContents(el);
        var lines = Array.prototype.filter.call(rg.getClientRects(), function (q) { return q.width > 2 && q.height > 2; });
        var ln = lines.length ? lines[0] : r;                        // the first line box of this block
        if (!first || ln.top < first.top) first = { top: ln.top, bottom: lines.length ? ln.bottom : ln.top + (parseFloat(getComputedStyle(el).lineHeight) || 40) };
      });
      var w = fly.offsetWidth || 90, h = fly.offsetHeight || w;
      if (L === 1e9) return { x: innerWidth * .1, y: innerHeight * .4 - h / 2 };
      return { x: Math.max(12, Math.min(L - w - 40, innerWidth * .08)), y: (first.top + first.bottom) / 2 - h / 2 };   // 8% in, never over a panel's text
    }
    function flyIn() {
      if (!fly || !home) return;
      fly.classList.remove('dive');
      place(-(fly.offsetWidth || 90) - 40, home.y, false);             // start just off the left edge
      requestAnimationFrame(function () { fly.classList.add('on'); place(home.x, home.y, true); });
    }
    window.jjFlyerIn = function (texts) {
      if (!fly) {
        /* h-1013c (Joe, 13 Oct): Joe's flying head is gone from the horizontal scroll: the visitor's own companion flies in his place (the blue alien until they choose
           another). #jj-flyer stays as an unseen marker, the same size, placed and moved exactly as before; jj-companion.js parks the companion on it. A press on the
           companion is the companion's own (a hop, and the store opens on Change), so the old loop-the-loop has gone with the head. */
        fly = document.createElement('div'); fly.id = 'jj-flyer'; fly.setAttribute('aria-hidden', 'true'); document.body.appendChild(fly);
      }
      setTimeout(function () { home = target(texts); flyIn(); }, 60);   // measure once the text has its layout
    };
    function setup() {
      var fr = document.querySelector('.fly-rive'); if (fr && !fr._jjFly) { fr._jjFly = true; releaseRive(fr, 0); }
      var fc = document.querySelector('img.flying-character');
      if (fc && !fc._jjFly) {                                      // same class, same path: intro.js now flies Joe
        fc._jjFly = true; var v = alienOver();
        fc.parentNode.insertBefore(v, fc); fc.classList.remove('flying-character'); fc.style.display = 'none';
      }
    }
    function releaseRive(fr, n) {                                    // free the hidden Rive's canvas/WebGL once Webflow has built it
      var pl = window.Webflow && Webflow.require && Webflow.require('rive'), inst = pl && pl.getInstance(fr);
      if (inst && inst.rive) { try { inst.rive.stop(); inst.rive.cleanup(); } catch (e) {} return; }
      if (n < 40) setTimeout(function () { releaseRive(fr, n + 1); }, 250);
    }
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', setup); else setup();
  })();

  (function jjNavDropIn(){
    var SEL = '.nav-logo-link, .nav-logo, .menu-container, .menu-button, #jj-sc-hud';
    /* hard hide until the drop-in (beats Webflow's nav styles; the page head carries the same rule for the pre-script moment) */
    (function () { var st = document.createElement('style'); st.textContent = 'html:not(.jj-nav-in) .nav-logo-link,html:not(.jj-nav-in) .menu-container{opacity:0!important}'; (document.head || document.documentElement).appendChild(st); })();
    function run(){
      var els = document.querySelectorAll(SEL);
      if (!els.length) { setTimeout(run, 150); return; }
      Array.prototype.forEach.call(els, function (el) {
        el.style.opacity = '0';
        el.style.transform = 'translateY(-20px)';
        el.style.willChange = 'opacity, transform';
      });
      jjWhenEntrance(function () {
      setTimeout(function () {
        document.documentElement.classList.add('jj-nav-in');
        Array.prototype.forEach.call(els, function (el) {
          el.style.transition = 'opacity 0.9s ease, transform 0.9s cubic-bezier(0.34, 1.4, 0.64, 1)';
          el.style.opacity = '1';
          el.style.transform = 'translateY(0)';
        });
        setTimeout(function () {                       // hand control back to Webflow once it has settled
          Array.prototype.forEach.call(els, function (el) {
            el.style.transition = ''; el.style.transform = ''; el.style.willChange = '';
          });
        }, 1100);
      }, 3000);
      });
    }
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run); else run();
  })();

  // Main-menu links: Contact → /contact, Credits → /contact?credits=1 (auto-plays the credits there)
  (function jjMenuLinks(){
    function run(){
      try {
        var links = document.querySelectorAll('a');
        for (var i = 0; i < links.length; i++) {
          var a = links[i]; if (a._jjMenuWired) continue;
          var t = (a.textContent || '').trim().toLowerCase();
          if (t === 'credits') { a._jjMenuWired = 1; a.setAttribute('href', '/contact?credits=1'); }
          else if (t === 'contact' && !a.getAttribute('href')) { a._jjMenuWired = 1; a.setAttribute('href', '/contact'); }
        }
      } catch (e) {}
    }
    run(); setTimeout(run, 1500); setTimeout(run, 3500);
  })();

  try {
    if (sessionStorage.getItem('jjUserMuted') === '1') jjUserMuted = true;
  } catch (e) {}

  function saveAudioState() {
    try {
      if (!window.jjAudio || !window.jjAudio.sounds) return;
      var states = [];
      window.jjAudio.sounds.forEach(function (s) {
        try {
          if (typeof s.playing === 'function' && s.playing()) {
            states.push({
              src:  s._src && s._src[0],
              seek: (typeof s.seek === 'function') ? s.seek() : 0,
              loop: !!s._loop
            });
          }
        } catch (e) {}
      });
      sessionStorage.setItem('jjAudioStates', JSON.stringify(states));
      sessionStorage.setItem('jjIntroPlayed', '1');
      sessionStorage.setItem('jjUserMuted', (window.jjAudio && window.jjAudio.muted != null ? window.jjAudio.muted : jjUserMuted) ? '1' : '0');   // the site mixer owns mute now: never write back a stale copy
    } catch (e) {}
  }
  window.addEventListener('beforeunload', saveAudioState);
  window.addEventListener('pagehide',     saveAudioState);

  function resumeAudioFromPreviousPage() {
    if (typeof window.Howl === 'undefined') { setTimeout(resumeAudioFromPreviousPage, 200); return; }
    var raw;
    try { raw = sessionStorage.getItem('jjAudioStates'); } catch (e) { return; }
    if (!raw) return;
    var states;
    try { states = JSON.parse(raw); } catch (e) { return; }
    if (!Array.isArray(states) || !states.length) return;

    window.jjAudio = window.jjAudio || { sounds: [], muted: jjUserMuted, volume: 1.0 };

    states.forEach(function (s) {
      try {
        var howl = new Howl({ src: [s.src], loop: !!s.loop, volume: 1.0 });
        howl.once('load', function () {
          try { howl.seek(s.seek || 0); } catch (e) {}
          howl.play();
        });
        window.jjAudio.sounds.push(howl);
      } catch (e) {}
    });
    applyMasterMute();
  }
  if (document.readyState === 'complete') resumeAudioFromPreviousPage();
  else window.addEventListener('load', resumeAudioFromPreviousPage);

  var isLocked = false;
  var lockedScrollY = 0;
  function preventScrollEvent(e) { e.preventDefault(); e.stopPropagation(); return false; }
  function preventScrollKey(e) {
    var blocked = ['ArrowDown','ArrowUp','PageDown','PageUp','Home','End',' '];
    if (blocked.indexOf(e.key) !== -1) { e.preventDefault(); e.stopPropagation(); return false; }
  }
  function onLockedScroll() { if (isLocked) window.scrollTo(0, lockedScrollY); }
  function lockScroll() {
    if (isLocked) return;
    isLocked = true;
    lockedScrollY = window.scrollY || window.pageYOffset || 0;
    try {
      if (window.lenis) {
        if (typeof window.lenis.stop === 'function') window.lenis.stop();
        if (typeof window.lenis.destroy === 'function') window.lenis.destroy();
        window.lenis = null;
      }
    } catch (e) {}
    document.documentElement.classList.add('jj-scroll-locked');
    window.scrollTo(0, lockedScrollY);
    window.addEventListener('scroll',    onLockedScroll,     { passive: true  });
    window.addEventListener('wheel',     preventScrollEvent, { passive: false });
    window.addEventListener('touchmove', preventScrollEvent, { passive: false });
    window.addEventListener('keydown',   preventScrollKey,   { passive: false });
  }
  function unlockScroll() {
    introSkipHide(); setTimeout(function () { try { tidyTitle(); } catch (e) {} }, introSkipped ? 1100 : 1600); setTimeout(threeDone, introSkipped ? 0 : 6000);
    /* h-1128d (Joe: 'skipping does not stop the big bang' — a white page after the intro): anything that opens over the Big Bang pauses its timers while the speech
       and this unlock run on, so the flash could land late on the open page. Once the page is yours the Big Bang is over: no white, and anything still waiting is dropped. */
    document.documentElement.classList.remove('jj-bb-white'); setTimeout(function () { if (window.jjBB && window.jjBB.skip) { if (window.jjBB.resume) window.jjBB.resume(); window.jjBB.skip(); } document.documentElement.classList.remove('jj-bb-white'); }, 2400);   /* h-1128c: the cleaning crew's first job shows once the page is yours */
    if (!isLocked) return;
    isLocked = false;
    document.documentElement.classList.remove('jj-scroll-locked');
    window.removeEventListener('scroll',    onLockedScroll);
    window.removeEventListener('wheel',     preventScrollEvent, { passive: false });
    window.removeEventListener('touchmove', preventScrollEvent, { passive: false });
    window.removeEventListener('keydown',   preventScrollKey,   { passive: false });
    if (typeof ScrollTrigger !== 'undefined') {
      try { ScrollTrigger.refresh(); } catch (e) {}
    }
  }

  function setupSoundButton() {
    if (document.getElementById('jj-sound-btn')) return;

    var btn = document.createElement('button');
    btn.id = 'jj-sound-btn';
    btn.setAttribute('aria-label', 'Toggle sound');

    var fill = document.createElement('div');
    fill.className = 'jj-sound-fill';
    btn.appendChild(fill);

    var craters = [
      { w: 11, h: 11, l: 13, t: 15, o: 0.20 },
      { w: 7,  h: 7,  l: 41, t: 32, o: 0.14 },
      { w: 8,  h: 8,  l: 24, t: 43, o: 0.12 }
    ];
    craters.forEach(function (cr) {
      var d = document.createElement('div');
      d.className = 'jj-crater';
      d.style.cssText = 'width:' + cr.w + 'px;height:' + cr.h + 'px;left:' + cr.l + 'px;top:' + cr.t + 'px;opacity:' + cr.o + ';';
      btn.appendChild(d);
    });

    for (var i = 0; i < 5; i++) {
      var bar = document.createElement('div');
      bar.className = 'jj-bar';
      btn.appendChild(bar);
    }

    var mist = document.createElement('div');
    mist.id = 'jj-sound-mist';
    for (var k = 0; k < 5; k++) {
      var mb = document.createElement('div');
      mb.className = 'jj-mist-bar';
      mist.appendChild(mb);
    }
    document.body.appendChild(mist);
    document.body.appendChild(btn);

    btn.style.opacity = '0';
    mist.style.opacity = '0';
    setTimeout(function () {
      btn.style.transition = 'opacity 2.5s ease, background 0.25s ease';
      mist.style.transition = 'opacity 2.5s ease';
      btn.style.opacity = '1';
      mist.style.opacity = '0.55';
    }, 2000);

    if (jjUserMuted) btn.classList.add('is-muted');

    btn.addEventListener('mouseenter', function (e) {
      var rect = btn.getBoundingClientRect();
      var x = (e.clientX - rect.left), y = (e.clientY - rect.top);
      var maxDist = Math.max(
        Math.hypot(x, y),
        Math.hypot(rect.width - x, y),
        Math.hypot(x, rect.height - y),
        Math.hypot(rect.width - x, rect.height - y)
      );
      var size = maxDist * 2.4;
      fill.style.width  = size + 'px';
      fill.style.height = size + 'px';
      fill.style.left   = (x - size / 2) + 'px';
      fill.style.top    = (y - size / 2) + 'px';
      if (typeof gsap !== 'undefined') {
        gsap.killTweensOf(fill);
        gsap.fromTo(fill,
          { scale: 0, opacity: 0.9 },
          { scale: 1, opacity: 1, duration: 0.42, ease: 'power2.out' }
        );
      } else {
        fill.style.transform = 'scale(1)';
        fill.style.opacity   = '1';
        fill.style.transition = 'transform 0.42s ease, opacity 0.3s ease';
      }
    });
    btn.addEventListener('mouseleave', function () {
      if (typeof gsap !== 'undefined') {
        gsap.killTweensOf(fill);
        gsap.to(fill, { scale: 0, opacity: 0, duration: 0.3, ease: 'power2.in' });
      } else {
        fill.style.transform = 'scale(0)';
        fill.style.opacity   = '0';
      }
    });

    btn.addEventListener('click', function () {
      jjUserMuted = !jjUserMuted;
      if (window.jjAudio) window.jjAudio.muted = jjUserMuted;
      try { sessionStorage.setItem('jjUserMuted', jjUserMuted ? '1' : '0'); } catch (e) {}
      btn.classList.toggle('is-muted', jjUserMuted);
      applyMasterMute();
    });

    startAudioBarsAnimation(btn);
  }

  function startAudioBarsAnimation(btn) {
    var bars     = btn.querySelectorAll('.jj-bar');
    var mistBars = document.querySelectorAll('#jj-sound-mist .jj-mist-bar');
    var minH = 5,  maxH = 34;
    var mistMin = 10, mistMax = 70;
    var barGain = [0.45, 0.75, 1.0, 0.75, 0.45];
    var barCurrent = [0, 0, 0, 0, 0];
    var EASE = 0.28;

    function paint(driver, nowS) {
      for (var i = 0; i < bars.length; i++) {
        var target = driver * barGain[i] + 0.08 * Math.sin(nowS * 3.4 + i * 0.55);
        if (target < 0) target = 0; else if (target > 1) target = 1;
        if (jjUserMuted) target = 0;
        barCurrent[i] += (target - barCurrent[i]) * EASE;
        var v = barCurrent[i];
        bars[i].style.height = (minH + v * (maxH - minH)).toFixed(1) + 'px';
        if (mistBars[i]) mistBars[i].style.height = (mistMin + v * (mistMax - mistMin)).toFixed(1) + 'px';
      }
      var l = driver < 0 ? 0 : (driver > 1 ? 1 : driver);
      var gb = 12 + l * 44, ga = 0.32 + l * 0.5;
      btn.style.boxShadow = '0 0 ' + gb.toFixed(1) + 'px rgba(199,231,255,' + ga.toFixed(2) + '), 0 0 ' + (gb * 2).toFixed(1) + 'px rgba(160,190,255,' + (ga * 0.55).toFixed(2) + ')';
      btn.style.transform = 'scale(' + (1 + l * 0.07).toFixed(3) + ')';
    }

    function tryStart() {
      if (typeof window.Howler === 'undefined' || !Howler.ctx) {
        setTimeout(tryStart, 200);
        return;
      }
      try {
        var ctx = Howler.ctx;
        var src = Howler.masterGain;
        if (!src) { setTimeout(tryStart, 200); return; }
        var analyser = ctx.createAnalyser();
        analyser.fftSize = 256;
        analyser.smoothingTimeConstant = 0.65;
        src.connect(analyser);
        var data = new Uint8Array(analyser.frequencyBinCount);
        var t0 = performance.now();

        function tick() {
          analyser.getByteFrequencyData(data);
          var nowS = (performance.now() - t0) / 1000;
          var sum = 0, count = 0;
          for (var bi = 4; bi < 64; bi++) { sum += data[bi]; count++; }
          var avg = Math.min(1, (count ? (sum / count) / 255 : 0) * 2.6);
          var driver = Math.max(0.22 + 0.14 * Math.sin(nowS * 2.0), avg);
          if (jjUserMuted) driver = 0;
          paint(driver, nowS);
          requestAnimationFrame(tick);
        }
        tick();
      } catch (e) {
        var t0 = performance.now();
        function fallbackTick() {
          var nowS = (performance.now() - t0) / 1000;
          var driver = jjUserMuted ? 0 : (0.42 + 0.34 * Math.sin(nowS * 2.0));
          paint(driver, nowS);
          requestAnimationFrame(fallbackTick);
        }
        fallbackTick();
      }
    }
    tryStart();
  }

  if (document.readyState === 'complete') setupSoundButton();
  else window.addEventListener('load', setupSoundButton);

  var allPanelChars = [];
  /* h-1202b (lag audit, 2 Dec): where each panel text sits on the sideways track, measured once (again after a ScrollTrigger refresh or a resize); its box
     on screen is that plus the track's current offset, so nothing reads the page's layout while it scrolls */
  var jjGeo = new Map(), jjGeoDirty = true, jjTrack = null;
  function jjTrackX() { if (!jjTrack) jjTrack = document.querySelector('.horizontal-scroll-wrapper'); return jjTrack && window.gsap ? (gsap.getProperty(jjTrack, 'x') || 0) : 0; }
  function jjBox(el) {
    if (jjGeoDirty || !jjGeo.has(el)) { var x0 = jjTrackX(); if (jjGeoDirty) jjGeo.clear(); jjGeoDirty = false;
      var all = []; allPanelChars.forEach(function (c) { if (c._textParent && all.indexOf(c._textParent) < 0) all.push(c._textParent); }); if (all.indexOf(el) < 0) all.push(el);
      all.forEach(function (p) { var r = p.getBoundingClientRect(); jjGeo.set(p, { l: r.left - x0, w: r.width, t: r.top, b: r.bottom }); }); }
    var g = jjGeo.get(el), x = jjTrackX(); return { left: g.l + x, right: g.l + x + g.w, top: g.t, bottom: g.b };
  }
  window.addEventListener('resize', function () { jjGeoDirty = true; });
  (function hookRefresh() { if (window.ScrollTrigger) ScrollTrigger.addEventListener('refresh', function () { jjGeoDirty = true; }); else setTimeout(hookRefresh, 300); })();
  var floatLoopStarted = false;
  function startFloatLoop() {
    if (floatLoopStarted) return;
    floatLoopStarted = true;
    var fN = 0, frozen = false;
    function loop() {
      if (!bgEnabled || window.JJ_T_NOFLOAT) { requestAnimationFrame(loop); return; }   /* JJ_T_*: lag-test switches (2 Dec audit) */
      /* h-1107a: nothing while the chooser covers the page or the tab is away; Ultra lite holds the letters still (one write to put them back), Lite moves
         them every 3rd frame, Medium every 2nd, Full power every frame; and a line off the screen is not moved at all */
      var lv = window.jjQL();
      if (document.hidden || document.body.classList.contains('jj-choose-open')) { requestAnimationFrame(loop); return; }
      if (lv === 0) { if (!frozen) { frozen = true; for (var z = 0; z < allPanelChars.length; z++) if (!allPanelChars[z]._disintegrating) allPanelChars[z].style.transform = ''; } setTimeout(function () { requestAnimationFrame(loop); }, 500); return; }
      frozen = false; fN++; if (fN % [1, 3, 2, 1][lv]) { requestAnimationFrame(loop); return; }
      var t = performance.now() / 1000;
      var vw = window.innerWidth;
      var parentAmps = new Map();
      for (var i = 0; i < allPanelChars.length; i++) {
        var c = allPanelChars[i];
        if (c._disintegrating) continue;
        var parent = c._textParent;
        if (!parent) continue;
        var amp;
        if (parentAmps.has(parent)) {
          amp = parentAmps.get(parent);
        } else {
          var rect = jjBox(parent);
          if (rect.right < -80 || rect.left > vw + 80 || rect.bottom < -80 || rect.top > window.innerHeight + 80) { parentAmps.set(parent, -1); continue; }   /* h-1107a: off the screen */
          var center = (rect.left + rect.right) / 2;
          var normPos = center / vw;
          if (normPos >= 0.5)      amp = 0.08;
          else if (normPos <= 0)   amp = 1.6;
          else                     amp = 0.08 + ((0.5 - normPos) / 0.5) * 1.52;
          parentAmps.set(parent, amp);
        }
        if (amp < 0) continue;
        /* h-1127a (the lag audit, 27 Nov): on the right half a letter drifts 1 to 2 px, which nobody can see; it is put back once and left alone (half the writes while scrolling) */
        if (amp <= 0.12) { if (!c._still) { c._still = true; c.style.transform = ''; } continue; }
        c._still = false;
        var seed = c._floatSeed;
        var y = (Math.sin(t * 0.7 + seed * 1.3) * 0.65 + Math.sin(t * 1.3 + seed * 2.5) * 0.35) * 24 * amp;
        var x = (Math.sin(t * 0.9 + seed * 2.1) * 0.65 + Math.sin(t * 1.5 + seed * 0.9) * 0.35) * 12 * amp;
        var r = Math.sin(t * 0.5 + seed * 0.7) * 8 * amp;
        c.style.transform = 'translate(' + x.toFixed(2) + 'px, ' + y.toFixed(2) + 'px) rotate(' + r.toFixed(2) + 'deg)';
      }
      requestAnimationFrame(loop);
    }
    loop();
  }

  function findCtaButton() {
    var els = document.querySelectorAll('a, button, [role="button"]');
    for (var i = 0; i < els.length; i++) {
      var text = (els[i].textContent || '').trim().toLowerCase();
      if (text === 'click to begin') return els[i];
    }
    return null;
  }
  function setupCta() {
    var cta = findCtaButton();
    if (!cta) { setTimeout(setupCta, 100); return; }
    cta.classList.add('jj-cta-hidden');
    var enforce = setInterval(function () {
      if (!cta.classList.contains('jj-cta-revealing')) cta.classList.add('jj-cta-hidden');
    }, 100);
    var shown = false, landPill = null, reveal = function () { if (shown) return; shown = true; if (window.jjBigBangRive) setTimeout(window.jjBigBangRive, 300);   /* h-1202d */ clearInterval(enforce); clearTimeout(revealT); cta.classList.remove('jj-cta-hidden'); cta.classList.add('jj-cta-revealing'); skipPillHide(landPill); };
    var revealT = setTimeout(reveal, window.JJ_JOURNEY ? 400 : 7000);   /* h-1202a: on /journey the landing's wait is skipped, Click to begin is the door to the Big Bang */
    /* h-1127c (Joe: 'can do a skip intro cta on the landing'): the 7 s before Click to begin can be skipped too */
    setTimeout(function () { if (!shown && !window.JJ_JOURNEY && !/[?&]choose=/.test(location.search)) landPill = skipPillMake(Date.now() + 6200, reveal); }, 800);
  }
  jjWhenEntrance(setupCta);      // the CTA counts its 7s from the loader lifting, not from page load — otherwise it is already sitting there when the curtain opens

  function startSubtitleGrowth() {
    var subtitle = document.getElementById('jj-subtitle');
    if (!subtitle) { setTimeout(startSubtitleGrowth, 100); return; }
    if (document.getElementById('jj-sub-centre')) return;   // site-footer pins the subtitle to the centre at one size — no stepped growth, so it never shifts
    var targetPx       = Math.min(Math.max(50, window.innerWidth * 0.06), 100);
    var targetBottomPx = window.innerHeight * 0.45;
    try {
      var firstPanel = document.querySelector('.horizontal-scroll-content_wrapper');
      if (firstPanel) {
        var heading = firstPanel.querySelector('h1, h2, h3, h4, h5, h6, p, [class*="heading"]');
        if (heading) {
          var cs = getComputedStyle(heading);
          if (cs.fontSize) targetPx = parseFloat(cs.fontSize) || targetPx;
          var rect = heading.getBoundingClientRect();
          if (rect.height > 0) targetBottomPx = window.innerHeight - rect.bottom;
        }
      }
    } catch (e) {}
    // Grow in one step per subtitle line instead of a single 29s font-size transition —
    // continuously animating font-size relayouts the stroked text every frame for the
    // whole speech, which janks weaker machines.
    var startPx       = parseFloat(getComputedStyle(subtitle).fontSize) || 24;
    var startBottomPx = parseFloat(getComputedStyle(subtitle).bottom) || 110;
    var steps = [4950, 8950, 13900, 17550, 21950, 24000, 26500]; // subCues times minus POST_CLICK_DELAY
    subtitle.style.setProperty('transition', 'opacity 0.3s ease, font-size 0.8s ease, bottom 0.8s ease', 'important');
    steps.forEach(function (t, i) {
      setTimeout(function () {
        var p = (i + 1) / steps.length;
        subtitle.style.setProperty('font-size', (startPx + (targetPx - startPx) * p) + 'px', 'important');
        subtitle.style.setProperty('bottom', (startBottomPx + (targetBottomPx - startBottomPx) * p) + 'px', 'important');
      }, t);
    });
  }
  function fadeOutSubtitle() {
    var subtitle = document.getElementById('jj-subtitle');
    if (!subtitle) return;
    subtitle.style.setProperty('transition', 'opacity 0.4s ease', 'important');
    subtitle.style.setProperty('opacity', '0', 'important');
  }

  function pickStarPosition() {
    var attempts = 0;
    var leftPct, topPct;
    do {
      leftPct = 5 + Math.random() * 85;
      topPct  = 5 + Math.random() * 80;
      attempts++;
    } while (attempts < 40 && (
      (leftPct > 30 && leftPct < 70 && topPct > 35 && topPct < 60) ||
      (leftPct > 80 && topPct > 70)
    ));
    return { left: leftPct, top: topPct };
  }

  var sittingAlien = null;
  var sittingAlienLines = null;
  function setupSittingAlien() {
    if (document.getElementById('jj-sitting-alien')) return;
    sittingAlien = document.createElement('div');                 // two stacked clips: the next state fades in over the current one, so he never blinks
    sittingAlien.id = 'jj-sitting-alien';
    sittingAlien.setAttribute('role', 'button');
    sittingAlien.style.width = '216px'; sittingAlien.style.height = '233px'; sittingAlien.style.left = 'calc(12vw - 34px)';   // all four clips share one frame (ground line + left edge), so states never shift
    sittingAlien.setAttribute('data-cursor', 'hover');
    if (!document.getElementById('jj-sit-style')) { var ss = document.createElement('style'); ss.id = 'jj-sit-style';
      ss.textContent = '#jj-sitting-alien video{position:absolute;left:0;bottom:0;height:100%;width:auto;max-width:none;opacity:0;transition:opacity .2s ease,scale .3s ease;transform-origin:32% 100%;pointer-events:none;display:block;}#jj-sitting-alien video.on{opacity:1;}#jj-sitting-alien:hover video.on{scale:1.06;}' +
        /* he never cuts between clips: he shrinks, fades and drops out of frame, changes costume off-stage, then grows back */
        '#jj-sitting-alien{transform-origin:32% 100%;}' +
        '#jj-sitting-alien.jj-away{opacity:0!important;transform:translateY(56px) scale(.62)!important;transition:opacity .3s ease,transform .3s cubic-bezier(.4,0,.7,.2)!important;}' +
        '#jj-sitting-alien.jj-nudge{transform:translateY(14px)!important;transition:transform .45s cubic-bezier(.3,0,.4,1)!important;}' +
        '#jj-sitting-alien.jj-nudge2{transform:translateY(36px)!important;transition:transform .5s cubic-bezier(.3,0,.4,1)!important;}' +
        '#jj-sitting-alien.jj-drop{opacity:0!important;transform:translateY(160px) scale(.48)!important;transition:opacity .4s ease,transform .48s cubic-bezier(.5,0,.75,0)!important;}' +
        '#jj-sitting-alien.jj-back{opacity:1!important;transform:none!important;transition:opacity .42s ease,transform .5s cubic-bezier(.22,1.25,.5,1)!important;}'; document.head.appendChild(ss); }
    sittingAlien._v = {}; ['idle', 'poke', 'wait', 'bye'].forEach(function (n) { var v = clipVideo('alien-sit-' + n, n === 'idle'); v._name = n; sittingAlien._v[n] = v; sittingAlien.appendChild(v); });   // all four preloaded, ready the instant they are needed
    document.body.appendChild(sittingAlien);
    mood('idle', true);
    sittingAlien.addEventListener('click', function () {
      if (!sittingAlien || sittingAlien._sulking) return;
      sittingAlien._sulking = true;
      landingTimers.forEach(clearTimeout); landingTimers = [];
      hideAlienSpeech(); alienBaseExpression = 'sad';
      pokeSequence();
      typewriterChars('Do you mind…', alienFontRevealToCaptions);
      setTimeout(function () {
        if (!sittingAlien) return;
        hideAlienSpeech();
        sittingAlien._sulking = false;
        // "Do you mind" only paused things — if he never got to the sound-on line, pick the flow back up.
        if (!triggered && !audioLineSaid) {
          var rt = setTimeout(function () {
            if (!triggered && !audioLineSaid && sittingAlien && !sittingAlien._sulking) runLandingSpeechSequence();
          }, 700);
          landingTimers.push(rt);
        }
      }, 6800);   // the poke sequence now runs ~6.3s (clip + drop + the two-second pause), so the sulk must outlast it
    });

    sittingAlienLines = document.createElement('div');
    sittingAlienLines.id = 'jj-sitting-alien-lines';
    for (var i = 0; i < 3; i++) {
      var l = document.createElement('span');
      l.className = 'jj-emote-line';
      sittingAlienLines.appendChild(l);
    }
    document.body.appendChild(sittingAlienLines);
  }
  /* One of the four Seedance states: idle (loop), poke, wait, bye.

     Every clip is a Seedance render that fades up from a washed-out grade over its first half second
     (measured: the average body colour starts at rgb(232,84,80) and settles by ~0.4s, rgb(203,84,83)).
     So NOTHING ever plays from 0 — every clip starts at CLIP_IN, and the idle loop wraps back to CLIP_IN
     rather than to 0. That also means all four clips share the same first frame at CLIP_IN, which is why
     a swap can be an instant cut with nothing visible.

     Two behaviours:
       1. a one-shot always plays to its natural end — a request arriving mid-clip is QUEUED, never cut in;
       2. a `cut` swap is instant (used when poked: the angry clip just plays); any other change has him
          shrink, fade and drop out of frame, swap off-stage, then grow back to exactly where he was. */
  var CLIP_IN = 0.40, LOOP_HOLD = 2600, POKE_PLAY = 2000;
  var AWAY_OUT = 300, AWAY_HOLD = 420, AWAY_IN = 460;
  function startClip(v, loop) {
    v.loop = false;                                                // never the native loop — that would wrap to 0 and flash the ungraded frames
    v.onended = null;
    try { v.currentTime = CLIP_IN; } catch (e) {}
    if (loop) v.onended = function () {
      if (!sittingAlien || sittingAlien._cur !== v) return;
      try { v.pause(); } catch (e) {}                              // he holds the last pose he lands on...
      landingTimers.push(setTimeout(function () {                  // ...and a few seconds later starts again from the top
        if (!sittingAlien || sittingAlien._cur !== v) return;
        try { v.currentTime = CLIP_IN; } catch (e) {}
        var q = v.play(); if (q && q.catch) q.catch(function () {});
      }, LOOP_HOLD));
    };
    var p = v.play(); if (p && p.catch) p.catch(function () {});
  }
  function mood(name, loop, then, cut) {
    if (!sittingAlien || !sittingAlien._v) return;
    if (!sittingAlien._v[name]) return;
    if (sittingAlien._busy || sittingAlien._moving) { sittingAlien._queue = [name, loop, then, cut]; return; }   // let the clip on screen finish
    play(name, loop, then, cut);
  }
  function watchEnd(nxt, loop, then) {
    sittingAlien._busy = !loop;
    if (loop) return drain();
    var fin = function () {
      if (!sittingAlien || sittingAlien._cur !== nxt) return;
      nxt.onended = null; sittingAlien._busy = false;
      if (then) then();
      drain();
    };
    nxt.onended = fin;
    var dur = (nxt.duration && isFinite(nxt.duration)) ? (nxt.duration - CLIP_IN) * 1000 + 400 : 5200;   // safety only — onended is what normally ends it
    setTimeout(fin, dur);
  }
  function show(nxt, cur) {
    nxt.classList.add('on');
    if (cur && cur !== nxt) { cur.classList.remove('on'); try { cur.pause(); } catch (e) {} }
    sittingAlien._cur = nxt;
  }
  function play(name, loop, then, cut) {
    var cur = sittingAlien._cur, nxt = sittingAlien._v[name];
    if (nxt === cur && loop) { drain(); return; }
    if (!cur || cut) {                                             // same first frame in every clip, so this is invisible
      show(nxt, cur); startClip(nxt, loop);
      sittingAlien._moving = false;
      watchEnd(nxt, loop, then);
      return;
    }
    sittingAlien._moving = true;
    sittingAlien.classList.remove('jj-back');
    sittingAlien.classList.add('jj-away');                        // shrink + fade + drop away
    setTimeout(function () {
      if (!sittingAlien) return;
      nxt.onended = null;
      try { nxt.currentTime = CLIP_IN; } catch (e) {}
      show(nxt, cur);
      setTimeout(function () {                                     // held off-stage, then he grows back in
        if (!sittingAlien) return;
        sittingAlien.classList.add('jj-back');
        sittingAlien.classList.remove('jj-away');
        startClip(nxt, loop);                                      // the clip starts as he reappears, so none of it is spent off-stage
        setTimeout(function () {
          if (!sittingAlien) return;
          sittingAlien._moving = false;
          watchEnd(nxt, loop, then);
        }, AWAY_IN);
      }, AWAY_HOLD);
    }, AWAY_OUT);
  }
  /* Poked. He flinches down, gets angrier and drops further a beat later, plays the clip right
     through, then shrinks away out of the bottom of the screen — and reappears two seconds later
     as if nothing had happened. */
  function pokeSequence() {
    var a = sittingAlien; if (!a || !a._v.poke) return;
    a._queue = null; a._moving = false; a._busy = true;
    a.classList.remove('jj-away', 'jj-back', 'jj-drop', 'jj-nudge2');
    a.classList.add('jj-nudge');
    landingTimers.push(setTimeout(function () { if (sittingAlien) sittingAlien.classList.add('jj-nudge2'); }, 1000));   // the really angry beat
    var nxt = a._v.poke;
    show(nxt, a._cur);
    startClip(nxt, false);
    var done = false;
    var end = function () {
      if (done || !sittingAlien || sittingAlien._cur !== nxt) return;
      done = true; nxt.onended = null;
      sittingAlien.classList.remove('jj-nudge', 'jj-nudge2');
      sittingAlien.classList.add('jj-drop');                       // shrink and go, out of the bottom
      landingTimers.push(setTimeout(function () {
        if (!sittingAlien) return;
        var v = sittingAlien._v.idle;
        show(v, sittingAlien._cur); startClip(v, true);
        sittingAlien.classList.add('jj-back');                     // grows back up from where he left
        sittingAlien.classList.remove('jj-drop');
        sittingAlien._busy = false; drain();
      }, 2000));
    };
    nxt.onended = end;
    landingTimers.push(setTimeout(end, POKE_PLAY));                // cut short on purpose — long enough to read as furious, short enough not to outstay it
  }
  function drain() {
    if (!sittingAlien) return;
    var q = sittingAlien._queue; if (!q) return;
    sittingAlien._queue = null;
    play(q[0], q[1], q[2], q[3]);
  }
  var waitTimer = null;
  function startAlienWaiting() {
    /* He used to break into the 'wait' clip — the impatient one where he kicks a leg out — every 14s.
       That one is off the rotation: the idle loop plays throughout, holding its last pose between rounds. */
    clearInterval(waitTimer); waitTimer = null;
  }
  function positionEmoteLines() {
    if (!sittingAlien || !sittingAlienLines) return;
    var rect = sittingAlien.getBoundingClientRect();
    var top  = rect.top - 18;
    var midX = rect.left + rect.width / 2;
    sittingAlienLines.style.left = (midX - 30) + 'px';
    sittingAlienLines.style.top  = top + 'px';
    var lines = sittingAlienLines.querySelectorAll('.jj-emote-line');
    [-18, 0, 18].forEach(function (dx, idx) {
      if (lines[idx]) {
        lines[idx].style.left = (30 + dx) + 'px';
        lines[idx].style.top  = '0';
        lines[idx].style.transform = 'rotate(' + (idx === 0 ? -18 : idx === 2 ? 18 : 0) + 'deg)';
      }
    });
  }
  function revealSittingAlien() {
    if (!sittingAlien) setupSittingAlien();
    var rect = prepareAlienSpeech(SPEECH_PART_1);
    if (rect && rect.width > 0) {
      var alienW = sittingAlien.offsetWidth || 140;
      sittingAlien.style.left = Math.round(rect.left - alienW - 24) + 'px';
    }
    requestAnimationFrame(function () {
      sittingAlien.classList.add('is-visible');
    });
  }
  function makeAlienHappy() {
    if (!sittingAlien) return;
    alienBaseExpression = 'happy';
    positionEmoteLines();
    if (sittingAlienLines) sittingAlienLines.classList.add('is-visible');
    setTimeout(function () {
      if (sittingAlienLines) sittingAlienLines.classList.remove('is-visible');
    }, 1800);
  }
  function makeAlienSad() {
    if (!sittingAlien) return;
    alienBaseExpression = 'sad';
    if (sittingAlienLines) sittingAlienLines.classList.remove('is-visible');
  }

  function setupAlienSpeechBubble() {
    var existing = document.getElementById('jj-sitting-alien-speech');
    if (existing) return existing;
    var b = document.createElement('div');
    b.id = 'jj-sitting-alien-speech';
    document.body.appendChild(b);
    return b;
  }
  function applyCaptionsFontTo(el) {
    var subtitle = document.getElementById('jj-subtitle');
    if (!subtitle) return;
    var cs = getComputedStyle(subtitle);
    var props = ['fontFamily','fontWeight','letterSpacing','color','textShadow','webkitTextStroke','paintOrder'];   // NOT fontSize/lineHeight — the narration caption is big and centred now; the alien keeps his own bubble size
    props.forEach(function (p) { if (cs[p]) el.style[p] = cs[p]; });
  }
  function prepareAlienSpeech(text) {
    var b = setupAlienSpeechBubble();
    b.innerHTML = '';
    for (var i = 0; i < text.length; i++) {
      var span = document.createElement('span');
      span.className = 'jj-speech-char';
      span.textContent = text.charAt(i);
      b.appendChild(span);
    }
    applyCaptionsFontTo(b);
    b.style.left   = '50%';
    b.style.bottom = '110px';
    b.style.top    = 'auto';
    b.style.width  = 'auto';
    var chars = b.querySelectorAll('.jj-speech-char');
    for (var j = 0; j < chars.length; j++) {
      chars[j].style.fontFamily = 'var(--jj-alien-font, monospace)';
    }
    if (speechLockedWidth === null) {
      speechLockedWidth = b.getBoundingClientRect().width;
    }
    b.style.width = speechLockedWidth + 'px';
    for (var k = 0; k < chars.length; k++) {
      chars[k].style.opacity = '0';
    }
    return b.getBoundingClientRect();
  }

  function typewriterChars(text, onComplete) {
    if (triggered) return;
    prepareAlienSpeech(text);
    var b = document.getElementById('jj-sitting-alien-speech');
    if (!b) return;
    b.classList.add('is-visible');
    var chars = b.querySelectorAll('.jj-speech-char');
    var n = chars.length;
    for (var i = 0; i < n; i++) {
      (function (ch, idx) {
        var t = setTimeout(function () {
          if (triggered) return;
          ch.style.opacity = '1';
        }, 50 + idx * 55);
        speechTypeTimers.push(t);
        landingTimers.push(t);
      })(chars[i], i);
    }
    var totalTypeMs = 50 + (n - 1) * 55;
    var doneT = setTimeout(function () {
      if (triggered) return;
      if (onComplete) onComplete();
    }, totalTypeMs + 80);
    speechTypeTimers.push(doneT);
    landingTimers.push(doneT);
  }

  function alienFontRevealToCaptions() {
    var b = document.getElementById('jj-sitting-alien-speech');
    if (!b) return;
    var subtitle = document.getElementById('jj-subtitle');
    var captionFont = subtitle ? getComputedStyle(subtitle).fontFamily : '';
    var chars = b.querySelectorAll('.jj-speech-char');
    var arr = Array.prototype.slice.call(chars);
    arr.forEach(function (c) {
      c.style.transition = 'color 0.18s ease';
      c.style.color = '#FF00F5';
    });
    var t1 = setTimeout(function () {
      arr.forEach(function (c) {
        c.style.transition = 'color 0.22s ease';
        if (captionFont) c.style.fontFamily = captionFont;
        else c.style.removeProperty('font-family');
        c.style.color = '#ffffff';
      });
    }, 220);
    var t2 = setTimeout(function () {
      arr.forEach(function (c) {
        c.style.color = '';
        c.style.transition = '';
      });
    }, 560);
    landingTimers.push(t1, t2);
  }

  function disintegrateSpeechChars() {
    var b = document.getElementById('jj-sitting-alien-speech');
    if (!b || typeof gsap === 'undefined') return;
    var chars = b.querySelectorAll('.jj-speech-char');
    if (!chars.length) return;
    var arr = Array.prototype.slice.call(chars);
    arr.forEach(function (c) { gsap.killTweensOf(c); });
    gsap.to(arr, {
      color: '#FF00F5',
      y: function () { return gsap.utils.random(60, 180); },
      x: function () { return gsap.utils.random(-25, 25); },
      rotation: function () { return gsap.utils.random(-60, 60); },
      opacity: 0,
      duration: function () { return gsap.utils.random(0.9, 1.4); },
      ease: 'power2.in',
      stagger: { each: 0.04, from: 'random' }
    });
  }

  function speakLine(text, mood, onDone, isAudio) {
    if (triggered) return;
    if (mood === 'happy') makeAlienHappy(); else makeAlienSad();
    typewriterChars(text, function () {
      if (isAudio) audioLineSaid = true;   // sound-on line is now on screen
      var a = setTimeout(function () {
        if (triggered) return;
        alienFontRevealToCaptions();
        var b = setTimeout(function () {
          if (triggered) return;
          disintegrateSpeechChars();
          if (onDone) {
            var c = setTimeout(function () { if (!triggered) onDone(); }, SPEECH_BETWEEN_PARTS);
            landingTimers.push(c);
          }
        }, SPEECH_POST_REVEAL_PAUSE);
        landingTimers.push(b);
      }, SPEECH_POST_TYPE_PAUSE);
      landingTimers.push(a);
    });
  }

  function runLandingSpeechSequence() {
    if (triggered) return;
    var lines = [
      { t: SPEECH_PART_1, m: 'happy', audio: true },   // the sound request (new expression)
      { t: SPEECH_PART_2, m: 'happy' },
      { t: SPEECH_PART_3, m: 'sad' },     // ...then the original nudges, a bit later
      { t: SPEECH_PART_4, m: 'sad' }
    ];
    (function next(i) {
      if (triggered) return;
      if (i >= lines.length) { startAlienWaiting(); return; }
      speakLine(lines[i].t, lines[i].m, function () { next(i + 1); }, lines[i].audio);
    })(0);
  }

  function hideAlienSpeech() {
    speechTypeTimers.forEach(clearTimeout);
    speechTypeTimers = [];
    var b = document.getElementById('jj-sitting-alien-speech');
    if (b) b.classList.remove('is-visible');
  }

  function popUpAlienSmileFallback() {
    if (!sittingAlien) setupSittingAlien();
    mood('bye', false, null, true);
    requestAnimationFrame(function () {
      sittingAlien.classList.add('is-visible');
    });
    positionEmoteLines();
    if (sittingAlienLines) sittingAlienLines.classList.add('is-visible');
    setTimeout(function () {
      if (sittingAlienLines) sittingAlienLines.classList.remove('is-visible');
    }, 1600);
  }

  function hideSittingAlienForever() {
    hideAlienSpeech();
    var alienRef = sittingAlien;
    var linesRef = sittingAlienLines;
    var bubbleRef = document.getElementById('jj-sitting-alien-speech');
    if (alienRef) alienRef.classList.add('is-flying-out');
    if (linesRef) linesRef.classList.remove('is-visible');
    sittingAlien = null;
    sittingAlienLines = null;
    setTimeout(function () {
      if (alienRef  && alienRef.parentNode)  alienRef.parentNode.removeChild(alienRef);
      if (linesRef  && linesRef.parentNode)  linesRef.parentNode.removeChild(linesRef);
      if (bubbleRef && bubbleRef.parentNode) bubbleRef.parentNode.removeChild(bubbleRef);
    }, 1400);
  }

  function initLandingAlien() {
    var t1 = setTimeout(function () {
      if (triggered) return;
      alienShown = true;
      revealSittingAlien();
    }, LANDING_ALIEN_AT);
    landingTimers.push(t1);
    var t2 = setTimeout(function () {
      if (triggered) return;
      runLandingSpeechSequence();
    }, LANDING_SPEECH_AT);
    landingTimers.push(t2);
  }

  function initSittingAlienFlow() {
    setupSittingAlien();
    initLandingAlien();
  }
  function startAlienFlowGated() { jjWhenEntrance(initSittingAlienFlow); }
  if (document.readyState === 'complete') startAlienFlowGated();
  else window.addEventListener('load', startAlienFlowGated);

  function enablePoke(sprite, hiddenT) {
    sprite.classList.add('jj-poke-sprite');
    sprite.addEventListener('click', function (e) {
      if (sprite._poked) return;
      sprite._poked = true;
      if (window.jjScore) window.jjScore.award('alien-catch', { x: e.clientX, y: e.clientY });   // Close Encounter
      var prev = sprite.style.transition;
      sprite.style.transition = 'opacity 0.25s ease, transform 0.45s cubic-bezier(0.5, 0, 0.75, 0)';
      sprite.style.transform = hiddenT;
      sprite.style.opacity = '0';
      setTimeout(function () { sprite.style.transition = prev; sprite._poked = false; }, 500);
    });
  }

  function setupIntroDecorations() {
    for (var i = 0; i < 8; i++) {
      var star = document.createElement('img');
      star.src = ASSET_STAR; star.className = 'jj-intro-deco';
      var size = 14 + Math.random() * 22;
      star.style.width = size + 'px'; star.style.height = 'auto';
      var pos = pickStarPosition();
      star.style.left = pos.left + 'vw';
      star.style.top  = pos.top  + 'vh';
      star.style.opacity = '0';
      star.style.transformOrigin = 'center center';
      star.style.animation = 'jj-flash ' + (1.8 + Math.random() * 2.5) + 's ease-in-out ' + (Math.random() * 2.5) + 's infinite';
      document.body.appendChild(star);
      (function (s) { setTimeout(function () { s.style.transition = 'opacity 2s ease'; s.style.opacity = '1'; }, 500 + Math.random() * 2000); })(star);
    }
    var moonsConfig = [
      { right: '8vw',  top: '12vh',                  size: '95px' },
      { left:  '20vw', top: '14vh',                  size: '70px' },
      { left:  '38vw', bottom: '15vh',               size: '80px' }
    ];
    moonsConfig.forEach(function (cfg, idx) {
      var moon = document.createElement('img');
      moon.src = ASSET_MOON; moon.className = 'jj-intro-deco';
      moon.style.width = cfg.size; moon.style.height = 'auto';
      ['left','right','top','bottom'].forEach(function(k){ if(cfg[k]!==undefined) moon.style[k]=cfg[k]; });
      moon.style.opacity = '0';
      moon.style.animation = 'jj-glow ' + (3.5 + Math.random() * 1.5) + 's ease-in-out ' + (idx * 0.6) + 's infinite';
      document.body.appendChild(moon);
      (function (m) { setTimeout(function () { m.style.transition = 'opacity 2s ease'; m.style.opacity = '1'; }, 1500 + Math.random() * 1500); })(moon);
    });
    var galaxyConfig = [
      { left: '8vw',  bottom: '12vh', size: '55px' },
      { left: '46vw', top: '8vh',     size: '48px' }
    ];
    galaxyConfig.forEach(function (cfg, idx) {
      var g = document.createElement('img');
      g.src = ASSET_GALAXY; g.className = 'jj-intro-deco';
      g.style.width = cfg.size; g.style.height = 'auto';
      ['left','right','top','bottom'].forEach(function(k){ if(cfg[k]!==undefined) g.style[k]=cfg[k]; });
      g.style.opacity = '0';
      g.style.transformOrigin = 'center center';
      g.style.animation = (idx % 2 ? 'jj-swirl-reverse ' : 'jj-swirl ') + (9 + Math.random() * 7).toFixed(1) + 's cubic-bezier(.45,0,.55,1) ' + (-Math.random() * 12).toFixed(1) + 's infinite';
      document.body.appendChild(g);
      (function (gx) { setTimeout(function () { gx.style.transition = 'opacity 3s ease'; gx.style.opacity = '0.85'; }, 2200 + Math.random() * 1500); })(g);
    });
    var spritesConfig = [
      { src: SPRITE_TR, anchor: { top: '124px', right: '90px' }, hiddenT: 'translate(0, -160%)',    peekT: 'translate(0, -22%)',     firstMin: 1500,  firstSpread: 2500 },   // clear of the nav, so he can be clicked
      { src: SPRITE_TL, clip: PEEK.TL, anchor: { top: '80px',  left:  '0' },    hiddenT: 'translate(-100%, -100%)', peekT: 'translate(-22%, -22%)',  firstMin: 2600,  firstSpread: 2500 },
      { src: SPRITE_TM, clip: PEEK.TM, anchor: { top: '0',     left:  '30%' },  hiddenT: 'translate(-50%, -100%)',  peekT: 'translate(-50%, -32%)',  firstMin: 3700,  firstSpread: 2500 },
      { src: SPRITE_BR, clip: PEEK.BR, anchor: { bottom: '15vh', right: '0' },  hiddenT: 'translate(100%, 100%)',   peekT: 'translate(20%, 20%)',    firstMin: 4800, firstSpread: 2500 },   // lifted 15% so he never sits on the sound button
      { src: SPRITE_BL, clip: PEEK.BL, anchor: { bottom: '0',  left:  '0' },    hiddenT: 'translate(-100%, 100%)',  peekT: 'translate(-20%, 20%)',   firstMin: 5900, firstSpread: 2500 }
    ];
    var pool = [];
    spritesConfig.forEach(function (cfg) {
      var sprite = mkPeek(cfg);
      sprite.className = 'jj-intro-deco jj-alien-sprite';
      sprite.style.width = '150px'; sprite.style.height = 'auto';
      Object.keys(cfg.anchor).forEach(function (k) { sprite.style[k] = cfg.anchor[k]; });
      sprite.style.transition = 'opacity 0.6s ease, transform 1.6s cubic-bezier(0.34, 1.56, 0.64, 1)';
      sprite.style.willChange = 'transform, opacity';
      sprite.style.transform = cfg.hiddenT; sprite.style.opacity = '0';
      document.body.appendChild(sprite);
      enablePoke(sprite, cfg.hiddenT);
      pool.push({ sprite: sprite, cfg: cfg, busy: false, readyAt: 0 });
    });
    function launch(p) {
      p.busy = true; pkEnter();
      p.sprite.style.opacity = '1';
      p.sprite.style.transform = p.cfg.peekT; playFrom0(p.sprite);
      peekHold(p.sprite, 2800 + Math.random() * 2500, function () {
        setTimeout(function () {                                   // never leave in step with another alien
          pkLeft();
          p.sprite.style.transform = p.cfg.hiddenT;
          p.sprite.style.opacity = '0';
          setTimeout(function () { pkGone(); p.busy = false; p.readyAt = performance.now() + 9000 + Math.random() * 9000; }, 1800);
        }, pkExitWait());
      });
    }
    function tick() {
      if (triggered) return;
      if (pkCanEnter()) {
        var now = performance.now(), free = pool.filter(function (p) { return !p.busy && now >= p.readyAt; });
        if (free.length) launch(free[(Math.random() * free.length) | 0]);
      }
      setTimeout(tick, 500 + Math.random() * 1400);
    }
    setTimeout(tick, 1500);
  }
  // Decorations wait for the loader's reveal — otherwise their fade-ins run behind the
  // curtain and the stars are already lit when it lifts.
  function startDecorationsGated() { jjWhenEntrance(setupIntroDecorations); }
  if (document.readyState === 'complete') startDecorationsGated();
  else window.addEventListener('load', startDecorationsGated);

  function alienReveal(chars) {
    if (!chars || !chars.length) return;
    var arr = Array.prototype.slice.call(chars);
    arr.forEach(function (c) {
      c.style.fontFamily = 'var(--jj-alien-font, monospace)'; c._jjAlienAt = Date.now();
      c.style.transition = 'color 0.15s ease';
      c.style.color = '#ffffff';
    });
    setTimeout(function () { arr.forEach(function (c) { c.style.color = '#FF00F5'; }); }, 180);
    setTimeout(function () {
      arr.forEach(function (c) {
        c.style.transition = 'color 0.2s ease';
        c.style.color = '#ffffff';
        c.style.fontFamily = '';
      });
    }, 340);
    setTimeout(function () {
      arr.forEach(function (c) {
        c.style.color = '';
        c.style.transition = '';
        c.style.removeProperty('font-family');                   // belt and braces: never leave a letter in the alien font
      });
    }, 620);
  }

  /* Safety net: any panel character still wearing the alien font a second later is put back. One stranded letter in
     the middle of a sentence (the "=" in "I did it my way!") is the tell that a tween was killed mid-reveal. */
  setInterval(function () {
    try {
      document.querySelectorAll('.jj-panel-char').forEach(function (c) {
        if (c.style.fontFamily && c.style.fontFamily.indexOf('jj-alien-font') !== -1 && !c._jjAlienAt) c.style.removeProperty('font-family');
        if (c._jjAlienAt && Date.now() - c._jjAlienAt > 1000) { c.style.removeProperty('font-family'); c._jjAlienAt = 0; }
      });
    } catch (e) {}
  }, 1500);

  /* h-1127d (the lag audit, 27 Nov): the dust and the re-forming run as Web Animations (transform + opacity on the graphics chip), not one GSAP tween
     per letter: a GSAP start read every letter's transform and colour back from the page, a full style pass each, dozens a second while scrolling.
     Same look: the letters turn pink, fall and spin away at random, then fly back and turn white. A letter that has gone stops being drawn. */
  function jjShuffleOrder(n) { var o = []; for (var i = 0; i < n; i++) o.push(i); for (var k = n - 1; k > 0; k--) { var r = (Math.random() * (k + 1)) | 0, t = o[k]; o[k] = o[r]; o[r] = t; } return o; }
  function jjRand(a, b) { return a + Math.random() * (b - a); }
  function customDisintegrate(chars) {
    if (!chars || !chars.length) return;
    var arr = Array.prototype.slice.call(chars), order = jjShuffleOrder(arr.length);
    arr.forEach(function (c, i) {
      c._disintegrating = true;
      if (typeof gsap !== 'undefined') gsap.killTweensOf(c);
      c.style.removeProperty('font-family'); c.style.removeProperty('letter-spacing');
      var from = c._jjA ? 'none' : (c.style.transform || 'none');
      if (c._jjA) { try { c._jjA.cancel(); } catch (e) {} c._jjA = null; }
      var end = 'translate(' + jjRand(-40, 40).toFixed(1) + 'px,' + jjRand(180, 380).toFixed(1) + 'px) rotate(' + jjRand(-90, 90).toFixed(1) + 'deg)';
      c._jjEnd = end; c.style.removeProperty('visibility'); c.style.color = '#FF00F5';
      if (!c.animate) { c.style.opacity = '0'; c.style.visibility = 'hidden'; return; }
      var a = c.animate([{ transform: from }, { transform: end, opacity: 0 }], { duration: jjRand(1000, 1800), delay: order[i] * 25, easing: 'cubic-bezier(.55,0,1,.45)', fill: 'forwards' });
      c._jjA = a; a.onfinish = function () { if (c._jjA !== a) return; c.style.transform = end; c.style.opacity = '0'; c.style.visibility = 'hidden'; c._jjA = null; a.cancel(); };   /* gone: not drawn at all. h-1202c: its end is written down and the animation let go, so finished ones no longer pile up scene after scene (the lag that grew with every Next scene) */
    });
  }

  function reintegrate(chars, el) {
    if (!chars || !chars.length) return;
    var arr = Array.prototype.slice.call(chars), order = jjShuffleOrder(arr.length);
    if (el) el._jjDisintegrated = false;
    arr.forEach(function (c, i) {
      c._disintegrating = true;
      if (typeof gsap !== 'undefined') gsap.killTweensOf(c);
      if (c._jjA) { try { c._jjA.cancel(); } catch (e) {} c._jjA = null; }
      c.style.removeProperty('visibility');
      var done = function () { c.style.transform = ''; c.style.opacity = ''; c.style.color = ''; c._disintegrating = false; };
      if (!c.animate) { done(); return; }
      c.style.transform = ''; c.style.opacity = ''; c.style.color = '#FF00F5';
      /* h-1202b (lag audit): transform + opacity only, so the re-forming runs on the graphics chip; the colour (pink, then white) is two plain steps, not a
         colour animation the main thread had to redraw every frame for every letter */
      var dur = jjRand(500, 1000), dl = order[i] * 20;
      var a = c.animate([{ transform: c._jjEnd || 'none', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: dur, delay: dl, easing: 'cubic-bezier(.33,1,.68,1)', fill: 'backwards' });
      setTimeout(function () { if (c._jjA === a) c.style.color = ''; }, dl + dur * .55);
      c._jjA = a; a.onfinish = function () { if (c._jjA !== a) return; c._jjA = null; done(); };
    });
  }

  function splitPanelText(el, hideChars) {
    if (el._jjSplit) return el._jjChars;
    if (typeof SplitType === 'undefined') return [];
    el._jjSplit = true;
    el._dusted = true;
    var split = new SplitType(el, { types: 'words, chars' });
    var chars = split.chars;
    chars.forEach(function (c) {
      c.classList.add('jj-panel-char');
      if (hideChars) c.style.opacity = '0';
      c._floatSeed = Math.random() * 1000;
      c._textParent = el;
      allPanelChars.push(c);
    });
    el._jjChars = chars;
    return chars;
  }

  // ===== Matrix scene for the "pixels and code" panel =====
  function setupMatrixScene(horizTween) {
    if (typeof ScrollTrigger === 'undefined') return;
    var panels = document.querySelectorAll('.horizontal-scroll-content_wrapper');
    var panel = null;
    for (var i = 0; i < panels.length; i++) {
      if ((panels[i].textContent || '').toLowerCase().indexOf('pixels and code') !== -1) { panel = panels[i]; break; }
    }
    if (!panel || panel._jjMatrix) return;
    panel._jjMatrix = true;

    if (!document.getElementById('jj-matrix-style')) {
      var st = document.createElement('style');
      st.id = 'jj-matrix-style';
      st.textContent =
        '.jj-matrix-on .horizontal-content_wrapper, .jj-matrix-on .horizontal-content_wrapper * {' +
        ' color:#00ff41 !important; }' +
        '.jj-matrix-on .horizontal-content_wrapper h1, .jj-matrix-on .horizontal-content_wrapper h2, .jj-matrix-on .horizontal-content_wrapper h3 { text-shadow:0 0 12px rgba(0,255,70,0.5); }' +   // the glow only on the headings: on every node it repainted the whole wrapper each scroll frame
        'body.jj-matrix-mode .fly-rive, body.jj-matrix-mode .jj-poke-sprite, body.jj-matrix-mode .jj-alien-sprite { z-index:6 !important; }' +
        '@keyframes jj-matrix-glitch { 0%,100%{transform:translate(0,0) skewX(0);} 10%{transform:translate(-12px,0) skewX(-9deg);} 26%{transform:translate(11px,0) skewX(6deg);} 42%{transform:translate(-7px,0) skewX(-3deg);} 60%{transform:translate(8px,0);} 78%{transform:translate(-4px,0);} }';
      document.head.appendChild(st);
    }

    // Full-viewport layer sitting JUST above the blue bg but below the stars / code / sprites / text,
    // so all of those read on top of the green. Inserted before the star field to stay under it.
    var layer = document.createElement('div');
    layer.style.cssText = 'position:fixed;inset:0;z-index:2;pointer-events:none;opacity:0;transition:opacity 0.35s ease;will-change:opacity,transform;';
    var overlay = document.createElement('div');
    overlay.style.cssText = 'position:absolute;inset:0;background:radial-gradient(ellipse at center, rgba(0,45,10,0.24) 0%, rgba(0,16,4,0.52) 100%);';
    var canvas = document.createElement('canvas');
    canvas.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;';
    layer.appendChild(overlay); layer.appendChild(canvas);
    if (animStarsWrap && animStarsWrap.parentNode) animStarsWrap.parentNode.insertBefore(layer, animStarsWrap);
    else document.body.appendChild(layer);

    var guy = document.createElement('img');
    guy.decoding = 'async'; guy.src = MATRIX_GUY;
    guy.style.cssText = 'position:fixed;left:50%;bottom:0;width:150px;height:auto;z-index:9990;pointer-events:none;opacity:0;transform:translate(-50%,115%);transition:transform 0.6s cubic-bezier(0.34,1.5,0.64,1), opacity 0.5s ease;';
    document.body.appendChild(guy);

    var ctx = canvas.getContext('2d');
    var GLYPHS = 'アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホ0123456789'.split('');
    var fontSize = 18, cols = 0, drops = [], W = 0, H = 0, running = false, rafId = null, frame = 0, cells = [];   // 18px → fewer columns; cells: each column's glyphs, reshuffled now and then instead of every frame
    var atlas = null, AW = 0, AH = 0, GI = {};
    function makeAtlas() {   /* two rows of every glyph: the bright head (row 0) and the green trail (row 1), drawn once */
      AW = Math.ceil(fontSize * 1.25); AH = Math.ceil(fontSize * 1.35); atlas = document.createElement('canvas'); atlas.width = AW * GLYPHS.length; atlas.height = AH * 2;
      var a = atlas.getContext('2d'); a.font = 'bold ' + fontSize + 'px monospace'; a.textBaseline = 'alphabetic';
      GLYPHS.forEach(function (g, i) { GI[g] = i; a.fillStyle = 'rgb(215,255,215)'; a.fillText(g, i * AW, fontSize); a.fillStyle = 'rgb(0,255,70)'; a.fillText(g, i * AW, AH + fontSize); });
    }
    (window.requestIdleCallback || function (f) { setTimeout(f, 1500); })(function () { if (!atlas) makeAtlas(); });   /* the sheet is drawn when the page is idle, not as the panel arrives */
    function resize() {
      W = window.innerWidth; H = window.innerHeight;
      canvas.width = W; canvas.height = H;
      cols = Math.ceil(W / fontSize);
      drops = [];
      for (var c = 0; c < cols; c++) { drops[c] = Math.random() * (H / fontSize); cells[c] = []; for (var g = 0; g < 10; g++) cells[c][g] = GLYPHS[(Math.random() * GLYPHS.length) | 0]; }
    }
    resize();
    window.addEventListener('resize', resize);
    function loop() {
      if (!running) return;
      rafId = requestAnimationFrame(loop);
      frame++;
      var mq = window.jjQL(); if (frame % [5, 4, 3, 3][mq]) return; // ~20fps is plenty for rain (h-1107a: 15 in Lite, 12 in Ultra lite)
      ctx.clearRect(0, 0, W, H);
      if (!atlas) makeAtlas();
      for (var c = 0; c < cols; c += (mq === 0 ? 2 : 1)) {   /* h-1107a: Ultra lite rains in every other column */
        var x = c * fontSize, head = drops[c];
        if (Math.random() < .08) cells[c][(Math.random() * 10) | 0] = GLYPHS[(Math.random() * GLYPHS.length) | 0];
        for (var t = 0; t < 10; t++) {
          var row = head - t;
          if (row < 0) break;
          var y = row * fontSize;
          if (y > H + fontSize) continue;
          var gi = GI[cells[c][t]];   /* h-1202b (lag audit, 2 Dec): each glyph is stamped from a pre-drawn sheet (drawImage), not typed out with fillText every time: same look, a fraction of the cost */
          ctx.globalAlpha = t === 0 ? .95 : Math.max(0, 0.85 - t * 0.1);
          ctx.drawImage(atlas, gi * AW, t === 0 ? 0 : AH, AW, AH, x, y - fontSize, AW, AH);
        }
        drops[c] += 0.5 + Math.random() * 0.5;
        if (head * fontSize > H && Math.random() > 0.97) drops[c] = 0;
      }
    }
    function glitch() {
      layer.style.animation = 'none';
      void layer.offsetWidth;
      layer.style.animation = 'jj-matrix-glitch 0.5s steps(3) 1';
    }
    function show() {
      if (running) return; running = true;
      layer.style.opacity = '1';
      panel.classList.add('jj-matrix-on');
      document.body.classList.add('jj-matrix-mode'); // lifts flying sprite + aliens above the green
      glitch();
      loop();
      clearTimeout(guy._t);
      guy.style.opacity = '1';
      guy.style.transform = 'translate(-50%, 0%)';
      guy._t = setTimeout(function () { guy.style.opacity = '0'; guy.style.transform = 'translate(-50%, 115%)'; }, 4000);
    }
    function hide() {
      if (!running) return; running = false;
      glitch();
      layer.style.opacity = '0';
      panel.classList.remove('jj-matrix-on');
      document.body.classList.remove('jj-matrix-mode');
      clearTimeout(guy._t);
      guy.style.opacity = '0';
      guy.style.transform = 'translate(-50%, 115%)';
      setTimeout(function () { if (!running && rafId) { cancelAnimationFrame(rafId); rafId = null; } }, 450);
    }
    // Full-viewport while you're on the panel; glitches IN as it takes over (~25%) and glitches
    // OUT only near the next panel (~75%) — no hard vertical cut. Scrolling back re-arms it.
    ScrollTrigger.create({
      trigger: panel,
      containerAnimation: horizTween,
      start: 'left right',
      end: 'right left',
      onUpdate: function (self) {
        var p = self.progress;
        if (!running && p >= 0.25 && p <= 0.58) show();
        else if (running && (p < 0.22 || p > 0.60)) hide();
      }
    });
  }

  function setupAllTextEffects(firstTexts) {
    function tryRun() {
      if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined' || typeof SplitType === 'undefined') return setTimeout(tryRun, 200);
      var stickyEl = document.querySelector('.sticky-scroll-wrapper');
      var horizWrap = document.querySelector('.horizontal-scroll-wrapper');
      if (!stickyEl || !horizWrap) return setTimeout(tryRun, 200);
      var horizTrigger = ScrollTrigger.getById('jj-horiz');
      if (!horizTrigger) {
        ScrollTrigger.getAll().forEach(function (t) {
          if (horizTrigger) return;
          if (t.trigger === stickyEl && t.animation && t.animation.targets && t.animation.targets().indexOf(horizWrap) !== -1) {
            horizTrigger = t;
          }
        });
      }
      if (!horizTrigger) return setTimeout(tryRun, 200);
      var horizTween = horizTrigger.animation;
      ScrollTrigger.getAll().forEach(function (t) {
        if (t === horizTrigger) return;
        try {
          if (t.vars && t.vars.containerAnimation === horizTween && t.vars.trigger !== stickyEl) {
            t.kill(true);
          }
        } catch (e) {}
      });

      var dustEls = horizWrap.querySelectorAll('h1, h2, h3, h4, h5, h6, p, [class*="heading"], [class*="text-"]');
      var firstSet = (firstTexts || []).reduce(function (s, el) { s.add(el); return s; }, new Set());
      startFloatLoop();
      var managed = [];
      Array.prototype.forEach.call(dustEls, function (el) {
        var isFirst = firstSet.has(el);
        splitPanelText(el, isFirst);
        var chars = el._jjChars;
        if (!chars || !chars.length) return;
        managed.push(el); el._jjFirst = isFirst;
      });
      /* h-1202b (lag audit, 2 Dec: the scroll ran at ~20 fps at 4x CPU, ~53 without this system): one ScrollTrigger per text (each measured against the
         sideways tween every frame) and a loop reading every text's on-screen box every frame (a forced layout each time) are replaced by ONE check: each
         text's place along the track is measured once (and again after any refresh or resize), and while the track moves its screen position is just that
         place plus the track's offset. Same reveal ('left right'), same dust-out (<70 px) and re-form (>170 px) as before. */
      var lastX = null;
      function syncTexts() {
        if (!bgEnabled || window.JJ_T_NOSYNC || document.hidden) return;
        var x = jjTrackX(); if (!jjGeoDirty && x === lastX) return; lastX = x;
        var vw = window.innerWidth;
        for (var i = 0; i < managed.length; i++) {
          var mel = managed[i], bx = jjBox(mel), L = bx.left, R = bx.right;
          if (!mel._jjFirst && !mel._jjAlienRevealed && L <= vw) { mel._jjAlienRevealed = true; alienReveal(mel._jjChars); if (window.jjSay && /my way/i.test(mel.textContent)) window.jjSay('my-way', { delay: 450 }); }   // "I did it my way!" as it decodes
          if (R < 70) { if (!mel._jjDisintegrated) { mel._jjDisintegrated = true; customDisintegrate(mel._jjChars); } }
          else if (R > 170 && L < vw) { if (mel._jjDisintegrated) { mel._jjDisintegrated = false; reintegrate(mel._jjChars, mel); } }
        }
      }
      gsap.ticker.add(syncTexts);
      try { setupMatrixScene(horizTween); } catch (e) {}
    }
    tryRun();
  }

  function findFirstPanelTexts() {
    var panels = document.querySelectorAll('.horizontal-scroll-content_wrapper');
    if (!panels.length) return [];
    return Array.prototype.slice.call(panels[0].querySelectorAll('h1, h2, h3, h4, h5, h6, p, [class*="heading"]'));
  }
  function findAllNextScenes() {
    var byClass = document.querySelectorAll('.next-section-button');
    var out = Array.prototype.slice.call(byClass);
    var btns = document.querySelectorAll('a, button, [role="button"]');
    for (var i = 0; i < btns.length; i++) {
      var t = (btns[i].textContent || '').trim().toLowerCase();
      if (t.indexOf('next scene') !== -1 && out.indexOf(btns[i]) === -1) out.push(btns[i]);
    }
    return out;
  }

  var hsGone = false;                                          // once the visitor catches him, that is that until a reload
  function scheduleHorizontalSprite() {
    /* One alien on the horizontal scroll, and he always arrives from the RIGHT facing into the page. He bobs just
       enough to feel alive — never so much that he is hard to click. Catch him once and he does not come back. */
    if (!document.getElementById('jj-hs-bob-style')) {
      var hbs = document.createElement('style'); hbs.id = 'jj-hs-bob-style';
      hbs.textContent = '@keyframes jjHsBob{0%,100%{translate:0 0;}50%{translate:0 -6px;}}.jj-hs-sprite{animation:jjHsBob 2.8s ease-in-out infinite;}.jj-hs-sprite.flip{scale:-1 1;}';   // flipped only where the art looks right natively
      (document.head || document.documentElement).appendChild(hbs);
    }
    var hsSpritesConfig = [
      { src: SPRITE_TR, anchor: { top: '124px',  right: '90px' }, hiddenT: 'translate(140%, -30%)',  peekT: 'translate(0, -22%)' },                  // in from the right, below the nav; the red one already looks left
      { src: SPRITE_BR, clip: PEEK.BR, anchor: { bottom: '15vh', right: '0' },  hiddenT: 'translate(140%, 20%)',   peekT: 'translate(20%, 20%)', flip: true }   // clear of the sound button; his eyes look right, so he is flipped
    ];
    function next() {
      if (hsGone) return;
      if (!bgEnabled || !bbOver) { setTimeout(next, 3000); return; }   // no stray alien during the Big Bang — only its trio
      var cfg = hsSpritesConfig[Math.floor(Math.random() * hsSpritesConfig.length)];
      var sprite = mkPeek(cfg);
      sprite.className = 'jj-hs-sprite' + (cfg.flip ? ' flip' : '');
      sprite.setAttribute('data-cursor', 'hover');
      sprite.style.cssText = 'position: fixed; pointer-events: auto; cursor: pointer; z-index: 4; width: 150px; height: auto; opacity: 0; will-change: transform, opacity; transition: opacity 0.6s ease, transform 1.6s cubic-bezier(0.34, 1.56, 0.64, 1);';
      Object.keys(cfg.anchor).forEach(function (k) { sprite.style[k] = cfg.anchor[k]; });
      sprite.style.transform = cfg.hiddenT;
      document.body.appendChild(sprite);
      enablePoke(sprite, cfg.hiddenT);
      sprite.addEventListener('click', function () {                // caught: he leaves and stays gone for this visit
        if (hsGone) return; hsGone = true;
        setTimeout(function () { pkLeft(); pkGone(); if (sprite.parentNode) sprite.parentNode.removeChild(sprite); }, 600);
      });
      (function go() {
        if (!pkCanEnter()) { setTimeout(go, 400); return; }        // waits its turn — never a third alien, never in step with another
        pkEnter();
        sprite.style.opacity = '1';
        sprite.style.transform = cfg.peekT; playFrom0(sprite);
        peekHold(sprite, 3000 + Math.random() * 2000, function () {
          if (hsGone) return;                                      // already caught — his exit is handled by the click
          setTimeout(function () {
            if (hsGone) return;
            pkLeft();
            sprite.style.transform = cfg.hiddenT;
            sprite.style.opacity = '0';
            setTimeout(function () {
              pkGone();
              if (sprite.parentNode) sprite.parentNode.removeChild(sprite);
              setTimeout(next, 18000 + Math.random() * 17000);
            }, 1800);
          }, pkExitWait());
        });
      })();
    }
    setTimeout(next, 10000 + Math.random() * 10000);
  }

  // ===== Big Bang sequence (after Click to Begin) =====
  // Philosopher sprites are 700KB+ each so they can't be inlined — upload the two SVGs to
  // Webflow Assets and paste the URLs below. Until then the philosopher is skipped and the
  // rest of the sequence (blink stars, aliens, star field) still runs.
  var PHIL_BASE     = 'https://cdn.prod.website-files.com/6a19b8f4191d4fbca532591e/6a200195245a88910104f066_Sprite%20philios.svg';                    // shocked face, no bubble
  var PHIL_THINKING = 'https://cdn.prod.website-files.com/6a19b8f4191d4fbca532591e/6a2001955bebd2a24a80cc47_sprite%20philosopher%20-%20thinking.svg'; // thinking, bubble up-right
  // Timed to the wizard speech (see experiments/speech-swap/README.md).
  // The voice starts right at the click; each beat lands on its line:
  var BB = {
    FLASH_AT:     6500,   // "all things were born in a single flash of light" — a point of
                          // light appears, swells, and bursts on the word "flash" (~8.8s)
    STARS_AT:     9300,   // blink stars are born out of the flash...
    STARS_HOLD:   6000,   // ...and linger into the gaze-at-the-stars line
    PHIL_IN:      10600,  // "and from it, a wizard came to be" — wizard fades in, thinking
    HSTARS_AT:    16300,  // "turn his gaze to the stars" — persistent star field appears
    DOOR_AT:      18800,  // "doorways into another world" — a doorway opens in the sky and
                          // glimpses of the site's worlds drift out of it
    GALAXIES_AT:  19000,  // galaxies drift in around the doorway, then out
    ALIENS_AT:    27200,  // "what if something beyond them gazed back" — all three peek over the top; that is what scares the wizard
    ALIENS_HOLD:  2600,
    PHIL_RESOLVE: 27100,  // "what if something beyond them" — dissolves to the shocked face
    EYES_AT:      28100,  // "gazed back upon us?" — two eyes open in the sky and blink
    PHIL_OUT:     30200   // wizard fades out as the scroll unlocks
  };
  var BB_Z = 9990;
  /* big-bang timers are pausable (achievements open mid-bang): each remembers what is left to run */
  var bbPending = [], bbPaused = false;
  function bbTimer(fn, t) {
    var rec = { fn: fn, rem: t, due: Date.now() + t, id: null };
    function arm() { rec.due = Date.now() + rec.rem; rec.id = setTimeout(function () { bbPending = bbPending.filter(function (r) { return r !== rec; }); rec.fn(); }, rec.rem); }
    bbPending.push(rec); if (!bbPaused) arm(); rec.arm = arm; return rec;
  }
  window.jjBB = {
    pause: function () { if (bbPaused) return; bbPaused = true; bbPending.forEach(function (r) { clearTimeout(r.id); r.rem = Math.max(0, r.due - Date.now()); }); },
    resume: function () { if (!bbPaused) return; bbPaused = false; bbPending.forEach(function (r) { r.arm(); }); }
  };

  var bigBangRan = false, bbOver = false;
  function runBigBang() {
    if (bigBangRan) return;
    bigBangRan = true; var bbStartAt = Date.now();
    var layer = document.createElement('div');
    layer.id = 'jj-bigbang';
    layer.style.cssText = 'position:fixed;inset:0;pointer-events:none;z-index:' + BB_Z + ';overflow:hidden;';
    document.body.appendChild(layer);
    /* the companion sits the whole Big Bang out (hidden from the click until the wizard has gone) */
    var coSt = document.createElement('style'); coSt.id = 'jj-bb-co';
    coSt.textContent = 'html.jj-bb-on #jj-co{opacity:0!important;visibility:hidden!important;transition:none!important;}';
    document.head.appendChild(coSt);
    document.documentElement.classList.add('jj-bb-on');
    bbTimer(function () { bbOver = true; document.documentElement.classList.remove('jj-bb-on'); }, BB.PHIL_OUT + 1200);
    /* h-1127b (Joe: 'skip big bang too'): straight to how it ends: nothing left to run, the layer gone, the star field up. No 'big-bangs' award for a skip */
    window.jjBB.skip = function () { document.documentElement.classList.remove('jj-bb-white');
      /* h-1128g (Joe: 'big bang happening again', a white page after skipping): Webflow's own Big Bang animation (.big-bang-animation, a Rive canvas at z80)
         plays its white flash on its own clock; nothing stopped it. A skip fades it out and keeps it gone. */
      if (!document.getElementById('jj-bb-skip-css')) { var sk = document.createElement('style'); sk.id = 'jj-bb-skip-css'; sk.textContent = 'html.jj-bb-skipped .big-bang-animation,html.jj-bb-skipped .big-bang-sequence,html.jj-bb-skipped .radial-blur,html.jj-bb-skipped .intro-section{opacity:0!important;visibility:hidden!important;pointer-events:none!important;transition:opacity .5s ease,visibility 0s linear .5s!important;}'; document.head.appendChild(sk); }
      document.documentElement.classList.add('jj-bb-skipped'); if (introSkipped) threeDone();
      if (bbOver) return; bbOver = true; bbPaused = false; bbPending.forEach(function (r) { clearTimeout(r.id); }); bbPending = [];
      if (layer.parentNode) layer.parentNode.removeChild(layer); document.documentElement.classList.remove('jj-bb-on', 'jj-bb-white');
      if (animStarsWrap) { animStarsWrap._jjForceVisible = true; animStarsWrap.style.transition = 'none'; animStarsWrap.style.opacity = '1'; } };

    /* The wizard: Joe's Seedance take of him (bb-wizard), one clip timed to the speech — stardust arrival on "a wizard
       came to be", the gaze, the staff raised at the doorway, the smug "Poetic, indeed", unease, then the shock on
       "gazed back upon us?". 15.1s of clip across his 19.6s on screen (PHIL_IN → PHIL_OUT), so it plays at 0.77x.
       Sized and placed so his BODY sits where the old sprite stood (lower-left, ~26vh tall): in the clip's frame his
       body spans 21-59% across and 31-87% down, so the 4:3 box is 46.4vh tall and pushed left/up to match. */
    var wiz = document.createElement('video'); wiz.className = 'jj-bbwiz';
    wiz.muted = true; wiz.playsInline = true; wiz.preload = 'auto'; wiz.setAttribute('muted', ''); wiz.setAttribute('playsinline', '');
    wiz.poster = ABASE + 'bb-wizard-poster.webp';
    wiz.innerHTML = '' + jjClipSrc(ABASE + 'bb-wizard') + '';
    /* 40vh box (was 46.4) — a touch smaller, feet kept on the same line (body bottom = 87% of the box) */
    wiz.style.cssText = 'position:absolute;left:calc(2vw - 11.2vh);top:48.2vh;height:40vh;width:auto;aspect-ratio:4/3;opacity:0;transition:opacity .35s ease;transform-origin:40% 87%;filter:drop-shadow(0 0 26px rgba(150,180,255,0.28));pointer-events:none;';
    layer.appendChild(wiz);
    bbTimer(function () {
      try { wiz.currentTime = 0.75; } catch (e) {}                 // skip the opening stardust swirl: its keyed edge reads as a black line on the flash's white
      wiz.playbackRate = 0.73; var pw = wiz.play(); if (pw && pw.catch) pw.catch(function () {});   // 14.35s of clip across the same 19.6s on screen
      wiz.style.transition = 'opacity .6s ease'; wiz.style.opacity = '1';
    }, BB.PHIL_IN);
    bbTimer(function () {                                        // out: shrinks away and drifts left as he fades
      wiz.style.transition = 'opacity 0.9s ease, transform 1s cubic-bezier(.5,0,.75,.4)';
      wiz.style.opacity = '0'; wiz.style.transform = 'translateX(-7vw) scale(.55)';
    }, BB.PHIL_OUT);
    bbTimer(function () { if (wiz.parentNode) wiz.parentNode.removeChild(wiz); }, BB.PHIL_OUT + 1200);

    bbTimer(function () { bigBangFlash(layer); }, BB.FLASH_AT);
    /* the flash goes fully white from "light" until the Rive's white circle closes (~9.0s → ~13.6s after the click): the
       white logo and Menu invert for that stretch so they never vanish into it */
    if (!document.getElementById('jj-bb-white-style')) { var ws = document.createElement('style'); ws.id = 'jj-bb-white-style';
      ws.textContent = '.nav-logo,.menu-container{transition:filter .5s ease!important;}html.jj-bb-white .nav-logo,html.jj-bb-white .menu-container{filter:invert(1);}';
      document.head.appendChild(ws); }
    bbTimer(function () { document.documentElement.classList.add('jj-bb-white'); }, BB.FLASH_AT + 2400);
    bbTimer(function () { document.documentElement.classList.remove('jj-bb-white'); }, 13600);
    bbTimer(function () { spawnBlinkStars(layer); }, BB.STARS_AT);
    bbTimer(function () { spawnDoorway(layer); }, BB.DOOR_AT);
    bbTimer(function () { spawnGalaxies(layer); }, BB.GALAXIES_AT);
    bbTimer(function () { bigBangAliens(); }, BB.ALIENS_AT);
    bbTimer(function () { spawnGazingEyes(layer); }, BB.EYES_AT);
    bbTimer(function () {
      if (animStarsWrap) {
        animStarsWrap._jjForceVisible = true;
        animStarsWrap.style.transition = 'opacity 1.5s ease';
        animStarsWrap.style.opacity = '1';
      }
    }, BB.HSTARS_AT);
    bbTimer(function () { if (window.jjScore) window.jjScore.award('big-bangs', { part: 'home' }); }, BB.PHIL_OUT + 200);
  }

  // "…a single flash of light": a point of light fades in, swells for ~2s, then bursts —
  // a white wash peaks on the word "light" and washes out as the blink stars are born.
  function bigBangFlash(layer) {
    // No filter on the core: a drop-shadow re-rasterizes the layer at every scale step of the
    // burst, which janks weaker GPUs. The radial gradient provides its own glow.
    var core = document.createElement('div');
    core.style.cssText = 'position:absolute;left:50%;top:50%;width:14px;height:14px;border-radius:50%;transform:translate(-50%,-50%) scale(0.2);opacity:0;background:radial-gradient(circle,#fff 0%,rgba(255,255,255,0.85) 30%,rgba(190,215,255,0.35) 60%,rgba(190,215,255,0) 75%);will-change:transform,opacity;transition:opacity 0.6s ease,transform 2.2s cubic-bezier(0.4,0,0.7,0.4);';
    var wash = document.createElement('div');
    wash.style.cssText = 'position:absolute;inset:0;background:#fff;opacity:0;transition:opacity 0.25s ease;';
    layer.appendChild(core); layer.appendChild(wash);
    requestAnimationFrame(function () {
      core.style.opacity = '1';
      core.style.transform = 'translate(-50%,-50%) scale(3)';   // slow swell over the line
    });
    setTimeout(function () {                                     // burst on "flash"
      core.style.transition = 'transform 0.6s cubic-bezier(0.6,0,0.9,0.5),opacity 0.9s ease';
      core.style.transform = 'translate(-50%,-50%) scale(70)';
    }, 2200);
    setTimeout(function () { wash.style.opacity = '0.85'; }, 2550);  // peaks on "light"
    setTimeout(function () {
      wash.style.transition = 'opacity 1.3s ease';
      wash.style.opacity = '0';
      core.style.opacity = '0';
    }, 2850);
    setTimeout(function () {
      if (core.parentNode) core.parentNode.removeChild(core);
      if (wash.parentNode) wash.parentNode.removeChild(wash);
    }, 4600);
  }

  // Lottie runtime, loaded on demand (svg-only "light" build). Nothing else on the
  // site uses lottie, so it's injected here rather than in the Footer Code box.
  var lottieCbs = [], lottieLoading = false;
  function withLottie(cb) {
    if (window.lottie) { cb(window.lottie); return; }
    lottieCbs.push(cb);
    if (lottieLoading) return;
    lottieLoading = true;
    var s = document.createElement('script');
    s.src = 'https://cdn.jsdelivr.net/npm/lottie-web@5.12.2/build/player/lottie_light.min.js';
    s.onload = function () { lottieCbs.forEach(function (f) { f(window.lottie); }); lottieCbs = []; };
    document.head.appendChild(s);
  }

  // "…doorways into another world": a doorway opens in the sky (LottieFiles door,
  // self-contained json in the GitHub repo) and three round glimpses of the site's
  // own worlds — village, woods, castle — drift out of it, then everything slips
  // away as "Poetic, indeed." lands. Degrades to nothing if lottie failed to load.
  var DOORWAY_JSON = 'https://rawcdn.githack.com/jacksonlaptop/joes-journey-code/50efbb480da54f2a61e9dc5dcf2444adfd5598e2/Flow%202%20(2).json';
  var WORLD_GLIMPSES = [
    'https://rawcdn.githack.com/jacksonlaptop/joes-journey-code/50efbb480da54f2a61e9dc5dcf2444adfd5598e2/story-vil-bg.webp',
    'https://rawcdn.githack.com/jacksonlaptop/joes-journey-code/50efbb480da54f2a61e9dc5dcf2444adfd5598e2/story-wood-bg.webp',
    'https://rawcdn.githack.com/jacksonlaptop/joes-journey-code/50efbb480da54f2a61e9dc5dcf2444adfd5598e2/story-cas-bg.webp'
  ];
  /* The doorway beat ("…wondering if they were doorways into another world"). Joe's stone arch — a still for now,
     his Seedance "turning on" clip once it lands — with the tale's village masked into the opening, and his four
     world bubbles popping out of it one after another. Everything the arch doesn't draw is ours, so it stays crisp,
     keys cleanly, and lands on the narration. Timeline from DOOR_AT: in 0-1s, lights up at 1s, bubbles 1.6-2.7s,
     fades out at 4.2s for "Poetic, indeed." */
  var DOOR_WORLDS = [                                                   // [image, where it settles: left %, top % of the arch box]
    ['world-tavern',  -6, 24], ['world-village', 106, 22],
    ['world-woods',  -10, 76], ['world-cave',    110, 74]
  ];
  function spawnDoorway(layer) {
    if (!document.getElementById('jj-door-style')) {
      var st = document.createElement('style'); st.id = 'jj-door-style';
      st.textContent =
        '#jj-door{position:absolute;left:50%;top:9vh;height:min(calc(41vh - 110px),330px);width:auto;aspect-ratio:720/617;transform:translateX(-50%) scale(.6);opacity:0;transition:opacity 1s ease,transform 1.2s cubic-bezier(.34,1.56,.64,1);}' +
        '#jj-door.in{opacity:1;transform:translateX(-50%) scale(1);}#jj-door.out{opacity:0;transition:opacity .9s ease;}' +
        '#jj-door .world{position:absolute;inset:0;background-size:cover;background-position:50% 60%;-webkit-mask:url(' + ABASE + 'arch-hole.png) center/100% 100% no-repeat;mask:url(' + ABASE + 'arch-hole.png) center/100% 100% no-repeat;opacity:0;filter:brightness(2.2) saturate(.4);transition:opacity .7s ease,filter 1.4s ease;}' +
        '#jj-door.on .world{opacity:1;filter:brightness(1) saturate(1);}' +
        '#jj-door .arch{position:absolute;inset:0;width:100%;height:100%;filter:drop-shadow(0 0 0 rgba(255,210,120,0));transition:filter 1.2s ease;}' +
        '#jj-door.on .arch{filter:drop-shadow(0 0 16px rgba(255,205,110,.75)) drop-shadow(0 0 34px rgba(170,90,255,.45)) brightness(1.08);}' +
        '#jj-door .bub{position:absolute;left:50%;top:52%;width:26%;aspect-ratio:1;border-radius:50%;opacity:0;transform:translate(-50%,-50%) scale(.1);' +
          'box-shadow:0 0 0 3px #FFC93D,0 0 0 6px #8B5CF6,0 0 22px rgba(255,200,90,.7),0 0 40px rgba(139,92,246,.5);transition:left 1s cubic-bezier(.34,1.3,.64,1),top 1s cubic-bezier(.34,1.3,.64,1),transform 1s cubic-bezier(.34,1.45,.64,1),opacity .4s ease;}' +
        '#jj-door .bub img{display:block;width:100%;height:100%;border-radius:50%;}' +
        '#jj-door .bub.float{animation:jjDoorBob 3.2s ease-in-out infinite;}' +
        '@keyframes jjDoorBob{0%,100%{translate:0 0}50%{translate:0 -7px}}' +
        '#jj-door .tw{position:absolute;width:9px;height:9px;opacity:0;background:#fff4c8;clip-path:polygon(50% 0,62% 38%,100% 50%,62% 62%,50% 100%,38% 62%,0 50%,38% 38%);filter:drop-shadow(0 0 4px #FFD76A);}' +
        '#jj-door.on .tw{animation:jjDoorTw 1.9s ease-in-out infinite;}' +
        '@keyframes jjDoorTw{0%,100%{opacity:0;scale:.4}50%{opacity:1;scale:1}}';
      document.head.appendChild(st);
    }
    var wrap = document.createElement('div'); wrap.id = 'jj-door';
    var world = document.createElement('div'); world.className = 'world'; world.style.backgroundImage = 'url(' + ABASE + 'story-vil-bg.webp)';
    var arch = document.createElement('img'); arch.className = 'arch'; arch.alt = ''; arch.src = ABASE + 'arch-still.webp';
    wrap.appendChild(world); wrap.appendChild(arch);
    for (var t = 0; t < 10; t++) {                                     // the arch's sparkle: twinkles scattered round the stones
      var tw = document.createElement('i'); tw.className = 'tw';
      var ang = (t / 10) * Math.PI * 2, rx = 44 + Math.random() * 10, ry = 40 + Math.random() * 10;
      tw.style.left = (50 + Math.cos(ang) * rx) + '%'; tw.style.top = (50 + Math.sin(ang) * ry) + '%'; tw.style.animationDelay = (Math.random() * 1.9) + 's';
      wrap.appendChild(tw);
    }
    layer.appendChild(wrap);
    requestAnimationFrame(function () { requestAnimationFrame(function () { wrap.classList.add('in'); }); });
    setTimeout(function () { if (wrap.parentNode) wrap.classList.add('on'); }, 1000);          // it switches on: the runes glow, the world appears
    DOOR_WORLDS.forEach(function (w, i) {
      setTimeout(function () {
        if (!wrap.parentNode) return;
        var bub = document.createElement('div'); bub.className = 'bub';
        var img = document.createElement('img'); img.alt = ''; img.src = ABASE + w[0] + '.webp'; bub.appendChild(img);
        wrap.appendChild(bub);
        requestAnimationFrame(function () { requestAnimationFrame(function () {
          bub.style.opacity = '1'; bub.style.left = w[1] + '%'; bub.style.top = w[2] + '%';      // out of the opening to its spot round the arch
          bub.style.transform = 'translate(-50%,-50%) scale(1)';
          setTimeout(function () { bub.classList.add('float'); bub.style.animationDelay = (-Math.random() * 3.2) + 's'; }, 1000);
        }); });
      }, 1600 + i * 360);
    });
    setTimeout(function () { wrap.classList.add('out'); }, 4200);
    setTimeout(function () { if (wrap.parentNode) wrap.parentNode.removeChild(wrap); }, 5300);
  }

  // Galaxies drift in around the doorway while the wizard wonders,
  // then slip away during "Poetic, indeed."
  function spawnGalaxies(layer) {
    var cfgs = [
      { left: 14, top: 18, size: 95 },
      { left: 72, top: 12, size: 130 },
      { left: 60, top: 60, size: 85 }
    ];
    cfgs.forEach(function (cfg, i) {
      var g = document.createElement('img');
      g.src = ASSET_GALAXY;
      g.style.cssText = 'position:absolute;left:' + cfg.left + 'vw;top:' + cfg.top + 'vh;width:' + cfg.size + 'px;height:auto;opacity:0;transform:scale(0.4) rotate(-25deg);transition:opacity 2s ease,transform 6s ease;filter:drop-shadow(0 0 14px rgba(170,140,255,0.5));';
      layer.appendChild(g);
      setTimeout(function () { g.style.opacity = '0.9'; g.style.transform = 'scale(1) rotate(8deg)'; }, i * 500);
      setTimeout(function () {
        g.style.transition = 'opacity 1.6s ease,transform 2.2s ease';
        g.style.opacity = '0';
        g.style.transform = 'scale(0.7) rotate(25deg)';
      }, 5200 + i * 400);
      setTimeout(function () { if (g.parentNode) g.parentNode.removeChild(g); }, 7400 + i * 400);
    });
  }

  // "…gazed back upon us?": two eyes open in the sky where the wizard is looking,
  // pupils down toward him, blink twice, linger just past the unlock, then slip away.
  function spawnGazingEyes(layer) {
    var wrap = document.createElement('div');
    wrap.style.cssText = 'position:absolute;left:70vw;top:16vh;display:flex;gap:26px;opacity:0;transition:opacity 0.8s ease;filter:drop-shadow(0 0 12px rgba(200,225,255,0.9));';
    var eyes = [];
    for (var i = 0; i < 2; i++) {
      var e = document.createElement('div');
      e.style.cssText = 'width:20px;height:30px;border-radius:50%;background:radial-gradient(circle at 50% 60%, #0a1024 0 26%, rgba(255,255,255,0.98) 34%, rgba(255,255,255,0.7) 70%, rgba(255,255,255,0) 100%);transform:scaleY(0);transition:transform 0.45s cubic-bezier(0.34,1.56,0.64,1);';
      wrap.appendChild(e); eyes.push(e);
    }
    layer.appendChild(wrap);
    function setEyes(sy) { eyes.forEach(function (e) { e.style.transform = 'scaleY(' + sy + ')'; }); }
    requestAnimationFrame(function () {
      wrap.style.opacity = '1';
      setTimeout(function () { setEyes(1); }, 60);
    });
    setTimeout(function () { setEyes(0.08); }, 1500);
    setTimeout(function () { setEyes(1); }, 1700);
    setTimeout(function () { setEyes(0.08); }, 2100);
    setTimeout(function () { setEyes(1); }, 2300);
    setTimeout(function () { wrap.style.opacity = '0'; }, 4200);
    setTimeout(function () { if (wrap.parentNode) wrap.parentNode.removeChild(wrap); }, 5200);
  }

  function spawnBlinkStars(layer) {
    var i;
    for (i = 0; i < 10; i++) {
      (function () {
        var pos = pickStarPosition();
        var size = 6 + Math.random() * 10;
        var d = document.createElement('div');
        d.style.cssText = 'position:absolute;left:' + pos.left + 'vw;top:' + pos.top + 'vh;width:' + size + 'px;height:' + size + 'px;border-radius:50%;opacity:0;transform:scale(0.3);transition:opacity 0.6s ease,transform 0.6s cubic-bezier(0.34,1.56,0.64,1);background:radial-gradient(circle,rgba(255,255,255,0.95) 0%,rgba(255,255,255,0.55) 38%,rgba(255,255,255,0) 72%);filter:drop-shadow(0 0 6px rgba(200,225,255,0.9));';
        layer.appendChild(d);
        var delay = Math.random() * 900;
        setTimeout(function () { d.style.opacity = '1'; d.style.transform = 'scale(1)'; }, delay);
        setTimeout(function () { d.style.animation = 'jj-glow-subtle ' + (1.4 + Math.random()) + 's ease-in-out infinite'; }, delay + 600);
        setTimeout(function () { d.style.animation = ''; d.style.transition = 'opacity 0.9s ease,transform 0.9s ease'; d.style.opacity = '0'; d.style.transform = 'scale(0.5)'; }, BB.STARS_HOLD + delay);
        setTimeout(function () { if (d.parentNode) d.parentNode.removeChild(d); }, BB.STARS_HOLD + delay + 1100);
      })();
    }
    for (i = 0; i < 6; i++) {
      (function () {
        var pos = pickStarPosition();
        var size = 26 + Math.random() * 26;
        var rot = Math.floor(Math.random() * 360);
        var img = document.createElement('img');
        img.src = ASSET_STAR;
        img.style.cssText = 'position:absolute;left:' + pos.left + 'vw;top:' + pos.top + 'vh;width:' + size + 'px;height:auto;opacity:0;transform-origin:center center;transform:rotate(' + rot + 'deg) scale(0.2);transition:opacity 0.7s ease,transform 0.7s cubic-bezier(0.34,1.56,0.64,1);filter:drop-shadow(0 0 8px rgba(200,225,255,0.85));';
        layer.appendChild(img);
        var delay = Math.random() * 1000;
        setTimeout(function () { img.style.opacity = '1'; img.style.transform = 'rotate(' + rot + 'deg) scale(1)'; }, delay);
        setTimeout(function () { img.style.transition = 'opacity 1s ease,transform 1s ease'; img.style.opacity = '0'; img.style.transform = 'rotate(' + (rot + 25) + 'deg) scale(0.6)'; }, BB.STARS_HOLD + delay);
        setTimeout(function () { if (img.parentNode) img.parentNode.removeChild(img); }, BB.STARS_HOLD + delay + 1200);
      })();
    }
  }

  function bigBangAliens() {
    var trio = [
      { src: SPRITE_TL, clip: PEEK.TL, anchor: { top: '80px', left: '0' },    hiddenT: 'translate(-100%, -100%)', peekT: 'translate(-22%, -22%)' },
      { src: SPRITE_TM, clip: PEEK.TM, anchor: { top: '0',    left: '30%' },   hiddenT: 'translate(-50%, -100%)',  peekT: 'translate(-50%, -32%)' },
      { src: SPRITE_TR, anchor: { top: '0',    right: '90px' }, hiddenT: 'translate(0, -100%)',     peekT: 'translate(0, -22%)' }
    ];
    /* Joe's one exception to "never more than two aliens": all three peek over the top on "gazed back upon us?".
       They hold every peek slot so no other alien can come in while they are out. */
    PK.out += trio.length; PK.lastIn = performance.now();
    setTimeout(function () { PK.out = Math.max(0, PK.out - trio.length); PK.lastOut = performance.now(); }, (trio.length - 1) * 300 + BB.ALIENS_HOLD + 700);
    trio.forEach(function (cfg, n) {
      var lag = [0, 300, 600][n];                                  // left, middle, right — a beat apart, in and out
      setTimeout(function () {
      var s = mkPeek(cfg, true); playFrom0(s);
      s.style.cssText = 'position:fixed;width:150px;height:auto;pointer-events:none;z-index:' + BB_Z + ';will-change:transform;transition:transform 0.5s cubic-bezier(0.34,1.5,0.64,1);';
      Object.keys(cfg.anchor).forEach(function (k) { s.style[k] = cfg.anchor[k]; });
      s.style.transform = cfg.hiddenT;
      document.body.appendChild(s);
      requestAnimationFrame(function () { requestAnimationFrame(function () { s.style.transform = cfg.peekT; }); });
      setTimeout(function () { s.style.transition = 'transform 0.4s cubic-bezier(0.5,0,0.75,0)'; s.style.transform = cfg.hiddenT; }, BB.ALIENS_HOLD);
      setTimeout(function () { if (s.parentNode) s.parentNode.removeChild(s); }, BB.ALIENS_HOLD + 700);
      }, lag);
    });
  }

  // ===== Progress bar: fills during the speech, then tracks horizontal-scroll progress to the end =====
  /* h-1202b (lag audit): the track's length is measured once (again on resize / ScrollTrigger refresh), not read from the page every frame (a forced layout each time) */
  window.jjHswMax = (function () { var v = null; function m() { var h = document.querySelector('.horizontal-scroll-wrapper'); v = h ? Math.max(1, h.scrollWidth - window.innerWidth) : null; }
    window.addEventListener('resize', function () { v = null; }); (function hk() { if (window.ScrollTrigger) ScrollTrigger.addEventListener('refresh', function () { v = null; }); else setTimeout(hk, 300); })();
    return function () { if (v == null) m(); return v || 1; }; })();
  function jjScrollProgress() {
    var hsw = document.querySelector('.horizontal-scroll-wrapper');
    if (!hsw) return 0;
    var max = window.jjHswMax();
    return Math.min(1, Math.abs(getTranslateX(hsw)) / max);
  }

  /* h-1128b (lag audit, 28 Nov): the intro's three.js scene keeps drawing (~500 WebGL draws a second) the whole way along, though nothing of it shows
     once you have scrolled (screenshots with and without it are identical). Past the first 200 px it is taken out of the page; back at the top it returns. */
  /* h-1128h: switched off once the intro is over (a skip, or 6 s after the page unlocks), never by scroll position: a Back restored the scroll and hid it on the landing */
  function threeDone() { if (!document.getElementById('jj-3d-css')) { var st = document.createElement('style'); st.id = 'jj-3d-css'; st.textContent = 'html.jj-3d-done #threejs-container{display:none!important;}'; document.head.appendChild(st); } document.documentElement.classList.add('jj-3d-done'); }

  /* h-1128c (Joe, 28 Nov: 'a sprite comes with a cloth and cleans it up ... a little cleaning team assembles and panickly cleans any code left over'):
     the visitor spots leftover code (<title> ... </title> round 'Hey, I'm Joe.'), hovers it (a 'Clean' pill), clicks, and the crew (Mop with a cloth,
     Bucket, Dusty with a broom) rush in, scrub the tags into soap bubbles, bow red-faced and run off. Once per visitor (localStorage jj-tidy; ?tidy=reset).
     COST: still DOM while waiting (no animation at all); the crew exist only for the ~6 s of the clean (Web Animations), then are removed. */
  var TIDY_KEY = 'jj-tidy', CREW = function (k, p) { return ABASE + 'crew-' + k + '-' + p + '.webp'; }, crewLoaded = false;   /* the crew art: Joe's ChatGPT sheet (30 Nov), 15 poses, 216 KB, fetched on the first hover */
  function crewLoad() { if (crewLoaded) return; crewLoaded = true; ['mop', 'bucket', 'dusty'].forEach(function (k) { ['run', 'work', 'bow', 'blame', 'idle'].forEach(function (p) { var im = new Image(); im.decoding = 'async'; im.src = CREW(k, p); }); }); }
  function tidyGet() { try { return JSON.parse(localStorage.getItem(TIDY_KEY) || '{}') || {}; } catch (e) { return {}; } }
  function tidyMark(id) { try { var o = tidyGet(); o[id] = Date.now(); localStorage.setItem(TIDY_KEY, JSON.stringify(o)); } catch (e) {} }
  function tidyCss() { if (document.getElementById('jj-tidy-css')) return; var st = document.createElement('style'); st.id = 'jj-tidy-css';
    st.textContent = '.jj-tidy{position:absolute;inset:0;pointer-events:none;z-index:4;font-family:"Joes Journey Headline",sans-serif;transition:opacity .5s ease;}.jj-tidy.away{opacity:0;}.jj-tidy.away *{pointer-events:none!important;}' +
      '.jj-tidy .tg{position:absolute;pointer-events:auto;cursor:pointer;padding:.15em .35em;border:0;border-radius:.4em;background:none;font:inherit;font-size:clamp(18px,2vw,38px);font-weight:700;line-height:1;white-space:nowrap;color:#9fdcff;opacity:.92;transition:background .25s ease,scale .25s cubic-bezier(.3,1.5,.5,1);}' +
      '.jj-tidy .tg b{font-weight:inherit;color:#ff7df4;}.jj-tidy .tg.o{rotate:-5deg;}.jj-tidy .tg.c{rotate:4deg;}.jj-tidy.hov .tg{background:rgba(255,255,255,.08);scale:1.06;}' +
      '.jj-tidy .note{position:absolute;display:flex;align-items:flex-end;gap:2px;color:#ffe9ff;font-size:clamp(15px,1.35vw,24px);rotate:7deg;white-space:nowrap;text-shadow:0 2px 10px rgba(0,0,0,.6);transition:opacity .4s ease;}' +
      '.jj-tidy .note svg{width:clamp(34px,3vw,52px);height:auto;overflow:visible;fill:none;stroke:#ff7df4;stroke-width:2.6;stroke-linecap:round;stroke-linejoin:round;}' +
      '.jj-tidy .cl{position:absolute;display:flex;align-items:center;gap:.4em;padding:.45em .9em;border-radius:999px;border:1px solid rgba(255,255,255,.5);background:rgba(0,0,0,.55);color:#fff;font-size:clamp(12px,.95vw,16px);font-weight:700;white-space:nowrap;opacity:0;translate:0 6px;transition:opacity .2s ease,translate .25s ease;}' +
      '.jj-tidy.hov .cl{opacity:1;translate:0 0;}.jj-tidy .cl svg{width:1.1em;height:1.1em;}.jj-tidy.busy .note,.jj-tidy.busy .cl{opacity:0!important;}.jj-tidy.busy .tg{pointer-events:none;}' +
      '.jj-tidy .crew{position:absolute;left:0;top:0;width:clamp(60px,5.6vw,104px);pointer-events:none;}.jj-tidy .crew svg{display:block;width:100%;height:auto;overflow:visible;}.jj-tidy .crew img.bd{display:block;width:100%;height:auto;filter:drop-shadow(0 4px 6px rgba(0,0,0,.35));}.jj-tidy .crew .bd,.jj-tidy .crew .tl{transform-box:fill-box;transform-origin:50% 100%;}.jj-tidy .crew.mop .tl{transform-origin:30% 50%;}.jj-tidy .crew.dusty .tl{transform-origin:85% 0;}.jj-tidy .crew .bl{opacity:0;transition:opacity .3s ease;}.jj-tidy .crew.red .bl{opacity:.9;}.jj-tidy .crew .sw{opacity:0;}.jj-tidy .crew.hot .sw{opacity:1;}' +
      '.jj-tidy .emo{position:absolute;left:50%;bottom:96%;transform:translate(-50%,0);opacity:0;pointer-events:none;line-height:1;}.jj-tidy .emo b{display:block;font:900 clamp(22px,2vw,34px)/1 "Joes Journey Headline",sans-serif;color:#fff;-webkit-text-stroke:2px #2b2238;paint-order:stroke;text-shadow:0 2px 4px rgba(0,0,0,.4);}.jj-tidy .emo svg{display:block;width:clamp(22px,2vw,32px);height:auto;fill:none;stroke:#ff3b5c;stroke-width:4.5;stroke-linecap:round;filter:drop-shadow(0 1px 2px rgba(0,0,0,.4));}';
    document.head.appendChild(st); }
  function crewSvg(k) {   /* drawn in code: a round little body, big eyes, a headscarf, blush (on when embarrassed), a sweat drop (while panicking) and a tool */
    var col = { mop: '#ff6fcf', bucket: '#5fd3c8', dusty: '#ffc94a' }[k], dark = '#2b2238';
    var tool = k === 'mop' ? '<g class="tl"><path d="M44 40c6-2 11 1 12 6s-3 9-9 9-9-4-8-8 2-6 5-7z" fill="#7fe3ff"/><path d="M43 46c3 1 6 1 9 0M42 50c3 1 7 1 10 0" stroke="#fff" stroke-width="1.6" stroke-linecap="round" fill="none"/></g>'
      : k === 'bucket' ? '<g class="tl"><path d="M14 44h32l-3 18H17z" fill="#b8c2d6"/><path d="M14 44h32" stroke="#8792ab" stroke-width="2.4" stroke-linecap="round"/><path d="M17 44c2-9 24-9 26 0" stroke="#8792ab" stroke-width="2" fill="none"/><path d="M16 47h28" stroke="#7fe3ff" stroke-width="3" stroke-linecap="round"/></g>'
      : '<g class="tl"><path d="M50 14L40 52" stroke="#9a6a3a" stroke-width="3.2" stroke-linecap="round"/><path d="M33 50c3-2 11-1 13 2l-2 10c-4 1-10 0-13-2z" fill="#e8b04a"/><path d="M36 53l-1 7M40 53v8M44 54l-1 7" stroke="#b47f2a" stroke-width="1.4" stroke-linecap="round"/></g>';
    return '<svg viewBox="0 0 60 70" aria-hidden="true"><ellipse cx="30" cy="66" rx="13" ry="2.6" fill="rgba(0,0,0,.35)"/>' +
      '<g class="bd"><ellipse cx="22" cy="63" rx="5" ry="3" fill="' + dark + '"/><ellipse cx="38" cy="63" rx="5" ry="3" fill="' + dark + '"/>' +
      '<path d="M30 16c13 0 20 10 20 24s-8 22-20 22-20-8-20-22 7-24 20-24z" fill="' + col + '"/>' +
      '<path d="M11 30c4-12 34-12 38 0-6-4-32-4-38 0z" fill="#fff"/><circle cx="20" cy="25" r="1.4" fill="' + col + '"/><circle cx="30" cy="23" r="1.4" fill="' + col + '"/><circle cx="40" cy="25" r="1.4" fill="' + col + '"/><path d="M48 28l7-3-2 6z" fill="#fff"/>' +
      '<ellipse cx="23" cy="38" rx="4.2" ry="5" fill="#fff"/><ellipse cx="37" cy="38" rx="4.2" ry="5" fill="#fff"/><circle class="ey" cx="24" cy="39" r="2.3" fill="' + dark + '"/><circle class="ey" cx="38" cy="39" r="2.3" fill="' + dark + '"/>' +
      '<path d="M26 48c2 2 6 2 8 0" stroke="' + dark + '" stroke-width="1.8" fill="none" stroke-linecap="round"/>' +
      '<g class="bl"><ellipse cx="17" cy="46" rx="4" ry="2.4" fill="#ff4d6d"/><ellipse cx="43" cy="46" rx="4" ry="2.4" fill="#ff4d6d"/></g>' +
      '<path class="sw" d="M50 18c2 3 3 5 3 6.5a3 3 0 0 1-6 0c0-1.5 1-3.5 3-6.5z" fill="#9fe7ff"/>' + tool + '</g></svg>';
  }
  function tidyTitle() {
    if (/[?&]tidy=reset/.test(location.search)) { try { var o0 = tidyGet(); delete o0.title; localStorage.setItem(TIDY_KEY, JSON.stringify(o0)); } catch (e) {} }
    if (tidyGet().title || /[?&]tidy=0/.test(location.search) || document.querySelector('.jj-tidy')) return;
    var wr = document.querySelector('.horizontal-scroll-content_wrapper._1 .text-align-wrapper.left'), p = wr && wr.querySelector('.intro-text'); if (!p) return;
    tidyCss();
    var lay = document.createElement('div'); lay.className = 'jj-tidy';
    lay.innerHTML = '<button type="button" class="tg o" data-cursor="hover" aria-label="Clean up the leftover code"><b>&lt;</b>title<b>&gt;</b></button><button type="button" class="tg c" data-cursor="hover" aria-label="Clean up the leftover code"><b>&lt;/</b>title<b>&gt;</b></button>' +
      '<span class="note"><svg viewBox="0 0 50 40"><path d="M47 6C33 2 15 8 9 28"/><path d="M4 20l5 9 8-6"/></svg>Clean me!</span>' +
      '<span class="cl"><svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="6" cy="12" r="4" fill="#bfe9ff"/><circle cx="13" cy="7" r="3" fill="#e9d4ff"/><circle cx="14" cy="14" r="2.2" fill="#fff"/></svg>Clean</span>';
    wr.appendChild(lay);
    var o = lay.querySelector('.tg.o'), c = lay.querySelector('.tg.c'), note = lay.querySelector('.note'), cl = lay.querySelector('.cl');
    function place() { var rg = document.createRange(); rg.selectNodeContents(p); var rs = [].slice.call(rg.getClientRects()).filter(function (q) { return q.width > 2; }); if (!rs.length) return;
      var wb = wr.getBoundingClientRect(), a = rs[0], z = rs[rs.length - 1], ow = o.offsetWidth, oh = o.offsetHeight, cw = c.offsetWidth;
      /* the opening tag sits just above the start of the line (the companion parks beside the words on the left); the closing one after 'Joe.' */
      var l = a.left - wb.left - ow * .35, top = a.top - wb.top - oh - 2, cx = z.right - wb.left + 10, cy = z.top - wb.top + (z.height - oh) / 2;
      if (z.right + 10 + cw > innerWidth - 8) { cx = z.right - wb.left - cw; cy = z.bottom - wb.top + 4; }   /* no room on the right: under the end of the line */
      o.style.left = l + 'px'; o.style.top = top + 'px'; c.style.left = cx + 'px'; c.style.top = cy + 'px';
      var nl = cx + cw * .2, nt = cy - note.offsetHeight - 10; if (wb.left + nl + note.offsetWidth > innerWidth - 8) nl = innerWidth - 8 - wb.left - note.offsetWidth;
      note.style.left = nl + 'px'; note.style.top = nt + 'px'; cl.style.left = (cx + cw / 2 - cl.offsetWidth / 2) + 'px'; cl.style.top = (cy + oh + 8) + 'px'; }
    place(); setTimeout(place, 600); window.addEventListener('resize', place);
    var awayFn = function () { lay.classList.toggle('away', (window.scrollY || 0) > 150); }; window.addEventListener('scroll', awayFn, { passive: true }); awayFn();
    [o, c].forEach(function (t) { t.addEventListener('pointerenter', crewLoad); t.addEventListener('pointerdown', crewLoad); t.addEventListener('pointerenter', function () { var wl = wr.getBoundingClientRect().left, x = t.offsetLeft + t.offsetWidth + 8, y = t.offsetTop + (t.offsetHeight - cl.offsetHeight) / 2;   /* the Clean pill beside the tag (under it if the screen ends) */
      if (wl + x + cl.offsetWidth > innerWidth - 8) { x = t.offsetLeft + t.offsetWidth / 2 - cl.offsetWidth / 2; y = t.offsetTop - cl.offsetHeight - 6; } cl.style.left = x + 'px'; cl.style.top = y + 'px'; lay.classList.add('hov'); }); t.addEventListener('pointerleave', function () { lay.classList.remove('hov'); }); t.addEventListener('click', function (e) { e.stopPropagation(); clean(); }); });
    function bye() { window.removeEventListener('resize', place); window.removeEventListener('scroll', awayFn); lay.remove(); }
    function clean() {   /* h-1201a (Joe: 'too long and distracting, maybe not all 3 at once ... remove the speech but add ? or ! or the angry 3 lines'): one or two of the
                           crew, about 3 s, no words: a symbol pops over a head instead ('!', '?' or an anime anger mark) */
      if (lay.classList.contains('busy')) return; lay.classList.add('busy'); lay.classList.remove('hov'); tidyMark('title');
      var reduce = false; try { reduce = matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) {}
      if (reduce || !lay.animate) { [o, c].forEach(function (t) { t.style.transition = 'opacity .5s ease'; t.style.opacity = '0'; }); setTimeout(bye, 600); return; }
      var wb = wr.getBoundingClientRect(), ob = o.getBoundingClientRect(), cb = c.getBoundingClientRect(), fx = window.jjFx;
      var team = ['mop', 'bucket', 'dusty'].sort(function () { return Math.random() - .5; }).slice(0, Math.random() < .5 ? 1 : 2);
      var mk = function (k) { var d = document.createElement('div'); d.className = 'crew ' + k; d.innerHTML = '<img class="bd" alt="" src="' + CREW(k, 'run') + '" style="transform:scaleX(-1)"><i class="emo"></i>'; lay.appendChild(d); return d; };
      var pose = function (d, k, p, flip) { var im = d.querySelector('.bd'); im.src = CREW(k, p); im.style.transform = flip ? 'scaleX(-1)' : ''; };
      var crew = team.map(mk), W = crew[0].offsetWidth, H = W * 1.1, offR = innerWidth - wb.left + 40;
      var spot = function (r, dx) { return [r.left - wb.left + r.width / 2 - W / 2 + (dx || 0), r.top - wb.top + r.height / 2 - H * .62]; };
      var go = function (el, from, to, ms, delay) { el.style.transform = 'translate(' + to[0] + 'px,' + to[1] + 'px)';
        el.animate([{ transform: 'translate(' + from[0] + 'px,' + from[1] + 'px)' }, { transform: 'translate(' + to[0] + 'px,' + to[1] + 'px)' }], { duration: ms, delay: delay || 0, easing: 'cubic-bezier(.3,.8,.35,1)', fill: 'backwards' });
        el.animate([{ translate: '0 0' }, { translate: '0 -6px' }, { translate: '0 0' }], { duration: 170, iterations: Math.max(2, Math.round(ms / 170)), delay: delay || 0 }); };
      var foam = function (t, sweep) { var r = t.getBoundingClientRect();
        t.animate(sweep ? [{ opacity: .92, transform: 'translate(0,0) rotate(0)' }, { opacity: 0, transform: 'translate(26px,22px) rotate(22deg) scale(.4)' }] : [{ opacity: .92, transform: 'scale(1)', filter: 'blur(0)' }, { opacity: 0, transform: 'scale(.8)', filter: 'blur(3px)' }], { duration: 750, easing: 'ease-in', fill: 'forwards' });
        if (fx) fx.drops(r.left + r.width / 2, r.top + r.height / 2, sweep ? { n: 5, c: ['#b9a98f', '#d9ccb4'], dir: Math.PI * .1, spread: 1.4, sp: 60, z: 2, gr: 300, life: 600 } : { n: 7, c: ['#ffffff', '#bfe9ff', '#e9d4ff'], dir: -Math.PI / 2, spread: 2, sp: 70, z: 3.4, gr: -60, life: 1000 }); };
      var work = function (d, k) { pose(d, k, 'work'); d.animate([{ rotate: '0deg' }, { rotate: '-6deg' }, { rotate: '5deg' }, { rotate: '0deg' }], { duration: 280, iterations: 3 }); };
      var EMO = { '!': '<b>!</b>', '?': '<b>?</b>', 'x': '<svg viewBox="0 0 40 40"><path d="M15 5c0 6-4 10-10 10M25 5c0 6 4 10 10 10M15 35c0-6-4-10-10-10M25 35c0-6 4-10 10-10"/></svg>' };
      var react = function (d, k, i) { var e = ['!', '?', 'x'][Math.floor(Math.random() * 3)], em = d.querySelector('.emo'); em.innerHTML = EMO[e]; em.className = 'emo e' + (e === 'x' ? 'x' : '');
        pose(d, k, e === 'x' ? 'blame' : e === '?' ? 'idle' : 'bow', e === '?' && i % 2 === 1);
        em.animate([{ opacity: 0, transform: 'translate(-50%,6px) scale(.3)' }, { opacity: 1, transform: 'translate(-50%,-4px) scale(1.2)', offset: .45 }, { opacity: 1, transform: 'translate(-50%,0) scale(1)' }], { duration: 380, delay: i * 120, easing: 'cubic-bezier(.3,1.6,.5,1)', fill: 'both' }); };
      var A = spot(ob, -W * .35), B = spot(cb, W * .55);
      if (crew.length === 2) {   /* two: one per tag, at the same time */
        go(crew[0], [offR, A[1] + 10], A, 650); go(crew[1], [offR + 60, B[1]], B, 700, 80);
        setTimeout(function () { work(crew[0], team[0]); work(crew[1], team[1]); foam(o, false); foam(c, true); }, 760);
        setTimeout(function () { react(crew[0], team[0], 0); react(crew[1], team[1], 1); }, 1700);
      } else {   /* one: the closing tag first (it's nearer), then the opening one */
        go(crew[0], [offR, B[1]], B, 600);
        setTimeout(function () { work(crew[0], team[0]); foam(c, true); }, 640);
        setTimeout(function () { pose(crew[0], team[0], 'run', true); go(crew[0], B, A, 420); }, 1250);
        setTimeout(function () { work(crew[0], team[0]); foam(o, false); }, 1700);
        setTimeout(function () { react(crew[0], team[0], 0); }, 2350);
      }
      setTimeout(function () {   /* and off they run, right */
        crew.forEach(function (d, i) { pose(d, team[i], 'run'); var em = d.querySelector('.emo'); em.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 200, fill: 'forwards' });
          var m = /translate\(([-\d.]+)px,\s*([-\d.]+)px\)/.exec(d.style.transform) || [0, 0, 0];
          d.animate([{ transform: d.style.transform }, { transform: 'translate(' + offR + 'px,' + m[2] + 'px)' }], { duration: 650, delay: i * 80, easing: 'cubic-bezier(.5,0,.8,.4)', fill: 'forwards' }); });
        if (fx) fx.sparkle(wb.left + (ob.left + cb.right) / 2 - wb.left, wb.top + ob.top - wb.top, true);
        setTimeout(bye, 900);
      }, crew.length === 2 ? 2650 : 3250);
    }
  }
  function setupProgressBar() {
    if (!document.getElementById('jj-hud-style')) {
      var st = document.createElement('style');
      st.id = 'jj-hud-style';
      st.textContent =
        '#jj-progress{position:fixed;bottom:0;left:0;height:5px;width:0;z-index:9996;border-radius:0 999px 999px 0;background:linear-gradient(180deg,rgba(255,255,255,.55),rgba(255,255,255,0) 60%),linear-gradient(90deg,#8f5cff,#c44dff 30%,#ff00f5 70%,#ff8ff7);background-size:100% 100%,100vw 100%;box-shadow:0 0 10px rgba(255,0,245,.55),0 -1px 6px rgba(190,110,255,.35);opacity:0;transition:opacity 0.5s ease;pointer-events:none;}';
      document.head.appendChild(st);
    }

    var bar = document.createElement('div'); bar.id = 'jj-progress';
    document.body.appendChild(bar);
    requestAnimationFrame(function () { bar.style.opacity = '1'; });

    var start = Date.now();
    var FILL_UNTIL = UNLOCK_SCROLL_AT;
    progressSkip = function () { start = Date.now() - FILL_UNTIL; wake(); };  // fill over the speech; once scroll unlocks, track scroll to the end
    /* h-1128a (Joe: 'the liquid'): a goo bead rides the bar's head and wobbles while it moves, a splash at every tenth of the way, a big one at the end.
       The loop no longer runs every frame for ever: it fills over the speech, then wakes only for a moment after each scroll (the scrub settles in that time). */
    var liq = window.jjFx && window.jjFx.liquid ? window.jjFx.liquid(bar, { size: 11 }) : null, lastP = -1, lastDec = -1, ended = false, until = 0, looping = false;
    function setP(p, scrolling) {
      if (Math.abs(p - lastP) < 0.0004) return; bar.style.width = (p * 100) + '%'; lastP = p; if (liq) { var nw = Date.now(); if (nw - (setP.t || 0) > 400) { setP.t = nw; liq.move(900); } }   /* h-1202b: the bead re-armed 2-3x a second (move() measures the bar) */
      if (!scrolling) return; var d = Math.floor(p * 10);
      if (lastDec < 0) lastDec = d; else if (d > lastDec && p < 0.98) { lastDec = d; if (liq) liq.bump(); }
      if (p >= 0.98) { if (!ended) { ended = true; if (liq) liq.bump(true); } if (window.jjScore) { window.jjScore.award('scroll'); window.jjScore.award('scroll-star'); } } // Space theme + journey star
    }
    function tick() {
      var e = Date.now() - start;
      if (e < FILL_UNTIL) { setP(Math.min(1, e / FILL_UNTIL), false); requestAnimationFrame(tick); return; }
      setP(jjScrollProgress(), true);
      if (Date.now() < until) requestAnimationFrame(tick); else looping = false;
    }
    function wake() { until = Date.now() + 1600; if (!looping && Date.now() - start >= FILL_UNTIL) { looping = true; requestAnimationFrame(tick); } }
    ['scroll', 'wheel', 'touchmove', 'keydown', 'resize'].forEach(function (ev) { window.addEventListener(ev, wake, { passive: true }); });
    looping = true; requestAnimationFrame(tick);
  }

  document.addEventListener('click', function (e) {
    if (triggered) return;
    // A landing container can also have only "Click to Begin" as its text.
    // Match the actual CTA, never a background ancestor with matching text.
    var node = e.target && e.target.closest ? e.target.closest('.enter-link_wrapper') : null;
    if (!node) return;
    while (node && node !== document.body) {
      var text = (node.textContent || '').trim().toLowerCase();
      if (text === 'click to begin') {
        triggered = true;
        if (window.jjBigBangRive) window.jjBigBangRive();   /* h-1202d: at the latest (Webflow plays it 3 s after the press) */
        if (!window.JJ_JOURNEY) { try { history.pushState({ jjJourney: 1 }, '', '/journey'); window.JJ_JOURNEY = true; window.addEventListener('popstate', function () { if (!/\/journey\/?$/.test(location.pathname)) location.reload(); }); } catch (x) {} }   /* h-1202a: the intro is over, this is the journey now */
        if (window.jjScore && !(window.jjAudio && window.jjAudio.muted)) window.jjScore.award('sound-on', { x: e.clientX, y: e.clientY });
        lockScroll();
        runBigBang();
        introEndsAt = Date.now() + POST_CLICK_DELAY + UNLOCK_SCROLL_AT; setTimeout(introSkipShow, 2500 + POST_CLICK_DELAY);

        landingTimers.forEach(clearTimeout);
        landingTimers = [];

        if (alienShown) {
          makeAlienHappy(); mood('bye', false, null, true);        // delighted, a wave, and off he shoots — cut straight to it, he must not duck out and back first
          hideAlienSpeech();
        } else {
          popUpAlienSmileFallback();
        }
        setTimeout(hideSittingAlienForever, ALIEN_HIDE_AFTER_CLICK);

        var sticky      = document.querySelector('.sticky-scroll-wrapper');
        var firstTexts  = findFirstPanelTexts();
        var nextScenes  = findAllNextScenes();
        var enterLinks  = document.querySelectorAll('.enter-link_wrapper');

        bgEnabled = false; update();
        if (sticky) sticky.classList.add('jj-wait-hidden');
        firstTexts.forEach(function (t) { t.classList.add('jj-first-text-hidden'); });
        nextScenes.forEach(function (b) { b.classList.add('jj-next-scene-hidden'); });
        enterLinks.forEach(function (el) {
          el.style.setProperty('pointer-events', 'none', 'important');
          if (el._jjPink) return;                                    // the begin gate already pressed this one pink
          // Cancel any Webflow/CSS reveal animation still controlling this button,
          // otherwise it overrides our opacity and the button never fades.
          if (el.getAnimations) el.getAnimations().forEach(function (a) { try { a.cancel(); } catch (e) {} });
          if (getComputedStyle(el).position === 'static') el.style.setProperty('position', 'relative', 'important');
          el.style.setProperty('overflow', 'hidden', 'important');
          // Pressed-state pink: pure CSS so it never depends on GSAP/rAF timing.
          var pink = document.createElement('div');
          pink.style.cssText = 'position:absolute;left:50%;top:50%;width:300%;height:300%;border-radius:50%;background:#FF00F5;z-index:1;pointer-events:none;transform:translate(-50%,-50%) scale(0);transition:transform 0.45s cubic-bezier(0.2,0.7,0.3,1);';
          el.appendChild(pink);
          setTimeout(function () { pink.style.transform = 'translate(-50%,-50%) scale(1)'; }, 30);
          // Hold the pink ~1s, then fade the whole button out.
          el.style.setProperty('transition', 'opacity 0.6s ease', 'important');
          setTimeout(function () { el.style.setProperty('opacity', '0', 'important'); }, 1000);
          setTimeout(function () { el.style.setProperty('display', 'none', 'important'); }, 1650);
        });
        document.querySelectorAll('.jj-intro-deco').forEach(function (el) {
          el.style.transition = 'opacity 1.2s ease';
          el.style.opacity = '0';
          setTimeout(function () { el.style.display = 'none'; }, 1300);
        });

        setTimeout(function () {
          setupAllTextEffects(firstTexts);
          scheduleHorizontalSprite();
          startSubtitleGrowth();

          function revealSticky() {
            if (sticky) { sticky.classList.remove('jj-wait-hidden'); sticky.classList.add('jj-wait-revealing'); }
            bgEnabled = true; update();
          }
          function revealNextScenes() {
            nextScenes.forEach(function (b) {
              b.classList.remove('jj-next-scene-hidden');
              b.classList.add('jj-next-scene-revealing');
            });
          }
          var typedFirst = false;
          function revealTypewriter() {
            if (typedFirst) return; typedFirst = true;
            fadeOutSubtitle();
            if (window.jjFlyerIn) window.jjFlyerIn(firstTexts);            // Joe flies in from the left as "Hey, I'm Joe" types
            if (window.jjSay) window.jjSay('this-is-joe', { delay: 300, wait: true });   // after the big speech: 'this is Joe'
            firstTexts.forEach(function (el) {
              el.classList.remove('jj-first-text-hidden');
              el.style.opacity = '1';
              var chars = el._jjChars || splitPanelText(el, true);
              var i = 0;
              (function step() {
                if (i < chars.length) { chars[i].style.opacity = '1'; i++; setTimeout(step, 20); }
                else startFloatLoop();
              })();
            });
          }

          var seq = [[revealSticky, STICKY_REVEAL_AT], [revealNextScenes, NEXT_SCENE_AT], [revealTypewriter, TYPEWRITER_AT], [unlockScroll, UNLOCK_SCROLL_AT]];
          seq.forEach(function (q) { q.push(setTimeout(function () { q[3] = true; q[0](); }, q[1])); });
          setupProgressBar();
          introSkipRun = function () { seq.forEach(function (q) { if (q[3]) return; clearTimeout(q[2]); q[3] = true; try { q[0](); } catch (e) {} }); if (progressSkip) progressSkip(); };
        }, POST_CLICK_DELAY);

        return;
      }
      node = node.parentElement;
    }
  }, true);

  /* h-1128h (Joe: 'back takes them all the way back to the landing page'): picking Story Time or a case study remembers it (sessionStorage jj-home-return);
     a Back to the homepage then goes straight to the chooser under a dark cover: Click to begin and the skip run unseen, the page scrolls to the end
     (intro.js opens the chooser there), and the cover lifts. A fresh visit (not a Back) never does this. */
  /* h-1201c (UX audit H5): a Back from Storytime or a case study goes straight to the picker that /?choose= opens at once (the old way ran the intro
     under a dark cover for 10 s+). 'choice' = Story Time or Work, 'work' = the Work view. */
  (function returnToChooser() {
    var want = ''; try { want = sessionStorage.getItem('jj-home-return') || ''; sessionStorage.removeItem('jj-home-return'); } catch (e) {}
    var nav = {}; try { nav = (performance.getEntriesByType('navigation') || [])[0] || {}; } catch (e) {}
    if (!want || /[?&]choose=/.test(location.search) || nav.type !== 'back_forward') return;
    if (want === 'chooser') want = 'choice';
    try { document.documentElement.style.background = '#05070f'; } catch (e) {}
    location.replace('/journey?choose=' + (want === 'work' ? 'work' : 'choice'));
  })();
  function getTranslateX(el) {
    var t = (el && el.style && el.style.transform) || '';
    var m = t.match(/translate(?:3d|X)?\(\s*(-?[\d.]+)/);
    if (m) return parseFloat(m[1]);
    m = t.match(/matrix(?:3d)?\(([^)]+)\)/);
    if (m) { var nums = m[1].split(',').map(function (s) { return parseFloat(s); }); return nums.length === 16 ? nums[12] : nums[4]; }
    return 0;
  }
  function imgRenderedWidth(img, viewH) {
    return (img.naturalWidth && img.naturalHeight) ? img.naturalWidth * (viewH / img.naturalHeight) : img.offsetWidth;
  }

  function buildAnimStarsInner(wrap) {
    var inner = document.createElement('div');
    inner.id = 'jj-anim-stars-inner';
    inner.style.cssText = 'position: absolute; top: 0; left: 0; width: 300vw; height: 100vh; will-change: transform;';
    wrap.appendChild(inner);
    for (var i = 0, nS = [16, 26, 34, 40][window.jjQL()]; i < nS; i++) {   /* h-1107a: fewer stars in the lighter levels */
      var star = document.createElement('img');
      star.src = ASSET_STAR;
      var size = 8 + Math.random() * 22;
      star.style.cssText = 'position: absolute; pointer-events: none; width: ' + size + 'px; height: auto;';
      star.style.left = (Math.random() * 98) + '%';
      star.style.top  = (Math.random() * 92) + '%';
      star.style.transformOrigin = 'center center';
      star.style.animation = 'jj-twinkle ' + (1.5 + Math.random() * 2.5) + 's ease-in-out ' + (Math.random() * 3) + 's infinite';
      inner.appendChild(star);
    }
    for (var i = 0; i < 5; i++) {
      var moon = document.createElement('img');
      moon.src = ASSET_MOON;
      var size = 50 + Math.random() * 70;
      moon.style.cssText = 'position: absolute; pointer-events: none; width: ' + size + 'px; height: auto;';
      moon.style.left = (8 + i * 18 + Math.random() * 6) + '%';
      moon.style.top  = (Math.random() < 0.5 ? Math.random() * 14 : 84 + Math.random() * 10) + '%';
      moon.style.animation = 'jj-glow-subtle ' + (3.5 + Math.random() * 2) + 's ease-in-out ' + (Math.random() * 2) + 's infinite';
      inner.appendChild(moon);
    }
    for (var i = 0; i < 5; i++) {
      var g = document.createElement('img');
      g.src = ASSET_GALAXY;
      var size = 33 + Math.random() * 27;
      g.style.cssText = 'position: absolute; pointer-events: none; width: ' + size + 'px; height: auto;';
      g.style.left = (4 + i * 18 + Math.random() * 6) + '%';
      g.style.top  = (10 + Math.random() * 65) + '%';
      g.style.transformOrigin = 'center center';
      g.style.animation = (i % 2 ? 'jj-swirl-reverse ' : 'jj-swirl ') + (9 + Math.random() * 7).toFixed(1) + 's cubic-bezier(.45,0,.55,1) ' + (-Math.random() * 12).toFixed(1) + 's infinite';   // drift, a burst of spin, settle — each on its own clock
      inner.appendChild(g);
    }
    return inner;
  }

  function initParallax() {
    var allContainer = document.querySelector('.all_container_wrapper');
    var hsw          = document.querySelector('.horizontal-scroll-wrapper');
    var pinnedEl     = document.querySelector('.sticky-scroll-flex-container');
    var moonBg       = document.querySelector('.moon-background');
    if (!allContainer || !hsw || !pinnedEl || !moonBg) { setTimeout(initParallax, 200); return; }
    allContainer.appendChild(frontWrap);
    moonBg.style.setProperty('z-index', '-2', 'important');

    animStarsWrap = document.createElement('div');
    animStarsWrap.id = 'jj-anim-stars-wrap';
    if (allContainer.nextSibling) allContainer.parentNode.insertBefore(animStarsWrap, allContainer.nextSibling);
    else allContainer.parentNode.appendChild(animStarsWrap);
    animStarsInner = buildAnimStarsInner(animStarsWrap);

    update = function () {
      var op = bgEnabled ? '1' : '0';
      backWrap.style.opacity  = op;
      frontWrap.style.opacity = op;
      if (!bgEnabled) {
        if (animStarsWrap) { animStarsWrap.style.opacity = animStarsWrap._jjForceVisible ? '1' : '0'; animStarsWrap.classList.toggle('jj-zz', !animStarsWrap._jjForceVisible); }   /* h-1107a: unseen = its animations held */
        return;
      }
      var x     = getTranslateX(hsw);
      var viewH = window.innerHeight;
      var viewW = window.innerWidth;
      var maxTranslate = window.jjHswMax ? window.jjHswMax() : Math.max(1, hsw.scrollWidth - viewW);   /* h-1202b: cached */
      var progress     = Math.min(1, Math.abs(x) / maxTranslate);
      // Fade the star field out over the last stretch so the scroll doesn't end on stars-on-black.
      var endFade = progress > 0.78 ? Math.max(0, (0.93 - progress) / 0.15) : 1;
      if (animStarsWrap) { animStarsWrap.style.opacity = String(endFade); animStarsWrap.classList.toggle('jj-zz', endFade <= 0); }
      var backTravel  = Math.max(0, imgRenderedWidth(back,  viewH) - viewW);
      var frontTravel = Math.max(0, imgRenderedWidth(front, viewH) - viewW);
      back.style.transform  = 'translateX(' + (-progress * backTravel  * BACK_SPEED) + 'px)';
      front.style.transform = 'translateX(' + (-progress * frontTravel * FRONT_SPEED) + 'px)';
      if (animStarsInner) {
        var animTravel = Math.max(0, animStarsInner.offsetWidth - viewW);
        animStarsInner.style.transform = 'translateX(' + (-progress * animTravel * ANIM_STARS_SPEED) + 'px)';
      }
    };

    new MutationObserver(update).observe(hsw, { attributes: true, attributeFilter: ['style'] });
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update, { passive: true });
    back.addEventListener('load',  update);
    front.addEventListener('load', update);
    update();
  }

  if (document.readyState === 'complete') initParallax();
  else window.addEventListener('load', initParallax);
})();

/* ===== Planet Hunter: Jupiter + Mars, driven by the horizontal SCROLL (not the clock). Paths traced from the original "mars" Rive
   (which held both planets): Jupiter enters top-right, swoops through the bottom and leaves top-left; Mars enters top-right later and
   slides down to leave bottom-left. Progress = how far the host element has travelled across the viewport, eased each frame so the
   motion stays one fluid movement. The Rive canvas is hidden; the outline art flies; a click pops the FILLED art in (the flight
   carries on) and ticks Planet Hunter (2 parts). ===== */
(function () {
  var PGB = window.JJ_SCORE_BASE || 'https://rawcdn.githack.com/jacksonlaptop/joes-journey-code/50efbb480da54f2a61e9dc5dcf2444adfd5598e2/';   // JJ_SCORE_BASE: local preview override
  var ART = { jupiter: { line: PGB + 'score-jupiter-line.webp', fill: PGB + 'score-jupiter.webp', w: 11.5, from: 0.0,  to: 0.98 },
              mars:    { line: PGB + 'score-mars-line.webp',    fill: PGB + 'score-mars.webp',    w: 6.4,  from: 0.03, to: 0.98 } };   // both in from the first scroll, together, for the "Jupiter and Mars" line
  /* [u, left%, top%] along each planet's own path (u 0→1), % of the 16:9 box */
  var PATH = { jupiter: [[0,103,17],[.15,79.7,32],[.27,68.9,57],[.4,57.7,83],[.5,46,86.6],[.54,38,86.6],[.66,21.4,68],[.78,11.9,41],[.9,3,17.5],[1,-4,12]],
               mars:    [[0,98,19],[.12,88.3,15],[.24,75.3,15],[.36,60.7,23],[.48,49.3,41],[.6,40.7,59],[.72,31.1,71.6],[.84,19.3,79],[.94,8.4,83],[1,-4,87]] };
  function at(path, u) {                                  // Catmull-Rom through the traced points → no kinks
    u = Math.max(0, Math.min(1, u)); var i = 0; while (i < path.length - 2 && path[i + 1][0] < u) i++;
    var p0 = path[Math.max(0, i - 1)], p1 = path[i], p2 = path[i + 1], p3 = path[Math.min(path.length - 1, i + 2)];
    var t = (u - p1[0]) / Math.max(1e-6, p2[0] - p1[0]), t2 = t * t, t3 = t2 * t;
    function cr(a, b, c, d) { return 0.5 * ((2 * b) + (-a + c) * t + (2 * a - 5 * b + 4 * c - d) * t2 + (-a + 3 * b - 3 * c + d) * t3); }
    return [cr(p0[1], p1[1], p2[1], p3[1]), cr(p0[2], p1[2], p2[2], p3[2])];
  }
  var st = document.createElement('style');
  st.textContent = '.jj-planets>canvas{display:none!important;}.jj-planets{position:relative;}' +
    '.jj-planets .jj-pl-box{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);pointer-events:none;}' +
    '.jj-planets .jj-pl{position:absolute;left:0;top:0;translate:-50% -50%;pointer-events:none;cursor:pointer;will-change:left,top;}' +
    '.jj-planets .jj-pl.jupiter{width:11.5%;}.jj-planets .jj-pl.mars{width:6.4%;}' +
    '.jj-planets .jj-pl .box{position:relative;width:100%;aspect-ratio:1;}' +
    '.jj-planets .jj-pl img{position:absolute;inset:0;width:100%;height:100%;object-fit:contain;display:block;pointer-events:auto;transition:opacity .5s ease,transform .7s cubic-bezier(.34,1.56,.64,1),filter .3s ease;}' +
    '.jj-planets .jj-pl img.fill{opacity:0;transform:scale(.55);pointer-events:none;}.jj-planets .jj-pl.lit img.fill{opacity:1;transform:scale(1.2);}.jj-planets .jj-pl.lit img.line{opacity:0;pointer-events:none;}' +
    '.jj-planets .jj-pl:not(.lit):hover img.line{filter:drop-shadow(0 0 14px rgba(199,231,255,.95));}';
  document.head.appendChild(st);
  function planet(name) {
    var a = ART[name], el = document.createElement('div'); el.className = 'jj-pl ' + name; el.setAttribute('data-cursor', 'hover');
    el.innerHTML = '<div class="box"><img class="line" src="' + a.line + '" alt=""><img class="fill" src="' + a.fill + '" alt=""></div>';
    el.addEventListener('click', function (e) {
      if (el.classList.contains('lit')) return; el.classList.add('lit');
      if (window.jjScore) window.jjScore.award('planets', { part: name, x: e.clientX, y: e.clientY });
    });
    return el;
  }
  function wire(host) {
    if (host._jjPlanets || host.classList.contains('jj-pl') || host.closest('.jj-planets')) return;   // our own Mars carries class "mars" — never wire it as a host
    host._jjPlanets = true; host.classList.add('jj-planets');
    var box = document.createElement('div'); box.className = 'jj-pl-box';
    var els = { jupiter: planet('jupiter'), mars: planet('mars') }; box.appendChild(els.jupiter); box.appendChild(els.mars); host.appendChild(box);
    function fit() { var w = host.clientWidth, h = host.clientHeight; if (!w || !h) return; var bw = Math.min(w, h * 16 / 9); box.style.width = bw + 'px'; box.style.height = (bw * 9 / 16) + 'px'; }
    fit(); if (window.ResizeObserver) new ResizeObserver(fit).observe(host); window.addEventListener('resize', fit);
    /* progress comes from the HORIZONTAL SCROLL itself (the host is a fixed layer that never moves): the moment Webflow reveals
       the host (opacity > 0) marks P0; the planets then cross the sky over the next ~1.1 screens of scroll — forwards and back. */
    var hsw = document.querySelector('.horizontal-scroll-wrapper');
    function tx(el) { var t = (el && el.style && el.style.transform) || '', m = t.match(/translate(?:3d|X)?\(\s*(-?[\d.]+)/); if (m) return parseFloat(m[1]);
      m = t.match(/matrix(?:3d)?\(([^)]+)\)/); if (m) { var n = m[1].split(',').map(parseFloat); return n.length === 16 ? n[12] : n[4]; } return 0; }
    var P0 = null, shown = -1, last = null, t0 = performance.now(), visAt = -1e9, visIs = false, allOut = false;
    /* h-1010a: this loop ran getComputedStyle on every frame of the whole homepage (a forced style pass each time: 149 ms a second on a mid laptop), and wrote
       left / top on the three planets 25 times a second even while all three were out of sight. Now the host's opacity is read four times a second and only
       until the planets' start is known; and nothing is written while every planet is hidden and already marked so. */
    function update(now) {
      var target;
      if (hsw) {
        var P = Math.abs(tx(hsw));
        if (P0 == null) { if (now - visAt > 120) { visAt = now; visIs = parseFloat(getComputedStyle(host).opacity) > 0.05; } if (visIs) P0 = P; }
        target = P0 == null ? 0 : (P - P0) / (Math.max(320, window.innerWidth) * 2.1);   // ~two screens of scroll to cross the sky: they linger, they don't dash
      } else { var r = host.getBoundingClientRect(), vw = Math.max(320, window.innerWidth); target = r.width ? (vw - r.left) / (vw + r.width) : 0; }
      if (!(target === target)) target = 0;                                            // never let a NaN in
      target = Math.max(0, Math.min(1, target));
      if (shown < 0) shown = target; else shown += (target - shown) * 0.12;            // eased → one fluid movement
      var bob = Math.sin((now - t0) / 1400) * 1.6;                                      // and a slow drift up and down while they hang there
      if (last === null || Math.abs(target - shown) > 0.0005 || now - last > 40) {
        var out = true; for (var k0 in els) { var a0 = ART[k0], u0 = (shown - a0.from) / (a0.to - a0.from); if (u0 > 0 && u0 < 1) { out = false; break; } }
        if (out && allOut && last !== null) { last = now; return; }   // every planet is out of sight and was left hidden: nothing to write
        allOut = out; last = now;
        for (var k in els) { var a = ART[k], u = (shown - a.from) / (a.to - a.from), pos = at(PATH[k], u), el = els[k];
          el.style.left = pos[0] + '%'; el.style.top = (pos[1] + bob * (k === 'mars' ? -1 : 1)) + '%'; el.style.opacity = (u <= 0 || u >= 1) ? '0' : '1';
          el.querySelector('.box').style.rotate = (u * 140) + 'deg'; }
      }
    }
    host._jjPlanets = { update: update, state: function () { return { P0: P0, shown: shown, P: hsw ? Math.abs(tx(hsw)) : null, vis: parseFloat(getComputedStyle(host).opacity) }; } };   // debug hook
    (function frame(now) { update(now); requestAnimationFrame(frame); })(performance.now());
    if (hsw) new MutationObserver(function () { update(performance.now()); }).observe(hsw, { attributes: true, attributeFilter: ['style'] });   // the scroll moves hsw's transform → update at once
  }
  function scan() { document.querySelectorAll('.mars, [data-jj-planets]').forEach(wire); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', scan); else scan();
  setTimeout(scan, 3000);
})();

/* ===== The grumpy alien of the horizontal scroll (Close Encounter). A keyed Seedance loop (hs-alien.*) drifts in from the edge at three
   points of the journey, hovers, and drifts away again if ignored. A click flies him off for good and ticks Close Encounter.
   VISITS: [progress window, side, bottom]. LOOP_END / FLYOFF: when the two-part clip lands (hover loop first, then angrier + exit),
   set LOOP_END to where the loop should wrap and FLYOFF to where the exit starts; the click then plays that instead of the CSS fly-off. ===== */
(function () {
  var PGB = window.JJ_SCORE_BASE || 'https://rawcdn.githack.com/jacksonlaptop/joes-journey-code/50efbb480da54f2a61e9dc5dcf2444adfd5598e2/';   // JJ_SCORE_BASE: local preview override
  var VISITS = [ [0.18, 0.30, 'right', '18vh'], [0.48, 0.60, 'right', '42vh'], [0.78, 0.90, 'right', '28vh'] ];   // always from the RIGHT, facing into the page (rule 26) — the middle visit used to come from the left
  var LOOP_END = 6.0, FLYOFF = 6.1, LOOP_RATE = 0.55;   // the shifty loop runs at just over half speed so he lingers; the exit plays at full speed   // hs-alien = shiftygrumpy alien.mp4 re-cut: 0–3s shifty hover, 3–6s the same played backwards (no jump at the wrap), 6.1s → angrier, shoots off up-right, gone by 9.6s
  var st = document.createElement('style');
  st.textContent = '#jj-hs-alien{position:fixed;z-index:60;width:clamp(120px,12vw,200px);height:auto;pointer-events:auto;cursor:pointer;opacity:0;transition:transform 1.1s cubic-bezier(.22,1,.36,1),opacity .6s ease;}' +
    '#jj-hs-alien.right{right:0;transform:translateX(110%);}#jj-hs-alien.left{left:0;transform:translateX(-110%) scaleX(-1);}' +
    '#jj-hs-alien.in{opacity:1;}#jj-hs-alien.right.in{transform:translateX(12%);}#jj-hs-alien.left.in{transform:translateX(-12%) scaleX(-1);}' +
    '#jj-hs-alien.off{transition:transform 1.1s cubic-bezier(.5,0,.8,1),opacity .8s ease .3s;opacity:0;}#jj-hs-alien.right.off{transform:translate(60vw,-70vh) scale(.5) rotate(20deg);}#jj-hs-alien.left.off{transform:translate(-60vw,-70vh) scale(.5) scaleX(-1) rotate(-20deg);}' +
    'body.jj-modal-open #jj-hs-alien{pointer-events:none!important;}';
  document.head.appendChild(st);
  var v = document.createElement('video'); v.id = 'jj-hs-alien'; v.muted = true; v.loop = true; v.playsInline = true; v.autoplay = false;   /* h-1107a: show() plays him; before his first visit he no longer decodes unseen */ v.preload = 'auto'; v.setAttribute('muted', ''); v.setAttribute('playsinline', '');
  v.poster = PGB + 'hs-alien-poster.webp'; v.setAttribute('data-cursor', 'hover');
  v.innerHTML = '' + jjClipSrc(PGB + 'hs-alien') + '';
  document.body.appendChild(v);
  var cur = -1;
  if (LOOP_END) v.addEventListener('timeupdate', function () { if (!v._flying && v.currentTime >= LOOP_END) v.currentTime = 0; });   // the clip itself is forward + reverse, so the wrap is invisible
  function show(k) { clearTimeout(v._pz); var vis = VISITS[k]; v.className = vis[2] + ' in'; v.style.bottom = vis[3]; v.style.top = 'auto'; v.playbackRate = LOOP_RATE; var p = v.play(); if (p && p.catch) p.catch(function () {}); }
  function hide() { v.classList.remove('in'); clearTimeout(v._pz); v._pz = setTimeout(function () { if (!v.classList.contains('in') && !v._flying) { try { v.pause(); } catch (e) {} } }, 1500); }   /* h-1012b: once he has slid away his clip is paused (it went on decoding out of sight through most of the scroll) */
  function tick() {
    if (v._flying || v._caught) return;
    var hsw = document.querySelector('.horizontal-scroll-wrapper'); if (!hsw) return;
    var t = (hsw.style && hsw.style.transform) || '', m = t.match(/translate(?:3d|X)?\(\s*(-?[\d.]+)/), x = m ? Math.abs(parseFloat(m[1])) : 0;
    var max = window.jjHswMax ? window.jjHswMax() : Math.max(1, hsw.scrollWidth - window.innerWidth), P = Math.min(1, x / max), k = -1;
    for (var i = 0; i < VISITS.length; i++) if (P >= VISITS[i][0] && P <= VISITS[i][1]) k = i;
    if (k !== cur) { cur = k; if (k < 0) hide(); else show(k); }
  }
  v.addEventListener('click', function (e) {
    if (v._flying) return; v._flying = true;
    if (window.jjScore) window.jjScore.award('alien-catch', { x: e.clientX, y: e.clientY });   // pays once; later pokes are just for fun
    if (FLYOFF != null) { v.loop = false; v.playbackRate = 1; try { v.currentTime = FLYOFF; } catch (x) {} var p = v.play(); if (p && p.catch) p.catch(function () {}); v.style.transition = 'opacity .4s ease';
      var gone = function () { if (!v._flying) return; v.style.opacity = '0';   // he gets angrier and shoots off in the clip; then, out of sight, he calms down and drifts back in from the start of his loop
        setTimeout(function () { v.pause(); v.classList.remove('in'); v._caught = true; }, 1800); };   // caught: he is gone until the page is reloaded (rule 26)
      v.addEventListener('ended', gone, { once: true }); setTimeout(gone, 5000); }
    else { v.classList.add('off'); setTimeout(function () { v._caught = true; }, 2600); }
  });
  function arm() { var hsw = document.querySelector('.horizontal-scroll-wrapper'); if (!hsw) return setTimeout(arm, 1500);
    new MutationObserver(tick).observe(hsw, { attributes: true, attributeFilter: ['style'] }); window.addEventListener('resize', tick); tick(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', arm); else arm();
})();

/* ===== Achievements open = the world holds its breath. GSAP, every CSS/Web animation outside the modal, videos, running sounds
   and the big-bang timers pause on jj:score:pause and pick up exactly where they were on jj:score:resume. Plain setTimeout flows
   elsewhere (the alien's speech) are left alone on purpose — they were not built to be paused. ===== */
(function () {
  var paused = false, anims = [], vids = [], howls = [];
  function inModal(n) { return n && n.closest && n.closest('#jj-ach, #jj-first, #jj-sc-hud'); }
  window.addEventListener('jj:score:pause', function () {
    if (paused) return; paused = true;
    try { if (window.gsap) gsap.globalTimeline.pause(); } catch (e) {}
    try { anims = document.getAnimations().filter(function (a) { var t = a.effect && a.effect.target; return a.playState === 'running' && !inModal(t); }); anims.forEach(function (a) { a.pause(); }); } catch (e) { anims = []; }
    vids = []; document.querySelectorAll('video').forEach(function (v) { if (!v.paused && !v.ended) { vids.push(v); v.pause(); } });
    howls = []; try { (window.Howler ? Howler._howls : []).forEach(function (h) { if (h.playing()) { howls.push(h); h.pause(); } }); } catch (e) {}
    try { if (window.lenis && window.lenis.stop) window.lenis.stop(); } catch (e) {}
    if (window.jjBB && window.jjBB.pause) window.jjBB.pause();
  });
  window.addEventListener('jj:score:resume', function () {
    if (!paused) return; paused = false;
    try { if (window.gsap) gsap.globalTimeline.resume(); } catch (e) {}
    anims.forEach(function (a) { try { if (a.playState === 'paused') a.play(); } catch (e) {} }); anims = [];
    vids.forEach(function (v) { var p = v.play(); if (p && p.catch) p.catch(function () {}); }); vids = [];
    howls.forEach(function (h) { try { h.play(); } catch (e) {} }); howls = [];
    try { if (window.lenis && window.lenis.start) window.lenis.start(); } catch (e) {}
    if (window.jjBB && window.jjBB.resume) window.jjBB.resume();
  });
})();

/* ===== THE CHOOSER — the end of the horizontal scroll: Story Time or Work (Joe's frames, 2026-09-12) =====
   intro.js opens this at the last trigger (window.jjChoose.open) and closes it on a scroll back up (window.jjChoose.close);
   /?choose=work (the menu's Work link) opens it straight away with Work already picked; /?choose=choice opens the choice itself. Two halves, feathered into each
   other down the middle: the Story Time menu art ghosted at 20% on the left, the Work art on the right. Hover a side and
   it lights, dreamily: a white glow that breathes, a slow pink/blue wash, a fresh scatter of forest sparkles; the other
   side dims. Story Time carries the loader's Joe-vs-Trogdor fight and the stone arch cycling the tale's worlds (70%,
   90% when lit, 100% once picked). The wizard bottom-left is the narrator: he loops the whole time and, when a side is
   picked, grows and casts his spark; the other side sinks to 10% and blurs, the picked side spreads to 90%. Story Time
   then fades to black and leaves for the tale; Work stays and becomes the picker — the three case studies, a Back pill,
   and the 10% strip of Story Time that reopens the choice. Captions type on their own clock, then "Take your pick!".
   Everything freezes on jj:score:pause (the first-unlock card) and picks up on jj:score:resume.
   Sounds (silent until the files land at the repo root): choose-boo.mp3 on Work, choose-cheer.mp3 then
   choose-narr-1.mp3 ("oooo I love story time") and choose-narr-2.mp3 ("oh me too") on Story Time. */
(function () {
  var GB = window.JJ_SCORE_BASE || 'https://rawcdn.githack.com/jacksonlaptop/joes-journey-code/50efbb480da54f2a61e9dc5dcf2444adfd5598e2/';
  var FONT = "'Joes Journey Headline', 'Quicksand', sans-serif";
  var CS = [{"href": "/case-studies/bbc-mobile", "key": "bbc-mobile", "ar": "548/235", "rot": "-3deg", "css": "left:10%;top:12%;width:34%", "pick": "left:6%;top:36%;width:24%", "sats": [{"f": "cs-bbc-mobile-sat0.webp", "l": -9.9, "t": -52.7, "w": 27.7},
    {"f": "cs-bbc-mobile-sat1.webp", "l": 78.1, "t": -52.0, "w": 14.8},
    {"f": "cs-bbc-mobile-sat2.webp", "l": 28.5, "t": 127.3, "w": 30.3},
    {"f": "cs-bbc-mobile-sat3.webp", "l": 85.2, "t": 88.1, "w": 24.5}]},
    {"href": "/case-studies/art-basel", "key": "artbasel", "ar": "558/384", "rot": "-22deg", "css": "left:52%;top:30%;width:34%", "pick": "left:38%;top:30%;width:24%", "sats": [{"f": "cs-artbasel-sat0.webp", "l": 15.2, "t": -53.2, "w": 38.0},
    {"f": "cs-artbasel-sat1.webp", "l": 88.5, "t": 18.0, "w": 34.4},
    {"f": "cs-artbasel-sat2.webp", "l": 20.3, "t": 72.4, "w": 13.6},
    {"f": "cs-artbasel-sat3.webp", "l": 74.6, "t": 93.3, "w": 20.3}]},
    {"href": "/case-studies/bbc-ctv-design-system", "key": "bbc-ctv", "ar": "569/381", "rot": "-15deg", "css": "left:20%;top:58%;width:34%", "pick": "left:70%;top:30%;width:24%", "sats": [{"f": "cs-bbc-ctv-sat0.webp", "l": 3.9, "t": -36.4, "w": 19.5},
    {"f": "cs-bbc-ctv-sat1.webp", "l": 85.1, "t": 8.4, "w": 16.9},
    {"f": "cs-bbc-ctv-sat2.webp", "l": 13.7, "t": 92.1, "w": 20.6},
    {"f": "cs-bbc-ctv-sat3.webp", "l": 72.6, "t": 97.1, "w": 22.8}]}];   // the three case studies: the logo (cs-<theme>-<key>-main) + its satellites, from Joe's five-theme icon pack (same boxes as the split frames); l/t/w are % of the logo box; rot levels the frame a little
  var THEME_MAP = { classic: 'classic', medieval: 'medieval', retro: 'retro', alien: 'space', mixed: 'special' };   // jj-score's theme ids → Joe's icon sets (Sep 12 pack)
  function csTheme() { return THEME_MAP[document.documentElement.getAttribute('data-jj-theme')] || 'classic'; }
  function csSrc(key, slot) { return GB + 'cs-' + csTheme() + '-' + key + '-' + slot + '.webp'; }
  function retheme() { if (!root) return; root.querySelectorAll('.jjch-cs').forEach(function (a) { var key = a.getAttribute('data-key'); a.querySelector('.core').src = csSrc(key, 'main'); a.querySelectorAll('.sat').forEach(function (im, i) { im.src = csSrc(key, 'sat' + i); }); }); }
  var LINES = ['Well, what do you want to see next?',
               'You can find out about my epic journey in Story Time (recommended)',
               'Or if you want to find out about the amazing projects I’ve worked on…'];
  var LAST = 'Take your pick!';
  var WORLDS = ['story-portal-4', 'world-village', 'world-woods', 'world-cave', 'world-tavern'];   // the arch opening: the portal's purple first, then the tale's worlds
  var SPARK = ['#ff6ad5', '#c77dff', '#7df9ff', '#ffe27a', '#b8ffd9', '#ffffff', '#ff9de2', '#9d6bff', '#5ee7ff', '#ffd166'];
  var WIZ = { IN: 2.5, OUT: 12.2, X: .5, SP_IN: 6.2, SP_OUT: 9.2 };            // the wizard clip: his standing stretch (looped) and the wand-raise (the spark)
  var SP = { star: 'https://cdn.prod.website-files.com/69c2e676c74b81c8dcbd3651/6a0d67bb5517ed8efe956552_Star%2016.svg', moon: 'https://cdn.prod.website-files.com/69c2e676c74b81c8dcbd3651/6a0d67bbb86603f359ae1311_289a8c92ed8a9b7dd3efdae788f3d0ae_Moon.svg', galaxy: 'https://cdn.prod.website-files.com/69c2e676c74b81c8dcbd3651/6a0d67bbf7e371947907a091_Galaxy%2010.svg' };   // the site's space kit
  var root = null, isOpen = false, paused = false, picked = null, busy = false, timers = [], ivals = [], sfxAt = {}, worldIx = 0, wizA = null, wizB = null, wizSwapping = false, pausedVids = [];

  function style() {
    if (document.getElementById('jj-choose-style')) return;
    var s = document.createElement('style'); s.id = 'jj-choose-style';
    s.textContent =
      '#jj-choose{position:fixed;inset:0;z-index:9000;opacity:0;pointer-events:none;transition:opacity 1.8s ease;font-family:' + FONT + ';color:#fff;overflow:hidden;background:radial-gradient(ellipse at 50% 60%,#0b1230 0%,#04060e 100%);}' +
      '#jj-choose.on{opacity:1;pointer-events:auto;}' +
      '#jj-choose.black::after{content:"";position:absolute;inset:0;background:#000;opacity:0;animation:jjchBlack 1.1s ease forwards;z-index:50;}@keyframes jjchBlack{to{opacity:1;}}' +
      /* the halves: hit areas 50/50, the picked one spreads to 90 */
      '.jjch-half{position:absolute;top:0;bottom:0;width:50%;cursor:pointer;transition:width .9s cubic-bezier(.65,0,.35,1),opacity .8s ease,translate 1.8s cubic-bezier(.22,1,.36,1);translate:0 3vh;}#jj-choose.on .jjch-half{translate:0 0;}' +
      '.jjch-half.story{left:0;}.jjch-half.work{right:0;}' +
      '.jjch-clip{position:absolute;inset:0;overflow:hidden;}' +
      '.story .jjch-clip{-webkit-mask-image:linear-gradient(to right,#000 72%,transparent 100%);mask-image:linear-gradient(to right,#000 72%,transparent 100%);}' +
      '.work .jjch-clip{-webkit-mask-image:linear-gradient(to left,#000 72%,transparent 100%);mask-image:linear-gradient(to left,#000 72%,transparent 100%);}' +
      '.pick-story .story .jjch-clip,.pick-work .work .jjch-clip{-webkit-mask-image:none;mask-image:none;}' +
      /* the other side dims under a plain dark layer (a filter over half the screen was the lag) */
      '.jjch-dim{position:absolute;inset:0;background:#04060e;opacity:0;pointer-events:none;transition:opacity .8s ease;}' +
      '#jj-choose.hot .jjch-half:not(.lit) .jjch-dim{opacity:.6;}' +
            '#jj-choose.pick-story .jjch-half.story,#jj-choose.pick-work .jjch-half.work{width:90%;cursor:default;}' +
      '#jj-choose.pick-story .jjch-half.work,#jj-choose.pick-work .jjch-half.story{width:10%;opacity:.07;}' +   /* h-1008a: no blur (at this opacity it could not be seen, and it cost a full-height filtered layer through the whole spread) */
      '#jj-choose.pick-story .jjch-half.work:hover,#jj-choose.pick-work .jjch-half.story:hover{opacity:.3;}' +
      /* the ghosted art, feathered past the seam */
      '.jjch-bg{position:absolute;inset:10%;background-position:50% 50%;background-size:contain;background-repeat:no-repeat;opacity:.2;transition:opacity .9s ease,transform 8s ease;-webkit-mask-image:radial-gradient(ellipse 50% 50% at 50% 50%,#000 38%,transparent 74%);mask-image:radial-gradient(ellipse 50% 50% at 50% 50%,#000 38%,transparent 74%);}' +   // 10% margin all round, the art at its own aspect (the STORYTIME lettering reads), edges feathered away
      '.jjch-half.lit .jjch-bg{opacity:.34;}' +
      '.pick-story .story .jjch-bg,.pick-work .work .jjch-bg{opacity:.3;}' +
      /* space behind everything: the landing's swirl backdrop (dark), pulsing stars, glowing moons, spiralling galaxies, and slow drifting dots as on the picker */
      '.jjch-space{position:absolute;inset:0;pointer-events:none;overflow:hidden;}' +
      '.jjch-space .sw{position:absolute;inset:-6%;background:var(--sw) center/cover no-repeat;opacity:.34;}' +
      '.jjch-space img{position:absolute;pointer-events:none;height:auto;transform-origin:center center;}' +
      '.jjch-space img.moon{filter:drop-shadow(0 0 14px rgba(255,255,255,.75)) drop-shadow(0 0 30px rgba(255,255,255,.4));animation:jjchMoon var(--md) ease-in-out infinite var(--dl)!important;}@keyframes jjchMoon{0%,100%{opacity:.7;}50%{opacity:1;}}' +
      /* h-1012a: ...and once the chooser has faded in over it (body.jj-choose-cover, 1.9 s after it opens) NOTHING behind it is drawn. On Joe's Intel Mac the chooser
         ran at 9 frames a second; a full-screen Rive canvas, the WebGL starfield, the logo's Rive (still playing) and the landing's furniture were all still
         being composited under a fully opaque chooser. */
      'body.jj-choose-cover .all_container_wrapper,body.jj-choose-cover .jj-intro-deco,body.jj-choose-cover #jj-sitting-alien,body.jj-choose-cover #jj-hs-alien,body.jj-choose-cover .next-section-button,body.jj-choose-cover #jj-subtitle{visibility:hidden!important;}' +
      /* the lite level (html.jj-lite, site-footer.js): the chooser without its costliest dressing. The two halves' soft inner edges were masks (each half drawn off
         screen and masked every frame, with clips playing inside): a plain gradient laid over the seam does the same job; glows and drop shadows go. */
      'html.jj-lite #jj-flyer video{filter:none!important;}' +
      /* h-1107a: anything marked jj-zz is unseen, so its animations are held; the wand's blurred under-stroke and the Big Bang wizard's glow go in Lite */
      '.jj-zz,.jj-zz *{animation-play-state:paused!important;}html.jj-lite #jj-spiral .soft{display:none!important;}html.jj-lite .jj-bbwiz{filter:none!important;}' +   /* a drop shadow on a playing clip is worked out again for every frame of it */
      'html.jj-lite #jj-choose .jjch-clip{-webkit-mask-image:none!important;mask-image:none!important;}' +
      'html.jj-lite #jj-choose .jjch-clip::after{content:"";position:absolute;top:0;bottom:0;width:30%;pointer-events:none;z-index:6;}' +
      'html.jj-lite #jj-choose .story .jjch-clip::after{right:0;background:linear-gradient(to right,rgba(8,12,30,0),#080c1e);}html.jj-lite #jj-choose .work .jjch-clip::after{left:0;background:linear-gradient(to left,rgba(8,12,30,0),#080c1e);}' +
      'html.jj-lite #jj-choose.pick-story .story .jjch-clip::after,html.jj-lite #jj-choose.pick-work .work .jjch-clip::after{display:none;}' +
      'html.jj-lite #jj-choose *,html.jj-lite #jj-choose *::before,html.jj-lite #jj-choose *::after{filter:none!important;mix-blend-mode:normal!important;}' +
      /* while the chooser is up the page behind it is not painted at all */
      'body.jj-choose-open .sticky-scroll-wrapper,body.jj-choose-open #jj-anim-stars-wrap,body.jj-choose-open #jj-bg-back-wrap,body.jj-choose-open #jj-bg-front-wrap,body.jj-choose-open .moon-background,body.jj-choose-open #jj-flyer,body.jj-choose-open #jj-co,body.jj-choose-open .fly-rive{visibility:hidden!important;}' +
      '.jjch-stars{position:absolute;inset:0;pointer-events:none;overflow:hidden;}' +
      '.jjch-stars i{position:absolute;bottom:-4vh;border-radius:50%;background:#fff;opacity:var(--o);animation:jjchStar var(--sd) linear infinite var(--dl);}' +
      '@keyframes jjchStar{to{translate:var(--sx) -112vh;}}' +
      /* the light: soft, dreamy — a breathing white glow and a slow pink/blue wash */
      '.jjch-glow,.jjch-dream{position:absolute;inset:0;opacity:0;pointer-events:none;transition:opacity .9s ease;}' +
      '.jjch-glow{background:radial-gradient(ellipse at 50% 55%,rgba(255,255,255,.42) 0%,rgba(255,255,255,.14) 42%,rgba(255,255,255,0) 74%);will-change:opacity;}' +
      '.jjch-dream{background:radial-gradient(circle at 28% 32%,rgba(255,0,245,.34) 0%,rgba(255,0,245,0) 52%),radial-gradient(circle at 72% 70%,rgba(62,209,255,.34) 0%,rgba(62,209,255,0) 52%);will-change:transform,opacity;}' +
      '.jjch-half.lit .jjch-glow{opacity:1;animation:jjchBreathe 3s ease-in-out infinite;}' +
      '.jjch-half.lit .jjch-dream{opacity:1;animation:jjchDream 9s ease-in-out infinite alternate;}' +
      '@keyframes jjchBreathe{0%,100%{opacity:.55;}50%{opacity:1;}}' +
      '@keyframes jjchDream{0%{transform:translate(-4%,-3%) scale(1.1) rotate(0deg);opacity:.7;}50%{opacity:1;}100%{transform:translate(4%,3%) scale(1.25) rotate(8deg);opacity:.8;}}' +
      /* the forest sparkles, a fresh scatter every time a side lights */
      '.jjch-sparks{position:absolute;inset:0;pointer-events:none;opacity:0;transition:opacity .7s ease;}' +
      '.jjch-half.lit .jjch-sparks{opacity:1;}.jjch-half:not(.lit) .jjch-sparks i{animation-play-state:paused;}' +
      '.jjch-sparks i{position:absolute;border-radius:50%;background:radial-gradient(circle,#fff 0%,var(--c) 35%,transparent 70%);animation:jjchTw var(--d) ease-in-out infinite var(--dl);}' +
      '.jjch-sparks i.st{border-radius:0;background:transparent;box-shadow:none;}' +
      '.jjch-sparks i.st::before{content:"";position:absolute;inset:0;background:var(--c);clip-path:polygon(50% 0,60% 40%,100% 50%,60% 60%,50% 100%,40% 60%,0 50%,40% 40%);filter:drop-shadow(0 0 6px var(--c));}' +
      '@keyframes jjchTw{0%,100%{opacity:0;scale:.3;}50%{opacity:1;scale:1.2;}}' +
      '@keyframes jjchDrift{from{translate:0 0;}to{translate:var(--fx) var(--fy);}}' +
      /* titles */
      '.jjch-title{position:absolute;font-size:clamp(46px,6.6vw,118px);font-weight:700;letter-spacing:.01em;text-shadow:0 0 26px rgba(255,255,255,.28),0 4px 22px rgba(0,0,0,.5);transition:transform .6s cubic-bezier(.34,1.56,.64,1),text-shadow .5s ease,opacity .5s ease,left .9s ease,top .9s ease,font-size .9s ease;white-space:nowrap;pointer-events:none;}' +
      '.jjch-half.story .jjch-title{left:14%;top:44%;}' +
      '.jjch-half.work .jjch-title{left:12%;top:47%;}' +
      '.jjch-half.lit .jjch-title{transform:scale(1.12) rotate(-3deg);text-shadow:0 0 18px #fff,0 0 42px rgba(255,0,245,.7),0 0 80px rgba(62,209,255,.7);}' +
      '.pick-work .work .jjch-title{opacity:0;}' +
      '.pick-story .story .jjch-title{left:6%;top:40%;transform:scale(1.12) rotate(-4deg);}' +
      /* Work: the three case studies; once picked they spread out as the picker */
      '.jjch-cs{position:absolute;display:block;opacity:.62;rotate:var(--rot);pointer-events:none;transition:opacity .45s ease,transform .45s cubic-bezier(.34,1.56,.64,1),filter .45s ease,left .9s ease,top .9s ease,width .9s ease;transform-origin:50% 50%;overflow:visible;}' +
      '.jjch-cs .core{display:block;width:100%;height:auto;position:relative;z-index:1;}' +
      '.jjch-cs .sat{position:absolute;height:auto;opacity:.75;transition:opacity .4s ease;}' +
      '.jjch-half.lit .jjch-cs,.pick-work .jjch-cs{opacity:1;filter:drop-shadow(0 0 10px rgba(255,255,255,.45));}.pick-work .jjch-cs{pointer-events:auto;}' +   // the projects only become their own links once Work is picked; before that a click on one is a click on Work
      '.jjch-half.lit .jjch-cs .sat,.pick-work .jjch-cs:hover .sat{opacity:1;animation:jjchSat var(--sd) ease-in-out infinite alternate var(--dl);}' +   // the bits float round the logo while Work is lit, or that project is hovered
      '@keyframes jjchSat{0%{translate:0 0;rotate:-5deg;}50%{translate:var(--sx) var(--sy);}100%{translate:calc(var(--sx) * -.6) calc(var(--sy) * .8);rotate:6deg;}}' +
      '.pick-work .jjch-cs:hover{transform:scale(1.08);filter:drop-shadow(0 0 14px #fff) drop-shadow(0 0 30px rgba(255,0,245,.9));}' +
      CS.map(function (c, i) { return '.pick-work a.jjch-cs:nth-of-type(' + (i + 1) + '){' + c.pick.split(';').map(function (d) { return d + ' !important'; }).join(';') + ';}'; }).join('') +   // !important: it has to beat the inline choice layout   // the picker layout, once Work is picked
      '.jjch-cs .lbl{position:absolute;left:50%;top:100%;transform:translate(-50%,10px);white-space:nowrap;font-size:clamp(14px,1.3vw,22px);letter-spacing:.12em;opacity:0;transition:opacity .4s ease;text-shadow:0 2px 12px rgba(0,0,0,.8);}' +
      '.pick-work .jjch-cs:hover .lbl{opacity:1;}' +
      /* Story Time: the fight, the arch — 70%, 90% lit, 100% picked */
      '.jjch-fight,.jjch-arch,.jjch-hero{opacity:.7;transition:opacity .6s ease,left .9s ease,top .9s ease,right .9s ease,bottom .9s ease,width .9s ease;}' +
      '.jjch-half.lit .jjch-fight,.jjch-half.lit .jjch-arch,.jjch-half.lit .jjch-hero{opacity:.9;}.pick-story .story .jjch-fight,.pick-story .story .jjch-arch,.pick-story .story .jjch-hero,.pick-work .work .jjch-hero{opacity:1;}' +
      /* Joe's hero pieces (Sep 13): the storybook with its portal on Story Time, Joe riding his board on Work — both drift gently */
      '.jjch-hero{position:absolute;pointer-events:none;height:auto;filter:drop-shadow(0 14px 26px rgba(0,0,0,.5));animation:jjchHero 5.2s ease-in-out infinite;}' +
      '@keyframes jjchHero{0%,100%{translate:0 0;rotate:-1.5deg;}50%{translate:0 -1.8vh;rotate:1.5deg;}}' +
      '.story .jjch-hero{right:2%;top:50%;width:30%;}.pick-story .story .jjch-hero{right:8%;top:40%;width:26%;}' +   // the storybook sits under the title, sized to it
      '.work .jjch-hero{right:-6%;bottom:-2%;width:46%;animation-delay:-2.6s;opacity:.32!important;filter:saturate(.65) brightness(.75);-webkit-mask-image:radial-gradient(ellipse 60% 60% at 55% 55%,#000 40%,transparent 82%);mask-image:radial-gradient(ellipse 60% 60% at 55% 55%,#000 40%,transparent 82%);}' +   // Joe on his board fades into the backdrop rather than fronting it
      '.jjch-half.lit .jjch-hero.jjch-hero{}.work.lit .jjch-hero{opacity:.45!important;}.pick-work .work .jjch-hero{right:1%;bottom:2%;width:22%;opacity:.5!important;}' +
      '.jjch-fight{position:absolute;right:-4%;top:14%;width:62%;aspect-ratio:908/471;pointer-events:none;object-fit:contain;filter:drop-shadow(0 12px 24px rgba(0,0,0,.5));}' +
      '.pick-story .jjch-fight{width:44%;right:auto;left:48%;top:20%;}' +
      '.jjch-arch{position:absolute;left:31%;top:5%;width:30%;aspect-ratio:720/617;pointer-events:none;filter:drop-shadow(0 0 16px rgba(255,205,110,.55)) drop-shadow(0 0 34px rgba(170,90,255,.45));}' +
      '.pick-story .jjch-arch{left:22%;top:4%;width:22%;}' +
      '.jjch-arch .w{position:absolute;inset:0;background-size:cover;background-position:50% 60%;-webkit-mask:url(' + GB + 'arch-hole.png) center/100% 100% no-repeat;mask:url(' + GB + 'arch-hole.png) center/100% 100% no-repeat;opacity:0;transition:opacity 1.2s ease,transform 3.2s ease;transform:scale(1.12);}' +
      '.jjch-arch .w.on{opacity:1;transform:scale(1);}' +
      '.jjch-arch img.a{position:absolute;inset:0;width:100%;height:100%;}' +
      '.jjch-arch .bub{position:absolute;width:24%;aspect-ratio:1;border-radius:50%;overflow:hidden;box-shadow:0 0 0 3px #FFC93D,0 0 0 6px #8B5CF6,0 0 22px rgba(255,200,90,.7),0 0 40px rgba(139,92,246,.5);animation:jjchBob var(--bd) ease-in-out infinite var(--bl);}' +
      '.jjch-arch .bub img{display:block;width:100%;height:100%;object-fit:cover;}' +
      '@keyframes jjchBob{0%,100%{translate:0 0;}50%{translate:0 -9px;}}' +
      /* the wizard — the narrator, bottom-left, always on; grows for the spark */
      '.jjch-wiz{position:absolute;left:-6%;bottom:-2vh;height:min(51vh,34vw);aspect-ratio:4/3;pointer-events:none;z-index:20;transform-origin:35% 100%;transition:transform 1.1s cubic-bezier(.34,1.4,.64,1);}' +
      '#jj-choose.spark .jjch-wiz{transform:scale(1.28) translateX(4%);}' +
      '.jjch-wiz video{position:absolute;inset:0;width:100%;height:100%;object-fit:contain;object-position:50% 100%;opacity:0;transition:opacity .5s ease;background:transparent;}' +
      '.jjch-wiz video.on{opacity:1;}' +
      '.jjch-wiz .burst{position:absolute;left:58%;top:22%;width:0;height:0;pointer-events:none;}' +
      '.jjch-wiz .burst i{position:absolute;left:0;top:0;width:10px;height:10px;border-radius:50%;background:var(--c);box-shadow:0 0 8px var(--c),0 0 18px var(--c);opacity:0;animation:jjchBurst 1.5s ease-out forwards var(--dl);}' +
      '@keyframes jjchBurst{0%{opacity:0;translate:0 0;scale:.3;}12%{opacity:1;}100%{opacity:0;translate:var(--fx) var(--fy);scale:1.4;}}' +
      /* the captions */
      '.jjch-cap{position:absolute;left:max(calc(24% + 16px),calc(-6% + min(51vh,34vw) * .94 + 16px));right:max(8%,calc(52% - 12vw));bottom:22vh;font-size:clamp(18px,2.1vw,36px);line-height:1.15;font-weight:700;text-shadow:0 2px 20px rgba(0,0,0,.75),0 0 30px rgba(0,0,0,.5);pointer-events:none;min-height:2.3em;z-index:15;transition:opacity .6s ease,font-size .6s ease;}' +
      '.jjch-cap.big{text-align:center;font-size:clamp(34px,5vw,86px);left:0;right:0;bottom:9vh;}' +
      '@media(max-width:900px){.jjch-cap{left:30%;right:6%;bottom:14vh;}}' +
      '.pick-work .jjch-cap,.pick-story .jjch-cap{opacity:0;}' +
      '.jjch-cap .w{display:inline-block;white-space:nowrap;}.jjch-cap i{font-style:normal;opacity:0;transition:opacity .12s ease;}.jjch-cap i.on{opacity:1;}' +
      '.jjch-cap b{font-weight:inherit;display:inline-block;width:.08em;height:1em;background:#fff;vertical-align:-.15em;margin-left:.08em;animation:jjchCaret 1s steps(1) infinite;}' +
      '@keyframes jjchCaret{50%{opacity:0;}}' +
      /* Back (the picker) */
      '.jjch-ret{position:absolute;left:var(--lx,32px);top:16vh;z-index:30;display:inline-flex;align-items:center;gap:8px;height:46px;padding:0 20px 0 14px;border-radius:999px;border:1px solid rgba(255,255,255,.5);background:rgba(0,0,0,.4);color:#fff;font:700 15px/1 ' + FONT + ';cursor:pointer;opacity:0;pointer-events:none;transition:opacity .4s ease .6s;overflow:hidden;}' +
      '.jjch-ret svg{width:18px;height:18px;position:relative;}.jjch-ret span{position:relative;}.jjch-ret::before{content:"";position:absolute;inset:0;background:rgba(255,255,255,.5);transform:translateX(-101%);transition:transform .35s ease;}.jjch-ret:hover::before,.jjch-ret:focus-visible::before{transform:none;}.jjch-ret:active{background:#ff00f5;border-color:#ff00f5;}' +
      '#jj-choose.on:not(.pick-work):not(.pick-story) .jjch-ret{opacity:1;pointer-events:auto;}' +
      '.jjch-back{position:absolute;left:var(--lx,32px);top:16vh;z-index:30;display:inline-flex;align-items:center;gap:10px;height:49px;padding:0 24px 0 18px;border:0;background:transparent;color:#fff;font:700 15px/1 ' + FONT + ';letter-spacing:.14em;cursor:pointer;opacity:0;pointer-events:none;transition:opacity .5s ease;}' +
      '.jjch-back svg{position:relative;z-index:1;width:22px;height:22px;display:block;}' +
      '.jjch-back span{position:relative;z-index:1;}.pick-work .jjch-back{opacity:1;pointer-events:auto;transition-delay:.9s;}' +
      '#jj-choose-exit{position:fixed;inset:0;z-index:2147483646;pointer-events:none;opacity:0;transition:opacity .55s ease;background:radial-gradient(ellipse at center,#0a1024 0%,#04060e 100%);}' +
      '@media(max-width:760px){.jjch-title{font-size:9vw;}.jjch-cap{left:4%;right:4%;font-size:5.4vw;bottom:34vh;}.jjch-wiz{height:30vh;}}';
    document.head.appendChild(s);
  }

  function vid(name, cls, poster) {
    var v = document.createElement('video'); v.className = cls || ''; v.muted = true; v.loop = true; v.playsInline = true; v.autoplay = true; v.preload = 'auto';
    v.setAttribute('muted', ''); v.setAttribute('playsinline', ''); if (poster !== false) v.poster = GB + name + '-poster.webp';
    v.innerHTML = '' + jjClipSrc(GB + name) + '';
    return v;
  }
  function play(v) { var p = v.play(); if (p && p.catch) p.catch(function () {}); }
  function sparks(box) {                                                     // h-1008a: one scatter a side, made the first time it lights (a fresh 36 animated nodes on every hover was part of the hover's lag)
    if (!box || box.firstChild) return; var h = '';
    for (var i = 0, nP = [12, 18, 28, 36][window.jjQL()]; i < nP; i++) {
      var big = i % 4 === 0, sz = big ? (9 + Math.random() * 10) : (2 + Math.random() * 4), c = SPARK[i % SPARK.length];
      h += '<i' + (big ? ' class="st"' : '') + ' style="left:' + (Math.random() * 100).toFixed(1) + '%;top:' + (Math.random() * 100).toFixed(1) + '%;width:' + sz.toFixed(1) + 'px;height:' + sz.toFixed(1) + 'px;--c:' + c +
           ';--d:' + (2.4 + Math.random() * 2.8).toFixed(1) + 's;--dl:-' + (Math.random() * 5).toFixed(1) + 's;--fd:' + (8 + Math.random() * 10).toFixed(1) + 's;--fx:' + (Math.random() * 6 - 3).toFixed(1) + 'vw;--fy:' + (-(3 + Math.random() * 8)).toFixed(1) + 'vh"></i>';
    }
    box.innerHTML = h;
  }
  function burst(box) {                                                      // the wizard's spark: motes fly out from the wand
    var h = '';
    for (var i = 0; i < 46; i++) { var a = Math.random() * Math.PI * 2, r = 8 + Math.random() * 22;
      h += '<i style="--c:' + SPARK[i % SPARK.length] + ';--fx:' + (Math.cos(a) * r).toFixed(1) + 'vw;--fy:' + (Math.sin(a) * r - 6).toFixed(1) + 'vh;--dl:' + (Math.random() * .5).toFixed(2) + 's"></i>'; }
    box.innerHTML = h; timers.push(setTimeout(function () { box.innerHTML = ''; }, 2400));
  }
  function muted() { try { if (sessionStorage.getItem('jjUserMuted') === '1') return true; } catch (e) {} return !!(window.jjAudio && window.jjAudio.muted); }
  function sfx(name, vol, delay) {                                           // one-shots from the repo root: choose-<name>.mp3 (silent until Joe's files land)
    if (!window.Howl || muted()) return;
    var now = performance.now(); if (sfxAt[name] && now - sfxAt[name] < 6000) return; sfxAt[name] = now;
    var go = function () { if (!isOpen || muted() || paused) return; try { var h = new Howl({ src: [GB + 'choose-' + name + '.mp3'], volume: vol || .8, onloaderror: function () {} }); h.play(); } catch (e) {} };
    if (delay) timers.push(setTimeout(go, delay)); else go();
  }
  /* the wizard: two copies of one clip. The standing stretch loops (B fades in over A's last half second, then they swap);
     the spark seeks the current copy to the wand-raise, plays it through, and drops back into the loop. */
  function wizArm(v, at) { var f = function () { try { v.currentTime = at; } catch (e) {} }; if (v.readyState >= 1) f(); else v.addEventListener('loadedmetadata', f, { once: true }); }
  function wizStart(box) {
    var vs = box.querySelectorAll('video'); wizA = vs[0]; wizB = vs[1]; wizSwapping = false;
    wizArm(wizA, WIZ.IN); wizArm(wizB, WIZ.IN); wizA.classList.add('on'); wizB.classList.remove('on'); play(wizA); try { wizB.pause(); } catch (e) {}
    ivals.push(setInterval(function () {
      if (!isOpen || paused || busy) return;
      if (!wizSwapping && wizA.currentTime >= WIZ.OUT - WIZ.X) {
        wizSwapping = true; try { wizB.currentTime = WIZ.IN; } catch (e) {} play(wizB); wizB.classList.add('on'); wizA.classList.remove('on');
        timers.push(setTimeout(function () { try { wizA.pause(); wizA.currentTime = WIZ.IN; } catch (e) {} var t = wizA; wizA = wizB; wizB = t; wizSwapping = false; }, WIZ.X * 1000 + 60));
      }
    }, 80));
  }
  function wizSpark(done) {
    busy = true; root.classList.add('spark'); burst(root.querySelector('.jjch-wiz .burst'));
    try { wizA.currentTime = WIZ.SP_IN; } catch (e) {} play(wizA);
    var t0 = performance.now(), ms = (WIZ.SP_OUT - WIZ.SP_IN) * 1000;
    var iv = setInterval(function () { if (paused) { t0 += 80; return; } if (performance.now() - t0 >= ms || wizA.currentTime >= WIZ.SP_OUT) { clearInterval(iv); try { wizA.currentTime = WIZ.IN; } catch (e) {} busy = false; root.classList.remove('spark'); if (done) done(); } }, 80);
    ivals.push(iv);
  }
  function typeLines(cap) {
    var li = 0; cap.classList.remove('big');
    function line() {
      if (!isOpen || picked) return;
      var last = li >= LINES.length, txt = last ? LAST : LINES[li++];
      if (window.jjSay) { if (li === 1) window.jjSay('user-journey'); }   // h-1008a (Joe, 8 Oct): the chooser speaks ONE line, 'splitting the user journey' ('I recommend Story Time' is not spoken any more)
      if (last) cap.classList.add('big');
      var h = txt.split(' ').map(function (w) { var o = '<span class="w">'; for (var i = 0; i < w.length; i++) o += '<i>' + w[i] + '</i>'; return o + '</span>'; }).join(' ');
      cap.innerHTML = h; var ch = cap.querySelectorAll('i'), k = 0, caret = document.createElement('b'); if (ch.length) ch[0].before(caret);
      (function step() { if (!isOpen) return; if (paused) { timers.push(setTimeout(step, 120)); return; }
        if (k < ch.length) { ch[k].classList.add('on'); ch[k].after(caret); k++; timers.push(setTimeout(step, 34)); }   // the caret sits right after the last letter typed
        else if (!last) timers.push(setTimeout(line, 1700)); else { var c = cap.querySelector('b'); if (c) c.remove(); } })();
    }
    timers.push(setTimeout(line, 2200));                                     // after the arrival has landed
  }
  function showLast(cap) { cap.classList.add('big'); cap.innerHTML = LAST.split(' ').map(function (w) { var o = '<span class="w">'; for (var i = 0; i < w.length; i++) o += '<i class="on">' + w[i] + '</i>'; return o + '</span>'; }).join(' '); }
  function exitTo(href) {
    try { sessionStorage.setItem('jj-home-return', 'work'); } catch (x) {}
    var ov = document.getElementById('jj-choose-exit'); if (!ov) { ov = document.createElement('div'); ov.id = 'jj-choose-exit'; document.body.appendChild(ov); }
    var amb = window.jjAudio && window.jjAudio.ambient; if (amb) { try { amb.fade(amb.volume(), 0, 450); } catch (e) {} }
    var say = !!window.jjSay && !muted(); if (say) window.jjSay('great-choice', { again: true });   // 'Great choice!' over the fade, then the case study
    requestAnimationFrame(function () { ov.style.opacity = '1'; });
    setTimeout(function () { window.location.href = href; }, say ? 2300 : 600);
  }

  function pick(side, instant) {                                             // a side is chosen: the other sinks and blurs, the wizard casts, the picked one spreads
    if (picked || busy) return; if (side === 'work' && !instant) histPush('work'); picked = side; root.classList.remove('hot'); root.querySelectorAll('.lit').forEach(function (h) { h.classList.remove('lit'); });
    var go = function () {
      root.classList.add('pick-' + side);
      root.querySelectorAll('.jjch-half').forEach(function (h) { h.setAttribute('data-cursor', h.classList.contains(side) ? 'none' : 'hover'); });   // the picked side is no longer a choice: no orb; the strip is a plain hover
      if (side === 'story') timers.push(setTimeout(function () { try { sessionStorage.setItem('jj-home-return', 'choice'); } catch (x) {} root.classList.add('black'); timers.push(setTimeout(function () { window.location.href = '/storytime'; }, 1150)); }, 1400));
    };
    if (instant) { go(); return; }
    timers.push(setTimeout(go, 700));                                        // the spread starts while he casts
    wizSpark(null);
  }
  function unpick(force) {                                                   // Back, or the strip: the choice again (force: 'Not yet' on the Storytime card)
    if (!picked || (picked === 'story' && !force)) return; root.classList.remove('pick-work', 'pick-story'); picked = null; showLast(root.querySelector('.jjch-cap'));
    root.querySelectorAll('.jjch-half').forEach(function (h) { h.setAttribute('data-cursor', h.classList.contains('story') ? 'story' : 'work'); });
  }

  function build() {
    if (root) return root; style();
    root = document.createElement('div'); root.id = 'jj-choose'; root.setAttribute('aria-label', 'What next: Story Time or Work');
    var rb = document.createElement('button'); rb.type = 'button'; rb.className = 'jjch-ret'; rb.setAttribute('data-cursor', 'hover'); rb.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg><span>Back to the story</span>';
    rb.addEventListener('click', function (e) { e.stopPropagation(); backToStory(); }); root.appendChild(rb);
    function half(kind, bg, title) {
      var h = document.createElement('div'); h.className = 'jjch-half ' + kind; h.setAttribute('data-cursor', 'page');
      h.innerHTML = '<div class="jjch-clip"><div class="jjch-bg" style="background-image:url(' + GB + bg + ')"></div><div class="jjch-dim"></div><div class="jjch-glow"></div><div class="jjch-dream"></div><div class="jjch-sparks"></div></div><div class="jjch-title">' + title + '</div>';
      h.addEventListener('mouseenter', function () { if (picked || paused) return; root.classList.add('hot'); h.classList.add('lit'); sparks(h.querySelector('.jjch-sparks'));
        /* h-1008a (Joe, 8 Oct): nothing is spoken or played on hover. The Story Time side spoke a narration line (choose-narr-1.mp3) that ran over the chooser's own line, and each hover asked for three sound files that are not there (boo, cheer, narr-2) */ });
      h.addEventListener('mouseleave', function () { root.classList.remove('hot'); h.classList.remove('lit'); });
      h.addEventListener('click', function (e) {
        if (e.target.closest('.jjch-cs, .jjch-back')) return; e.preventDefault();
        if (picked && picked !== kind) { unpick(); return; }                 // the 10% strip reopens the choice
        if (!picked) pick(kind);
      });
      return h;
    }
    var story = half('story', 'menu-story.webp', 'Story Time'), work = half('work', 'menu-work.webp', 'Work');
    story.setAttribute('data-cursor', 'story'); work.setAttribute('data-cursor', 'work');   // Joe's two orbs on the Special cursor; other packs show their page arrow
    var wclip = work.querySelector('.jjch-clip');
    CS.forEach(function (c) { var a = document.createElement('a'); a.className = 'jjch-cs'; a.href = c.href; a.setAttribute('data-key', c.key); a.style.cssText = c.css + ';aspect-ratio:' + c.ar + ';--rot:' + c.rot; a.setAttribute('data-cursor', 'project');
      a.innerHTML = '<img class="core" alt="" src="' + csSrc(c.key, 'main') + '">' + c.sats.map(function (x, i) { return '<img class="sat" alt="" src="' + csSrc(c.key, 'sat' + i) + '" style="left:' + x.l + '%;top:' + x.t + '%;width:' + x.w + '%;--sd:' + (3.2 + i * .7).toFixed(1) + 's;--dl:-' + (i * 1.1).toFixed(1) + 's;--sx:' + (i % 2 ? 9 : -8) + 'px;--sy:' + (i % 3 ? -10 : 8) + 'px">'; }).join('');   // the cursor's own VIEW PROJECT ring says it — no caption under the card
      a.addEventListener('click', function (e) { e.preventDefault(); e.stopPropagation(); if (picked === 'work') exitTo(c.href); else if (!picked) pick('work'); }); wclip.appendChild(a); });
    var back = document.createElement('button'); back.type = 'button'; back.className = 'jjch-back'; back.setAttribute('data-cursor', 'hover'); back.setAttribute('data-jj', 'btn'); back.innerHTML = '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M15 5l-7 7 7 7" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg><span>BACK</span>';
    back.addEventListener('click', function (e) { e.stopPropagation(); unpick(); });
    /* Story Time's cast */
    var sclip = story.querySelector('.jjch-clip');
    var arch = document.createElement('div'); arch.className = 'jjch-arch';
    WORLDS.forEach(function (w, i) { var d = document.createElement('div'); d.className = 'w' + (i === 0 ? ' on' : ''); d.style.backgroundImage = 'url(' + GB + w + '.webp)'; arch.appendChild(d); });
    var ai = document.createElement('img'); ai.className = 'a'; ai.alt = ''; ai.src = GB + 'arch-still.webp'; arch.appendChild(ai);
    [[-14, 22], [88, 18], [-16, 70], [92, 68]].forEach(function (p, i) { var b = document.createElement('div'); b.className = 'bub'; b.style.cssText = 'left:' + p[0] + '%;top:' + p[1] + '%;--bd:' + (2.8 + i * .35) + 's;--bl:-' + (i * .7) + 's'; b.innerHTML = '<img alt="" src="' + GB + WORLDS[i + 1] + '.webp">'; arch.appendChild(b); });
    sclip.appendChild(arch);
    var hs = document.createElement('img'); hs.className = 'jjch-hero'; hs.alt = ''; hs.src = GB + 'choose-storybook.webp'; sclip.appendChild(hs);
    var hw = document.createElement('img'); hw.className = 'jjch-hero'; hw.alt = ''; hw.src = GB + 'choose-joeboard.webp'; wclip.appendChild(hw);
    var wiz = document.createElement('div'); wiz.className = 'jjch-wiz'; wiz.appendChild(vid('bb-wizard', '', false)); wiz.appendChild(vid('bb-wizard', '', false)); var bu = document.createElement('div'); bu.className = 'burst'; wiz.appendChild(bu);
    var cap = document.createElement('div'); cap.className = 'jjch-cap';
    var space = document.createElement('div'); space.className = 'jjch-space';
    var bgImg = document.getElementById('jj-bg-back'), swUrl = bgImg && (bgImg.currentSrc || bgImg.src);
    var sp = swUrl ? '<div class="sw" style="--sw:url(' + swUrl + ')"></div>' : '';
    for (var k = 0, nK = [8, 13, 20, 26][window.jjQL()]; k < nK; k++) {   /* h-1107a: fewer in the lighter levels */ var ss = (8 + Math.random() * 22).toFixed(0); sp += '<img alt="" src="' + SP.star + '" style="left:' + (Math.random() * 98).toFixed(1) + '%;top:' + (Math.random() * 94).toFixed(1) + '%;width:' + ss + 'px;animation:jj-twinkle ' + (1.5 + Math.random() * 2.5).toFixed(1) + 's ease-in-out ' + (Math.random() * 3).toFixed(1) + 's infinite">'; }
    for (var k = 0; k < 4; k++) { var ms = (50 + Math.random() * 60).toFixed(0); sp += '<img class="moon" alt="" src="' + SP.moon + '" style="left:' + (6 + k * 26 + Math.random() * 8).toFixed(1) + '%;top:' + (k % 2 ? 78 + Math.random() * 12 : 4 + Math.random() * 10).toFixed(1) + '%;width:' + ms + 'px;--md:' + (3.5 + Math.random() * 2).toFixed(1) + 's;--dl:-' + (Math.random() * 3).toFixed(1) + 's">'; }
    for (var k = 0; k < 6; k++) { var gs = (30 + Math.random() * 30).toFixed(0); sp += '<img alt="" src="' + SP.galaxy + '" style="left:' + (3 + k * 16 + Math.random() * 8).toFixed(1) + '%;top:' + (8 + Math.random() * 70).toFixed(1) + '%;width:' + gs + 'px;animation:' + (k % 2 ? 'jj-swirl-reverse ' : 'jj-swirl ') + (9 + Math.random() * 7).toFixed(1) + 's cubic-bezier(.45,0,.55,1) ' + (-Math.random() * 12).toFixed(1) + 's infinite">'; }
    space.innerHTML = sp;
    var stars = document.createElement('div'); stars.className = 'jjch-stars'; var sh = '';
    for (var i = 0, nR = [6, 11, 16, 22][window.jjQL()]; i < nR; i++) { var sz = (1 + Math.random() * 2.2).toFixed(1); sh += '<i style="left:' + (Math.random() * 100).toFixed(1) + '%;width:' + sz + 'px;height:' + sz + 'px;--o:' + (.25 + Math.random() * .6).toFixed(2) + ';--sd:' + (28 + Math.random() * 40).toFixed(0) + 's;--dl:-' + (Math.random() * 60).toFixed(0) + 's;--sx:' + (Math.random() * 10 - 5).toFixed(1) + 'vw"></i>'; }
    stars.innerHTML = sh;
    root.appendChild(space); root.appendChild(stars); root.appendChild(story); root.appendChild(work); root.appendChild(back); root.appendChild(wiz); root.appendChild(cap);
    var lg = document.querySelector('.nav-logo-link, .nav-logo, .nav a[href="/"]'); if (lg) { var lr = lg.getBoundingClientRect(); if (lr.width) root.style.setProperty('--lx', Math.round(lr.left) + 'px'); }   // Back lines up with the J
    document.body.appendChild(root);
    return root;
  }
  function clearAll() { timers.forEach(clearTimeout); timers = []; ivals.forEach(clearInterval); ivals = []; }
  var heldVids = [], heldAnims = [];
  var heldRive = [], coverT = 0;
  function coverOn() { if (!isOpen) return; document.body.classList.add('jj-choose-cover'); heldRive = [];   /* h-1012a: the chooser is fully up: hide what is under it, and stop the Rive files that were still playing there */
    try { var W = window.Webflow && Webflow.require && Webflow.require('rive'); document.querySelectorAll('canvas').forEach(function (c) { if (c.closest('#jj-choose')) return; var i = W && W.getInstance && W.getInstance(c.parentElement), r = i && i.rive; if (r && r.isPlaying) { r.pause(); heldRive.push(r); } }); } catch (e) {} }
  function coverOff() { clearTimeout(coverT); document.body.classList.remove('jj-choose-cover'); heldRive.forEach(function (r) { try { r.play(); } catch (e) {} }); heldRive = []; }
  function holdBehind() {                                                    // the page underneath keeps its GSAP ticker, its char-float loop and its clips running; none of it is visible, so hold it
    try { if (window.gsap) gsap.globalTimeline.pause(); } catch (e) {}
    try { heldAnims = document.getAnimations().filter(function (a) { var t = a.effect && a.effect.target; return a.playState === 'running' && t && !t.closest('#jj-choose, #jj-ach, #jj-first, #jj-sc-hud, .nav, .menu-wrap'); }); heldAnims.forEach(function (a) { a.pause(); }); } catch (e) { heldAnims = []; }
    heldVids = []; document.querySelectorAll('video').forEach(function (v) { if (!v.closest('#jj-choose') && !v.paused) { heldVids.push(v); v.pause(); } });
    if (window.jjBB && window.jjBB.pause) window.jjBB.pause();
  }
  function releaseBehind() {
    try { if (window.gsap) gsap.globalTimeline.resume(); } catch (e) {}
    heldAnims.forEach(function (a) { try { if (a.playState === 'paused') a.play(); } catch (e) {} }); heldAnims = [];
    heldVids.forEach(play); heldVids = [];
    if (window.jjBB && window.jjBB.resume) window.jjBB.resume();
  }
  /* h-1128h (Joe: 'it's going to the Story Time vs Work picker after my way auto on scroll ... make the user clear they are about to go to a new area'):
     the end of the scroll no longer drops you into the chooser: a prompt says the story so far is done and offers the choice; scrolling back takes it away. */
  var promptEl = null;
  function promptCss() { if (document.getElementById('jj-next-css')) return; var st = document.createElement('style'); st.id = 'jj-next-css';
    st.textContent = '#jj-next{position:fixed;left:50%;bottom:16vh;z-index:9990;translate:-50% 12px;width:min(440px,calc(100vw - 32px));padding:24px 26px 22px;border-radius:24px;border:1px solid rgba(255,255,255,.5);background:rgba(0,0,0,.5);-webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px);color:#fff;text-align:center;font-family:' + FONT + ';box-shadow:0 24px 60px -20px rgba(0,0,0,.8);opacity:0;pointer-events:none;transition:opacity .4s ease,translate .4s ease;}' +
      '#jj-next.on{opacity:1;translate:-50% 0;pointer-events:auto;}#jj-next h3{margin:0 0 8px;font:700 clamp(22px,2.1vw,30px)/1.1 ' + FONT + ';}#jj-next p{margin:0 0 18px;font-size:clamp(14px,1vw,17px);line-height:1.45;opacity:.85;}' +
      '#jj-next .go{position:relative;overflow:hidden;height:50px;padding:0 28px;border-radius:999px;border:1px solid #ff00f5;background:#ff00f5;color:#fff;font:700 16px/1 ' + FONT + ';cursor:pointer;}#jj-next .go span{position:relative;}' +
      '#jj-next .go::before{content:"";position:absolute;inset:0;background:rgba(255,255,255,.35);transform:translateX(-101%);transition:transform .35s ease;}#jj-next .go:hover::before,#jj-next .go:focus-visible::before{transform:none;}#jj-next small{display:block;margin-top:12px;font-size:13px;opacity:.6;}';
    document.head.appendChild(st); }
  function showPrompt() { promptCss(); if (!promptEl) { promptEl = document.createElement('div'); promptEl.id = 'jj-next'; promptEl.setAttribute('role', 'dialog'); promptEl.setAttribute('aria-label', 'What next');
      promptEl.innerHTML = '<h3>That\u2019s my way, so far</h3><p>Next: hear the story told properly, or see the work I\u2019ve done.</p><button type="button" class="go" data-cursor="hover"><span>Take your pick</span></button><small>Or scroll back to keep exploring</small>';
      document.body.appendChild(promptEl); promptEl.querySelector('.go').addEventListener('click', function (e) { e.stopPropagation(); hidePrompt(); open({ direct: true }); }); }
    promptEl.style.display = ''; requestAnimationFrame(function () { promptEl.classList.add('on'); }); }
  function hidePrompt(now) { if (!promptEl) return; promptEl.classList.remove('on'); if (now) promptEl.style.display = 'none'; }   /* now: the chooser freezes every animation behind it, so the prompt goes at once */
  function backToStory() {   /* h-1128h (Joe: 'we should probably have a back button on Story Time vs Work'): close, scroll back a screen into the story, scrolling on again */
    close(); var L = window.lenis || window.__lenis;
    try { if (L) { L.start(); L.scrollTo(Math.max(0, (window.scrollY || 0) - innerHeight * 1.1), { duration: 1.1 }); } else window.scrollBy(0, -innerHeight); } catch (e) {}
    try { if (window.gsap) { gsap.to('.next-section-button', { opacity: 1, duration: .5 }); gsap.to('.fly-rive, #jj-flyer', { opacity: 1, duration: .5 }); } } catch (e) {} }
  /* h-1201c (UX audit H3: Back from the Work view left the site): opening the picker and picking Work each add a history step; Back walks them back */
  var histOn = false;
  function histPush(tag) { try { history.pushState({ jjc: tag }, ''); histOn = true; } catch (e) {} }
  window.addEventListener('popstate', function () { if (!histOn) return; if (isOpen && picked === 'work') { unpick(); return; } if (isOpen) { histOn = false; backToStory(); } });
  function open(opts) {
    if (!opts) { if (!isOpen) showPrompt(); return; }   /* intro.js at the end of the scroll: the prompt first */
    opts = opts || {}; hidePrompt(true); if (isOpen) { if (opts.pick && !picked) pick(opts.pick, true); return; } build(); isOpen = true; picked = null; busy = false; document.body.classList.add('jj-choose-open'); holdBehind(); clearTimeout(coverT); coverT = setTimeout(coverOn, 1900);
    root.classList.remove('pick-work', 'pick-story', 'black', 'spark', 'hot');
    var cap = root.querySelector('.jjch-cap'); cap.innerHTML = ''; cap.classList.remove('big');
    root.querySelectorAll('video').forEach(play);
    requestAnimationFrame(function () { requestAnimationFrame(function () { root.classList.add('on'); }); });
    wizStart(root.querySelector('.jjch-wiz'));
    var ws = root.querySelectorAll('.jjch-arch .w');                         // the doorway: the worlds take turns in the opening
    ivals.push(setInterval(function () { if (paused) return; worldIx = (worldIx + 1) % ws.length; ws.forEach(function (w, i) { w.classList.toggle('on', i === worldIx); }); }, 2600));
    ivals.push(setInterval(function () { document.querySelectorAll('video').forEach(function (v) { if (!v.closest('#jj-choose') && !v.paused) { heldVids.push(v); v.pause(); } }); }, 1000));   // clips that start up behind us later (the companion, a peeking alien) are held too — hidden video still decodes
    if (opts.pick) { showLast(cap); pick(opts.pick, true); } else typeLines(cap);
    if (opts.direct) histPush('choice');
  }
  function close() {
    hidePrompt(); if (!isOpen) return; isOpen = false; clearAll(); coverOff(); document.body.classList.remove('jj-choose-open'); releaseBehind();
    root.classList.remove('on', 'hot', 'pick-work', 'pick-story', 'spark', 'black'); picked = null; busy = false; root.querySelectorAll('.lit').forEach(function (h) { h.classList.remove('lit'); });
    root.querySelectorAll('video').forEach(function (v) { try { v.pause(); } catch (e) {} });
  }
  /* the first-unlock card (and the achievements) hold the world still — this holds the chooser with it */
  window.addEventListener('jj:score:pause', function () { if (!isOpen || paused) return; paused = true;
    pausedVids = []; root.querySelectorAll('video').forEach(function (v) { if (!v.paused) { pausedVids.push(v); v.pause(); } });
    try { root.getAnimations({ subtree: true }).forEach(function (a) { if (a.playState === 'running') a.pause(); }); } catch (e) {} });
  window.addEventListener('jj:score:resume', function () { if (!paused) return; paused = false;
    pausedVids.forEach(play); pausedVids = [];
    try { root.getAnimations({ subtree: true }).forEach(function (a) { if (a.playState === 'paused') a.play(); }); } catch (e) {} });
  new MutationObserver(function () { if (root) retheme(); }).observe(document.documentElement, { attributes: true, attributeFilter: ['data-jj-theme'] });   // the project art follows the theme
  window.jjChoose = { open: open, close: close, isOpen: function () { return isOpen; } };
  /* /?choose=work — the menu's Work link: the chooser straight away, Work already picked (the picker, in place) */
  var q = /[?&]choose=(work|story|choice|1)\b/.exec(location.search);   // /?choose=choice (or =1): the choice itself, without the horizontal scroll
  if (q && /^\/(journey\/?)?$/.test(location.pathname)) {   /* h-1202a: /journey too */ var start = function () { try { if (window.lenis && window.lenis.stop) window.lenis.stop(); } catch (e) {} open(/^(work|story)$/.test(q[1]) ? { pick: q[1] } : {}); };
    var t0 = performance.now(), waitLd = function () { if (document.getElementById('jjld') && performance.now() - t0 < 40000) { setTimeout(waitLd, 200); return; } setTimeout(start, 300); };   // under the site loader it would have typed half a line before anyone saw it
    if (document.readyState === 'complete') setTimeout(waitLd, 400); else window.addEventListener('load', function () { setTimeout(waitLd, 400); }); }
})();

/* the swirl galaxies: a slow drift, a burst of spin, a settle — on a loop (the old 40–70s constant turn read as still) */
(function () { var st = document.createElement('style'); st.id = 'jj-swirl-style'; st.textContent =
  '@keyframes jj-swirl{0%{transform:rotate(0deg);}38%{transform:rotate(40deg);}52%{transform:rotate(700deg);}64%{transform:rotate(760deg);}100%{transform:rotate(800deg);}}' +
  '@keyframes jj-swirl-reverse{0%{transform:rotate(0deg);}38%{transform:rotate(-40deg);}52%{transform:rotate(-700deg);}64%{transform:rotate(-760deg);}100%{transform:rotate(-800deg);}}';
  document.head.appendChild(st); })();

/* ===== THE RIVE SLEEPER (2026-10-07, performance audit fix #1) =====
   The homepage carries eight Webflow Rive canvases (five of them full screen) and every one drew every frame, including the ones whose
   wrapper sat at opacity 0: on an M1 Pro that alone held the horizontal scroll at 30 fps. Now each one draws only while it can be seen.
   - MECHANISM: Rive's own pause() / play(), reached through Webflow's plugin (Webflow.require('rive').getInstance(wrapper).rive, the same
     way the fly-rive is released further up). pause() stops that instance's frame loop altogether (no wasm advance, no draw, no canvas
     upload), the canvas keeps its last frame (never blank), and play() resumes from where it stopped with a zero time step (no jump).
     Nothing is hidden or resized, so the page looks exactly as before. An instance somebody else stopped, or has not started yet (the two
     autoplay-off ones: the Big Bang and the landing logo), is left alone; one that the page starts while it sleeps is simply handed back.
   - SEEN = the canvas and every ancestor are displayed, not visibility:hidden, and at opacity above 0 (computed style: no layout is read).
   - ONE PANEL AHEAD: the backgrounds are faded by Webflow interactions when a .scroll-trigger scrolls into view. The mapping is read from
     Webflow's own interaction data (trigger element -> the wrapper its action list fades in). Two IntersectionObservers watch those
     triggers: one with a margin of a viewport (= one panel of scroll) above and below, one on the viewport itself. A trigger coming
     within a panel, from either side, wakes its background (the lead); so does the trigger entering the viewport, which is the moment
     Webflow starts the fade (its first 500 ms sit at opacity 0). A lead lasts 3 s unless the background has shown by then, so a visitor
     who stops to read is not paying for the panel next door. If the interaction data cannot be read, the opacity check alone still wakes
     a background within 150 ms of its fade starting.
   - PARKED (h-1007c): the waves start at opacity 1 but parked half a screen down by their wrapper's transform, where no pixel of them
     shows (checked at 375 / 768 / 1440 / 1920 with everything else hidden), until their trigger first enters the viewport and Webflow
     slides them up. So a mapped background whose trigger has never yet entered the viewport does not count as seen by its opacity alone:
     it is awake only while the page can be scrolled (not html.lenis-stopped / .jj-scroll-locked: the landing and the Big Bang are both
     locked) and its trigger is within a panel. That puts it to sleep on the landing and under the Big Bang, and has it running again
     within 150 ms of the scroll unlocking, half a panel before anything of it can show.
   - It sleeps 0.4 s after it has stopped being seen (4 s for the two one-shots), whether or not its trigger is still close: "fully left".
   - Cheap: no scroll listener, no MutationObserver, no per-frame work: one 150 ms timer reading computed opacity / visibility / display on
     the few wrappers and their three ancestors, plus the observers' own callbacks (which read nothing).
   `window.jjRiveSleep.state()` lists what is asleep; `/?rivesleep=0` (or jjRiveSleep.off(true)) runs everything as before. */
(function () {
  if (window.jjRiveSleep) return;
  var EVERY = 150, HOLD = 400, HOLD_ONESHOT = 4000, LEAD = 3000;
  var items = [], plugin = null, io = null, ioIn = null, timer = 0, mapped = -1, mapTries = 0, disabled = /[?&]rivesleep=0\b/.test(location.search);
  function inst(it) {
    if (it.dead) return null;
    if (!it.rive) { try { if (!plugin) plugin = window.Webflow && Webflow.require && Webflow.require('rive'); var i = plugin && plugin.getInstance(it.el); it.rive = (i && i.rive) || null; } catch (e) {} }
    var r = it.rive; if (!r) return null;
    if (r.destroyed) { it.dead = true; return null; }                 /* released on purpose (the fly-rive) */
    return r.loaded ? r : null;
  }
  function seen(e, stop) {                                             /* e and its ancestors up to (not including) stop: displayed, visible, opacity > 0 */
    for (; e && e !== stop && e.nodeType === 1; e = e.parentElement) { var cs = getComputedStyle(e); if (cs.display === 'none' || cs.visibility === 'hidden' || !(parseFloat(cs.opacity) > 0.001)) return false; }
    return true;
  }
  function sleep(it, r) {
    try { if (!r.isPlaying) return; var n = (r.playingStateMachineNames || []).concat(r.playingAnimationNames || []); if (!n.length) return; r.pause(n); it.names = n; it.asleep = true; } catch (e) {}
  }
  function wake(it, r) {
    var n = it.names; it.asleep = false; it.names = null; it.since = 0;
    try { if (n && r.isPaused) r.play(n); } catch (e) {}                /* isPaused: still instanced and not playing; a stop() in the meantime is respected */
  }
  /* which .scroll-trigger fades which wrapper in: read from Webflow's interaction data */
  function mapTriggers() {
    var d = null, n = 0; try { var ix = window.Webflow && Webflow.require && Webflow.require('ix2'); d = ix && ix.store && ix.store.getState().ixData; } catch (e) {}
    if (!d || !d.events || !d.actionLists) return -1;
    Object.keys(d.events).forEach(function (k) { var ev = d.events[k]; if (!ev || ev.eventTypeId !== 'SCROLL_INTO_VIEW' || !ev.action || !ev.action.config) return;
      var al = d.actionLists[ev.action.config.actionListId]; if (!al) return; var sels = [];
      (al.actionItemGroups || []).forEach(function (g) { (g.actionItems || []).forEach(function (a) { var c = a.config || {}; if (a.actionTypeId === 'STYLE_OPACITY' && c.value > 0 && c.target && c.target.selector) sels.push(c.target.selector); }); });
      if (!sels.length) return; var trig = [];
      [ev.target].concat(ev.targets || []).forEach(function (t) { if (!t) return; var id = t.id && String(t.id).split('|').pop(), el = id && document.querySelector('[data-w-id="' + id + '"]'); if (el && trig.indexOf(el) < 0) trig.push(el); });
      if (!trig.length) return;
      items.forEach(function (it) { var hit = false; for (var s = 0; s < sels.length && !hit; s++) { try { hit = it.el.matches(sels[s]); } catch (e) {} } if (!hit) return;
        trig.forEach(function (t) { if (it.trigs.indexOf(t) < 0) { it.trigs.push(t); n++; (t._jjFor || (t._jjFor = [])).push(it); if (io) { io.observe(t); ioIn.observe(t); } } }); }); });
    return n;
  }
  function zoneOf(it) { for (var i = 0; i < it.trigs.length; i++) if (it.trigs[i]._jjZone) return true; return false; }
  function tick() {
    if (disabled || document.hidden) return;
    if (mapped < 1 && mapTries < 60) { mapTries++; mapped = mapTriggers(); }
    var now = Date.now(), stage = null, stageOk = false, hc = document.documentElement.classList, locked = hc.contains('lenis-stopped') || hc.contains('jj-scroll-locked');
    for (var i = 0; i < items.length; i++) { var it = items[i], r = inst(it); if (!r) continue;
      if (it.el.parentElement !== stage) { stage = it.el.parentElement; stageOk = seen(stage, document.documentElement); }     /* the wrappers share one parent: its chain is read once a tick */
      var cvOk = !it.cv || getComputedStyle(it.cv).display !== 'none';
      var parked = it.trigs.length > 0 && !it.entered;                  /* its entrance has never run: still where the Designer parked it */
      /* h-1012b (Joe's Intel Mac, the horizontal scroll): 'seen' was opacity alone, so a file sitting BELOW the screen with opacity 1 (the rocket, for the last
         third of the scroll) or fading in a panel ahead (roads, the code rain) played unseen: a full-screen canvas redrawn every frame for nobody. It must now
         also be on the screen. In the lite level there is no head start either (it wakes within a tick of showing) and it sleeps at once. */
      var lite = !!(window.jjLite && window.jjLite.on), bb = (it.cv || it.el).getBoundingClientRect(), onScr = bb.width > 0 && bb.bottom > 2 && bb.top < window.innerHeight - 2 && bb.right > 2 && bb.left < window.innerWidth - 2;
      var want = !it.el._jjNoRive && stageOk && cvOk && ((window.jjQL() >= 3 && now < it.lead) || (onScr && seen(it.el, stage) && (!parked || (!locked && zoneOf(it)))));
      if (it.asleep) { var playing = false; try { playing = r.isPlaying; } catch (e) { continue; }
        if (playing) { it.asleep = false; it.names = null; it.since = want ? 0 : now; }      /* the page started it itself: handed back */
        else if (want) wake(it, r); }
      else if (want) it.since = 0;
      else { if (!it.since) it.since = now; if (now - it.since >= (lite ? Math.min(it.hold, 150) : it.hold)) sleep(it, r); }
    }
  }
  function start() {
    var ws = document.querySelectorAll('[data-animation-type="rive"]'); if (!ws.length) return;
    for (var i = 0; i < ws.length; i++) items.push({ el: ws[i], cv: ws[i].querySelector('canvas'), rive: null, dead: false, asleep: false, names: null, since: 0, lead: 0, entered: false, trigs: [], hold: ws[i].getAttribute('data-rive-autoplay') === 'false' ? HOLD_ONESHOT : HOLD });
    if ('IntersectionObserver' in window) { var arm = function (es, inView) { var any = false, until = Date.now() + LEAD; for (var k = 0; k < es.length; k++) { if (!inView) es[k].target._jjZone = es[k].isIntersecting; if (!es[k].isIntersecting) continue; var f = es[k].target._jjFor || []; for (var j = 0; j < f.length; j++) { f[j].lead = until; if (inView) f[j].entered = true; any = true; } } if (any) tick(); };
      io = new IntersectionObserver(function (es) { arm(es, false); }, { rootMargin: '100% 0px 100% 0px', threshold: 0 }); ioIn = new IntersectionObserver(function (es) { arm(es, true); }, { threshold: 0 }); }
    timer = setInterval(tick, EVERY);
  }
  window.jjRiveSleep = {
    off: function (v) { disabled = v !== false; if (disabled) items.forEach(function (it) { var r = inst(it); if (r && it.asleep) wake(it, r); }); else tick(); },
    state: function () { return items.map(function (it) { var r = inst(it), p = null; try { p = r ? r.isPlaying : null; } catch (e) {} return { el: it.el.className.split(' ')[0], asleep: it.asleep, playing: p, dead: it.dead, near: Date.now() < it.lead, parked: it.trigs.length > 0 && !it.entered, triggers: it.trigs.length }; }); },
    mapped: function () { return mapped; }
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
  /* h-1012c: the four looping backgrounds of the horizontal scroll (waves, roads, code rain, rocket) are rebuilt as pictures the browser moves (rv-scenes.js, made from
     the Rive files themselves: see experiments/rive-rebuild). It takes each wrapper over once its pictures are in (el._jjNoRive: that Rive file then stays asleep, above);
     if it does not load, Rive carries on as before. /?rive=1 keeps Rive, to compare. */
  if (!/[?&]rive=1\b/.test(location.search)) { var rvGo = function () { var sc = document.createElement('script'); sc.src = (window.JJ_SCORE_BASE || 'https://rawcdn.githack.com/jacksonlaptop/joes-journey-code/50efbb480da54f2a61e9dc5dcf2444adfd5598e2/') + 'rv-scenes.js?v=1'; sc.async = true;
      var back = function () { if (window.jjRiveLater) document.querySelectorAll('[data-jj-rive-later]:not(.big-bang-animation):not(.mars)').forEach(window.jjRiveLater); };   /* h-1202d: no rv-scenes, Rive as before */
      sc.onerror = back; setTimeout(function () { if (!window.jjRv) back(); }, 15000); document.head.appendChild(sc); };
    if (document.readyState === 'complete') setTimeout(rvGo, 1200); else window.addEventListener('load', function () { setTimeout(rvGo, 1200); }); }
})();


/* ===== NOTHING IN FRONT OF "CLICK TO BEGIN" (h-1013b; Joe, 13 Oct: 'click to begin should be the top always, nothing in front') =====
   The button lives deep inside .all_container_wrapper (z 2), and the landing's decorations (the stars and glowing dots, the aliens: .jj-intro-deco at z 3 and 4, and the
   drifting star strip #jj-anim-stars-wrap) are laid over that whole container, so whichever of them happens to sit where the button is at this window size is painted on
   top of it. They cannot go under the container (the backgrounds are inside it) and the button cannot leave it (Webflow's interactions and the click gate hold it there).
   So while the button is showing, anything of theirs that would cross it is kept clear: a small still decoration fades out; an alien is slid sideways or down until it
   clears the button (with the CSS `translate` property, which adds to whatever its own animation is doing). Checked when the button appears, on resize and a few times
   a second while it is up (the aliens move); nothing runs once the landing has gone. */
(function () {
  if (window.jjCtaClear) return;
  var st = document.createElement('style'); st.textContent = '.jj-cta-out{opacity:0!important;transition:opacity .3s ease!important;}.jj-cta-slid{transition:translate .45s cubic-bezier(.3,0,.3,1);}'; document.head.appendChild(st);
  var PAD = 12, cta = null, gone = 0;
  function box() {
    if (!cta || !cta.isConnected) { var l = document.querySelectorAll('.enter-link_wrapper'); cta = null; for (var i = 0; i < l.length; i++) if (/click to begin/i.test(l[i].textContent || '')) { cta = l[i]; break; } }
    if (!cta) return null; var r = cta.getBoundingClientRect(); if (r.width < 20) return null;
    for (var p = cta; p && p !== document.documentElement; p = p.parentElement) { var c = getComputedStyle(p); if (c.display === 'none' || c.visibility === 'hidden' || !(parseFloat(c.opacity) > .05)) return null; }
    return { l: r.left - PAD, t: r.top - PAD, r: r.right + PAD, b: r.bottom + PAD };
  }
  function release() { var a = document.querySelectorAll('.jj-cta-out'), i; for (i = 0; i < a.length; i++) a[i].classList.remove('jj-cta-out'); a = document.querySelectorAll('.jj-cta-slid'); for (i = 0; i < a.length; i++) { a[i].style.translate = ''; a[i]._jjSl = null; } }
  function check() {
    var b = box(); if (!b) { if (gone === 0) release(); gone++; return; } gone = 0;
    var els = document.querySelectorAll('.jj-intro-deco, .jj-poke-sprite, #jj-sitting-alien, #jj-anim-stars-inner img');
    for (var i = 0; i < els.length; i++) { var e = els[i], r = e.getBoundingClientRect(); if (r.width < 2) continue;
      var sl = e._jjSl || [0, 0], l = r.left - sl[0], t = r.top - sl[1], rr = r.right - sl[0], bb = r.bottom - sl[1];                 /* where it would be if this had not moved it */
      var hit = rr > b.l && l < b.r && bb > b.t && t < b.b, big = e.tagName === 'VIDEO' || r.width > 90;
      if (!big) { if (hit !== e.classList.contains('jj-cta-out')) e.classList.toggle('jj-cta-out', hit); continue; }
      if (!hit) { if (e._jjSl) { e.style.translate = ''; e._jjSl = null; } continue; }
      var c = [b.l - rr, b.r - l, b.b - t], k = 0; if (l + c[0] < -r.width * .6) c[0] = -1e6; if (rr + c[1] > innerWidth + r.width * .6) c[1] = 1e6;    /* left, right or down: the shortest way that keeps it on the page */
      for (var j = 1; j < 3; j++) if (Math.abs(c[j]) < Math.abs(c[k])) k = j;
      var dx = k < 2 ? Math.round(c[k]) : 0, dy = k === 2 ? Math.round(c[2]) : 0;
      if (!e._jjSl || e._jjSl[0] !== dx || e._jjSl[1] !== dy) { e.classList.add('jj-cta-slid'); e._jjSl = [dx, dy]; e.style.translate = dx + 'px ' + dy + 'px'; } }
  }
  var n = 0; setInterval(function () { if (document.hidden) return; if (gone > 400 && (++n % 10)) return; check(); }, 300);                                /* once the button has been gone two minutes it looks only every 3 s */
  window.addEventListener('resize', function () { setTimeout(check, 60); });
  window.jjCtaClear = check;
})();
