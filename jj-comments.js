/* jj-comments.js v4 (30 Nov 2026): Figma-style comments on Joe's Journey.
   v4 (Joe, 30 Nov): no comments over UI. There is no full-screen catch layer any more: while comments are on, every link, button, input, the nav, HUD,
   transport, companion, moon, Click to begin and any card or wall keeps working with the normal pointer; only a click on plain page drops a pin
   (decided per target in one capture-phase listener). The hover preview just fades; pins, cards and the tooltip fade like the Themes menu (.2s / .25s ease).
   v3 (Joe's review, 30 Nov): Figma's flow. Off = no pins; the moon button's tooltip reads 'Comments (N unread)  C' and its badge counts unread.
   On (C or the button) = pins, the pointer becomes Figma's comment cursor (a teardrop pin with a +, point on the hotspot), hovering a pin opens a
   preview bubble, clicking an empty spot drops a pin with one 'Add a comment' pill and a send arrow (name / avatar asked once), clicking a pin opens
   the thread card: the comment, its replies, '...' > Report on each, and a Reply pill. Replies are one level deep and moderated like comments.
   v2 (coordinator): the button is a small moon matching #jj-sound-btn (off dark with craters, on lit), themed rings, the off note, 'Not public yet'.
   Every new comment or reply waits for Joe's approval (the poster sees theirs, kept in localStorage). Backend: the jj-comments Worker + D1.
   Cost: nothing runs per frame. Comments load once per page when idle (or when comments first turn on) and are cached; the pin layer is
   display:none while comments are off; the comment cursor moves only on pointermove while comments are on. window.jjComments = { open, close, toggle, isOn }. */
(function () {
  if (window.__jjComments) return; window.__jjComments = true;

  var API = (window.JJ_COMMENTS_API || 'https://jj-comments.joes-journey.workers.dev').replace(/\/+$/, '');   // the worker (JJ_COMMENTS_API: local override)
  var FONT = "'Joes Journey Headline',sans-serif";
  var COLOURS = ['#F24822', '#FF8577', '#FFA629', '#FFC700', '#14AE5C', '#0FA958', '#0D99FF', '#00B5CE', '#9747FF', '#FF24BD', '#7B61FF', '#E24E1B'];   // Figma's multiplayer colours (the worker accepts only these)
  var MAX = 200, MAXNAME = 24, GAP = 30000, LS = 'jjComments.';

  /* Seed comments: always there, never sent to the server. [author, x, y, text, optional seed replies [[author, text], ...]].
     x and y are 0 to 1 of the page's comment area: on the homepage that is the whole horizontal strip (7 screens wide, so each screen is 1/7
     of x), elsewhere the whole document (x of the width, y of the full scroll height). Visitors can reply to seeds too (stored as parent_seed 's0', 's1'...
     by position in the page's list, so add new seeds at the end of a list to keep existing replies on the right seed). */
  var NJ = { name: 'Not Joe', initials: 'NJ', colour: '#9747FF' }, DJ = { name: 'Definitely not Joe', initials: 'DJ', colour: '#14AE5C' };
  var SEEDS = {
    '/': [[NJ, .093, .36, 'He seems cool!', [[DJ, 'Agreed. Totally unbiased opinion.']]], [DJ, .40, .30, 'I love this part'], [NJ, .55, .66, 'Best portfolio I\'ve seen'], [DJ, .925, .62, 'Hire this man immediately']],
    '/storytime': [[NJ, .66, .34, 'I love this part', [[DJ, 'Same. The dragon bit especially.']]], [DJ, .24, .70, 'Best story I\'ve read all year']],
    '/storytime#my-story': [[DJ, .62, .035, 'He seems cool!'], [NJ, .30, .30, 'I love this part'], [DJ, .70, .62, 'Best portfolio I\'ve seen']],
    '/contact': [[DJ, .30, .30, 'He seems cool!', [[NJ, 'Agreed. Totally unbiased opinion.']]], [NJ, .70, .50, 'Best portfolio I\'ve seen'], [DJ, .60, .14, 'I love this part']]
  };

  var AV = {
    alien: '<svg viewBox="0 0 24 24"><path d="M12 3c-4.4 0-7.5 3-7.5 7.2 0 4.6 3.9 9.8 7.5 9.8s7.5-5.2 7.5-9.8C19.5 6 16.4 3 12 3z" fill="currentColor"/><ellipse cx="9" cy="11.2" rx="2.1" ry="3" transform="rotate(-25 9 11.2)" fill="#000" opacity=".5"/><ellipse cx="15" cy="11.2" rx="2.1" ry="3" transform="rotate(25 15 11.2)" fill="#000" opacity=".5"/></svg>',
    star: '<svg viewBox="0 0 24 24"><path d="M12 2.8l2.7 5.6 6.1.8-4.5 4.2 1.1 6.1L12 16.6l-5.4 2.9 1.1-6.1-4.5-4.2 6.1-.8z" fill="currentColor" stroke="currentColor" stroke-width="1.2" stroke-linejoin="round"/></svg>',
    moon: '<svg viewBox="0 0 24 24"><path d="M15.5 3.5a8.5 8.5 0 1 0 5 13.4A7 7 0 0 1 15.5 3.5z" fill="currentColor"/></svg>',
    planet: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="5.4" fill="currentColor"/><ellipse cx="12" cy="12" rx="10" ry="3.3" transform="rotate(-20 12 12)" fill="none" stroke="currentColor" stroke-width="1.7"/></svg>',
    ghost: '<svg viewBox="0 0 24 24"><path d="M12 3a7 7 0 0 0-7 7v10l2.3-1.8L9.7 20l2.3-1.8 2.3 1.8 2.4-1.8L19 20V10a7 7 0 0 0-7-7z" fill="currentColor"/><circle cx="9.5" cy="10.5" r="1.4" fill="#000" opacity=".5"/><circle cx="14.5" cy="10.5" r="1.4" fill="#000" opacity=".5"/></svg>'
  };
  var AVN = { alien: 'Alien', star: 'Star', moon: 'Moon', planet: 'Planet', ghost: 'Ghost' };
  var ICON = '<svg viewBox="0 0 24 24" fill="none"><path d="M12 3.6a8.4 8.4 0 1 1 0 16.8H5a1.4 1.4 0 0 1-1.4-1.4V12A8.4 8.4 0 0 1 12 3.6z" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"/><path d="M8.4 10.6h7.2M8.4 13.9h4.6" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/></svg>';
  var XICON = '<svg viewBox="0 0 16 16" fill="none"><path d="M3.5 3.5l9 9M12.5 3.5l-9 9" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';

  /* ---- house rules: the same code as the worker's src/filter.js (keep both copies identical) ---- */
  // House rules shared by the worker and jj-comments.js (keep the two copies identical: the client copy sits inside jj-comments.js).
  // badWord(text) -> true when the text holds a swear, after undoing leetspeak (1/! for i, 0 for o, 3 for e, @/4 for a, $/5 for s, 7 for t),
  // repeated letters (fuuuck), and dots, dashes or spaces between letters (f.u.c.k, f u c k). hasLink(text) -> anything URL-like.
  // ROOTS match anywhere inside a word (fuckwit, bullshit); EXACT match whole words only (so "class", "assume", "cocktail" stay fine).
  var ROOTS = ['fuck', 'fuk', 'fck', 'fvck', 'fcuk', 'phuck', 'phuk', 'shit', 'cunt', 'bitch', 'wank', 'nigger', 'nigga', 'faggot', 'twat', 'bollock', 'asshole', 'arsehole', 'bastard', 'dildo', 'jizz', 'spunk', 'bellend', 'retard', 'porn', 'pussy', 'whore', 'slut', 'motherf', 'cocksuck', 'shag', 'tosser', 'minge', 'kike', 'spastic', 'paki', 'chink', 'tranny'];
  var EXACT = ['ass', 'arse', 'arses', 'asses', 'tit', 'tits', 'titty', 'titties', 'cock', 'cocks', 'dick', 'dicks', 'dickhead', 'piss', 'pissed', 'prick', 'pricks', 'fag', 'fags', 'cum', 'knob', 'knobhead', 'slag', 'rape', 'sex', 'sexy', 'boob', 'boobs', 'wtf', 'stfu', 'fu', 'bugger', 'coon', 'homo', 'dyke', 'nazi', 'kys', 'twats', 'penis', 'vagina', 'anal', 'horny', 'nude', 'nudes', 'milf', 'smd', 'pr0n'];
  function collapse(s) { return s.replace(/(.)\1+/g, '$1'); }
  var CR = ROOTS.map(collapse), CE = {}; EXACT.forEach(function (w) { CE[w] = 1; CE[collapse(w)] = 1; });
  var ALLOW = { scunthorpe: 1, shitake: 1, shiitake: 1, penistone: 1 };
  delete CE.as;   // collapse() turns "ass" into "as": keep "as" itself allowed
  function starts(w) { var c = collapse(w); if (CE[w] || CE[c]) return true; for (var i = 0; i < CR.length; i++) if (c.indexOf(CR[i]) === 0) return true; return false; }
  function leet(s, one) { return s.toLowerCase().replace(/[1!|]/g, one).replace(/0/g, 'o').replace(/3/g, 'e').replace(/[@4]/g, 'a').replace(/[$5]/g, 's').replace(/[7+]/g, 't').replace(/8/g, 'b').replace(/9/g, 'g').replace(/[^a-z\s*]/g, ''); }
  function hit(w) { if (!w || ALLOW[w]) return false;
    if (w.indexOf('*') >= 0 && w.length >= 4 && w.replace(/\*/g, '').length >= 2) { var re = new RegExp('^' + collapse(w).replace(/\*+/g, '[a-z]{1,2}') + '$'); for (var j = 0; j < CR.length; j++) if (re.test(CR[j])) return true; for (var k in CE) if (re.test(k)) return true; w = w.replace(/\*/g, ''); }
    var c = collapse(w); if (CE[w] || CE[c]) return true; for (var i = 0; i < CR.length; i++) if (c.indexOf(CR[i]) >= 0) return true; return false; }
  function badWord(text) {
    var src = String(text || '').normalize('NFKD').replace(/[\u0300-\u036f]/g, '');
    var forms = [leet(src, 'i'), leet(src, 'l')];
    for (var f = 0; f < forms.length; f++) {
      var toks = forms[f].split(/\s+/).filter(Boolean), run = '';
      for (var i = 0; i < toks.length; i++) {
        if (hit(toks[i])) return true;
        if (toks[i].length === 1) { run += toks[i]; if (run.length > 2 && hit(run)) return true; } else run = '';   // f u c k
        if (i && (toks[i - 1].length <= 3 || toks[i].length <= 3) && starts(toks[i - 1] + toks[i])) return true;   // "sh it", "fu cking"
      }
    }
    return false;
  }
  function hasLink(text) {
    var t = String(text || '').toLowerCase();
    return /(https?:|ftp:|www\.|:\/\/)/.test(t) ||
      /[a-z0-9-]\s*(\.|\(dot\)|\[dot\]|\sdot\s)\s*(com|net|org|io|co|uk|ly|me|app|dev|xyz|info|biz|gg|tv|ru|be|to|link|site|online|shop|store|live|club|us|de|fr|ai|cc|sh)\b/.test(t) ||
      /[a-z0-9._%+-]+@[a-z0-9-]+\.[a-z]/.test(t);
  }

  /* ---- small helpers ---- */
  function ls(k, v) { try { if (v === undefined) return JSON.parse(localStorage.getItem(LS + k) || 'null'); localStorage.setItem(LS + k, JSON.stringify(v)); } catch (e) { return null; } }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function initialsOf(n) { var p = String(n || '').trim().split(/\s+/).filter(Boolean); if (!p.length) return ''; return ((p[0][0] || '') + (p.length > 1 ? p[p.length - 1][0] : (p[0][1] || ''))).toUpperCase(); }
  function ago(t) { var s = (Date.now() - t) / 1000; if (s < 60) return 'Just now'; if (s < 3600) return Math.floor(s / 60) + ' min ago'; if (s < 86400) { var h = Math.floor(s / 3600); return h + (h === 1 ? ' hour ago' : ' hours ago'); }
    var d = Math.floor(s / 86400); if (d < 30) return d + (d === 1 ? ' day ago' : ' days ago'); try { return new Date(t).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }); } catch (e) { return ''; } }
  function face(c) { return c.avatar && AV[c.avatar] ? '<i class="av">' + AV[c.avatar] + '</i>' : '<b>' + esc(c.initials || '?') + '</b>'; }
  function whoOf(c) { return c.name || (c.avatar ? AVN[c.avatar] + ' visitor' : 'A visitor'); }
  function editable(t) { return t && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName)); }
  function blocked() { var b = document.body.classList; return b.contains('jj-menu-open') || b.contains('jj-modal-open') || !!document.querySelector('.jj-overlay.on'); }

  var me = ls('me') || {}; if (COLOURS.indexOf(me.colour) < 0) { me.colour = COLOURS[Math.floor(Math.random() * COLOURS.length)]; ls('me', me); }

  function pageKey() {
    var p = (location.pathname.replace(/\/+$/, '') || '/').toLowerCase();
    if (p === '/journey') p = '/';   /* 2 Dec: the intro and the journey were one page; their comments stay together */
    if (p === '/my-story') p = '/storytime#my-story';
    if (/^\/storytime/.test(p) && (location.hash === '#my-story' || document.documentElement.classList.contains('jjms-live'))) p = '/storytime#my-story';
    return p;
  }
  function hWrap() { return /^\/(journey)?$/.test(location.pathname.replace(/\/+$/, '') || '/') ? document.querySelector('.horizontal-scroll-wrapper') : null; }

  /* ---- data: seeds + approved threads (fetched once per page, cached) + the visitor's own pending comments and replies (localStorage) ---- */
  var cache = {};
  function mine() { var m = ls('mine'); return Array.isArray(m) ? m : []; }
  function mineFor(key) { return mine().filter(function (c) { return c.page === key; }); }
  function load(key) {
    if (cache[key]) return cache[key].p;
    var c = cache[key] = { list: [], seedReplies: {} }, ids = mineFor(key).map(function (x) { return x.id; });
    c.p = fetch(API + '/comments?page=' + encodeURIComponent(key) + (ids.length ? '&mine=' + ids.join(',') : ''), { mode: 'cors' })
      .then(function (r) { return r.ok ? r.json() : { comments: [] }; })
      .then(function (d) {
        c.list = d.comments || []; c.seedReplies = d.seedReplies || {};
        if (d.mine) ls('mine', mine().filter(function (x) { return !(x.id in d.mine) || d.mine[x.id] === 'pending'; }));   // approved ones now come from the server; deleted ones go
        update();
      }).catch(function (e) { delete cache[key]; try { console.warn('[jjc] comments did not load', e); } catch (x) {} });   // a later open tries again
    return c.p;
  }
  function seedsFor(key) {
    return (SEEDS[key] || []).map(function (s, i) { return { id: 's' + i, seed: true, name: s[0].name, initials: s[0].initials, colour: s[0].colour, x: s[1], y: s[2], text: s[3], replies: (s[4] || []).map(function (r, j) { return { id: 's' + i + 'r' + j, seed: true, name: r[0].name, initials: r[0].initials, colour: r[0].colour, text: r[1] }; }) }; });
  }
  function isReply(c) { return c.parent_id != null || c.parent_seed != null; }
  function all(key) {   // top-level comments only (each thread's replies come from replies())
    var out = seedsFor(key), seen = {};
    ((cache[key] && cache[key].list) || []).forEach(function (c) { seen[c.id] = 1; out.push(c); });
    mineFor(key).forEach(function (c) { if (!seen[c.id] && !isReply(c)) out.push(c); });
    var hm = !!hWrap(); return out.filter(function (c) { return c.seed || (c.anchor === 'h') === hm; });
  }
  function replies(key, c) {
    var out = [], seen = {}, cc = cache[key] || {};
    (c.replies || []).forEach(function (r) { seen[r.id] = 1; out.push(r); });
    if (c.seed) ((cc.seedReplies || {})[c.id] || []).forEach(function (r) { seen[r.id] = 1; out.push(r); });
    mineFor(key).forEach(function (r) { if (!seen[r.id] && (c.seed ? r.parent_seed === c.id : r.parent_id === c.id)) out.push(r); });
    return out;
  }
  /* unread: top-level comments on this page the visitor has not opened (their own never count) */
  function readList() { var r = ls('read'); return Array.isArray(r) ? r : []; }
  function unread(key) { var r = readList(), own = {}; mine().forEach(function (m) { own[m.id] = 1; });
    return all(key).filter(function (c) { return c.status !== 'pending' && !own[c.id] && r.indexOf(key + '|' + c.id) < 0; }).length; }
  function markRead(key, c) { var r = readList(), k = key + '|' + c.id; if (r.indexOf(k) < 0) { r.push(k); ls('read', r.slice(-400)); } }

  /* ---- styles ---- */
  var GLASS = 'border:1px solid rgba(255,255,255,.5);background:rgba(0,0,0,.4);-webkit-backdrop-filter:blur(16px);backdrop-filter:blur(16px);';
  var PIN_R = '50% 50% 50% 0';   // Figma's teardrop: round everywhere but the bottom-left point, which sits on the exact spot clicked
  var css = document.createElement('style'); css.id = 'jjc-css';
  css.textContent =
    '#jjc-btn{position:fixed;right:var(--jjc-r,108px);bottom:var(--jjc-b,32px);width:var(--jjc-s,64px);height:var(--jjc-s,64px);z-index:2147483000;border-radius:50%;border:0;color:#fff;display:flex;align-items:center;justify-content:center;padding:0;margin:0;cursor:pointer;overflow:visible;-webkit-appearance:none;outline:none;font-family:' + FONT + ';' +
      'background:#111;box-shadow:0 0 18px rgba(199,231,255,.5),0 0 40px rgba(160,190,255,.28);transition:opacity .3s ease,background .35s ease,box-shadow .35s ease,color .35s ease;}' +   /* v2 (Joe: match the sound moon, off and on, and the theme) */
    '#jjc-btn .cr{position:absolute;border-radius:50%;background:rgba(255,255,255,.16);pointer-events:none;transition:background .35s ease;}#jjc-btn:hover{box-shadow:0 0 22px rgba(199,231,255,.75),0 0 48px rgba(160,190,255,.4);}' +
    '#jjc-btn.on{background:radial-gradient(circle at 36% 30%,#ffffff,#e6edf8 55%,#bccbe2);color:#1b2238;}#jjc-btn.on .cr{background:rgba(40,55,90,.16);}' +
    'html[data-jj-theme="medieval"] #jjc-btn{box-shadow:0 0 0 3px #3a2a12,0 0 0 6px #c9a85c;}html[data-jj-theme="retro"] #jjc-btn{border-radius:10px;box-shadow:0 0 0 3px #ffd400,6px 6px 0 rgba(0,0,0,.35);}html[data-jj-theme="retro"] #jjc-btn .cr{border-radius:2px;}' +
    'html[data-jj-theme="alien"] #jjc-btn{box-shadow:0 0 0 1.5px rgba(120,220,255,.85),0 0 16px rgba(79,227,255,.5);}html[data-jj-theme="mixed"] #jjc-btn{box-shadow:0 0 0 1px #6d6d6d,0 0 0 7px #6d6d6d;}' +
    '#jjc-btn>svg{position:relative;z-index:1;width:42%;height:42%;display:block;}' +
    '#jjc-btn .n{position:absolute;z-index:2;left:-3px;top:-3px;min-width:20px;height:20px;padding:0 5px;box-sizing:border-box;border-radius:10px;background:#FF00F5;color:#fff;font-size:11px;line-height:20px;text-align:center;box-shadow:0 0 0 2px rgba(0,0,0,.55);pointer-events:none;}' +
    '#jjc-btn .n:empty{display:none;}#jjc-btn.on .n{left:auto;right:16%;top:16%;min-width:0;width:10px;height:10px;padding:0;font-size:0;box-shadow:0 0 0 2px #e6edf8;}' +   // on: a dot for unread, like Figma's tile
    '.jjc-pk{position:absolute;inset:0;border-radius:inherit;overflow:hidden;pointer-events:none;z-index:0;}.jjc-pk i{position:absolute;border-radius:50%;background:#FF00F5;opacity:.9;transform:scale(0);transition:transform .4s ease-out,opacity .4s ease;}' +
    // the button's tooltip: 'Comments (2 unread)  C' / 'Hide comments  C'
    '#jjc-tip{position:fixed;z-index:2147483200;display:flex;align-items:center;gap:14px;padding:8px 12px;border-radius:10px;' + GLASS + 'color:#fff;font-family:' + FONT + ';font-size:14px;line-height:1;white-space:nowrap;pointer-events:none;opacity:0;transform:translateY(6px);transition:opacity .2s ease,transform .25s ease;}' +
    '#jjc-tip.on{opacity:1;transform:none;}#jjc-tip kbd{font-family:inherit;font-size:13px;color:rgba(255,255,255,.6);}' +
    'body.jj-menu-open #jjc-btn,body.jj-modal-open #jjc-btn,body.jj-menu-open #jjc-hint,body.jj-modal-open #jjc-hint,body.jj-menu-open #jjc-tip,body.jj-modal-open #jjc-tip{opacity:0!important;pointer-events:none!important;}' +
    '#jjc-layer{position:absolute;left:0;top:0;width:100%;pointer-events:none;display:none;z-index:2147482500;opacity:0;transition:opacity .2s ease;}#jjc-layer.jjc-h{height:100%;}html.jjc-live #jjc-layer{display:block;}html.jjc-in #jjc-layer{opacity:1;}' +
    'html.jjc-in .jjc-pin{pointer-events:auto;cursor:pointer;}' +   // pins are real targets now (hover = preview, click = thread)
    // pins: the teardrop, point at the spot
    '.jjc-pin{position:absolute;width:32px;height:32px;margin:0;transform:translate(0,-100%);transform-origin:0 100%;border-radius:' + PIN_R + ';background:var(--c,#0D99FF);border:2px solid #fff;box-sizing:border-box;box-shadow:0 2px 6px rgba(0,0,0,.35);color:#fff;display:flex;align-items:center;justify-content:center;font-family:' + FONT + ';}' +
    '.jjc-pin b,.jjc-av b{font-weight:400;font-size:12px;line-height:1;letter-spacing:.02em;}' +
    '.jjc-pin .av,.jjc-av .av{display:block;width:18px;height:18px;}.jjc-pin .av svg,.jjc-av .av svg{display:block;width:100%;height:100%;}' +
    '.jjc-pin.pend{border-style:dashed;opacity:.82;}.jjc-pin.sel{box-shadow:0 0 0 3px #FF00F5,0 2px 6px rgba(0,0,0,.35);}' +
    // round avatars inside the cards
    '.jjc-av{flex:0 0 28px;width:28px;height:28px;border-radius:50%;background:var(--c,#0D99FF);color:#fff;display:flex;align-items:center;justify-content:center;}.jjc-av b{font-size:11px;}.jjc-av .av{width:16px;height:16px;}' +
    // the hover preview: the pin grows into a bubble (same teardrop corner, at the same spot)
    '#jjc-peek{position:fixed;left:0;top:0;z-index:2147482600;width:max-content;max-width:min(250px,calc(100vw - 24px));padding:10px 12px;box-sizing:border-box;border-radius:14px;' + GLASS + 'color:#fff;font-family:' + FONT + ';font-size:13px;line-height:1.35;pointer-events:none;opacity:0;transition:opacity .15s ease;}' +
    '#jjc-peek.on{opacity:1;transition:opacity .2s ease;}#jjc-peek .r1{display:flex;align-items:center;gap:7px;margin-bottom:5px;}#jjc-peek .jjc-av{flex-basis:22px;width:22px;height:22px;}#jjc-peek .jjc-av b{font-size:9px;}#jjc-peek .jjc-av .av{width:13px;height:13px;}' +
    '#jjc-peek .nm{font-size:13px;}#jjc-peek .tm{color:rgba(255,255,255,.55);font-size:12px;}#jjc-peek .tx{display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;font-size:14px;}#jjc-peek .rc{margin-top:5px;color:#ff9cfb;font-size:12px;}' +
    // the comment cursor (Figma's comment tool): the teardrop outline with a +, its point on the hotspot
    '#jjc-cur{position:fixed;left:0;top:0;z-index:2147483647;width:26px;height:26px;margin:-26px 0 0 0;pointer-events:none;display:none;filter:drop-shadow(0 1px 2px rgba(0,0,0,.6));}' +
    'html.jj-commenting.jjc-ptr #jjc-cur{display:block;}html.jj-commenting.jjc-ui #jjc-cur{display:none;}' +
    'html.jj-commenting.jjc-ptr:not(.jjc-ui) body{cursor:none;}' +
    'html.jj-commenting.jjc-ptr:not(.jjc-ui) .custom-cursor,html.jj-commenting.jjc-ptr:not(.jjc-ui) .cursor-trail{visibility:hidden!important;}' +
    // cards: the composer pill (new comment) and the thread card
    '#jjc-card{position:fixed;left:0;top:0;z-index:2147483100;box-sizing:border-box;color:#fff;font-family:' + FONT + ';font-size:14px;line-height:1.35;display:none;}' +
    '#jjc-card.on{display:block;}#jjc-card{opacity:0;translate:0 -6px;pointer-events:none;transition:opacity .2s ease,translate .25s ease;}#jjc-card.in{opacity:1;translate:none;pointer-events:auto;}#jjc-card *{box-sizing:border-box;font-family:inherit;}' +
    '#jjc-card.th{width:min(300px,calc(100vw - 24px));border-radius:16px;' + GLASS + 'box-shadow:0 12px 32px -14px rgba(0,0,0,.7);}' +
    '#jjc-card.cmp{width:min(300px,calc(100vw - 24px));}' +
    '#jjc-card .hd{display:flex;align-items:center;gap:6px;padding:10px 8px 10px 14px;border-bottom:1px solid rgba(255,255,255,.14);}#jjc-card .hd .tt{font-size:14px;margin-right:auto;}' +
    '#jjc-card .ib{flex:0 0 28px;width:28px;height:28px;border-radius:50%;border:0;background:transparent;color:#fff;display:flex;align-items:center;justify-content:center;cursor:pointer;padding:0;}#jjc-card .ib:hover{background:rgba(255,255,255,.14);}#jjc-card .ib:active{background:#FF00F5;}#jjc-card .ib svg{width:14px;height:14px;}' +
    '#jjc-card .ls{max-height:min(46vh,360px);overflow:auto;overscroll-behavior:contain;padding:4px 0;}' +
    '#jjc-card .cm{display:flex;gap:10px;padding:10px 8px 8px 14px;position:relative;}#jjc-card .cb{flex:1 1 auto;min-width:0;}' +
    '#jjc-card .ch{display:flex;align-items:center;gap:7px;min-height:28px;}#jjc-card .ch .nm{white-space:nowrap;overflow:hidden;text-overflow:ellipsis;min-width:0;}#jjc-card .ch .tm{color:rgba(255,255,255,.55);font-size:12px;white-space:nowrap;margin-right:auto;}' +
    '#jjc-card .ch .ib{flex-basis:26px;width:26px;height:26px;}#jjc-card .tx{margin:2px 0 0;font-size:15px;line-height:1.4;word-break:break-word;}' +
    '#jjc-card .tag{display:inline-flex;align-items:center;gap:6px;margin-top:8px;padding:4px 10px;border-radius:999px;background:rgba(255,0,245,.22);border:1px solid rgba(255,0,245,.7);font-size:12px;}' +
    '#jjc-card .tag i{width:6px;height:6px;border-radius:50%;background:#FF00F5;}#jjc-card .tsub{display:block;margin-top:6px;font-size:12px;opacity:.75;}' +   /* v2 (Joe: an in-between state, not visible to the public yet) */
    '#jjc-card .mn{position:absolute;right:8px;top:38px;z-index:2;padding:4px;border-radius:10px;background:rgba(10,10,16,.92);border:1px solid rgba(255,255,255,.3);display:none;}#jjc-card .mn.on{display:block;}' +
    '#jjc-card .mn button{display:block;border:0;background:none;color:#fff;font-size:13px;padding:7px 12px;border-radius:7px;cursor:pointer;white-space:nowrap;}#jjc-card .mn button:hover{background:rgba(255,255,255,.12);}#jjc-card .mn button[disabled]{opacity:.6;cursor:default;background:none;}' +
    '#jjc-card .rw{display:flex;gap:10px;align-items:flex-end;padding:8px 10px 10px 14px;border-top:1px solid rgba(255,255,255,.1);}#jjc-card .rw .jjc-av{margin-bottom:4px;}#jjc-card .rw .in{flex:1 1 auto;min-width:0;}' +
    '#jjc-card .note{padding:0 14px 10px;font-size:12px;color:rgba(255,255,255,.6);}' +
    // the input pill with the round send arrow inside (Figma's 'Add a comment' / 'Reply')
    '#jjc-card .pill{position:relative;display:flex;align-items:flex-end;border-radius:20px;border:1.5px solid rgba(255,255,255,.35);background:rgba(20,20,28,.72);transition:border-color .2s ease;}' +
    '#jjc-card.cmp .pill{' + GLASS + 'background:rgba(0,0,0,.55);border-width:1.5px;box-shadow:0 10px 26px -12px rgba(0,0,0,.7);}' +
    '#jjc-card .pill:focus-within{border-color:#FF00F5;}' +
    '#jjc-card textarea{flex:1 1 auto;min-width:0;display:block;resize:none;border:0;background:transparent;color:#fff;outline:none;margin:0;padding:9px 4px 9px 14px;font-size:15px;line-height:20px;height:38px;max-height:120px;overflow:auto;}' +
    '#jjc-card ::placeholder{color:rgba(255,255,255,.5);}' +
    '#jjc-card .snd{position:relative;overflow:hidden;flex:0 0 28px;width:28px;height:28px;margin:4px 4px 4px 2px;border-radius:50%;border:0;padding:0;background:#FF00F5;color:#fff;display:flex;align-items:center;justify-content:center;cursor:pointer;transition:background .2s ease,color .2s ease;}' +
    '#jjc-card .snd svg{position:relative;z-index:1;width:14px;height:14px;}#jjc-card .snd[disabled]{background:rgba(255,255,255,.18);color:rgba(255,255,255,.55);cursor:default;}' +
    '#jjc-card .snd .jjc-pk i{background:#fff;opacity:.35;}' +
    '#jjc-card .who{display:flex;align-items:center;gap:6px;margin:0 0 6px;flex-wrap:wrap;}#jjc-card.cmp .who{padding:6px;border-radius:16px;' + GLASS + '}' +
    '#jjc-card .who input{flex:1 1 90px;min-width:0;height:28px;border-radius:999px;border:1px solid rgba(255,255,255,.35);background:rgba(0,0,0,.35);color:#fff;padding:0 10px;font-size:13px;outline:none;}#jjc-card .who input:focus{border-color:#FF00F5;}' +
    '#jjc-card .who .or{font-size:12px;color:rgba(255,255,255,.6);}' +
    '#jjc-card .avs{display:flex;gap:4px;}#jjc-card .avs button{width:26px;height:26px;border-radius:50%;border:1px solid rgba(255,255,255,.35);background:rgba(255,255,255,.06);color:#fff;display:flex;align-items:center;justify-content:center;cursor:pointer;padding:0;}' +
    '#jjc-card .avs button svg{width:15px;height:15px;display:block;}#jjc-card .avs button:hover{border-color:rgba(255,255,255,.8);}#jjc-card .avs button[aria-pressed="true"]{border-color:#fff;background:var(--c,#0D99FF);}' +
    '#jjc-card .msg{font-size:12px;color:#FFC0FB;padding:5px 14px 0;min-height:0;}#jjc-card .msg:empty{display:none;}#jjc-card.cmp .msg{padding:6px 10px;margin-top:6px;border-radius:12px;background:rgba(0,0,0,.55);}' +
    '#jjc-hint{position:fixed;left:50%;top:22px;z-index:2147483000;transform:translateX(-50%);padding:9px 16px;border-radius:999px;' + GLASS + 'color:#fff;font-family:' + FONT + ';font-size:14px;white-space:nowrap;pointer-events:none;opacity:0;transition:opacity .2s ease;}' +
    'html.jj-commenting #jjc-hint.on,html.jjc-offnote #jjc-hint.on{opacity:1;}' +
    '@media (max-width:767px){#jjc-hint{white-space:normal;width:max-content;max-width:calc(100vw - 32px);text-align:center;font-size:13px;}}' +
    '@media (prefers-reduced-motion:reduce){#jjc-peek,#jjc-peek.on,#jjc-tip,#jjc-card,#jjc-layer{transition:none;}}';
  document.head.appendChild(css);

  var SEND = '<svg viewBox="0 0 16 16" fill="none"><path d="M8 13V3.5M3.8 7.4L8 3.2l4.2 4.2" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  var DOTS = '<svg viewBox="0 0 16 16" fill="currentColor"><circle cx="3" cy="8" r="1.5"/><circle cx="8" cy="8" r="1.5"/><circle cx="13" cy="8" r="1.5"/></svg>';
  var CUR = '<svg viewBox="0 0 26 26" width="26" height="26"><path d="M13 2a11 11 0 1 1 0 22H2.8a.8.8 0 0 1-.8-.8V13A11 11 0 0 1 13 2z" fill="#111" stroke="#fff" stroke-width="1.8"/><path d="M13 8.5v9M8.5 13h9" stroke="#fff" stroke-width="1.9" stroke-linecap="round"/></svg>';

  function pinkPress(el) {   // the pink burst from Click to begin (as jj-score.js does on its pills)
    el.addEventListener('pointerdown', function (e) {
      if (el.disabled) return; var r = el.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top;
      var d = Math.max(Math.hypot(x, y), Math.hypot(r.width - x, y), Math.hypot(x, r.height - y), Math.hypot(r.width - x, r.height - y)) * 2.4;
      var w = el.querySelector(':scope > .jjc-pk'); if (!w) { w = document.createElement('span'); w.className = 'jjc-pk'; el.insertBefore(w, el.firstChild); }
      var c = document.createElement('i'); c.style.cssText = 'width:' + d + 'px;height:' + d + 'px;left:' + (x - d / 2) + 'px;top:' + (y - d / 2) + 'px;'; w.appendChild(c);
      void c.offsetWidth; c.style.transform = 'scale(1)'; setTimeout(function () { c.style.opacity = '0'; }, 600); setTimeout(function () { c.remove(); }, 1000);
    });
  }

  /* ---- DOM ---- */
  var btn, badge, hint, card, tip, peek, cur, layer = null, layerMode = '', layerKey = '', on = false, draft = null, sel = null, openC = null, rafPos = 0, peekPin = null;
  var touch = matchMedia('(hover: none)').matches, H = document.documentElement;
  function build() {
    btn = document.createElement('button'); btn.id = 'jjc-btn'; btn.type = 'button'; btn.setAttribute('aria-label', 'Comments (C)'); btn.setAttribute('aria-pressed', 'false'); btn.setAttribute('data-cursor', 'hover');
    btn.innerHTML = '<i class="cr" style="width:17%;height:17%;left:20%;top:23%"></i><i class="cr" style="width:11%;height:11%;left:64%;top:50%"></i><i class="cr" style="width:12%;height:12%;left:37%;top:67%"></i>' + ICON + '<span class="n"></span>';
    badge = btn.querySelector('.n'); pinkPress(btn);
    btn.addEventListener('click', function (e) { e.stopPropagation(); toggle(); showTip(); });
    btn.addEventListener('pointerenter', function (e) { if (e.pointerType !== 'touch') showTip(); });
    btn.addEventListener('pointerleave', function () { tip.classList.remove('on'); });
    tip = document.createElement('div'); tip.id = 'jjc-tip'; tip.setAttribute('aria-hidden', 'true');
    hint = document.createElement('div'); hint.id = 'jjc-hint'; hint.textContent = touch ? 'Comments on. Tap anywhere to leave one' : 'Comments on. Click anywhere to leave one. C or the button turns them off';
    card = document.createElement('div'); card.id = 'jjc-card'; card.setAttribute('data-lenis-prevent', ''); card.setAttribute('role', 'dialog');
    card.addEventListener('click', function (e) { e.stopPropagation(); var m = card.querySelector('.mn.on'); if (m && !e.target.closest('.mn,.dt')) m.classList.remove('on'); });
    peek = document.createElement('div'); peek.id = 'jjc-peek'; peek.setAttribute('aria-hidden', 'true');
    cur = document.createElement('div'); cur.id = 'jjc-cur'; cur.setAttribute('aria-hidden', 'true'); cur.innerHTML = CUR;
    [peek, hint, card, tip, btn, cur].forEach(function (el) { document.body.appendChild(el); });
    placeBtn(); setBadge();
  }
  // sit just left of the sound moon, matching its size (read once, again on resize)
  function placeBtn() {
    var m = document.getElementById('jj-sound-btn'), st = H.style;
    if (!m) return; var r = m.getBoundingClientRect(); if (!r.width) return;
    var s = Math.round(r.width), gapR = Math.round(innerWidth - r.right), b = Math.round(innerHeight - r.bottom);
    st.setProperty('--jjc-s', s + 'px'); st.setProperty('--jjc-b', b + 'px'); st.setProperty('--jjc-r', (gapR + s + Math.max(8, Math.round(s * .19))) + 'px');
  }
  var rT = 0; addEventListener('resize', function () { clearTimeout(rT); rT = setTimeout(function () { placeBtn(); if (on) { sizeLayer(); posCard(); rects = null; } }, 200); }, { passive: true });

  function setBadge() { var n = unread(pageKey()); badge.textContent = n ? (n > 99 ? '99+' : String(n)) : ''; if (tip && tip.classList.contains('on')) showTip(); }
  function showTip() {   // Figma's 'Comment (18 unread)  C'
    var n = unread(pageKey());
    tip.innerHTML = '<span>' + (on ? 'Hide comments' : 'Comments' + (n ? ' (' + n + ' unread)' : '')) + '</span>' + (touch ? '' : '<kbd>C</kbd>');
    tip.classList.add('on'); var b = btn.getBoundingClientRect(), w = tip.offsetWidth, h = tip.offsetHeight;
    var l = Math.min(Math.max(8, b.left + b.width / 2 - w / 2), innerWidth - w - 8); tip.style.left = Math.round(l) + 'px'; tip.style.top = Math.round(b.top - h - 10) + 'px';
  }

  /* ---- the pin layer: inside the homepage's horizontal strip (moves with it), elsewhere over the whole document ---- */
  function ensureLayer() {
    var w = hWrap(), host = w || document.body, mode = w ? 'h' : 'd', key = pageKey();
    if (layer && layer.parentNode === host && layerMode === mode && layerKey === key) return false;
    if (layer) layer.remove();
    layer = document.createElement('div'); layer.id = 'jjc-layer'; layer.className = 'jjc-' + mode; layerMode = mode; layerKey = key;
    host.appendChild(layer); return true;
  }
  function sizeLayer() { if (layer && layerMode === 'd') { layer.style.height = '0px'; layer.style.height = Math.max(H.scrollHeight, document.body.scrollHeight, innerHeight) + 'px'; } }
  function pinEl(c) {
    var p = document.createElement('div'); p.className = 'jjc-pin' + (c.status === 'pending' ? ' pend' : '');
    p.style.left = (c.x * 100) + '%'; p.style.top = (c.y * 100) + '%'; p.style.setProperty('--c', c.colour || '#0D99FF'); p.innerHTML = face(c); p._c = c; p.setAttribute('data-cursor', 'hover');
    p.addEventListener('pointerenter', function () { if (p !== draft && !(sel === p && card.classList.contains('in'))) showPeek(p); });
    p.addEventListener('pointerleave', function () { if (peekPin === p) hidePeek(); });
    p.addEventListener('click', function (e) { e.stopPropagation(); if (p === draft) return; hidePeek(); openThread(p); });
    return p;
  }
  function render() {
    if (!layer) return; var keep = draft; layer.textContent = ''; rects = null; hidePeek();
    all(layerKey).forEach(function (c) { var p = pinEl(c); if (openC && openC.id === c.id) { p.classList.add('sel'); sel = p; } layer.appendChild(p); });
    if (keep) layer.appendChild(keep);
  }
  function update() { setBadge(); if (on && layer) { render(); if (openC && sel && card.classList.contains('th')) openThread(sel, true); } }

  /* ---- comment mode ---- */
  var layT = 0;
  function setMode(v) {
    v = !!v; if (v === on) return; if (v && blocked()) return;
    on = v; H.classList.toggle('jj-commenting', on); btn.classList.toggle('on', on); btn.setAttribute('aria-pressed', String(on));
    clearTimeout(layT);
    if (on) { ensureLayer(); H.classList.add('jjc-live'); sizeLayer(); render(); load(pageKey()); watchMenus(true); showHint(); cursorOn(true);
      void layer.offsetWidth; requestAnimationFrame(function () { if (on) H.classList.add('jjc-in'); }); }   // pins fade in like the Themes menu
    else { closeCard(); hidePeek(); watchMenus(false); cursorOn(false); offNote(); H.classList.remove('jjc-in');
      layT = setTimeout(function () { if (!on) H.classList.remove('jjc-live'); }, 260); }   // ...and out, then the layer goes back to display:none (costs nothing)
  }
  function offNote() { var t = hint.textContent; hint.textContent = 'Comments off'; H.classList.add('jjc-offnote'); hint.classList.add('on'); clearTimeout(hT); hT = setTimeout(function () { hint.classList.remove('on'); H.classList.remove('jjc-offnote'); setTimeout(function () { hint.textContent = t; }, 400); }, 1400); }
  function toggle() { setMode(!on); }
  var hT = 0;
  function showHint() {   // a few seconds, then it fades; it drops below the nav pills / the Storytime transport when they share its row
    hint.style.top = ''; var h = hint.getBoundingClientRect(), top = h.top;
    ['#jj-sc-hud', '#jjst-ctl', '.menu-container', '.nav-logo-link'].forEach(function (q) {
      var el = document.querySelector(q), r = el && el.offsetWidth ? el.getBoundingClientRect() : null;
      if (r && r.bottom > 0 && r.top < h.bottom && r.bottom > top && r.left < h.right && r.right > h.left) top = Math.max(top, r.bottom + 12);
    });
    if (top !== h.top) hint.style.top = Math.round(top) + 'px';
    hint.classList.add('on'); clearTimeout(hT); hT = setTimeout(function () { hint.classList.remove('on'); }, 4000);
  }
  var mo = null;   // only while comment mode is on: a menu or modal opening ends it (pins never sit over them)
  function watchMenus(v) {
    if (!v) { if (mo) mo.disconnect(); mo = null; return; }
    if (mo || !window.MutationObserver) return;
    mo = new MutationObserver(function () { if (on && blocked()) setMode(false); }); mo.observe(document.body, { attributes: true, attributeFilter: ['class'] });
  }

  /* ---- the comment cursor and the clicks. No comments over UI (Joe, 30 Nov): anything interactive keeps its own pointer and its own click;
     only plain page shows the comment cursor and takes a pin. Decided per target, in capture-phase listeners that only act while comments are on.
     Never no pointer: the comment cursor appears at the last known spot the moment comments turn on. Moved with transform on pointermove only. ---- */
  var OURS = '#jjc-card,#jjc-btn,#jjc-tip,.jjc-pin';
  var UI = OURS + ',a,button,input,textarea,select,label,summary,video,audio,iframe,[contenteditable],[role=button],[role=link],[role=tab],[role=menuitem],[role=slider],[role=checkbox],[role=dialog],[onclick],[data-cursor],[data-jj],' +
    '[tabindex]:not([tabindex="-1"]),.w-button,.w-inline-block,.w-nav-link,.nav,.menu-container,.nav-logo-link,#jj-sc-hud,#jjst-ctl,#jj-co,#jj-sound-btn,#jj-sound-panel,#jj-sound-mist,.enter-link_wrapper,.jj-overlay,.jj-tmenu,#jj-ach,#jjms-case,.jjg-card';
  function isUi(t) { return !!(t && t.closest && t.closest(UI)); }
  var lx = -100, ly = -100, rects = null;
  addEventListener('pointermove', function (e) { if (e.pointerType === 'touch') return; lx = e.clientX; ly = e.clientY; if (on) { if (!touch && !H.classList.contains('jjc-ptr')) H.classList.add('jjc-ptr'); moveCur(e); } }, { passive: true });
  function cursorOn(v) {
    var mouse = !touch && lx > -100;
    H.classList.toggle('jjc-ptr', v && mouse);   // until the mouse has moved once there is no spot for it: the site's pointer stays
    if (v && mouse) { cur.style.transform = 'translate(' + lx + 'px,' + ly + 'px)'; setUi(isUi(document.elementFromPoint(lx, ly))); }
    if (!v) H.classList.remove('jjc-ui');
  }
  function setUi(v) { if (H.classList.contains('jjc-ui') !== v) H.classList.toggle('jjc-ui', v); }
  function moveCur(e) { cur.style.transform = 'translate(' + e.clientX + 'px,' + e.clientY + 'px)'; setUi(isUi(e.target)); }
  function plain(e) { return on && e.button === 0 && !isUi(e.target) && !e.target.closest('#jjc-layer'); }
  // a press on plain page belongs to comments: the page's own handlers never see it (so nothing under it starts, drags or advances)
  ['pointerdown', 'mousedown', 'pointerup', 'mouseup'].forEach(function (ev) { addEventListener(ev, function (e) { if (plain(e)) { e.stopImmediatePropagation(); if (ev === 'mousedown') e.preventDefault(); } }, true); });
  addEventListener('click', function (e) {
    if (!plain(e)) return;
    e.stopImmediatePropagation(); e.preventDefault();
    if (card.classList.contains('in')) { closeCard(); return; }   // like Figma: a click away first closes what is open
    newPin(e.clientX, e.clientY);
  }, true);

  /* ---- hover preview: the pin opens into a small bubble (author, time, first lines, replies) ---- */
  function showPeek(p) {
    var c = p._c; if (!c) return; peekPin = p; var n = replies(layerKey, c).length;
    peek.innerHTML = '<div class="r1"><span class="jjc-av" style="--c:' + esc(c.colour) + '">' + face(c) + '</span><span class="nm">' + esc(whoOf(c)) + '</span>' + (c.created ? '<span class="tm">' + ago(c.created) + '</span>' : '') + '</div>' +
      '<div class="tx">' + esc(c.text) + '</div>' + (n ? '<div class="rc">' + n + (n === 1 ? ' reply' : ' replies') + '</div>' : '') + (c.status === 'pending' ? '<div class="rc">Not public yet</div>' : '');
    var r = p.getBoundingClientRect(), w = peek.offsetWidth, h = peek.offsetHeight, l = r.right + 8;   // beside the pin; it just fades (Joe: no grow)
    if (l + w > innerWidth - 8) l = r.left - w - 8; l = Math.max(8, l);
    peek.style.transform = 'translate(' + Math.round(l) + 'px,' + Math.round(Math.min(Math.max(8, r.top), innerHeight - h - 8)) + 'px)';
    peek.classList.add('on');
  }
  function hidePeek() { peekPin = null; if (peek) peek.classList.remove('on'); }

  /* ---- the card (composer pill or thread), fixed beside its pin; follows the pin on scroll only while open ---- */
  function onScroll() { if (rafPos) return; rafPos = requestAnimationFrame(function () { rafPos = 0; posCard(); }); }
  var cardGen = 0;
  function showCard(cls, html, pin) {
    var was = card.classList.contains('in'); cardGen++;
    card.className = 'on ' + cls + (was ? ' in' : ''); card.innerHTML = html;
    if (!was) { void card.offsetWidth; requestAnimationFrame(function () { if (card.classList.contains('on')) card.classList.add('in'); }); }   // fades in like the Themes menu
    if (sel && sel !== pin) sel.classList.remove('sel'); sel = pin; if (pin) pin.classList.add('sel');
    posCard(); removeEventListener('scroll', onScroll); addEventListener('scroll', onScroll, { passive: true });
  }
  function posCard() {
    if (!card.classList.contains('on') || !sel || !sel.isConnected) return;
    var pr = sel.getBoundingClientRect(), cw = card.offsetWidth, chh = card.offsetHeight, m = 12, l = pr.right + 10, t;
    if (card.classList.contains('cmp')) { var pl = card.querySelector('.pill'); t = pr.top + pr.height / 2 - (pl.offsetTop + pl.offsetHeight / 2); }   // the input sits level with its pin
    else t = pr.top - 6;
    if (l + cw > innerWidth - m) l = pr.left - cw - 10;
    if (l < m) { l = Math.min(Math.max(m, pr.left), innerWidth - cw - m); t = pr.bottom + 10; if (t + chh > innerHeight - m) t = pr.top - chh - 10; }
    t = Math.min(Math.max(m, t), innerHeight - chh - m);
    card.style.transform = 'translate(' + Math.round(l) + 'px,' + Math.round(t) + 'px)';
  }
  function closeCard() {
    var g = ++cardGen; card.classList.remove('in'); removeEventListener('scroll', onScroll);
    setTimeout(function () { if (g === cardGen) { card.className = ''; card.innerHTML = ''; } }, 260);   // fades out, then empties
    if (sel) sel.classList.remove('sel'); sel = null; openC = null;
    if (draft) { draft.remove(); draft = null; rects = null; }
  }

  /* ---- writing: one input pill with a send arrow; name / avatar asked once, in a small row above ---- */
  function whoRow() {
    if (me.name || me.avatar) return '';
    return '<div class="who" style="--c:' + me.colour + '"><input class="nmi" type="text" maxlength="' + MAXNAME + '" placeholder="Your name" autocomplete="nickname" aria-label="Your name"><span class="or">or</span><div class="avs">' +
      Object.keys(AV).map(function (k) { return '<button type="button" data-av="' + k + '" data-cursor="hover" aria-label="' + AVN[k] + ' avatar" aria-pressed="false">' + AV[k] + '</button>'; }).join('') + '</div></div>';
  }
  function pillHtml(ph) { return '<div class="pill"><textarea rows="1" maxlength="' + (MAX + 40) + '" placeholder="' + ph + '" aria-label="' + ph + '"></textarea><button type="button" class="snd" aria-label="Send" data-cursor="hover" disabled>' + SEND + '</button></div><div class="msg" aria-live="polite"></div>'; }
  function wire(root, payload, done) {   // live house rules, Enter sends, Shift+Enter new line, the pill grows with the text
    var ta = root.querySelector('textarea'), snd = root.querySelector('.snd'), msg = root.querySelector('.msg'), nmi = root.querySelector('.nmi'), avs = root.querySelector('.avs'), faces = function () { var f = { avatar: me.avatar || '', initials: initialsOf(me.name) || '+' };
      [].forEach.call(card.querySelectorAll('.mine-av'), function (x) { x.innerHTML = face(f); }); if (draft) draft.innerHTML = face(f); };
    pinkPress(snd);
    function grow() { ta.style.height = '38px'; ta.style.height = Math.min(120, ta.scrollHeight) + 'px'; }
    function check() {
      var t = ta.value.trim(), n = nmi ? nmi.value.trim() : (me.name || ''), m = '', wait = Math.ceil((GAP - (Date.now() - (ls('last') || 0))) / 1000);
      if (hasLink(t) || hasLink(n)) m = 'No links, please';
      else if (badWord(t) || badWord(n)) m = 'Keep it friendly, please';
      else if (ta.value.length > MAX) m = 'Keep it under ' + MAX + ' characters (' + ta.value.length + ')';
      else if (t && !n && !me.avatar) m = 'Add your name or pick an avatar first';
      else if (t && wait > 0) m = 'Give it ' + wait + ' seconds between comments';
      if (msg.textContent !== m) { msg.textContent = m; posCard(); }
      snd.disabled = !t || !!m; return !snd.disabled;
    }
    if (avs) avs.addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) return; var k = b.getAttribute('data-av'); me.avatar = me.avatar === k ? '' : k; ls('me', me);
      [].forEach.call(avs.children, function (x) { x.setAttribute('aria-pressed', String(x.getAttribute('data-av') === me.avatar)); }); faces(); check(); });
    if (nmi) nmi.addEventListener('input', function () { me.name = nmi.value.trim(); ls('me', me); faces(); check(); });
    ta.addEventListener('input', function () { grow(); check(); });
    ta.addEventListener('keydown', function (e) { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); if (check()) send(); } });
    snd.addEventListener('click', function () { if (check()) send(); });
    var waitT = setInterval(function () { if (!card.contains(ta)) return clearInterval(waitT); if (/seconds/.test(msg.textContent)) check(); }, 1000);   // counts down only while that message shows
    faces(); setTimeout(function () { try { (nmi && !me.name && !me.avatar ? nmi : ta).focus({ preventScroll: true }); } catch (e) {} }, 30);
    function send() {
      var body = payload(); body.text = ta.value.replace(/\s+/g, ' ').trim(); body.name = me.name || ''; body.avatar = me.avatar || ''; body.colour = me.colour;
      snd.disabled = true; msg.textContent = 'Sending...';
      fetch(API + '/comments', { method: 'POST', mode: 'cors', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) })
        .then(function (r) { return r.json().then(function (d) { return { ok: r.ok, d: d }; }); })
        .then(function (res) {
          if (!res.ok || !res.d.comment) { msg.textContent = (res.d && res.d.msg) || 'That did not send. Try again in a moment'; snd.disabled = false; posCard(); return; }
          var nc = res.d.comment; ls('last', Date.now()); var m = mine(); m.push(nc); ls('mine', m.slice(-40));
          var q = snd.getBoundingClientRect(); if (window.jjFx) try { window.jjFx.drops(q.left + q.width / 2, q.top + q.height / 2, { n: 9, sp: 170, z: 2.6 }); } catch (er) {}
          done(nc);
        }).catch(function () { msg.textContent = 'That did not send. Try again in a moment'; snd.disabled = false; posCard(); });
    }
  }

  function newPin(x, y) {
    if (!layer) return; var r = layer.getBoundingClientRect(); if (!r.width || !r.height) return;
    var c = { x: Math.min(1, Math.max(0, (x - r.left) / r.width)), y: Math.min(1, Math.max(0, (y - r.top) / r.height)), colour: me.colour, avatar: me.avatar || '', initials: initialsOf(me.name) || '+' };   // the pin's point = the click
    if (draft) draft.remove(); draft = pinEl(c); draft.classList.add('draft'); layer.appendChild(draft); rects = null;
    if (window.jjFx && window.jjFx.jelly) try { window.jjFx.jelly(draft); } catch (er) {}
    showCard('cmp', whoRow() + pillHtml('Add a comment'), draft);
    wire(card, function () { return { page: layerKey, anchor: layerMode, x: +c.x.toFixed(5), y: +c.y.toFixed(5) }; }, function (nc) {
      if (draft) { draft.remove(); draft = null; }
      render(); setBadge();
      var p = null; [].forEach.call(layer.children, function (x) { if (x._c && x._c.id === nc.id) p = x; });
      if (p) { openThread(p); if (window.jjFx) try { window.jjFx.jelly(p); } catch (er) {} }
    });
  }

  function entry(c, root) {   // one comment in the thread: avatar, name, time, '...' (Report), text
    var reported = (ls('reported') || []).indexOf(c.id) >= 0, real = !c.seed && typeof c.id === 'number' && c.status !== 'pending';
    return '<div class="cm" data-id="' + esc(c.id) + '"><span class="jjc-av" style="--c:' + esc(c.colour) + '">' + face(c) + '</span><div class="cb"><div class="ch"><span class="nm">' + esc(whoOf(c)) + '</span><span class="tm">' + (c.created ? ago(c.created) : '') + '</span>' +
      (real ? '<button type="button" class="ib dt" aria-label="More" data-cursor="hover">' + DOTS + '</button>' : '') + '</div><p class="tx">' + esc(c.text) + '</p>' +
      (c.status === 'pending' ? '<span class="tag"><i></i>Not public yet</span><span class="tsub">Only you can see this until Joe approves it.</span>' : '') + '</div>' +
      (real ? '<div class="mn"><button type="button" class="rp" data-cursor="hover"' + (reported ? ' disabled>Reported, thank you' : '>Report') + '</button></div>' : '') + '</div>';
  }
  function openThread(p, keepInput) {
    var c = p._c; if (!c) return; if (draft) { draft.remove(); draft = null; rects = null; } openC = c; markRead(layerKey, c); setBadge();
    var old = keepInput && card.querySelector('.rw textarea'), oldVal = old ? old.value : '';
    var rs = replies(layerKey, c), canReply = c.status !== 'pending';
    showCard('th', '<div class="hd"><span class="tt">Comment</span><button type="button" class="ib x" aria-label="Close" data-cursor="hover">' + XICON + '</button></div>' +
      '<div class="ls">' + entry(c, true) + rs.map(function (r) { return entry(r); }).join('') + '</div>' +
      (canReply ? '<div class="rw"><span class="jjc-av mine-av" style="--c:' + me.colour + '"></span><div class="in">' + whoRow() + pillHtml('Reply') + '</div></div>' : ''), p);
    card.querySelector('.x').addEventListener('click', closeCard);
    var ls_ = card.querySelector('.ls'); ls_.scrollTop = ls_.scrollHeight;
    ls_.addEventListener('click', function (e) {
      var d = e.target.closest('.dt'); if (d) { var mn = d.closest('.cm').querySelector('.mn'); [].forEach.call(card.querySelectorAll('.mn.on'), function (x) { if (x !== mn) x.classList.remove('on'); }); mn.classList.toggle('on'); return; }
      var rp = e.target.closest('.rp'); if (!rp || rp.disabled) return;
      var id = +rp.closest('.cm').getAttribute('data-id'); rp.disabled = true; rp.textContent = 'Reported, thank you';
      var l = ls('reported') || []; l.push(id); ls('reported', l.slice(-100));
      fetch(API + '/comments/' + id + '/report', { method: 'POST', mode: 'cors' }).catch(function () {});
      setTimeout(function () { var m = rp.closest('.mn'); if (m) m.classList.remove('on'); }, 1200);
    });
    if (canReply) {
      var rw = card.querySelector('.rw');
      wire(rw, function () { return c.seed ? { page: layerKey, parent_seed: c.id } : { page: layerKey, parent_id: c.id }; }, function () { openThread(p); });
      if (oldVal) rw.querySelector('textarea').value = oldVal;
    }
    posCard();
  }

  /* ---- keys: C toggles (never while typing), Escape closes the card, then comment mode ---- */
  addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && on) { e.stopImmediatePropagation(); e.preventDefault(); if (card.classList.contains('in')) closeCard(); else setMode(false); return; }   // ours: the site's Escape (the menu) must not fire too
    if ((e.key === 'c' || e.key === 'C') && !e.ctrlKey && !e.metaKey && !e.altKey && !e.repeat && !editable(e.target) && !editable(document.activeElement)) { if (on || !blocked()) { e.stopImmediatePropagation(); toggle(); if (tip.classList.contains('on')) showTip(); } }
  }, true);
  addEventListener('hashchange', function () { if (!btn) return; setBadge(); if (on) { closeCard(); ensureLayer(); sizeLayer(); render(); load(pageKey()); } });

  /* ---- start: the button now, the comments when the browser is idle ---- */
  function start() {
    build();
    var idle = window.requestIdleCallback || function (f) { return setTimeout(f, 1200); };
    var go = function () { setTimeout(function () { idle(function () { placeBtn(); load(pageKey()); }, { timeout: 4000 }); }, 1500); };
    if (document.readyState === 'complete') go(); else addEventListener('load', go, { once: true });
    setTimeout(placeBtn, 600);
  }
  if (document.body) start(); else document.addEventListener('DOMContentLoaded', start);

  window.jjComments = { open: function () { setMode(true); }, close: function () { setMode(false); }, toggle: toggle, isOn: function () { return on; } };
})();
