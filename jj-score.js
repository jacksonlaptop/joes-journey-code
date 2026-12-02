/* jjClipSrc(base[, query]): ONE <source> per clip, the format this browser should use (Safari: the HEVC-alpha .mov; everyone else: the VP9-alpha .webm), so nothing downloads or probes the other */
if (!window.jjClipSrc) window.jjClipSrc = (function () { var hevc = null; return function (b, q) { if (hevc === null) { try { hevc = !window.chrome && !!document.createElement('video').canPlayType('video/mp4; codecs="hvc1"'); } catch (e) { hevc = false; } } q = q || ''; return hevc ? '<source src="' + b + '.mov' + q + '" type=\'video/mp4; codecs="hvc1"\'>' : '<source src="' + b + '.webm' + q + '" type="video/webm">'; }; })();
/* jj-score.js — site-wide stars + coins + achievements (build k90: Click to begin stays in capitals · k89: sentence case for all-caps button labels site-wide;  first-time cards wait for a quiet moment (not over the Big Bang, the chooser or mid-scroll) and never interrupt the credits game · k88: the HUD pills fill inside their outline and keep a plain pointer, like Click to begin · k87: both new dots match: a pink glow, the ring pulses 3 times as the dot appears, then rests (Joe: 'how come only the achievements dot glows') · k86: each secret's pop-up uses its own words and picture (the octopus said the portal's) · k85: loads jj-comments.js · k84: newly earned progress segments pour in once · k83: Treasure Hunter, two stars for all six My Story era secrets · k82: a new theme puts a pink dot on Themes until you open it; pop-ups wait for jj-hold-pop · k81: coins and stars shed liquid drops as they fly, splash on the pill, the pill wobbles; spending drains drops out (Joe, 28 Nov: 'the liquid') · k80: 'Try it on' on a new theme puts it on there and then, instead of opening Achievements with the theme menu down (Joe, 26 Nov); k79: Grandad is 'the wizard', never 'the voice of Storytime' (Storytime has its own narrator); k78: the Storytime 2 wizard is Mabel the Magnificent (was Elnor); k77: the first-award card is built ahead of time and opens / closes without forcing a layout of the page behind it, and body.jj-modal-open no longer re-styles every element of the page (its "everything inside" rules hang off .jj-mo on the nav, the HUD and the planets); k76: the Prehistoric unlock ('cat') is now 'Volcanic eruption', awarded by making the My Story volcano erupt; k75: 'dave' (poke Dave in the awards-dream room, 10 coins); k74: 'easel' (Old Master) now unlocks by drawing on the Figma canvas; k73: 'todo' (the Figma post-it, 10 coins); k72: first-time cards wait for films to end; k71: the sound mixer wears each theme; k70: Design to Product (the Super Reel handoff, 10 coins); k69: Fleet Sinker (five galleys, 10 coins); k68: Stardust (gather all 110 specks before the Big Bang, 10 coins); k67: Sunday Sorted (watchlist, 10 coins); k66: cat, tower and easel era unlocks; k65: Stone Breaker, Sealed with Wax, Man Overboard and We Have Lift-off (My Story's break and era moments); k64: The Voice achievement (grandad's clip, revealed at the end of My Story); k63: three Videos achievements whose rows open Store > Videos, the most-played-game find; k62: the Store’s medal button goes back to Achievements again; k61: no pink burst on square (medieval / retro) buttons, pills closer to the Menu; k60: classic J and Menu carry no pill at all; k59: classic J badge and Menu glass; k58: Menu / Close word and lines smaller inside the frame; k57: the panel's theme and store menus close each other; the J badge and the Menu frame follow the theme (Joe's framed set); paired CTAs read as primary + secondary on every theme; first-unlock cards wait for a quiet moment on a fresh page (no loader, entrance done, 6s in) so they never freeze an arrival mid-flight; the store menus point at Companions; k53: the store pills (nav + panel) carry a chevron and a hover menu — Companion / Store; the panel header on narrow screens puts the close top-right and the controls left under the title; k52: the panel header wraps — title above, controls beneath — instead of squashing the title to 'S…'; k51: the Part Two menu link opens the achievements clickable (the menu was being re-toggled under the panel); k50: Rise and Shine (prod the sleeping Trogdor); k49: Special ring on pills/transport/sound matches the CTAs; the Storytime hint box; k48: the moon sound button follows the theme; k47: Forest Friend achievement (the tree spirit); k46: My Story's NEXT wears the HUD pill, theme for theme; k45: no stars on the CTA, Space CTA matches the Space panel; classic modals more transparent; classic story prompts wear the panel glass, every overlay blurs, the nav is dead under all of them; Themes opens over the menu, Store/Achievements close it first; panel back up, waves stretched not tiled, tab dot on the corner, rows hug their content, payouts fly above everything; the wave strip tiles at half the viewport so the crests read right across it; nav behind + unclickable under modals, waves fixed to the viewport; the panel never rises into the nav; combination achievements catch up on load; nav above modals again, new credits/contact art, CTA glyph only on the label; dressing moved onto the panel (waves truly full width, behind the card); the panel's 8-bit Trogdor flies off into the distance and back like the companion, Special waves centred full-width; pink press clipped to its button, classic tabs on the glass rule; the secret portal achievement (5 stars + the big well-done), Part Two gate 'tale2'; one achievement per tale (theme + star), owned/done counts in the header, classic = the click-to-begin glass everywhere, Special stone buttons, medieval rows spaced, tab fade, PREVIEW_RICH; story prompt buttons sized down; frames outside rows, waves full width, Special CTA, retro tab hover; Special dressed (trog, alien, moon, waves) + parchment collected cards; narrower card, tick aligned, preview themes on; wallet + spend, daily bonus, store registry for jj-companion, music themes; locked themes shake instead of jumping).
   window.jjScore.award(id, {part, x, y})  →  ticks an achievement; pays out ONCE when it reaches its target (a star, coins, or a THEME).
   State persists in localStorage ('jjScore'). Top nav (inside .menu-links, left of Menu): Themes pill, Store button, score pill with a dropdown — all dressed to the current theme.
   The Store shares the achievements panel chrome (placeholder: customise Joe).
   Achievements panel: three themes — classic (site look, default), medieval (stone + parchment, unlocked by finishing the story),
   mixed (stone frame, dark inside, unlocked by completing every Storytime achievement) — picked from the Theme menu in the header.
   Anything in Webflow can award by attribute: <div data-jj-score="alien"> (+ optional data-jj-part="a").
   LinkedIn / mailto / tel / credits links and the sitting alien are picked up by delegation.
   Pages that can freeze (the story) listen for 'jj:score:pause' / 'jj:score:resume' on window. */
(function () {
  if (window.jjScore) return;
  var GB = window.JJ_SCORE_BASE || 'https://rawcdn.githack.com/jacksonlaptop/joes-journey-code/50efbb480da54f2a61e9dc5dcf2444adfd5598e2/';   // JJ_SCORE_BASE: local preview override
  (function () { if (window.__jjComments || document.getElementById('jjc-js')) return; var sc = document.createElement('script'); sc.id = 'jjc-js'; sc.async = true; sc.src = GB + 'jj-comments.js'; document.head.appendChild(sc); })();   /* k85: the comments system loads site-wide from here (no Webflow box change); jj-comments.js must be in GB's pinned commit */
  var IMG = { star: GB + 'score-star.webp', coin: GB + 'score-coin.webp', frame: GB + 'score-frame.webp', block: GB + 'score-block.webp', blockBlue: GB + 'score-block-blue.webp',
              bannerL: GB + 'score-banner-l.webp', bannerR: GB + 'score-banner-r.webp', newBox: GB + 'box-new.webp', theme: GB + 'score-banner-l.webp' };
  var TABICON = { general: 'general', storytime: 'story', work: 'work', contact: 'contact', credits: 'card' };   // score-tab-<name>-off/on.webp
  var SND = { open: GB + 'jj-menu-open.mp3', close: GB + 'jj-menu-close.mp3', coin: GB + 'jj-coin-earn.mp3', spend: GB + 'jj-coin-spend.mp3', star: GB + 'jj-star.mp3', theme: GB + 'jj-theme.mp3' };   // files pending — silent until they exist                                // menu scroll sounds (files pending — silent until they exist)
  function sfx(k) { try { if (!window.Howl) return; var h = new Howl({ src: [SND[k]], volume: .4, onload: function () { h.play(); } }); } catch (e) {} }
  var COIN = 10, KEY = 'jjScore', FONT = "'Joes Journey Headline',sans-serif";

  /* ---- the achievements (names + copy are placeholders until the proper list lands). kind: star | coin | theme.
         icon: ach-<lowercase-id>.png on the repo root when it exists, else the tab's icon. ---- */
  var ACH = [
    { id: 'scroll',        tab: 'general',   kind: 'theme', theme: 'alien',    star: true, name: 'Journeyman',  desc: 'Make it to the end of the journey: a star, and the Space theme' },
    { id: 'alien-catch',   tab: 'general',   kind: 'coin',  name: 'Cosmic Catch',  desc: 'Catch the shifty alien peeking in on the journey' },
    { id: 'quiz80',        tab: 'general',   kind: 'coin',  name: 'Top of the Class', desc: 'Score 80% or more in the quiz' },
    { id: 'allrounder',    tab: 'general',   kind: 'theme', theme: 'mixed',    name: 'A Bit of Everything', desc: 'Five in one, each fills a bubble: defeat Trogdor, reach level 6 in the credits game, catch the shifty alien on the journey, score 80%+ in the quiz, and connect on LinkedIn. All five unlock the Special theme', needs: ['trogdor', 'credits5', 'alien-catch', 'quiz80', 'linkedin'] },
    { id: 'planets',       tab: 'general',   kind: 'coin',  name: 'Planet Hunter',    desc: 'Click Jupiter or Mars' },
    { id: 'alien',         tab: 'general',   kind: 'coin',  name: 'Do You Mind?',     desc: 'Poked the grumpy alien' },
    { id: 'quiz',          tab: 'general',   kind: 'star',  name: 'Quiz Taker',       desc: 'Completed the quiz' },
    { id: 'quizFull',      tab: 'general',   kind: 'star',  name: 'Quiz Master',      desc: 'Achieved full marks on the quiz' },
    /* the Videos tab (free): each of these unlocks a film in Store > Videos; once done, pressing the row opens that tab (`go`) */
    { id: 'vid-anim',      tab: 'general',   kind: 'coin',  name: 'Early Works',      desc: 'Scroll past the Precambrian Era in My Story. Unlocks my first animation in Store > Videos', doneDesc: 'My first animation (aged 12) is waiting in Store > Videos. Press to watch', go: 'videos' },
    { id: 'vid-school',    tab: 'general',   kind: 'coin',  name: 'School Cinema',    desc: 'Follow My Story past university. Unlocks my two school films in Store > Videos', doneDesc: 'Patient 12 and Siblings are waiting in Store > Videos. Press to watch', go: 'videos' },
    { id: 'vid-babadook',  tab: 'general',   kind: 'coin',  name: 'Dook Dook Dook',   desc: 'Finish the quiz. Unlocks the secret video in Store > Videos', doneDesc: 'The secret video is waiting in Store > Videos. Press to watch', go: 'videos' },
    { id: 'vid-grandad',   tab: 'general',   kind: 'coin',  name: 'Meet the wizard',  desc: 'Reach the end of My Story and press the reveal to meet the voice of the wizard. Unlocks his clip in Store > Videos', doneDesc: 'Grandad, the voice of the wizard, is waiting in Store > Videos. Press to watch', go: 'videos' },
    { id: 'octopus',       tab: 'general',   kind: 'coin',  secret: true, name: 'Secret Achievement', desc: 'Something with eight arms is hiding in My Story.', doneName: 'Eight-Armed Friend', doneDesc: 'You found my favourite animal hiding in the Precambrian sea.' },
    { id: 'mostplayed',    tab: 'general',   kind: 'coin',  name: 'For the Horde (of hours)', desc: 'Find my most played game in My Story' },
    { id: 'skills-burst',  tab: 'general',   kind: 'coin',  name: 'Stone Breaker',    desc: 'Crack open both skill tablets on the Brighton slide of My Story', doneDesc: 'Both tablets smashed. The skills flew everywhere.' },
    { id: 'seal',          tab: 'general',   kind: 'coin',  name: 'Sealed with Wax',  desc: 'Break the wax seal on the scholarship letter in My Story', doneDesc: 'You opened the letter to Taipei.' },
    { id: 'ship',          tab: 'general',   kind: 'coin',  name: 'Man Overboard',    desc: 'Sink one of the galleys in the Ancient Era of My Story (one press)', doneDesc: 'One galley, one press, gone. The Ancient Era is yours.' },
    { id: 'rocket',        tab: 'general',   kind: 'coin',  name: 'We Have Lift-off', desc: 'Press the rocket on its pad in the Information Age of My Story', doneDesc: 'You lit the rocket yourself. The Information Age is yours.' },
    { id: 'cat',           tab: 'general',   kind: 'coin',  name: 'Volcanic eruption', desc: 'Make the volcano erupt in the Prehistoric Age of My Story', doneDesc: 'Lava, embers, the lot. The Prehistoric Age is yours.' },   /* k76: the Prehistoric unlock moved from waking the cat to the volcano (Joe, 2026-09-30); the id stays 'cat' so anyone who already holds it keeps it */
    { id: 'tower',         tab: 'general',   kind: 'coin',  name: 'Lights of Taipei', desc: 'Turn on the lights of Taipei 101 in the Medieval Era of My Story', doneDesc: 'Taipei 101 is lit. The Medieval Era is yours.' },
    { id: 'hunt',          tab: 'general',   kind: 'star',  stars: 2, needs: ['octopus', 'cat', 'ship', 'tower', 'easel', 'rocket'], name: 'Treasure Hunter', desc: 'Find the hidden thing in every era of My Story (the gems on the era bar light up as you go)', doneDesc: 'You found them all! Go on then, that\u2019s yours.' },   /* k83 (Joe, My Story five: the hunt) */
    { id: 'easel',         tab: 'general',   kind: 'coin',  name: 'Old Master',       desc: 'Draw something on the Figma canvas in My Story: a frame, a shape, some text or a line', doneDesc: 'Your first masterpiece. The Renaissance is yours.' },
    { id: 'handoff',       tab: 'general',   kind: 'coin',  reward: 10, name: 'Design to Product', desc: 'Drag all three missing pieces from the design system onto the phone in My Story', doneDesc: 'Three handoffs, no tickets raised. Ten coins.' },
    { id: 'fleet',         tab: 'general',   kind: 'coin',  reward: 10, name: 'Fleet Sinker',     desc: 'Sink five galleys in the Ancient era of My Story', doneDesc: 'Five ships down. Poseidon sends ten coins.' },
    { id: 'dave',          tab: 'general',   kind: 'coin',  reward: 10, name: 'Oi, Dave!',        desc: 'Wake up in Joe\u2019s room after the awards dream and poke his mate Dave', doneDesc: 'You annoyed Dave. He\u2019ll get over it (he\u2019s coming along as a companion soon).' },
    { id: 'todo',          tab: 'general',   kind: 'coin',  reward: 10, name: 'To-do: Done',      desc: 'Drag the post-it and edit its text on the Figma canvas in My Story', doneDesc: 'Moved it, rewrote it, ticked it off. Ten coins.' },
    { id: 'stardust',      tab: 'general',   kind: 'coin',  reward: 10, name: 'Stardust',         desc: 'Start the universe at the end of My Story', doneDesc: 'Every speck in one place, then everything. Ten coins of stardust.' },
    { id: 'watchlist',     tab: 'general',   kind: 'coin',  reward: 10, name: 'Sunday Sorted',    desc: 'Add a film from my Sunday Vibes list to your watchlist in My Story', doneDesc: 'Popcorn time. Ten coins for good taste.' },
    { id: 'babadook',      tab: 'general',   kind: 'coin',  name: 'Ba-ba-ba\u2026 DOOK!', desc: 'Press play on the secret video at the end of the quiz. Unlocks the Babadook alien' },
    { id: 'big-bangs',     tab: 'general',   kind: 'star',  name: 'Two Big Bangs',    desc: 'Watch both Big Bangs on the home intro and in My Story', target: 2 },
    { id: 'sound-on',      tab: 'general',   kind: 'coin',  reward: 20, name: 'Sound Decision', desc: 'Begin the journey with the sound left on' },
    { id: 'storytime',     tab: 'storytime', kind: 'theme', theme: 'medieval', star: true, name: 'The Tale of Trogdor & Joe the Righteous', desc: 'Watch the whole animated tale: a star, and the Medieval theme' },
    { id: 'story-secrets', tab: 'storytime', kind: 'star',  name: 'Joe the Righteous', desc: 'Find everything in The Tale of Trogdor & Joe the Righteous' },
    { id: 'bones',         tab: 'storytime', kind: 'coin',  name: 'Bone Collector',   desc: 'Pick up all the bones in Storytime', target: 2 },
    { id: 'treasure',      tab: 'storytime', kind: 'coin',  name: 'Treasure Collector', desc: 'Open the treasure chest in Storytime' },
    { id: 'chick-cave',    tab: 'storytime', kind: 'coin',  name: 'Ruffled Feathers', desc: 'Give the shivering chicken in the cave a prod. Unlocks the Armoured Chicken in the store' },
    { id: 'chick-village', tab: 'storytime', kind: 'coin',  name: 'Chicken Run',      desc: 'Startle the three chickens outside the village house. Unlocks the Battle Chicken in the store' },
    { id: 'spirit',        tab: 'storytime', kind: 'coin',  name: 'Forest Friend',    desc: 'Say hello to a tree spirit in the enchanted forest. Unlocks the Tree Spirit in the store' },
    { id: 'wake',          tab: 'storytime', kind: 'coin',  name: 'Rise and Shine',   desc: 'Prod Trogdor while he sleeps in his cave. Brave, or foolish' },
    { id: 'invasion',      tab: 'storytime', kind: 'coin',  name: 'Stopped an Alien Invasion', desc: 'A little alien hangs in the sky over the woods in the Knight\u2019s Tale. Send it packing before it lands' },
    { id: 'trogdor',       tab: 'storytime', kind: 'coin',  name: 'Catch Trogdor!',   desc: 'You stopped Trogdor burning down the tavern!' },
    { id: 'tale2',         tab: 'storytime', kind: 'coin',  needs: ['storytime', 'quiz'], name: 'Part Two', desc: 'Finish The Tale of Trogdor & Joe the Righteous, then the quiz in My Story, and Part Two of the tale opens in the menu' },
    { id: 'portal',        tab: 'storytime', kind: 'star',  stars: 5, secret: true, name: 'Secret Achievement', desc: 'Hidden somewhere in Storytime Part Two. It only shows itself to the Special cursor, so unlock that first and keep your eyes open.', doneName: 'Through the Portal', doneDesc: 'You opened the portal with the Special cursor. Five stars, and the tale is truly complete.' },
    /* Storytime 2 (the sequel, behind /storytime?st2=1 for now; storytime2.js awards these). TODO(art): badges ach-st2-egg / -orb / -portal / -end / -blip (.png); until then the Storytime tab icon stands in.
       TODO(jj-companion.js, not edited here): CURSORS needs the purple orb pack, id 'orb', gate 'st2-orb' (art: cur-orb-<state>.webp); COMPS needs Blip, id 'blip', gate 'st2-blip' (art: co-blip.webp or a loop). */
    { id: 'st2-egg',       tab: 'storytime', kind: 'coin',  name: 'How to train your dragon', desc: 'Pick a dragon egg in Storytime 2', doneDesc: 'An egg of your own. Look after it.' },
    { id: 'st2-nest',      tab: 'storytime', kind: 'coin',  name: 'Nest egg',        desc: 'Find a dragon egg in the oasis in Storytime 2 and give it a tap', doneDesc: 'It wobbled. Something in there is listening.' },
    { id: 'st2-orb',       tab: 'storytime', kind: 'coin',  name: 'The purple orb',  desc: 'Strike a deal with Mabel the Magnificent in Storytime 2. Unlocks the purple orb cursor in Store > Cursors', doneDesc: 'The purple orb cursor is yours. Equip it in Store > Cursors: you\u2019ll want it later.' },
    { id: 'st2-end',       tab: 'storytime', kind: 'star',  name: 'Happily ever after', desc: 'Watch Storytime 2 to the very end' },
    { id: 'st2-blip',      tab: 'storytime', kind: 'coin',  name: 'Blip!',           desc: 'Finish Storytime 2. Unlocks Blip, Mabel\u2019s floating purple alien, as a companion in the Store', doneDesc: 'Blip is waiting in the Store. He is not the most talkative of companions.' },
    { id: 'st2-portal',    tab: 'storytime', kind: 'star',  stars: 5, secret: true, name: 'Secret Achievement', desc: 'Hidden somewhere in Storytime 2. It only answers to the right cursor.', doneName: 'Back Through the Portal', doneDesc: 'You woke the portal with the purple orb cursor equipped. Five stars: the highest there is.' },
    { id: 'casestudies',   tab: 'work',      kind: 'coin',  name: 'Case Closed',      desc: 'Read all three case studies', target: 3 },
    { id: 'linkedin',      tab: 'contact',   kind: 'star',  name: 'Connected',        desc: 'Added me on LinkedIn' },
    { id: 'contact',       tab: 'contact',   kind: 'coin',  name: 'Say Hello',        desc: 'Copied my email or phone number' },
    { id: 'cv',            tab: 'contact',   kind: 'coin',  name: 'Paper Trail',      desc: 'Downloaded my CV' },
    { id: 'credits-click', tab: 'credits',   kind: 'coin',  name: 'Roll Credits',     desc: 'Opened the credits' },
    { id: 'credits5',      tab: 'credits',   kind: 'coin',  name: 'Getting Stronger', desc: 'Reach level 6 in the credits game' },
    { id: 'credits',       tab: 'credits',   kind: 'theme', theme: 'retro',    star: true, name: 'Credits Complete', desc: 'Play the credits to the end: a star, and the Retro theme' },
    { id: 'credits10',     tab: 'credits',   kind: 'star',  name: 'Maxed Out',        desc: 'Reach level 9 in the credits game' }
  ];
  var TABS = [['general', 'General'], ['storytime', 'Storytime'], ['work', 'Work'], ['contact', 'Contact'], ['credits', 'Credits']];
  var THEMES = [ { id: 'classic', name: 'Classic' }, { id: 'medieval', name: 'Medieval', by: 'storytime' }, { id: 'retro', name: 'Retro', by: 'credits' }, { id: 'alien', name: 'Space', by: 'scroll' }, { id: 'mixed', name: 'Special', by: 'allrounder' } ];
  var PREVIEW_THEMES = true;   // TESTING: locked themes still switch (they keep the locked look). Set false to enforce the unlocks.
  var MUSIC = [ { id: 'classic', name: 'Classic', src: 'https://cdn.prod.website-files.com/6a19b8f4191d4fbca532591e/6a19b8f4191d4fbca53259a5_Lotro-ambient.mp3' },
                { id: 'medieval', name: 'Medieval', src: GB + 'music-medieval.mp3', by: 'storytime' }, { id: 'alien', name: 'Space', src: GB + 'music-space.mp3', by: 'scroll' }, { id: 'retro', name: '8-bit', src: GB + 'game-music-1.mp3', by: 'credits' } ];   // the site's ambient, swapped through jjAudio.swapAmbient; medieval + space tracks pending
  function musicOk(id) { var m = MUSIC.filter(function (x) { return x.id === id; })[0]; return !!m && (!!window.JJ_LOCAL_PREVIEW || !m.by || !!S.done[m.by]); }   // …and every track
  function applyMusic() { var m = MUSIC.filter(function (x) { return x.id === (S.music || 'classic'); })[0]; if (!m) return; var tries = 0; (function go() { if (window.jjAudio && window.jjAudio.swapAmbient) window.jjAudio.swapAmbient(m.src); else if (tries++ < 80) setTimeout(go, 250); })(); }
  function setMusic(id) { if (!musicOk(id)) return false; S.music = id; save(); applyMusic(); sfx('theme'); return true; }
  var BY = {}; ACH.forEach(function (a) { a.target = a.needs ? a.needs.length : (a.target || 1); BY[a.id] = a; });
  function givesStar(a) { return a.kind === 'star' || !!a.star; }   // the animated tales pay a star with their theme
  var STAR_MAX = ACH.filter(givesStar).reduce(function (n, a) { return n + (a.stars || 1); }, 0);
  var FIRST = {   // first-time explainer copy (placeholder)
    custom: { title: 'Time to customise', body: 'That one goes on your companion. Open the Customise tab in the Store to dress them: tap a slot, pick what you own, and they wear it everywhere you go.' },
    coin:  { title: 'You found coins!',      body: 'Hidden around the site are little things to poke, pick up and discover. Each one earns coins. See what you have found and what is still out there in Achievements.' },
    star:  { title: 'You earned a star!',    body: 'Stars are the big ones: finishing a chapter, mastering the quiz, reaching the top. There are ' + STAR_MAX + ' to collect. Track them all in Achievements.' },
    theme: { title: 'You unlocked a theme!', body: 'The {name} theme is yours. Switch it on from the Theme menu in Achievements.' },
    secret: { title: 'Well done!', body: 'You found the secret achievement. Five stars are yours, and the tale is truly complete.', img: GB + 'story-portal-4.webp' }
  };
  var ALIEN_PEEK = 'https://cdn.prod.website-files.com/69c2e676c74b81c8dcbd3651/6a0d81545b3a4debe2e04d43_Sprite%20bottom%20right.svg';   // the homepage's peeking aliens
  var ALIEN_L = 'https://cdn.prod.website-files.com/69c2e676c74b81c8dcbd3651/6a0d815428068a6a58035973_Sprite%20bottom%20left.svg';
  var RETRO = { trog: GB + 'retro-trog.webp', trogLoop: GB + 'retro-trog-loop', waves: GB + 'retro-waves.webp', panel: GB + 'retro-panel.webp', cardY: GB + 'retro-card-y.webp', cardW: GB + 'retro-card-w.webp', box: GB + 'retro-box.webp', pill: GB + 'retro-pill.webp', pillW: GB + 'retro-pill-w.webp', tab: GB + 'retro-tab.webp', banner: GB + 'retro-banner.webp', coin: GB + 'retro-coin.webp', star: GB + 'retro-star.webp' };   // the pixel set (1 art px = 4 file px)
  var WF = 'https://cdn.prod.website-files.com/69c2e676c74b81c8dcbd3651/', NSC = 'https://cdn.prod.website-files.com/615edb5c549d52cd108ed268/';
  var SKY = { star: WF + '6a0d67bb5517ed8efe956552_Star%2016.svg', moon: WF + '6a0d67bbb86603f359ae1311_289a8c92ed8a9b7dd3efdae788f3d0ae_Moon.svg', whirl: NSC + '67212bf05ed02917043863f5_whirl-star.svg', xstar: NSC + '67212bf05ed02917043863f9_x-star.svg',
              alienL: WF + '6a0d815469fc93c75834b57d_Spright%20top%20right.svg', alienR: WF + '6a0d815428068a6a58035973_Sprite%20bottom%20left.svg' };   // the site's own sky dressing + two of the homepage aliens (pink left, yellow right — both look away from the card)
  var _unused = {
  };

  /* ---- state ---- */
  var S; try { S = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { S = {}; }
  function shape() { S.p = S.p || {}; S.parts = S.parts || {}; S.done = S.done || {}; S.seen = S.seen || {}; S.seenAch = S.seenAch || {}; S.theme = S.theme || 'classic'; S.spent = S.spent || { c: 0, s: 0 }; S.bonus = S.bonus || 0; }
  shape(); themeAttr();
  ['storytime', 'scroll', 'credits'].forEach(function (id) { var old = S.done[id + '-star']; if (old && !S.done[id]) { S.done[id] = old; S.p[id] = 1; } delete S.done[id + '-star']; });   // k31: the star halves merged into the theme rows
  if (S.got) { Object.keys(S.got).forEach(function (id) { if (BY[id] && !S.done[id]) { S.done[id] = S.got[id]; S.p[id] = BY[id].target; } }); delete S.got; }   // k1 → k2
  function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} }
  function progress(id) { var a = BY[id]; if (!a) return 0; if (a.needs) return a.needs.filter(function (n) { return S.done[n]; }).length; return Math.min(S.p[id] || 0, a.target); }
  function has(id) { return !!S.done[id]; }
  function earnedStars() { return ACH.filter(function (a) { return givesStar(a) && S.done[a.id]; }).reduce(function (n, a) { return n + (a.stars || 1); }, 0); }
  function earnedCoins() { return ACH.filter(function (a) { return a.kind === 'coin' && S.done[a.id]; }).reduce(function (n, a) { return n + (a.reward || COIN); }, 0) + (S.bonus || 0); }
  function stars() { return Math.max(0, earnedStars() - ((S.spent && S.spent.s) || 0)); }      // the wallet: what is left to spend (the achievements rows keep the history)
  function coins() { return Math.max(0, earnedCoins() - ((S.spent && S.spent.c) || 0)); }
  var PREVIEW_RICH = true;                                  // TESTING: the store never says no and never deducts. Set false to go live.
  function spend(kind, n) {                                  // the store pays with this; false = can't afford
    var star = kind === 'star', have = star ? stars() : coins(); n = n || 0; if (n > 0 && (PREVIEW_RICH || n <= have)) splashAt(star ? icStar : icCoin, kind, true); if (PREVIEW_RICH) { sfx('spend'); return true; } if (n > have) return false;
    var el = star ? nStar : nCoin, ic = star ? icStar : icCoin, from = have; S.spent[star ? 's' : 'c'] += n; save();
    if (el) { countTo(el, from, have - n, 360); } if (ic) { ic.classList.remove('jiggle', 'shine'); void ic.offsetWidth; ic.classList.add('jiggle'); }
    if (totEl) { totEl.querySelector('.ts').textContent = stars(); totEl.querySelector('.tc').textContent = coins(); }
    sfx('spend'); try { window.dispatchEvent(new CustomEvent('jj:spend', { detail: { kind: kind, n: n, stars: stars(), coins: coins() } })); } catch (e) {}
    return true;
  }
  function credit(n, label, x, y) {                          // coins from outside the achievements (the daily bonus)
    S.bonus = (S.bonus || 0) + n; save(); x = x == null ? window.innerWidth / 2 : x; y = y == null ? Math.min(160, window.innerHeight * .25) : y;
    floatAt(x, y, '+' + n + ' <img src="' + ico('coin') + '" alt=""> ' + (label || '')); fly('coin', x, y + 30, function () { land('coin'); });
  }
  function unseen() { return ACH.filter(function (a) { return S.done[a.id] && !S.seenAch[a.id]; }).length; }
  function tabNew(id) { return ACH.some(function (a) { return a.tab === id && S.done[a.id] && !S.seenAch[a.id]; }); }
  function seeTab(id) { var changed = false; ACH.forEach(function (a) { if (a.tab === id && S.done[a.id] && !S.seenAch[a.id]) { S.seenAch[a.id] = true; changed = true; } }); if (changed) save(); }
  function themeOk(t) { var th = THEMES.filter(function (x) { return x.id === t; })[0]; return !!th && (!!window.JJ_LOCAL_PREVIEW || !th.by || !!S.done[th.by]); }   // the local preview has every theme unlocked
  function themeUse(t) { return PREVIEW_THEMES ? THEMES.some(function (x) { return x.id === t; }) : themeOk(t); }
  function themeAttr() { try { document.documentElement.setAttribute('data-jj-theme', S.theme); } catch (e) {} swapIcons(); flickers(); }
  /* Space: the menu's alien-glyph flicker — characters flip to the alien font, flash pink, settle back (staggered) */
  function flick(el) {
    if (!el || el._flk) return; var t = el.textContent; if (!t) return; el._flk = true;
    el.innerHTML = t.split('').map(function (c) { return '<span class="jj-fk">' + (c === ' ' ? '&nbsp;' : c) + '</span>'; }).join('');
    var sp = el.querySelectorAll('.jj-fk');
    sp.forEach(function (s, i) { setTimeout(function () { s.classList.add('a'); }, i * 28); setTimeout(function () { s.classList.remove('a'); s.classList.add('b'); }, 180 + i * 28); setTimeout(function () { s.classList.remove('b'); }, 340 + i * 28); });
    setTimeout(function () { if (el.textContent === t) el.textContent = t; el._flk = false; }, 420 + sp.length * 28);   // a count-up that landed meanwhile keeps its new number
  }
  var flickT = null;
  function flickers() {
    clearTimeout(flickT); flickT = null; if (S.theme !== 'alien') return;
    (function tick() { flickT = setTimeout(function () {
      var c = [hud && hud.querySelector('.jn-th span'), nStar, nCoin, panelOpen && themeBtn && themeBtn.querySelector('.tn'), panelOpen && totEl && totEl.querySelector('.ts'), panelOpen && totEl && totEl.querySelector('.tc')].filter(Boolean);
      if (c.length) flick(c[Math.floor(Math.random() * c.length)]); tick(); }, 3000 + Math.random() * 4500); })();
  }
  function ico(k) { return (k === 'star' || k === 'coin') && S.theme === 'retro' ? RETRO[k] : IMG[k]; }   // the pixel star/coin in Retro
  function swapIcons() { document.querySelectorAll('img[data-ico]').forEach(function (im) { var u = ico(im.getAttribute('data-ico')); if (im.getAttribute('src') !== u) im.src = u; }); }
  var ACH_ART = { 'vid-anim': 'vid-flobby.jpg', 'vid-school': 'vid-patient12.jpg', 'vid-babadook': 'ach-quizfull.webp', 'vid-grandad': 'vid-grandad.jpg', 'mostplayed': 'game2-04.jpg',   // stand-in art: the video posters / the WoW cover, until proper badges are drawn
    scroll: 'joe-evo-7.webp', 'scroll-star': 'joe-evo-7.webp', 'alien-catch': 'ach-alien-catch.webp', quiz80: 'ach-quiz80.webp', allrounder: 'ach-allrounder.webp', planets: 'ach-planets.webp',
    alien: 'alien-sit-idle-poster.webp', quiz: 'ach-quiz.webp', quizFull: 'ach-quizfull.webp', babadook: 'ach-quizfull.webp', storytime: 'ach-storytime.webp', bones: 'ach-bones.webp',
    'big-bangs': 'ach-allrounder.webp', 'sound-on': 'ach-alien.webp', 'storytime-star': 'ach-storytime.webp', 'story-secrets': 'ach-storytime.webp', 'chick-cave': 'co-chick-armour.webp', 'chick-village': 'co-chick-battle.webp', spirit: 'co-spirit.webp', wake: 'co-trogdor-loop-poster.webp',
    invasion: 'ach-invasion.webp', trogdor: 'ach-trogdor.webp', treasure: 'ach-treasure.webp', linkedin: 'ach-linkedin.webp', contact: 'ach-contact.webp', cv: 'ach-cv.webp',
    'credits-click': 'ach-credits-click.webp', credits5: 'ach-credits5.webp', credits: 'ach-credits.webp', credits10: 'ach-credits10.webp'
  };
  function iconOf(a) { return { src: GB + (ACH_ART[a.id] || ('ach-' + a.id.toLowerCase() + '.png')), fb: GB + 'score-tab-' + (TABICON[a.tab] || 'general') + '-on.webp' }; }

  /* ---- styles ---- */
  var css = document.createElement('style'); css.textContent =
    /* HUD pill — the Score design: 49px tall, black 50% + blur, 1px white 80% */
    /* top nav: Themes pill · Store · score pill (the Top bar design), dressed to the theme */
    '#jj-sc-hud{position:fixed;top:32px;right:180px;transform:translateY(-50%);display:flex;align-items:center;gap:8px;z-index:9999;opacity:0;pointer-events:none;transition:opacity .8s ease;font-family:' + FONT + ';}' +
    '#jj-sc-hud.on{opacity:1;pointer-events:auto;}#jj-sc-hud.innav{position:relative;top:auto;right:auto;transform:none;margin:0 10px 0 0;align-self:center;flex:0 0 auto;}' +
    '#jj-sc-hud .jn{position:relative;height:49px;padding:0 18px;border:0;background:none;color:#fff;font-family:inherit;font-size:15px;line-height:1;display:flex;align-items:center;gap:8px;cursor:pointer;box-sizing:border-box;margin:0;outline:none;-webkit-appearance:none;}#jj-sc-hud .jn>*{position:relative;z-index:1;}' +
    '#jj-sc-hud .jn::before,#jjst-hint::before,#jjst-ctl .jb::before,#jjms-next::before,.next-section-button::before,.jjch-back::before{content:"";position:absolute;inset:0;z-index:0;border-radius:24.5px;background:rgba(0,0,0,.4);backdrop-filter:blur(20px);-webkit-backdrop-filter:blur(20px);border:1px solid rgba(255,255,255,.5);overflow:hidden;box-sizing:border-box;transition:background .25s ease,filter .25s ease;}' +
    '.next-section-button{background:transparent!important;color:#fff!important;border-color:transparent!important;border-radius:24.5px!important;isolation:isolate;overflow:visible!important;}.next-section-button .button-text{color:#fff!important;position:relative;z-index:2;}.next-section-button img{position:relative;z-index:2;filter:invert(1);}' +   /* k88 (Joe: 'the next scene button should be in the theme, it looks weird in white'): the HUD's glass, dressed per theme */
    '.next-section-button .jj-btn-fill{z-index:1;inset:1px!important;border-radius:23.5px!important;background:rgba(0,0,0,.92)!important;}html[data-jj-theme]:not([data-jj-theme="classic"]) .next-section-button .jj-btn-fill{display:none;}' +
    '.menu-container,.nav-logo-link,.menu-container *{text-shadow:0 0 6px rgba(0,0,0,.45),0 1px 2px rgba(0,0,0,.5);}.nav-logo-link img,.menu-container svg,.menu-container img{filter:drop-shadow(0 0 4px rgba(0,0,0,.45)) drop-shadow(0 1px 1px rgba(0,0,0,.4));}' +   /* k88 (Joe: 'Menu is difficult to see'): a very light dark edge round the nav text and icons */
    '#jj-sc-hud .jn::after{content:"";position:absolute;inset:1px;z-index:0;border-radius:23.5px;background:rgba(0,0,0,.92);transform:scaleY(0);transform-origin:bottom center;transition:transform .4s cubic-bezier(.4,0,.2,1);pointer-events:none;}#jj-sc-hud .jn:hover::after{transform:scaleY(1);}html:not([data-jj-theme="classic"]) #jj-sc-hud .jn::after{display:none;}' +
    '#jj-sc-hud .jn:hover::before,#jjst-hint:hover::before,#jjst-ctl .jb:hover::before,#jjms-next:hover::before,.next-section-button:hover::before,.jjch-back:hover::before{background:rgba(0,0,0,.4);}#jj-sc-hud .jn-th{width:auto;padding:0 14px;gap:8px;justify-content:flex-start;flex:0 0 auto;}#jj-sc-hud .jn-st{width:auto;padding:0 12px;gap:7px;justify-content:center;}#jj-sc-hud .jn-st .chev{transition:transform .2s ease;}#jj-sc-hud .jn-st.open .chev{transform:rotate(180deg);}.jj-tmenu .ti svg.bk.mi{width:18px;height:18px;}#jj-sc-hud .jn-st svg.bk{width:24px;height:23px;display:block;}' +
    '#jj-sc-hud .jn-st{isolation:isolate;overflow:visible;}#jj-sc-hud .jn-st .store-peek{position:absolute;z-index:-1;width:48px;height:48px;max-width:none;left:4px;top:-28px;object-fit:contain;pointer-events:none;opacity:0;visibility:hidden;transform:rotate(-9deg);transition:transform .3s ease,top .3s ease,opacity .25s ease;}html[data-jj-theme="alien"] #jj-sc-hud .jn-st .store-peek{opacity:1;visibility:visible;}html[data-jj-theme="alien"] #jj-sc-hud .jn-st:hover .store-peek,html[data-jj-theme="alien"] #jj-sc-hud .jn-st:focus-visible .store-peek{top:-32px;transform:rotate(3deg);}@media(prefers-reduced-motion:reduce){#jj-sc-hud .jn-st .store-peek{transition:none;}}' +
    '#jj-sc-hud .jn-sc{min-width:132px;padding:0 12px;gap:6px;}#jj-sc-hud .n{min-width:1ch;text-align:right;display:inline-block;transition:transform .2s ease;}#jj-sc-hud .n.up{transform:scale(1.35);}' +
    '#jj-sc-hud .ic{width:24px;height:22px;object-fit:contain;display:block;margin:0;transform-origin:50% 50%;}#jj-sc-hud .ic.coin{width:23px;}' +
    '#jj-sc-hud .chev{width:12px;height:7px;display:block;flex:0 0 auto;transition:transform .3s ease;}#jj-sc-hud .jn.open .chev{transform:rotate(180deg);}' +
    '#jj-sc-hud .dot{position:absolute;right:-2px;top:-3px;width:12px;height:12px;border-radius:50%;background:#FF00F5;box-shadow:0 0 0 2px rgba(0,0,0,.6);opacity:0;transform:scale(0);transition:opacity .3s ease,transform .5s cubic-bezier(.34,1.56,.64,1);pointer-events:none;}' +
    '#jj-sc-hud .dot::after{content:"";position:absolute;inset:-3px;border-radius:50%;border:2px solid #FF00F5;opacity:0;}#jj-sc-hud.has-new .dot:not(.tdot)::after,#jj-sc-hud .jn-th.tnew .tdot::after{animation:jjScPing 1.6s ease-out 3;}@keyframes jjScPing{0%{transform:scale(.6);opacity:1;}100%{transform:scale(2.2);opacity:0;}}' +
    '#jj-sc-hud.has-new .dot{opacity:1;transform:none;}#jj-sc-hud .jn-th{position:relative;}#jj-sc-hud.has-new .jn-th .tdot{opacity:0;transform:scale(0);}#jj-sc-hud .jn-th.tnew .tdot{opacity:1;transform:none;}#jj-sc-hud .dot{box-shadow:0 0 0 2px rgba(0,0,0,.6),0 0 10px rgba(255,0,245,.75);}' +   // k82 (Joe): a new theme puts the pink dot on Themes (still: no ping)
    '#jj-sc-hud .jj-tmenu{top:calc(100% + 8px);left:0;}#jj-sc-hud .jj-tmenu.right{left:auto;right:0;min-width:230px;}.jj-tmenu .ti .mi{width:18px;height:18px;object-fit:contain;flex:0 0 auto;}.jj-tmenu .ti svg.bk{width:18px;height:17px;flex:0 0 auto;}' +
    /* the nav in each theme */
    'html[data-jj-theme="medieval"] #jj-sc-hud .jn::before,html[data-jj-theme="medieval"] #jjst-hint::before,html[data-jj-theme="medieval"] #jjst-ctl .jb::before,html[data-jj-theme="medieval"] #jjms-next::before,html[data-jj-theme="medieval"] .next-section-button::before,html[data-jj-theme="medieval"] .jjch-back::before,html[data-jj-theme="mixed"] #jj-sc-hud .jn::before,html[data-jj-theme="mixed"] #jjst-hint::before,html[data-jj-theme="mixed"] #jjst-ctl .jb::before,html[data-jj-theme="mixed"] #jjms-next::before,html[data-jj-theme="mixed"] .next-section-button::before,html[data-jj-theme="mixed"] .jjch-back::before{border-radius:0;border:12px solid transparent;border-image:url(' + IMG.block + ') 70 fill / 12px / 0 round;background:none;backdrop-filter:none;-webkit-backdrop-filter:none;}html[data-jj-theme="medieval"] #jj-sc-hud .jn,html[data-jj-theme="mixed"] #jj-sc-hud .jn,html[data-jj-theme="mixed"] #jjms-next{font-weight:700;text-shadow:0 1px 2px rgba(0,0,0,.6);}html[data-jj-theme="medieval"] #jj-sc-hud .jn:hover::before,html[data-jj-theme="medieval"] #jjst-hint:hover::before,html[data-jj-theme="medieval"] #jjst-ctl .jb:hover::before,html[data-jj-theme="medieval"] #jjms-next:hover::before,html[data-jj-theme="medieval"] .next-section-button:hover::before,html[data-jj-theme="medieval"] .jjch-back:hover::before,html[data-jj-theme="mixed"] #jj-sc-hud .jn:hover::before,html[data-jj-theme="mixed"] #jjst-hint:hover::before,html[data-jj-theme="mixed"] #jjst-ctl .jb:hover::before,html[data-jj-theme="mixed"] #jjms-next:hover::before,html[data-jj-theme="mixed"] .next-section-button:hover::before,html[data-jj-theme="mixed"] .jjch-back:hover::before{background:none;filter:brightness(1.18);}' +
    'html[data-jj-theme="alien"] #jj-sc-hud .jn::before,html[data-jj-theme="alien"] #jjst-hint::before,html[data-jj-theme="alien"] #jjst-ctl .jb::before,html[data-jj-theme="alien"] #jjms-next::before,html[data-jj-theme="alien"] .next-section-button::before,html[data-jj-theme="alien"] .jjch-back::before{background:rgba(16,22,80,.82);border:1.5px solid rgba(120,220,255,.85);box-shadow:0 0 12px rgba(79,227,255,.25);}html[data-jj-theme="alien"] #jj-sc-hud .jn:hover::before,html[data-jj-theme="alien"] #jjst-hint:hover::before,html[data-jj-theme="alien"] #jjst-ctl .jb:hover::before,html[data-jj-theme="alien"] #jjms-next:hover::before,html[data-jj-theme="alien"] .next-section-button:hover::before,html[data-jj-theme="alien"] .jjch-back:hover::before{background:rgba(24,32,110,.95);}' +
    /* the moon sound button follows the theme too: a dark-and-gold ring on Medieval, the Space glow, a pixel block on Retro, the dashed ring on Special */
    'html[data-jj-theme="medieval"] #jj-sound-btn{box-shadow:0 0 0 3px #3a2a12,0 0 0 6px #c9a85c!important;}' +
    'html[data-jj-theme="alien"] #jj-sound-btn{box-shadow:0 0 0 1.5px rgba(120,220,255,.85),0 0 16px rgba(79,227,255,.5)!important;}' +
    'html[data-jj-theme="retro"] #jj-sound-btn{border-radius:10px!important;box-shadow:0 0 0 3px #FFD400,6px 6px 0 rgba(0,0,0,.35)!important;}html[data-jj-theme="retro"] #jj-sound-btn .jj-sound-fill{border-radius:10px!important;}' +
    'html[data-jj-theme="mixed"] #jj-sound-btn{outline:4px dashed #a8a8a8;outline-offset:1px;box-shadow:0 0 0 1px #6d6d6d,0 0 0 7px #6d6d6d!important;}' +
    'html[data-jj-theme="mixed"] #jjst-ctl .jb::before,html[data-jj-theme="mixed"] #jj-sc-hud .jn::before,html[data-jj-theme="mixed"] #jjms-next::before,html[data-jj-theme="mixed"] .next-section-button::before,html[data-jj-theme="mixed"] .jjch-back::before,html[data-jj-theme="mixed"] #jjst-hint::before{box-shadow:inset 0 0 0 2px #6d6d6d,0 0 0 2px #6d6d6d!important;}' +   // the Special ring exactly as the CTAs wear it
    'html[data-jj-theme="retro"] #jj-sc-hud .jn::before,html[data-jj-theme="retro"] #jjst-hint::before,html[data-jj-theme="retro"] #jjst-ctl .jb::before,html[data-jj-theme="retro"] #jjms-next::before,html[data-jj-theme="retro"] .next-section-button::before,html[data-jj-theme="retro"] .jjch-back::before{border-radius:0;border:12px solid transparent;border-image:url(' + RETRO.pill + ') 16 fill / 12px / 0 round;image-rendering:pixelated;background:none;backdrop-filter:none;-webkit-backdrop-filter:none;}html[data-jj-theme="retro"] #jj-sc-hud .jn,html[data-jj-theme="retro"] #jjms-next{font-family:"Mario","Joes Journey Headline",sans-serif;letter-spacing:0;}html[data-jj-theme="retro"] #jj-sc-hud .jn:hover::before,html[data-jj-theme="retro"] #jjst-hint:hover::before,html[data-jj-theme="retro"] #jjst-ctl .jb:hover::before,html[data-jj-theme="retro"] #jjms-next:hover::before,html[data-jj-theme="retro"] .next-section-button:hover::before,html[data-jj-theme="retro"] .jjch-back:hover::before{background:none;border-image-source:url(' + RETRO.pill + ');filter:brightness(1.18) drop-shadow(3px 3px 0 rgba(255,0,245,.8));}html[data-jj-theme="retro"] img[data-ico]{image-rendering:pixelated;}' +
    '#jj-sc-hud .ic.jiggle{animation:jjScJiggle .7s ease;}@keyframes jjScJiggle{0%{transform:rotate(0) scale(1);}20%{transform:rotate(-18deg) scale(1.3);}40%{transform:rotate(16deg) scale(1.3);}60%{transform:rotate(-10deg) scale(1.2);}80%{transform:rotate(6deg) scale(1.1);}100%{transform:rotate(0) scale(1);}}' +
    '#jj-sc-hud .ic.shine{animation:jjScShine 1s ease;}@keyframes jjScShine{0%{transform:scale(1);filter:none;}30%{transform:scale(1.45) rotate(15deg);filter:brightness(1.6) drop-shadow(0 0 10px #fff);}60%{transform:scale(1.2) rotate(-8deg);filter:brightness(1.3) drop-shadow(0 0 14px #ffe36b);}100%{transform:scale(1);filter:none;}}' +
    /* floating "+10" at the click point, and the flying icon */
    '.jj-sc-float{position:fixed;z-index:2147483400;pointer-events:none;display:flex;align-items:center;gap:6px;font-family:' + FONT + ';font-weight:700;color:#fff;font-size:22px;text-shadow:0 2px 6px rgba(0,0,0,.6);transform:translate(-50%,-50%);animation:jjScFloat 1.3s ease-out forwards;white-space:nowrap;}' +
    '.jj-sc-float img{width:26px;height:26px;object-fit:contain;}.jj-sc-float.part{font-size:16px;opacity:.95;}.jj-sc-float.part img{width:20px;height:20px;filter:grayscale(.3);}' +
    '@keyframes jjScFloat{0%{opacity:0;translate:0 10px;scale:.7;}15%{opacity:1;translate:0 0;scale:1.1;}30%{scale:1;}100%{opacity:0;translate:0 -70px;}}' +
    '.jj-sc-fly{position:fixed;z-index:2147483400;pointer-events:none;width:34px;height:34px;object-fit:contain;transform:translate(-50%,-50%);filter:drop-shadow(0 4px 10px rgba(0,0,0,.35));}.jj-sc-fly.theme{width:46px;height:60px;}' +
    /* stone frame / stone block (nine-slice from the banner art) */
    '.jj-stone{border:var(--sw,34px) solid transparent;border-image:url(' + IMG.frame + ') 96 fill / var(--sw,34px) / 0 round;box-sizing:border-box;}' +
    '.jj-block{border:var(--bw,12px) solid transparent;border-image:url(' + IMG.block + ') 70 fill / var(--bw,12px) / 0 round;box-sizing:border-box;}' +
    /* ================= achievements panel — shared bones ================= */
    '#jj-ach{position:fixed;inset:0;z-index:10000;background:rgba(0,0,0,.62);backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:16px;opacity:0;pointer-events:none;transition:opacity .3s ease;font-family:' + FONT + ';}' +
    '#jj-ach.on{opacity:1;pointer-events:auto;}#jj-ach.closing{pointer-events:auto;}body.jj-modal-open .nav,body .nav.jj-mo *,body.jj-modal-open #jj-sc-hud,body #jj-sc-hud.jj-mo *,body.jj-modal-open .menu-container,body.jj-modal-open .nav-logo-link{pointer-events:none!important;}body.jj-modal-open .nav,body .nav.jj-mo *,body.jj-modal-open #jj-sc-hud,body.jj-modal-open .menu-container,body.jj-modal-open .nav-logo-link,body.jj-modal-open #jj-sound-btn,body.jj-modal-open #jj-sound-mist,body.jj-modal-open .audio-container-controller{z-index:0!important;}#jj-ach,#jj-first{z-index:10000;}' +
    'body.jj-modal-open .nav,body .nav.jj-mo *,body.jj-modal-open #jj-sc-hud,body #jj-sc-hud.jj-mo *,body.jj-modal-open .menu-container,body.jj-modal-open .nav-logo-link,body.jj-modal-open #jj-sound-btn,body.jj-modal-open #jj-sound-mist,body.jj-modal-open .audio-container-controller{pointer-events:none!important;}' +
    '.jjst-ov,#jjco-ask,.jj-overlay{-webkit-backdrop-filter:blur(8px)!important;backdrop-filter:blur(8px)!important;}' +   // every overlay blurs the page behind it   // RULE: while a modal is open the nav (logo, Themes, Store, score, Menu) sits BEHIND the overlay and cannot be clicked
    '#jj-ach .card{position:relative;width:min(620px,60vw);min-width:min(94vw,520px);height:min(800px,78vh);--sw:36px;border:var(--sw) solid transparent;display:flex;flex-direction:column;transform:translateY(16px) scale(.98);transition:transform .45s cubic-bezier(.22,1,.36,1);box-sizing:border-box;}' +   // the same band in every theme → nothing moves when the theme changes
    '#jj-ach.on .card{transform:none;}' +
    '#jj-ach .bgd{display:none;position:absolute;inset:0;z-index:0;pointer-events:none;}' +
    '#jj-ach .banner{--bwid:clamp(120px,24%,210px);position:absolute;top:calc(-1 * var(--sw) - 2px);width:var(--bwid);height:auto;pointer-events:none;z-index:2;filter:drop-shadow(0 10px 16px rgba(0,0,0,.35));display:none;}#jj-ach .banner.l{right:calc(100% - var(--bwid) * .13);}#jj-ach .banner.r{left:calc(100% - var(--bwid) * .13);}' +
    '#jj-ach .tabs,#jj-ach .lw{position:relative;z-index:1;}#jj-ach .head{position:relative;z-index:4;}' +   // the header sits above the tabs so the Theme menu drops over them
    '#jj-ach .head{display:flex;align-items:center;justify-content:flex-start;gap:10px 16px;min-height:70px;padding:6px 10px 0 14px;flex:0 0 auto;box-sizing:border-box;flex-wrap:wrap;}#jj-ach .head h2{flex:0 0 auto;min-width:0;max-width:100%;order:1;}#jj-ach .head .cnt{order:2;}#jj-ach .head .hr{flex:0 0 auto;margin-left:auto;order:3;position:relative;}#jj-ach .head>.x{order:4;flex:0 0 auto;margin-left:8px;}@media(max-width:1100px){#jj-ach .head>.x{margin-left:auto;}#jj-ach .head .hr{order:5;flex:0 0 100%;margin-left:0;justify-content:flex-start;padding-bottom:4px;}#jj-ach .tabs{margin:0;padding-left:14px;justify-content:flex-start;}}   /* narrow: the title keeps its width and the controls drop to their own row beneath it (k52) */' +
    '#jj-ach h2{margin:0;font-size:clamp(20px,2.2vw,34px);font-weight:700;letter-spacing:.02em;min-width:0;flex:1 1 auto;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}' +
    '#jj-ach .hr{display:flex;align-items:center;gap:8px;position:relative;flex:0 0 auto;margin-left:auto;}' +
    '.pinkw,#jj-sc-hud .jn>.pinkw,#jj-ach .pill>.pinkw,#jj-ach .theme>.pinkw,#jj-ach .x>.pinkw,#jj-ach .st>.pinkw,.jj-sc-glass>.pinkw{position:absolute!important;inset:0;overflow:hidden;border-radius:24.5px;pointer-events:none;z-index:0!important;}#jj-ach .x>.pinkw,#jj-ach .st>.pinkw{border-radius:50%;}.jj-sc-glass>.pinkw{border-radius:inherit;}html[data-jj-theme="medieval"] .pinkw,html[data-jj-theme="retro"] .pinkw{border-radius:4px;}#jj-ach.t-mixed .pinkw,html[data-jj-theme="mixed"] #jj-sc-hud .pinkw{border-radius:999px;}' +   // the press burst stays inside its button
    '#jj-ach h2{flex:0 1 auto;}#jj-ach .head .cnt{flex:1 1 auto;font-size:14px;font-weight:700;letter-spacing:.06em;opacity:.75;margin-left:10px;white-space:nowrap;}#jj-ach .row .rw .plus{opacity:.6;margin:0 2px;}' +   // 4/22 next to the title
    '#jj-ach .tabs.scr{-webkit-mask-image:linear-gradient(to right,#000 calc(100% - 64px),transparent);mask-image:linear-gradient(to right,#000 calc(100% - 64px),transparent);}' +   // more tabs off to the right
    '#jj-ach .row .ico{overflow:hidden;}#jj-ach .row[data-id^="credits"] .ico img{width:76%;height:76%;}' +   // the pills pin to the right edge in every theme; a long title truncates instead
    '#jj-ach .deco,#jj-ach .trog,#jj-ach .side,#jj-ach .moon,#jj-ach .sw{display:none;position:absolute;pointer-events:none;z-index:0;}#jj-ach .card,#jj-ach .ctaw{z-index:1;}' +
    '@keyframes jjScSwirl{0%{transform:rotate(0deg);}62%{transform:rotate(40deg);}78%{transform:rotate(760deg);}100%{transform:rotate(800deg);}}' +
    '#jj-ach .pill,#jj-ach .theme,#jj-ach .x,#jj-ach .st{position:relative;height:49px;border:0;background:none;color:#fff;font-size:15px;display:flex;align-items:center;line-height:1;box-sizing:border-box;font-family:' + FONT + ';margin:0;}#jj-ach .pill>*,#jj-ach .theme>*,#jj-ach .x>*,#jj-ach .st>*{position:relative;z-index:1;}' +
    '#jj-ach .pill::before,#jj-ach .theme::before,#jj-ach .x::before,#jj-ach .st::before{content:"";position:absolute;inset:0;z-index:0;border-radius:24.5px;background:rgba(0,0,0,.4);border:1px solid rgba(255,255,255,.5);-webkit-backdrop-filter:blur(20px);backdrop-filter:blur(20px);box-sizing:border-box;transition:background .2s ease,filter .2s ease;}#jj-ach .x::before{border-radius:50%;}#jj-ach .st::before{border-radius:24.5px;}' +
    '#jj-ach .pill{min-width:132px;padding:0 12px;gap:6px;justify-content:center;}#jj-ach .pill .n{min-width:1ch;text-align:right;}#jj-ach .pill img{width:24px;height:22px;object-fit:contain;margin:0;}#jj-ach .theme{width:auto;padding:0 14px;gap:8px;cursor:pointer;font-weight:700;justify-content:flex-start;flex:0 0 auto;}#jj-ach .theme:hover::before{background:rgba(0,0,0,.92);}#jj-ach .theme svg{width:12px;height:7px;flex:0 0 auto;transition:transform .3s ease;}#jj-ach .theme.open svg{transform:rotate(180deg);}' +
    '.jj-tmenu{position:absolute;min-width:270px;font-family:' + FONT + ';text-align:left;background:rgba(0,0,0,.6);-webkit-backdrop-filter:blur(20px);backdrop-filter:blur(20px);border:1px solid rgba(255,255,255,.5);border-radius:14px;padding:6px;z-index:6;box-shadow:0 16px 44px rgba(0,0,0,.55);opacity:0;pointer-events:none;transform:translateY(-6px);transition:opacity .2s ease,transform .25s ease;}.jj-tmenu.on{opacity:1;pointer-events:auto;transform:none;}#jj-ach .jj-tmenu{top:57px;left:0;}' +
    '.jj-tmenu .ti{display:flex;align-items:center;gap:10px;padding:10px 12px;border-radius:10px;color:#fff;cursor:pointer;font-size:15px;font-weight:700;transition:background .15s ease;}.jj-tmenu .ti:hover{background:rgba(255,255,255,.08);}.jj-tmenu .ti.on{background:rgba(255,255,255,.12);}' +
    '.jj-tmenu .ti .tick,.jj-tmenu .ti .lk{width:16px;height:16px;flex:0 0 auto;}.jj-tmenu .ti .tick{opacity:0;}.jj-tmenu .ti.on .tick{opacity:1;}' +
        '.jj-tmenu .ti.lock{color:rgba(255,255,255,.6);}.jj-tmenu .ti .sub{display:block;font-size:11px;font-weight:400;letter-spacing:.04em;color:#FF00F5;margin-top:3px;}.jj-tmenu .ti .tx{display:flex;flex-direction:column;}' +
    '#jj-ach .x{width:49px;cursor:pointer;padding:0;justify-content:center;transition:transform .25s ease;flex:0 0 auto;}#jj-ach .x svg{width:16px;height:16px;display:block;}#jj-ach .x:hover{transform:rotate(90deg);}#jj-ach .x:hover::before{background:rgba(0,0,0,.92);}' +
    '#jj-ach .tabs{display:flex;align-items:center;gap:5px;height:78px;padding:8px 14px;margin:0 14px;box-sizing:border-box;flex:0 0 auto;flex-wrap:nowrap;overflow-x:auto;scrollbar-width:none;}#jj-ach .tabs::-webkit-scrollbar{display:none;}' +
    '#jj-ach .tab{--bw:11px;position:relative;height:42px;padding:0 12px;display:flex;align-items:center;gap:6px;white-space:nowrap;flex:0 0 auto;cursor:pointer;user-select:none;outline:none;font-weight:700;font-size:13.5px;letter-spacing:.02em;transition:color .3s ease,transform .2s ease;}' +
    '#jj-ach .tab .bb{position:absolute;inset:calc(-1 * var(--bw) - 1px);border:14px solid transparent;border-image:url(' + IMG.blockBlue + ') 100 fill / 14px / 0 round;opacity:0;transition:opacity .3s ease;pointer-events:none;}' +
    '#jj-ach .tab .ic{position:relative;width:20px;height:20px;flex:0 0 auto;}#jj-ach .tab .ic img{position:absolute;inset:0;width:100%;height:100%;object-fit:contain;transition:opacity .3s ease,filter .3s ease;}#jj-ach .tab .ic .on{opacity:0;}' +
    '#jj-ach .tab span{position:relative;}#jj-ach .tab.on .ic .on{opacity:1;}#jj-ach .tab.on .ic .off{opacity:0;}#jj-ach .tab .ndot{position:absolute;right:-7px;top:-7px;z-index:4;width:9px;height:9px;border-radius:50%;background:#FF00F5;box-shadow:0 0 0 2px rgba(8,14,35,.82),0 0 10px #FF00F5;opacity:0;transform:scale(0);pointer-events:none;}#jj-ach .tab.new .ndot{opacity:1;transform:none;animation:jjTabPing 1.25s ease-in-out infinite;}@keyframes jjTabPing{0%,100%{opacity:.55;scale:.82;}50%{opacity:1;scale:1.18;}}' +
    '@media (max-width:640px){#jj-ach .tab span{display:none;}#jj-ach .tab{padding:0 12px;}}' +
    '#jj-ach .lw{flex:1 1 auto;min-height:0;display:flex;}' +
    '#jj-ach .list{flex:1 1 auto;overflow:auto;overscroll-behavior:contain;padding:14px 10px 22px 14px;margin:0 6px 0 0;display:flex;flex-direction:column;gap:12px;scrollbar-width:thin;scrollbar-gutter:stable;}' +
    '#jj-ach .list::-webkit-scrollbar{width:12px;}#jj-ach .list::-webkit-scrollbar-track{border-radius:6px;margin:12px 0;}#jj-ach .list::-webkit-scrollbar-thumb{border-radius:6px;border:2px solid transparent;background-clip:padding-box;}' +
    '#jj-ach .fade{display:none;}' +
    '#jj-ach .list{-webkit-mask-image:linear-gradient(to bottom,transparent 0,#000 44px,#000 calc(100% - 70px),transparent 100%);mask-image:linear-gradient(to bottom,transparent 0,#000 44px,#000 calc(100% - 70px),transparent 100%);}' +
    '#jj-ach .list.at-top{-webkit-mask-image:linear-gradient(to bottom,#000 0,#000 calc(100% - 70px),transparent 100%);mask-image:linear-gradient(to bottom,#000 0,#000 calc(100% - 70px),transparent 100%);}' +
    '#jj-ach .list.at-end{-webkit-mask-image:linear-gradient(to bottom,transparent 0,#000 44px,#000 100%);mask-image:linear-gradient(to bottom,transparent 0,#000 44px,#000 100%);}' +
    '#jj-ach .list.at-top.at-end{-webkit-mask-image:none;mask-image:none;}' +
    '#jj-ach .more{position:absolute;bottom:-4px;left:50%;transform:translateX(-50%);z-index:2;pointer-events:auto;cursor:pointer;background:none;border:0;font-family:' + FONT + ';font-weight:700;padding:4px 10px;font-size:12px;letter-spacing:.08em;display:flex;align-items:center;gap:6px;opacity:1;transition:opacity .3s ease;}#jj-ach .more svg{width:12px;height:8px;animation:jjScNudge 1.4s ease-in-out infinite;}#jj-ach .more.off{opacity:0;pointer-events:none;}@keyframes jjScNudge{0%,100%{translate:0 0;}50%{translate:0 3px;}}' +
    /* rows */
    '#jj-ach .row{position:relative;display:grid;grid-template-columns:auto 1fr;gap:0 18px;align-items:center;padding:16px 18px;height:auto;min-height:138px;flex:0 0 auto;border-radius:16px;overflow:visible;box-sizing:border-box;transition:box-shadow .3s ease,border-color .3s ease;}' +
    '#jj-ach .row .ico{width:72px;height:72px;border-radius:50%;border:2.5px solid;display:flex;align-items:center;justify-content:center;flex:0 0 auto;position:relative;z-index:1;box-sizing:border-box;}#jj-ach .row .ico img{width:88%;height:88%;object-fit:contain;}' +
    '#jj-ach .row .mid{position:relative;z-index:1;min-width:0;}#jj-ach .row .nm{font-size:19px;font-weight:700;line-height:1.15;}#jj-ach .row .ds{font-size:14px;line-height:1.3;margin-top:3px;}' +
    '#jj-ach .row .pr{display:flex;align-items:center;gap:10px;margin-top:12px;flex-wrap:wrap;width:100%;}#jj-ach .row .segs{display:flex;gap:6px;flex:1 1 200px;max-width:380px;}' +
    '#jj-ach .row .seg{height:12px;flex:1 1 0;border-radius:999px;position:relative;overflow:hidden;}#jj-ach .row .seg i{position:absolute;inset:0;border-radius:999px;background:linear-gradient(90deg,#FF00F5,#ff5df7);box-shadow:0 0 10px rgba(255,0,245,.6);transform-origin:left;transform:scaleX(0);transition:transform .5s cubic-bezier(.22,1,.36,1);}#jj-ach .row .seg.f i{transform:scaleX(1);}#jj-ach .row .seg.nf i{transition:transform .7s cubic-bezier(.55,0,.2,1.15) var(--sd,0ms);background-image:linear-gradient(180deg,rgba(255,255,255,.45),rgba(255,255,255,0) 60%),linear-gradient(90deg,#FF00F5,#ff5df7);}' +   // k84: the pour (one-off, CSS)
    '#jj-ach .row .cnt{font-size:15px;font-weight:700;letter-spacing:.04em;}#jj-ach .row .rw{display:flex;align-items:center;gap:6px;font-size:17px;font-weight:700;}#jj-ach .row .rw img{width:28px;height:26px;object-fit:contain;transition:filter .4s ease,opacity .4s ease;}#jj-ach .row .rw img.th{width:22px;height:30px;}' +
    '#jj-ach .row .wmw{position:absolute;inset:0;overflow:hidden;border-radius:inherit;pointer-events:none;z-index:0;}#jj-ach .row .wm{position:absolute;right:-26px;bottom:-34px;transform:rotate(-10deg);width:190px;height:190px;object-fit:contain;opacity:.1;filter:grayscale(1) brightness(1.4);}#jj-ach .row[data-id="alien"] .ico img{transform:translateX(-8%);}#jj-ach .row[data-id="alien"] .wm{transform:translateX(-8%) rotate(-10deg);}' +
    '#jj-ach .row .chk{position:relative;margin-left:auto;flex:0 0 auto;width:30px;height:30px;border-radius:50%;background:#FFC531;display:none;align-items:center;justify-content:center;z-index:1;box-shadow:0 2px 8px rgba(0,0,0,.35);}#jj-ach .row .chk svg{width:16px;height:16px;}#jj-ach .row.done .chk{display:flex;}' +
    '#jj-ach .row .newr{position:absolute;right:-2px;top:-24px;width:66px;height:auto;pointer-events:none;z-index:3;filter:drop-shadow(0 3px 5px rgba(0,0,0,.3));}' +
    '#jj-ach.t-medieval .row.done .newr,#jj-ach.t-mixed .row.done .newr{right:-22px;top:-44px;}' +
    '#jj-ach .row .rbg{display:none;position:absolute;inset:-9px;z-index:0;border-radius:4px;pointer-events:none;}#jj-ach.t-mixed .row.done .rbg{display:block;background:#f3e2ba;}#jj-ach.t-mixed .row.done{color:#3a2a12;}#jj-ach.t-mixed .row.done .ds{color:#6b5535;}#jj-ach.t-mixed .row.done .ico{border-color:rgba(90,60,20,.6);}' +
    '#jj-ach .row.lock .rw img{filter:grayscale(1) brightness(1.1);opacity:.55;}#jj-ach .row.lock .ico{filter:grayscale(1);box-shadow:none!important;}#jj-ach .row.lock .ico img{filter:grayscale(1);opacity:.7;}#jj-ach .row.done .ico{filter:none;}' +
    '#jj-sc-hud .jn:focus-visible,#jj-ach button:focus-visible,#jj-ach .tab:focus-visible,.jj-tmenu .ti:focus-visible,#jj-first button:focus-visible{outline:3px solid #C5E7FF;outline-offset:3px;}html[data-jj-theme="retro"] #jj-sc-hud .jn:focus-visible,#jj-ach.t-retro button:focus-visible,#jj-ach.t-retro .tab:focus-visible,html[data-jj-theme="retro"] .jj-tmenu .ti:focus-visible,#jj-first.t-retro button:focus-visible{outline-color:#FFD400;box-shadow:0 0 0 3px #0B1E5A;}' +
    '#jj-ach .row.hint{animation:jjScHint 2.4s ease-out;}@keyframes jjScHint{0%{box-shadow:0 0 0 0 rgba(255,0,245,0);}15%{box-shadow:0 0 0 4px rgba(255,0,245,.9),0 0 30px rgba(255,0,245,.6);transform:scale(1.02);}60%{box-shadow:0 0 0 3px rgba(255,0,245,.6),0 0 20px rgba(255,0,245,.35);transform:scale(1);}100%{box-shadow:0 0 0 0 rgba(255,0,245,0);}}' +
    '#jj-ach .empty{text-align:center;padding:30px 0;font-size:16px;opacity:.75;}' +
    /* CTA under the frame — the homepage glass button with the fill-up hover + pink press */
    '#jj-ach .ctaw{position:relative;z-index:1;flex:0 0 auto;height:78px;display:flex;align-items:center;justify-content:center;box-sizing:border-box;}' +
    '.jj-sc-glass{position:relative;overflow:hidden;display:inline-flex;align-items:center;justify-content:center;gap:12px;padding:1.2rem 2.4rem;border-radius:8px;border:2px solid rgba(255,255,255,.5);background:rgba(0,0,0,.4);-webkit-backdrop-filter:blur(20px);backdrop-filter:blur(20px);color:#fff;font-family:' + FONT + ';font-size:1.05rem;font-weight:400;line-height:1;text-transform:none;letter-spacing:.02em;cursor:pointer;margin:0;-webkit-appearance:none;transition:box-shadow .2s ease,transform .45s cubic-bezier(.22,1,.36,1),opacity .3s ease,background .2s ease;transform:translateY(16px);opacity:0;}' +
    '#jj-ach.on .jj-sc-glass{transform:none;opacity:1;}.jj-sc-glass:hover{box-shadow:0 12px 20px -14px rgba(255,255,255,.68);background:rgba(160,160,160,.4);}' +
    '.jj-sc-glass>*{position:relative;z-index:2;}.jj-sc-glass svg{width:18px;height:18px;display:block;}' +
    '.jj-sc-glass .fill{position:absolute;inset:0;background:rgba(0,0,0,.92);transform:scaleY(0);transform-origin:bottom center;transition:transform .4s cubic-bezier(.4,0,.2,1);pointer-events:none;z-index:0!important;border-radius:inherit;}.jj-sc-glass:hover .fill{transform:scaleY(1);}' +
    '.jj-sc-glass .pink{position:absolute;border-radius:50%;background:#FF00F5;opacity:.9;pointer-events:none;z-index:1!important;transform:scale(0);transition:transform .4s ease-out,opacity .4s ease;}' +
    /* ================= theme: CLASSIC (the site's glass + neon look) ================= */
    '#jj-ach.t-classic .card{color:#fff;}' +
    '#jj-ach.t-classic .bgd{display:block;inset:-18px;border-radius:26px;border:1.5px solid rgba(255,255,255,.5);background:rgba(0,0,0,.26);-webkit-backdrop-filter:blur(26px);backdrop-filter:blur(26px);overflow:hidden;}#jj-ach.t-classic .bgd::after{content:"";position:absolute;inset:0;background:rgba(0,0,0,.55);transform:scaleY(0);transform-origin:bottom center;transition:transform .5s cubic-bezier(.4,0,.2,1);}#jj-ach.t-classic .card:hover .bgd::after{transform:scaleY(.999);}' +   // the classic rule: the click-to-begin glass, filling up while you hover
    '#jj-ach.t-classic .bgd.__old{display:block;inset:-18px;border-radius:26px;border:1.5px solid transparent;background:linear-gradient(160deg,rgba(12,20,40,.78),rgba(6,12,24,.86)) padding-box,linear-gradient(135deg,#3b7dff 0%,#7a5cff 40%,#b04cff 70%,#ff3ec8 100%) border-box;-webkit-backdrop-filter:blur(22px);backdrop-filter:blur(22px);box-shadow:0 0 60px rgba(90,120,255,.28),0 0 120px rgba(255,0,245,.12),inset 0 0 60px rgba(60,90,200,.12);}' +
    '#jj-ach.t-classic h2{color:#fff;}' +
    '#jj-ach.t-classic .tabs{gap:0;padding:14px 4px 0;border-bottom:1px solid rgba(255,255,255,.12);margin:0 14px;}' +
    '#jj-ach.t-classic .tab{border:1px solid transparent;border-image:none;border-radius:999px;height:44px;padding:0 18px;color:#cfd6e6;margin:0 2px;transition:color .25s ease,background .25s ease,border-color .25s ease;}#jj-ach.t-classic .tab+.tab::before{display:none;}' +
    '#jj-ach.t-classic .tab .bb{display:none;}#jj-ach.t-classic .tab .ic .off{filter:grayscale(1) brightness(1.7);}' +
    '#jj-ach.t-classic .tab::after{display:none;}#jj-ach.t-classic .tab.on{color:#fff;background:rgba(0,0,0,.4);border-color:rgba(255,255,255,.5);}#jj-ach.t-classic .tab:hover{color:#fff;background:rgba(0,0,0,.4);border-color:rgba(255,255,255,.25);}' +
    '#jj-ach.t-classic .list{scrollbar-color:rgba(160,180,255,.5) rgba(255,255,255,.06);}#jj-ach.t-classic .list::-webkit-scrollbar-track{background:rgba(255,255,255,.06);}#jj-ach.t-classic .list::-webkit-scrollbar-thumb{background:rgba(160,180,255,.5);}' +
    '#jj-ach.t-classic .fade.b{background:linear-gradient(180deg,rgba(7,15,29,0),rgba(7,15,29,.96));}#jj-ach.t-classic .fade.t{background:linear-gradient(0deg,rgba(7,15,29,0),rgba(7,15,29,.96));}#jj-ach.t-classic .more{color:#cfd6e6;}' +
    '#jj-ach.t-classic .row,#jj-ach.t-mixed .row{background:rgba(255,255,255,.04);border:1px solid rgba(150,170,255,.22);color:#fff;-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px);}#jj-ach.t-classic .row:hover{border-color:rgba(170,190,255,.45);background:rgba(255,255,255,.06);}#jj-ach.t-classic .row .ds,#jj-ach.t-mixed .row .ds{color:#b9c2d8;}#jj-ach.t-classic .row .ico,#jj-ach.t-mixed .row .ico{border-color:rgba(200,210,235,.7);}' +
    '#jj-ach.t-classic .row .seg,#jj-ach.t-mixed .row .seg{background:rgba(255,255,255,.14);}#jj-ach.t-classic .row.lock .ico img,#jj-ach.t-mixed .row.lock .ico img{filter:grayscale(1) brightness(1.6);}' +
    '#jj-ach.t-classic .row.done{border-color:#FFC531;box-shadow:0 0 24px rgba(255,197,49,.3),inset 0 0 30px rgba(255,197,49,.06);}#jj-ach.t-classic .row.done:hover{border-color:#FFD76A;}#jj-ach.t-classic .row.done .ico{border-color:#FFC531;box-shadow:0 0 14px rgba(255,197,49,.45);}#jj-ach.t-mixed .row.done .ico{border-color:#FFC531;}' +
    /* ================= theme: MEDIEVAL (stone + parchment) ================= */
    '#jj-ach.t-medieval .card{border-image:url(' + IMG.frame + ') 96 fill / var(--sw) / 0 round;color:#3a2a12;}' +
    '#jj-ach.t-medieval .pill,#jj-ach.t-medieval .theme,#jj-ach.t-medieval .x{color:#3a2a12;}#jj-ach.t-medieval .pill::before,#jj-ach.t-medieval .theme::before,#jj-ach.t-medieval .x::before{background:rgba(255,248,230,.28);border:2px solid #3a2a12;}#jj-ach.t-medieval .theme:hover::before,#jj-ach.t-medieval .x:hover::before{background:rgba(255,248,230,.6);}' +
    /* Medieval hover: the plank brightens, lifts, and takes a gold glow — the old blue-on-blue hover read as nothing */
    'html[data-jj-theme="medieval"] .jj-sc-btn,html[data-jj-theme="medieval"] #jj-ach-back,html[data-jj-theme="medieval"] .jjst-ov .jjst-glass,html[data-jj-theme="medieval"] .jjco-btn,html[data-jj-theme="medieval"] .jjch-back,html[data-jj-theme="medieval"] #jj-back{transition:filter .18s ease,transform .18s ease!important;}' +
    'html[data-jj-theme="medieval"] .jj-sc-btn:hover,html[data-jj-theme="medieval"] #jj-ach-back:hover,html[data-jj-theme="medieval"] .jjst-ov .jjst-glass:hover,html[data-jj-theme="medieval"] .jjco-btn:hover,html[data-jj-theme="medieval"] .jjch-back:hover,html[data-jj-theme="medieval"] #jj-back:hover{filter:brightness(1.22) saturate(1.15) drop-shadow(0 0 8px rgba(255,197,49,.85)) drop-shadow(0 0 18px rgba(255,197,49,.45));transform:translateY(-2px) scale(1.02)!important;}' +
    'html[data-jj-theme="medieval"] .jj-sc-btn:active,html[data-jj-theme="medieval"] #jj-ach-back:active,html[data-jj-theme="medieval"] .jjst-ov .jjst-glass:active{transform:translateY(0) scale(.99)!important;filter:brightness(1.05);}' +
    'html[data-jj-theme="medieval"] .jj-tmenu{background:#f3e2ba;border:2px solid #3a2a12;box-shadow:0 14px 34px rgba(0,0,0,.35);}html[data-jj-theme="medieval"] .jj-tmenu .ti{color:#3a2a12;}html[data-jj-theme="medieval"] .jj-tmenu .ti:hover{background:rgba(58,42,18,.08);}html[data-jj-theme="medieval"] .jj-tmenu .ti.on{background:rgba(58,42,18,.14);}html[data-jj-theme="medieval"] .jj-tmenu .ti.lock{color:rgba(58,42,18,.55);}' +
    '#jj-ach.t-medieval .banner,#jj-ach.t-mixed .banner{display:block;}@media (max-width:760px){#jj-ach .banner{display:none!important;}}' +
    '#jj-ach.t-medieval .tab,#jj-ach.t-mixed .tab{border:var(--bw) solid transparent;border-image:url(' + IMG.block + ') 70 fill / var(--bw) / 0 round;color:rgba(255,255,255,.88);text-shadow:0 1px 2px rgba(0,0,0,.45);}' +
    '#jj-ach.t-medieval .tab:hover,#jj-ach.t-mixed .tab:hover{transform:translateY(-1px);color:#fff;}#jj-ach.t-medieval .tab:hover .bb,#jj-ach.t-mixed .tab:hover .bb{opacity:.35;}#jj-ach.t-medieval .tab.on,#jj-ach.t-mixed .tab.on{color:#fff;}#jj-ach.t-medieval .tab.on .bb,#jj-ach.t-mixed .tab.on .bb{opacity:1;}' +
    '#jj-ach.t-medieval .list{scrollbar-color:#8b8b8b rgba(58,42,18,.12);}#jj-ach.t-medieval .list::-webkit-scrollbar-track{background:rgba(58,42,18,.12);}#jj-ach.t-medieval .list::-webkit-scrollbar-thumb{background:linear-gradient(180deg,#a3a3a3,#7d7d7d);border-color:#e9d9b4;}' +
    '#jj-ach.t-medieval .fade.b{background:linear-gradient(180deg,rgba(243,226,186,0),rgba(243,226,186,.98));}#jj-ach.t-medieval .fade.t{background:linear-gradient(0deg,rgba(243,226,186,0),rgba(243,226,186,.98));}#jj-ach.t-medieval .more{color:#6b5535;}' +
    '#jj-ach.t-medieval .row{background:rgba(120,80,20,.09);border:1.5px solid rgba(90,60,20,.4);color:#3a2a12;}#jj-ach.t-medieval .row .ds{color:#6b5535;}#jj-ach.t-medieval .row .ico{border-color:rgba(90,60,20,.6);}#jj-ach.t-medieval .row .ico img{filter:sepia(1) saturate(.7) brightness(.75);}' +
    '#jj-ach.t-medieval .row .seg{background:rgba(255,248,230,.6);border:1.5px solid rgba(90,60,20,.45);box-sizing:border-box;}#jj-ach.t-medieval .row .wm{filter:sepia(1) brightness(.7);opacity:.12;}' +
    '#jj-ach.t-medieval .row.done .ico img{filter:none;}' +
    '#jj-ach.t-medieval .row.done,#jj-ach.t-mixed .row.done{border:20px solid transparent;border-image:url(' + IMG.frame + ') 96 fill / 20px / 0 round;border-radius:0;box-shadow:0 0 28px rgba(255,197,49,.6);overflow:visible;}' +
    '#jj-ach.t-mixed .row.done{border-image:url(' + IMG.frame + ') 96 / 20px / 0 round;background:transparent;}' +   // no `fill` → the night stays inside the stone
    /* medieval CTA: a blue block in a stone rim */
    '#jj-ach.t-medieval .ctaw{--bw:12px;border:12px solid transparent;border-image:url(' + IMG.block + ') 70 fill / 12px / 0 round;transform:translateY(16px);opacity:0;transition:transform .45s cubic-bezier(.22,1,.36,1),opacity .3s ease;}#jj-ach.t-medieval.on .ctaw{transform:none;opacity:1;}' +
    '#jj-ach.t-medieval .jj-sc-glass{border:14px solid transparent;border-image:url(' + IMG.blockBlue + ') 100 fill / 14px / 0 round;border-radius:0;background:none;backdrop-filter:none;-webkit-backdrop-filter:none;padding:.55rem 1.6rem;transform:none;opacity:1;font-weight:700;text-shadow:0 1px 2px rgba(0,0,0,.5);}' +
    '#jj-ach.t-medieval .jj-sc-glass:hover{background:none;box-shadow:none;filter:brightness(1.12);}#jj-ach.t-medieval .jj-sc-glass .fill{display:none;}#jj-ach.t-medieval .jj-sc-glass:active{transform:translateY(3px);}' +
    /* ================= theme: MIXED (stone outside, night inside) ================= */
    '#jj-ach.t-mixed .card{border-image:url(' + IMG.frame + ') 96 / var(--sw) / 0 round;color:#fff;}' +
    '#jj-ach.t-mixed .bgd{display:block;inset:-11px;background:linear-gradient(160deg,#0e1a33,#070f1d);border-radius:4px;box-shadow:inset 0 0 40px rgba(60,90,200,.16);}' +
    '#jj-ach.t-mixed .list{scrollbar-color:rgba(160,180,255,.5) rgba(255,255,255,.06);}#jj-ach.t-mixed .list::-webkit-scrollbar-track{background:rgba(255,255,255,.06);}#jj-ach.t-mixed .list::-webkit-scrollbar-thumb{background:rgba(160,180,255,.5);}' +
    '#jj-ach.t-mixed .fade.b{background:linear-gradient(180deg,rgba(7,15,29,0),rgba(7,15,29,.96));}#jj-ach.t-mixed .fade.t{background:linear-gradient(0deg,rgba(7,15,29,0),rgba(7,15,29,.96));}#jj-ach.t-mixed .more{color:#cfd6e6;}' +
    /* Special's dressing: the 8-bit Trogdor top-left, the alien bottom-right above the pixel waves, the moon */
    '#jj-ach.t-mixed .trog{display:block;left:1vw;top:7vh;width:clamp(160px,17vw,280px);height:auto;image-rendering:pixelated;animation:jjScTrog 7s ease-in-out infinite;}' +
    '#jj-ach.t-mixed .deco.b{display:block;position:fixed;left:0;width:100vw;bottom:0;height:26vh;background:url(' + RETRO.waves + ') bottom center / 100% 100% no-repeat;image-rendering:pixelated;opacity:.9;z-index:0;}' +
    '#jj-ach.t-mixed .side.r{display:block;width:clamp(130px,15vw,220px);height:auto;right:3vw;bottom:8vh;z-index:1;filter:drop-shadow(0 10px 18px rgba(0,0,0,.45));transform:scaleX(-1);}' +
    '#jj-ach.t-mixed .moon{display:block;right:6vw;top:6vh;width:clamp(110px,14vw,220px);height:auto;opacity:.95;filter:drop-shadow(0 0 30px rgba(199,231,255,.55));}' +
    '#jj-ach.t-mixed .jj-sc-glass{border:7px dashed #a8a8a8;border-radius:999px;background:linear-gradient(160deg,#0e1a33,#070f1d);box-shadow:inset 0 0 0 2px #6d6d6d,0 0 0 2px #6d6d6d,0 0 24px rgba(255,197,49,.18);color:#ffe9b0;text-shadow:0 0 10px rgba(255,197,49,.6);padding:.9rem 2.2rem;overflow:hidden;transition:box-shadow .3s ease,transform .45s cubic-bezier(.22,1,.36,1),opacity .3s ease;}' +
    '#jj-ach.t-mixed .jj-sc-glass::before{content:"";position:absolute;inset:0;background:linear-gradient(115deg,transparent 30%,rgba(255,197,49,.28) 50%,transparent 70%);transform:translateX(-120%);animation:jjScShimmer 3.6s ease-in-out infinite;z-index:0;}@keyframes jjScShimmer{0%,55%{transform:translateX(-120%);}100%{transform:translateX(120%);}}' +
    '#jj-ach.t-mixed .jj-sc-glass .fill{display:none;}#jj-ach.t-mixed .jj-sc-glass:hover{background:linear-gradient(160deg,#16264a,#0a1428);box-shadow:inset 0 0 0 2px #ffc531,0 0 0 2px #ffc531,0 0 34px rgba(255,197,49,.55);}#jj-ach.t-mixed .jj-sc-glass > span::before{content:none;}' +
    /* ================= theme: ALIEN (deep space — cyan/purple, stars, a peeking alien) ================= */
    '#jj-ach .peek{display:none;position:absolute;right:-46px;bottom:-38px;width:170px;height:auto;pointer-events:none;z-index:3;transform:rotate(-6deg);filter:drop-shadow(0 8px 14px rgba(0,0,0,.45));}#jj-ach.t-alien .peek{display:block;}' +
    '#jj-ach.t-alien .card{color:#fff;}' +
    '#jj-ach.t-alien .pill::before,#jj-ach.t-alien .theme::before,#jj-ach.t-alien .x::before{background:rgba(16,22,80,.92);border:1.5px solid rgba(120,220,255,.85);box-shadow:0 0 12px rgba(79,227,255,.25);}html[data-jj-theme="alien"] .jj-tmenu{background:#121a52;border-color:rgba(120,220,255,.6);}' +
    '#jj-ach.t-alien .deco.a{display:block;inset:0;background:url(' + SKY.star + ') 5% 16% / 18px no-repeat,url(' + SKY.star + ') 92% 22% / 14px no-repeat,url(' + SKY.star + ') 12% 78% / 12px no-repeat,url(' + SKY.star + ') 80% 88% / 16px no-repeat,url(' + SKY.xstar + ') 30% 8% / 22px no-repeat,url(' + SKY.xstar + ') 68% 92% / 18px no-repeat,radial-gradient(2px 2px at 20% 40%,#fff 50%,transparent 52%),radial-gradient(1.6px 1.6px at 56% 12%,#fff 50%,transparent 52%),radial-gradient(1.8px 1.8px at 88% 60%,#cfe6ff 50%,transparent 52%),radial-gradient(1.4px 1.4px at 44% 96%,#fff 50%,transparent 52%);opacity:.95;}' +
    '#jj-ach.t-alien .moon{display:block;right:-4vw;top:6vh;width:clamp(120px,16vw,240px);height:auto;opacity:.95;filter:drop-shadow(0 0 30px rgba(199,231,255,.55));}' +
    '#jj-ach.t-alien .sw{display:block;width:34px;height:34px;z-index:2;filter:drop-shadow(0 0 6px rgba(255,255,255,.8));animation:jjScSwirl var(--d,9s) ease-in-out var(--o,0s) infinite;}' +
    '#jj-ach.t-alien .sw.a{left:calc(50% - min(440px,30vw) - 26px);top:calc(50% - min(400px,39vh) - 22px);--d:9s;}#jj-ach.t-alien .sw.b{right:calc(50% - min(440px,30vw) - 26px);bottom:calc(50% - min(400px,39vh) + 40px);--d:12.5s;--o:-5s;}#jj-ach.t-alien .sw.c{left:8vw;bottom:14vh;width:26px;height:26px;--d:15s;--o:-9s;}' +
    '#jj-ach.t-alien .bgd::before,#jj-ach.t-alien .bgd::after{display:none;}' +
    '#jj-ach.t-alien .side{display:block;width:clamp(130px,15vw,220px);height:auto;filter:drop-shadow(0 10px 18px rgba(0,0,0,.45));}#jj-ach .side.l{aspect-ratio:352/360;}#jj-ach .side.r{aspect-ratio:376/360;}#jj-ach.t-alien .side.l{right:calc(50% + min(440px,30vw) + 30px);top:14vh;transform:rotate(-8deg);}#jj-ach.t-alien .side.r{left:calc(50% + min(440px,30vw) + 30px);bottom:10vh;transform:scaleX(-1) rotate(-8deg);}@media (max-width:1100px){#jj-ach.t-alien .side{display:none;}}' +
    '#jj-ach.t-alien .peek{display:none;}' +
    '#jj-ach.t-alien .row .wmw::before{content:"";position:absolute;inset:0;background:radial-gradient(2px 2px at 78% 24%,#fff 50%,transparent 52%),radial-gradient(1.6px 1.6px at 88% 46%,#cfe6ff 50%,transparent 52%),radial-gradient(2px 2px at 70% 70%,#fff 50%,transparent 52%),radial-gradient(1.4px 1.4px at 94% 80%,#fff 50%,transparent 52%),radial-gradient(1.6px 1.6px at 62% 38%,#fff 50%,transparent 52%);opacity:.8;}' +
    '#jj-ach.t-alien .bgd{display:block;inset:-18px;border-radius:22px;border:2.5px solid transparent;background:url(' + SKY.star + ') 9% 14% / 14px no-repeat,url(' + SKY.star + ') 84% 30% / 10px no-repeat,url(' + SKY.star + ') 62% 86% / 12px no-repeat,url(' + SKY.star + ') 28% 62% / 9px no-repeat,radial-gradient(1.6px 1.6px at 40% 20%,#fff 50%,transparent 52%),radial-gradient(1.3px 1.3px at 74% 66%,#fff 50%,transparent 52%),radial-gradient(1.2px 1.2px at 18% 88%,#cfe6ff 50%,transparent 52%),radial-gradient(1.5px 1.5px at 92% 90%,#fff 50%,transparent 52%),linear-gradient(160deg,rgba(14,22,74,.96),rgba(28,24,88,.96)) padding-box,linear-gradient(135deg,#4fe3ff 0%,#5aa8ff 35%,#8a5cff 70%,#b04cff 100%) border-box;-webkit-backdrop-filter:blur(18px);backdrop-filter:blur(18px);box-shadow:0 0 44px rgba(79,227,255,.3),0 0 90px rgba(120,80,255,.22);}' +
    '#jj-ach.t-alien .bgd::before,#jj-ach.t-alien .bgd::after{content:"";position:absolute;width:14px;height:14px;border-radius:50%;}#jj-ach.t-alien .bgd::before{left:-7px;top:-7px;background:#4fe3ff;box-shadow:0 0 16px #4fe3ff,0 0 32px rgba(79,227,255,.6);}#jj-ach.t-alien .bgd::after{right:-7px;bottom:-7px;background:#ff3ec8;box-shadow:0 0 16px #ff3ec8,0 0 32px rgba(255,62,200,.6);}' +
    '#jj-ach.t-alien .tabs{gap:0;padding:14px 4px 0;border-bottom:1px solid rgba(255,255,255,.14);margin:0 14px;}' +
    '#jj-ach.t-alien .tab{border:0;border-image:none;height:64px;padding:0 20px;color:#cfd6f5;margin-bottom:-1px;}#jj-ach.t-alien .tab+.tab::before{content:"";position:absolute;left:0;top:20px;bottom:20px;width:1px;background:rgba(255,255,255,.14);}' +
    '#jj-ach.t-alien .tab .bb{display:none;}#jj-ach.t-alien .tab .ic .off{filter:grayscale(1) brightness(1.7);}' +
    '#jj-ach.t-alien .tab::after{content:"";position:absolute;left:14px;right:14px;bottom:-1px;height:3px;border-radius:3px;background:linear-gradient(90deg,#4fe3ff,#b04cff);transform:scaleX(0);transition:transform .3s cubic-bezier(.22,1,.36,1);}#jj-ach.t-alien .tab.on{color:#fff;}#jj-ach.t-alien .tab.on::after{transform:scaleX(1);}#jj-ach.t-alien .tab:hover{color:#fff;}' +
    '#jj-ach.t-alien .list{scrollbar-color:rgba(79,227,255,.55) rgba(255,255,255,.06);}#jj-ach.t-alien .list::-webkit-scrollbar-track{background:rgba(255,255,255,.06);}#jj-ach.t-alien .list::-webkit-scrollbar-thumb{background:linear-gradient(180deg,#4fe3ff,#b04cff);}#jj-ach.t-alien .more{color:#cfd6f5;}' +
    '#jj-ach.t-alien .row{background:rgba(40,34,124,.38);border:1.5px solid rgba(150,130,255,.5);color:#fff;-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px);}#jj-ach.t-alien .row .ds{color:#c9cdf0;}#jj-ach.t-alien .row:hover{border-color:rgba(190,170,255,.8);}' +
    '#jj-ach.t-alien .row .ico{border:2.5px solid transparent;background:linear-gradient(#1a1650,#1a1650) padding-box,linear-gradient(135deg,#4fe3ff,#c04cff,#ff3ec8) border-box;}#jj-ach.t-alien .row .ico::before,#jj-ach.t-alien .row .ico::after{content:"";position:absolute;width:10px;height:10px;border-radius:50%;}#jj-ach.t-alien .row .ico::before{left:6px;top:4px;background:#4fe3ff;box-shadow:0 0 10px #4fe3ff;}#jj-ach.t-alien .row .ico::after{right:6px;bottom:4px;background:#ff3ec8;box-shadow:0 0 10px #ff3ec8;}' +
    '#jj-ach.t-alien .row .ico img,#jj-ach.t-alien .row.lock .ico img{filter:grayscale(1) brightness(2.2);opacity:.95;}#jj-ach.t-alien .row.done .ico img{filter:none;}' +
    '#jj-ach.t-alien .row .seg{background:rgba(255,255,255,.14);}#jj-ach.t-alien .row .wm{opacity:.3;filter:grayscale(1) brightness(2) drop-shadow(0 0 6px rgba(140,170,255,.8));}' +
    '#jj-ach.t-alien .row.done{border-color:#4fe3ff;box-shadow:0 0 24px rgba(79,227,255,.35);}' +
    '#jj-ach.t-alien .jj-sc-glass{border:2.5px solid rgba(120,220,255,.85);border-radius:22px;background:linear-gradient(160deg,rgba(10,16,52,.92),rgba(6,10,32,.95));box-shadow:0 0 26px rgba(79,227,255,.3),inset 0 0 40px rgba(60,120,255,.16);}#jj-ach.t-alien .jj-sc-glass .fill{background:rgba(0,0,0,.3);}#jj-ach.t-alien .jj-sc-glass span::before{content:none;}' +
    /* ================= theme: RETRO (the supplied pixel set: navy panel, cream/yellow cards, blue tabs, pixel coin + star) ================= */
    '#jj-ach.t-retro .card{color:#fff;}#jj-ach.t-retro h2,#jj-ach.t-retro .tab,#jj-ach.t-retro .row .nm,#jj-ach.t-retro .row .cnt,#jj-ach.t-retro .row .rw,#jj-ach.t-retro .jj-sc-glass,#jj-ach.t-retro .more,#jj-ach.t-retro .store h3{font-family:"Mario","Joes Journey Headline",sans-serif;letter-spacing:1px;}#jj-ach.t-retro .theme,#jj-ach.t-retro .pill{font-family:"Mario","Joes Journey Headline",sans-serif;letter-spacing:0;}' +
    '#jj-ach.t-retro h2{color:#fff;text-shadow:3px 3px 0 #000;font-weight:400;}#jj-ach.t-retro .store{color:#fff;}#jj-ach.t-retro .store p{color:#dfe6ff;}' +
    '#jj-ach.t-retro .bgd{display:block;inset:-24px;border-radius:0;border:40px solid transparent;border-image:url(' + RETRO.panel + ') 40 fill / 40px / 0 round;image-rendering:pixelated;box-shadow:12px 12px 0 rgba(0,0,0,.35);}' +
    '#jj-ach.t-retro .bgd::before,#jj-ach.t-retro .bgd::after{display:none;}' +
    '#jj-ach.t-retro{background:rgba(6,20,60,.86);}' +
    '#jj-ach.t-retro .deco.a{display:block;inset:0;background:radial-gradient(3px 3px at 8% 14%,#fff 49%,transparent 51%),radial-gradient(3px 3px at 22% 40%,#fff 49%,transparent 51%),radial-gradient(3px 3px at 34% 8%,#dfe6ff 49%,transparent 51%),radial-gradient(3px 3px at 70% 12%,#fff 49%,transparent 51%),radial-gradient(3px 3px at 88% 26%,#fff 49%,transparent 51%),radial-gradient(3px 3px at 94% 58%,#dfe6ff 49%,transparent 51%),radial-gradient(3px 3px at 12% 76%,#fff 49%,transparent 51%),radial-gradient(3px 3px at 60% 88%,#fff 49%,transparent 51%);image-rendering:pixelated;}' +
    '#jj-ach.t-retro .deco.a::after{content:"+      +          +        +   +";position:absolute;left:4vw;top:10vh;width:92vw;color:#fff;font-family:"Mario",monospace;font-size:14px;letter-spacing:1.2em;white-space:pre;opacity:.9;}' +
    '#jj-ach.t-retro .deco.b{display:block;position:fixed;left:0;width:100vw;bottom:0;height:26vh;background:url(' + RETRO.waves + ') bottom center / 100% 100% no-repeat;image-rendering:pixelated;opacity:.95;}' +
    '#jj-ach.t-retro .trog{display:block;left:1vw;top:7vh;width:clamp(160px,17vw,280px);height:auto;image-rendering:pixelated;animation:jjScTrog 7s ease-in-out infinite;}#jj-ach .trog{transition:opacity .9s ease,transform .9s cubic-bezier(.22,1,.36,1);}#jj-ach .trog.pre{opacity:0;transform:scale(.35);}#jj-ach .trog.gone{opacity:0;transform:scale(.25) translateY(-60px);transition:opacity .85s ease,transform .9s cubic-bezier(.5,0,.8,1);}@keyframes jjScTrog{0%,100%{translate:0 0;}50%{translate:3vw -18px;}}' +
    '#jj-ach.t-retro .banner{display:block;--bwid:clamp(72px,9%,112px);top:calc(-1 * var(--sw) - 2px);image-rendering:pixelated;filter:drop-shadow(6px 6px 0 rgba(0,0,0,.35));}#jj-ach.t-retro .banner.l{right:calc(100% + 2px);}#jj-ach.t-retro .banner.r{left:calc(100% + 2px);}' +
    '#jj-ach.t-retro .theme::before,#jj-ach.t-retro .pill::before,#jj-ach.t-retro .x::before,#jj-ach.t-retro .st::before{border-radius:0;border:12px solid transparent;border-image:url(' + RETRO.pill + ') 16 fill / 12px / 0 round;image-rendering:pixelated;background:none;box-shadow:none;}#jj-ach.t-retro .x:hover{transform:none;}#jj-ach.t-retro .theme:hover::before,#jj-ach.t-retro .x:hover::before,#jj-ach.t-retro .st:hover::before{background:none;border-image-source:url(' + RETRO.pill + ');filter:brightness(1.18) drop-shadow(3px 3px 0 rgba(255,0,245,.8));}' +
    'html[data-jj-theme="retro"] .jj-tmenu{border-radius:0;border:12px solid transparent;border-image:url(' + RETRO.pill + ') 16 fill / 12px / 0 round;background:none;image-rendering:pixelated;box-shadow:8px 8px 0 rgba(0,0,0,.35);}html[data-jj-theme="retro"] .jj-tmenu .ti{border-radius:0;font-family:"Mario","Joes Journey Headline",sans-serif;font-size:14px;letter-spacing:1px;}html[data-jj-theme="retro"] .jj-tmenu .ti:hover{background:rgba(255,255,255,.12);}' +
    '#jj-ach.t-retro .tabs{gap:6px;padding:14px 14px 6px;}' +
    'html[data-jj-theme="medieval"] #jj-mixer .mx-mu{border-color:#3a2a12;background:rgba(58,42,18,.08);color:#3a2a12;}' +
    'html[data-jj-theme="alien"] #jj-mixer .mx-mu{border-color:#4fe3ff;box-shadow:0 0 8px rgba(79,227,255,.35);}' +
    'html[data-jj-theme="retro"] #jj-mixer .mx-mu{border-radius:0;border:2px solid #FFD400;background:#0b1e5a;box-shadow:3px 3px 0 rgba(0,0,0,.35);}' +
    'html[data-jj-theme="mixed"] #jj-mixer .mx-mu{box-shadow:0 0 0 3px #6d6d6d;outline:2px dashed #a8a8a8;outline-offset:2px;}' +
    'html[data-jj-theme] #jj-mixer .mx-mu.off{background:#ff5fc8;color:#fff;}' +
    /* the sound mixer (site-footer.js) wears the theme once it has grown out of the moon */
    'html[data-jj-theme="medieval"] #jj-mixer.shown{background:#f3e2ba;border:2px solid #3a2a12;box-shadow:0 0 0 3px #c9a85c,0 18px 40px rgba(0,0,0,.4);color:#3a2a12;-webkit-backdrop-filter:none;backdrop-filter:none;}' +
    'html[data-jj-theme="medieval"] #jj-mixer input[type=range]::-webkit-slider-runnable-track{background:linear-gradient(90deg,#8a5a1c,#c9a85c) 0 0/var(--v) 100% no-repeat,rgba(58,42,18,.18);box-shadow:none;}' +
    'html[data-jj-theme="medieval"] #jj-mixer input[type=range]::-webkit-slider-thumb{background:radial-gradient(circle at 35% 30%,#ffe9a8,#c9a85c 60%,#8a6a2a);box-shadow:0 0 0 2px #3a2a12;}' +
    'html[data-jj-theme="alien"] #jj-mixer.shown{border:2.5px solid transparent;background:linear-gradient(160deg,rgba(14,22,74,.96),rgba(28,24,88,.96)) padding-box,linear-gradient(135deg,#4fe3ff,#5aa8ff 35%,#8a5cff 70%,#b04cff) border-box;box-shadow:0 0 26px rgba(79,227,255,.3),0 18px 40px rgba(0,0,0,.4);}' +
    'html[data-jj-theme="alien"] #jj-mixer input[type=range]::-webkit-slider-runnable-track{background:linear-gradient(90deg,#4fe3ff,#8a5cff 60%,#b04cff) 0 0/var(--v) 100% no-repeat,rgba(120,220,255,.16);box-shadow:0 0 12px rgba(79,227,255,.3);}' +
    'html[data-jj-theme="alien"] #jj-mixer input[type=range]::-webkit-slider-thumb{background:radial-gradient(circle at 35% 30%,#fff,#9befff 55%,#4fe3ff);box-shadow:0 0 14px rgba(79,227,255,.9);}' +
    'html[data-jj-theme="retro"] #jj-mixer.shown{border-radius:0;border:12px solid transparent;border-image:url(' + RETRO.pill + ') 16 fill / 12px / 0 round;background:none;image-rendering:pixelated;box-shadow:8px 8px 0 rgba(0,0,0,.35);-webkit-backdrop-filter:none;backdrop-filter:none;font-family:"Mario","Joes Journey Headline",sans-serif;}' +
    'html[data-jj-theme="retro"] #jj-mixer.shown .mx-in{width:min(276px,calc(100vw - 72px));height:294px;padding:12px 12px 0;}' +
    'html[data-jj-theme="retro"] #jj-mixer .mx-lab{letter-spacing:1px;}' +
    'html[data-jj-theme="retro"] #jj-mixer input[type=range]::-webkit-slider-runnable-track{height:8px;border-radius:0;background:linear-gradient(#FFD400,#FFD400) 0 0/var(--v) 100% no-repeat,#0b1e5a;box-shadow:0 0 0 2px #000;}' +
    'html[data-jj-theme="retro"] #jj-mixer input[type=range]::-webkit-slider-thumb{width:18px;height:18px;margin-top:-5px;border-radius:0;background:#fff;box-shadow:3px 3px 0 rgba(0,0,0,.45);}' +
    'html[data-jj-theme="mixed"] #jj-mixer.shown{background:linear-gradient(160deg,#0e1a33,#070f1d);border:2px solid #6d6d6d;box-shadow:0 0 0 5px #6d6d6d,0 18px 40px rgba(0,0,0,.45);outline:3px dashed #a8a8a8;outline-offset:3px;}' +
    'html[data-jj-theme="mixed"] #jj-mixer input[type=range]::-webkit-slider-runnable-track{background:linear-gradient(90deg,#8d8d8d,#e0e0e0) 0 0/var(--v) 100% no-repeat,rgba(255,255,255,.12);box-shadow:none;}' +
    'html[data-jj-theme="mixed"] #jj-mixer input[type=range]::-webkit-slider-thumb{background:radial-gradient(circle at 35% 30%,#f2f2f2,#a8a8a8 60%,#6d6d6d);box-shadow:0 0 0 2px #6d6d6d;}' +
    '#jj-ach.t-retro .tab{border:16px solid transparent;border-image:url(' + RETRO.tab + ') 16 fill / 16px / 0 round;image-rendering:pixelated;border-radius:0;background:none;color:#fff;height:22px;box-sizing:content-box;padding:0 6px;font-size:14px;box-shadow:none;}#jj-ach.t-retro .tab .bb{display:none;}' +
    '#jj-ach.t-retro .tab.on{border-image-source:url(' + RETRO.cardW + ');color:#0b1e5a;}#jj-ach.t-retro .tab.on::before{content:"▶";color:#e0322b;font-size:10px;margin-right:2px;}#jj-ach.t-retro .tab:hover,#jj-ach.t-retro .tab.on:hover{box-shadow:5px 5px 0 #FF00F5;}' +
    '#jj-ach.t-retro .list{scrollbar-color:#eeeade #0b1e5a;}#jj-ach.t-retro .list::-webkit-scrollbar-track{background:#0b1e5a;border-radius:0;}#jj-ach.t-retro .list::-webkit-scrollbar-thumb{background:#eeeade;border-radius:0;border-color:#0b1e5a;}#jj-ach.t-retro .more{color:#fff;text-shadow:2px 2px 0 #000;}#jj-ach.t-retro .more:hover{color:#FFD400;filter:drop-shadow(2px 2px 0 #FF00F5);}#jj-ach.t-retro .more svg path{stroke:currentColor;}' +
    '#jj-ach.t-retro .row{background:none;border:20px solid transparent;border-image:url(' + RETRO.cardW + ') 20 fill / 20px / 0 round;image-rendering:pixelated;border-radius:0;box-shadow:8px 8px 0 rgba(0,0,0,.35);color:#0b1e5a;padding:4px 6px;}#jj-ach.t-retro .row .ds{color:#3b4a7a;}#jj-ach.t-retro .row .nm{font-size:16px;font-weight:400;}' +
    '#jj-ach.t-retro .row::before,#jj-ach.t-retro .row::after{display:none;}#jj-ach.t-retro .row .wmw{inset:-16px;}' +
    '#jj-ach.t-retro .row .ico{border-radius:0;border:16px solid transparent;border-image:url(' + RETRO.box + ') 16 fill / 16px / 0 round;image-rendering:pixelated;background:none;box-shadow:none;}#jj-ach.t-retro .row .ico img{width:100%;height:100%;}#jj-ach.t-retro .row .ico img,#jj-ach.t-retro .row.lock .ico img{filter:grayscale(1) brightness(2.4);opacity:1;image-rendering:pixelated;}#jj-ach.t-retro .row.done .ico img{filter:none;}' +
    '#jj-ach.t-retro .row .seg{height:14px;border-radius:0;background:repeating-linear-gradient(90deg,#c9cdd6 0 10px,#b3b8c4 10px 12px);border:2px solid #0b1e5a;box-sizing:border-box;}#jj-ach.t-retro .row .seg i{border-radius:0;background:repeating-linear-gradient(90deg,#FF00F5 0 10px,#d600cc 10px 12px);box-shadow:none;}' +
    '#jj-ach.t-retro .row .cnt{font-size:13px;}#jj-ach.t-retro .row .rw{font-size:14px;}#jj-ach.t-retro .row .wm{opacity:.16;filter:grayscale(1) contrast(1.4);image-rendering:pixelated;}' +
    '#jj-ach.t-retro .row.done{border-image-source:url(' + RETRO.cardY + ');}#jj-ach.t-retro .row .chk{border-radius:0;background:#ffd400;box-shadow:2px 2px 0 #0b1e5a;}#jj-ach.t-retro .row .newr{right:-18px;top:-40px;}' +
    /* retro CTA: keep the cream pixel silhouette; hover adds light and a magenta pixel shadow */
    '#jj-ach.t-retro .jj-sc-glass{border:21px solid transparent;border-image:url(' + RETRO.pillW + ') 28 fill / 21px / 0 round;image-rendering:pixelated;border-radius:0;background:none;color:#0b1e5a;box-shadow:none;-webkit-backdrop-filter:none;backdrop-filter:none;font-size:.95rem;padding:.3rem 1.3rem;transition:filter .15s ease,transform .45s cubic-bezier(.22,1,.36,1),opacity .3s ease;}#jj-ach.t-retro .jj-sc-glass:hover{background:none;box-shadow:none;border-image-source:url(' + RETRO.pillW + ');filter:brightness(1.12) drop-shadow(4px 4px 0 #FF00F5);}#jj-ach.t-retro .jj-sc-glass .fill{display:none;}#jj-ach.t-retro .jj-sc-glass svg{display:none;}#jj-ach.t-retro .jj-sc-glass > span::before{content:"◀";color:#e0322b;font-size:13px;margin-right:14px;}#jj-ach.t-retro .jj-sc-glass:active{filter:brightness(.9) drop-shadow(2px 2px 0 #FF00F5);}' +
    /* ================= first-time explainer ================= */
    '#jj-first{position:fixed;inset:0;z-index:10000;background:rgba(0,0,0,.6);backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px);display:flex;align-items:center;justify-content:center;opacity:0;pointer-events:none;transition:opacity .35s ease;font-family:' + FONT + ';}' +
    '#jj-first.on{opacity:1;pointer-events:auto;}' +
    '#jj-first:not(.on) *{animation-play-state:paused!important;}' +   /* k77: built ahead and kept: nothing in it ticks until it is shown */
    '#jj-first .card{position:relative;width:min(560px,90vw);--sw:32px;padding:10px 26px 22px 30px;text-align:center;transform:translateY(16px) scale(.96);transition:transform .5s cubic-bezier(.22,1,.36,1);color:#3a2a12;}' +
    '#jj-first.on .card{transform:none;}' +
    '#jj-first .big{width:96px;height:96px;object-fit:contain;margin:-70px auto 4px;display:block;filter:drop-shadow(0 8px 16px rgba(0,0,0,.35));animation:jjScBob 2.4s ease-in-out infinite;}@keyframes jjScBob{0%,100%{translate:0 0;}50%{translate:0 -6px;}}' +
    '#jj-first h3{margin:0 0 8px;font-size:clamp(22px,2.4vw,30px);}#jj-first p{margin:0 0 20px;font-size:15px;line-height:1.4;color:#5a4526;}' +
    '#jj-first .btns{display:flex;gap:12px;justify-content:center;flex-wrap:wrap;}' +
    '.jj-sc-btn{--bw:12px;position:relative;background:none;cursor:pointer;color:#fff;font-family:' + FONT + ';font-weight:700;font-size:14px;letter-spacing:.05em;padding:4px 18px;min-height:44px;text-shadow:0 1px 2px rgba(0,0,0,.6);transition:transform .15s ease,filter .15s ease;}' +
    '.jj-sc-btn .bb{position:absolute;inset:calc(-1 * var(--bw) - 1px);border:14px solid transparent;border-image:url(' + IMG.blockBlue + ') 100 fill / 14px / 0 round;opacity:0;transition:opacity .25s ease;pointer-events:none;}.jj-sc-btn span{position:relative;}' +
    '.jj-sc-btn:hover .bb{opacity:1;}.jj-sc-btn:hover{transform:translateY(-1px);}.jj-sc-btn:active{transform:translateY(3px);filter:brightness(.92);}' +
    '#jj-first .fx{position:absolute;top:-14px;right:-14px;width:44px;height:44px;border-radius:50%;border:1px solid rgba(255,255,255,.8);background:rgba(0,0,0,.82);cursor:pointer;padding:0;display:flex;align-items:center;justify-content:center;z-index:3;transition:transform .25s ease;}#jj-first .fx svg{width:14px;height:14px;}#jj-first .fx:hover{transform:rotate(90deg);}' +
    /* ================= every other modal dresses to the theme: the first-time card (#jj-first) and the story's overlays (.jjst-ov) ================= */
    '#jj-first .card{border:32px solid transparent;}' +
    '#jj-first.t-classic .card,#jj-first.t-alien .card,#jj-first.t-mixed .card{color:#fff;}#jj-first.t-classic .card p,#jj-first.t-alien .card p,#jj-first.t-mixed .card p{color:#c9cfe6;}' +
    '#jj-first.t-classic .card{border-image:none;border-radius:26px;border:1.5px solid rgba(255,255,255,.5);padding:40px 40px 28px;background:rgba(0,0,0,.26);-webkit-backdrop-filter:blur(26px);backdrop-filter:blur(26px);-webkit-backdrop-filter:blur(22px);backdrop-filter:blur(22px);box-shadow:0 0 60px rgba(90,120,255,.28);}' +
    '#jj-first.t-alien .card{border-image:none;border-radius:22px;border-width:2.5px;padding:40px 40px 28px;background:url(' + SKY.star + ') 8% 20% / 12px no-repeat,url(' + SKY.star + ') 90% 70% / 10px no-repeat,linear-gradient(160deg,rgba(14,22,74,.96),rgba(28,24,88,.96)) padding-box,linear-gradient(135deg,#4fe3ff,#5aa8ff 35%,#8a5cff 70%,#b04cff) border-box;box-shadow:0 0 44px rgba(79,227,255,.3);}' +
    '#jj-first.t-mixed .card{border-image:url(' + IMG.frame + ') 96 / 32px / 0 round;background:linear-gradient(160deg,#0e1a33,#070f1d);}' +
    '#jj-first.t-medieval .card{border-image:url(' + IMG.frame + ') 96 fill / 32px / 0 round;color:#3a2a12;padding:10px 26px 22px 30px;}#jj-first.t-medieval .card p{color:#5a4526;}' +
    '#jj-first.t-retro .card{border-image:url(' + RETRO.panel + ') 40 fill / 32px / 0 round;border-width:32px;image-rendering:pixelated;color:#fff;padding:30px 30px 26px;}#jj-first.t-retro h3{font-family:"Mario","Joes Journey Headline",sans-serif;font-weight:400;letter-spacing:1px;text-shadow:3px 3px 0 #000;}#jj-first.t-retro p{color:#dfe6ff;}' +
    '#jj-first.t-classic .jj-sc-btn,#jj-first.t-alien .jj-sc-btn,#jj-first.t-mixed .jj-sc-btn{border-image:none;border:2px solid rgba(255,255,255,.5);border-radius:8px;background:rgba(0,0,0,.4);}#jj-first.t-classic .jj-sc-btn .bb,#jj-first.t-alien .jj-sc-btn .bb,#jj-first.t-mixed .jj-sc-btn .bb{display:none;}#jj-first.t-classic .jj-sc-btn:hover,#jj-first.t-mixed .jj-sc-btn:hover{background:rgba(0,0,0,.92);}#jj-first.t-alien .jj-sc-btn{border-color:#4fe3ff;box-shadow:0 0 14px rgba(79,227,255,.3);}#jj-first.t-alien .jj-sc-btn:hover{background:rgba(79,227,255,.18);}' +
    '#jj-first.t-retro .jj-sc-btn{border:12px solid transparent;border-image:url(' + RETRO.pill + ') 16 fill / 12px / 0 round;image-rendering:pixelated;background:none;font-family:"Mario","Joes Journey Headline",sans-serif;font-size:12px;min-height:0;padding:4px 10px;}#jj-first.t-retro .jj-sc-btn .bb{display:none;}#jj-first.t-retro .jj-sc-btn:hover{border-image-source:url(' + RETRO.pill + ');transform:none;filter:brightness(1.18) drop-shadow(3px 3px 0 #FF00F5);}' +
    /* the story's skip / sound asks */
    'html[data-jj-theme] .jjst-ov .card{padding:34px 40px 30px!important;max-width:720px!important;border-radius:26px;}' +
    'html[data-jj-theme="classic"] .jjst-ov .card{border:1.5px solid rgba(255,255,255,.5);border-radius:26px;background:rgba(0,0,0,.26);-webkit-backdrop-filter:blur(26px);backdrop-filter:blur(26px);box-shadow:0 0 60px rgba(0,0,0,.5);}' +
    'html[data-jj-theme="alien"] .jjst-ov .card{border:2.5px solid transparent;border-radius:22px;background:linear-gradient(160deg,rgba(14,22,74,.96),rgba(28,24,88,.96)) padding-box,linear-gradient(135deg,#4fe3ff,#5aa8ff 35%,#8a5cff 70%,#b04cff) border-box;box-shadow:0 0 44px rgba(79,227,255,.3);}' +
    'html[data-jj-theme="alien"] .jjst-ov .jjst-glass{border-color:#4fe3ff!important;border-width:2px!important;box-shadow:0 0 14px rgba(79,227,255,.3);}' +
    'html[data-jj-theme="medieval"] .jjst-ov .card{border:32px solid transparent;border-image:url(' + IMG.frame + ') 96 fill / 32px / 0 round;border-radius:0;color:#3a2a12!important;}html[data-jj-theme="medieval"] .jjst-ov .card .q,html[data-jj-theme="medieval"] .jjst-ov .card .sub{color:#3a2a12!important;}' +
    'html[data-jj-theme="medieval"] .jjst-ov .jjst-glass{border-width:14px!important;border-style:solid!important;border-color:transparent!important;border-image:url(' + IMG.blockBlue + ') 100 fill / 14px / 0 round!important;border-radius:0!important;background:none!important;-webkit-backdrop-filter:none!important;backdrop-filter:none!important;font-weight:700;text-shadow:0 1px 2px rgba(0,0,0,.5);}html[data-jj-theme="medieval"] .jjst-ov .jjst-glass .jj-cta-fill{display:none;}' +
    'html[data-jj-theme="mixed"] .jjst-ov .card{border:32px solid transparent;border-image:url(' + IMG.frame + ') 96 / 32px / 0 round;border-radius:0;background:linear-gradient(160deg,#0e1a33,#070f1d);}' +
    'html[data-jj-theme="retro"] .jjst-ov .card{border:32px solid transparent;border-image:url(' + RETRO.panel + ') 40 fill / 32px / 0 round;border-radius:0;image-rendering:pixelated;}html[data-jj-theme="retro"] .jjst-ov .q{font-family:"Mario","Joes Journey Headline",sans-serif!important;font-weight:400!important;letter-spacing:1px;text-shadow:3px 3px 0 #000;}' +
    'html[data-jj-theme="retro"] .jjst-ov .jjst-glass{border-width:16px!important;border-style:solid!important;border-color:transparent!important;border-image:url(' + RETRO.pillW + ') 28 fill / 16px / 0 round!important;image-rendering:pixelated;border-radius:0!important;background:none!important;-webkit-backdrop-filter:none!important;backdrop-filter:none!important;color:#0b1e5a!important;font-family:"Mario","Joes Journey Headline",sans-serif!important;font-size:.85rem!important;padding:.3rem 1rem!important;}html[data-jj-theme="retro"] .jjst-ov .jjst-glass *{color:#0b1e5a!important;}html[data-jj-theme="retro"] .jjst-ov .jjst-glass:hover{border-image-source:url(' + RETRO.pillW + ')!important;filter:brightness(1.12) drop-shadow(4px 4px 0 #FF00F5);}html[data-jj-theme="retro"] .jjst-ov .jjst-glass .jj-cta-fill{display:none;}' +
    /* pages hide their hover/click targets behind an open modal */
    '.jj-fk{display:inline-block;transition:color .15s ease;}.jj-fk.a{font-family:var(--jj-alien-font,monospace);color:#fff;}.jj-fk.b{font-family:var(--jj-alien-font,monospace);color:#FF00F5;}' +
    /* store: the same chrome, the list swapped for a placeholder */
    '#jj-ach .st{width:auto;cursor:pointer;padding:0 12px 0 12px;gap:7px;justify-content:center;flex:0 0 auto;}#jj-ach .st .chev{width:12px;height:7px;flex:0 0 auto;transition:transform .2s ease;}#jj-ach .st.open .chev{transform:rotate(180deg);}#jj-ach .jj-tmenu.stp{top:57px;left:auto;right:0;min-width:220px;}#jj-ach .st svg{width:24px;height:23px;display:block;}#jj-ach .store svg.big{width:92px;height:88px;}#jj-ach .st:hover::before{background:#000;}' +
    '#jj-ach .st .md{display:none;}#jj-ach.store .st .bk{display:none;}#jj-ach.store .st .md{display:block;}#jj-ach.store .st .chev{display:none;}' +
    '#jj-ach.t-medieval .st{color:#3a2a12;}#jj-ach.t-medieval .st::before{background:rgba(255,248,230,.28);border:2px solid #3a2a12;}#jj-ach.t-medieval .st:hover::before{background:rgba(255,248,230,.6);}#jj-ach.t-alien .st::before{background:rgba(16,22,80,.92);border:1.5px solid rgba(120,220,255,.85);box-shadow:0 0 12px rgba(79,227,255,.25);}' +
    '#jj-ach .store{display:none;position:relative;z-index:1;flex:1 1 auto;min-height:0;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:10px 40px 30px;gap:8px;}#jj-ach.store .store{display:flex;}#jj-ach.store .tabs.atabs{display:none;}#jj-ach:not(.store) .tabs.stabs{display:none;}#jj-ach.store.noreg .lw,#jj-ach.store.noreg .tabs.stabs{display:none;}#jj-ach.store:not(.noreg) .store{display:none;}' +
    '#jj-ach .store .big{width:92px;height:88px;opacity:.9;animation:jjScBob 2.4s ease-in-out infinite;}#jj-ach .store h3{margin:8px 0 0;font-size:clamp(22px,2.4vw,30px);font-weight:700;}#jj-ach .store p{margin:0;font-size:15px;line-height:1.45;max-width:440px;opacity:.85;}#jj-ach .store .soon{margin-top:10px;font-size:12px;letter-spacing:.14em;text-transform:none;opacity:.7;}' +
    /* one geometry for every skin: themes may repaint it, never move it */
    '#jj-ach .card{width:min(840px,60vw);min-width:min(94vw,560px);}' +
    /* RULE: the panel never rises into the nav. The overlay is padded below the nav (plus room for the decorations on the frame) and the card shrinks to fit */
    '#jj-ach{padding:78px 0 12px;box-sizing:border-box;}#jj-ach .card{height:min(800px,78vh);max-height:calc(100vh - 78px - 12px - 78px);}' +   // clear of the nav band, but back up the screen
    '#jj-ach .tabs,#jj-ach.t-classic .tabs,#jj-ach.t-retro .tabs{height:78px;padding:8px 14px;margin:0 14px;gap:6px;border-bottom:1px solid rgba(255,255,255,.12);}' +
    '#jj-ach .list{padding:14px 10px 22px 14px;gap:12px;}' +
    '#jj-ach .row,#jj-ach.t-retro .row{height:auto;min-height:138px;padding:16px 18px;grid-template-columns:72px minmax(0,1fr);column-gap:18px;box-sizing:border-box;}' +
    '#jj-ach .row .ico,#jj-ach.t-retro .row .ico{width:72px;height:72px;box-sizing:border-box;}' +
    '#jj-ach.t-medieval .row.done,#jj-ach.t-mixed .row.done{border-width:1.5px;border-style:solid;border-image:none;border-radius:16px;padding:16px 18px;}' +
    '#jj-ach.t-medieval .row.done,#jj-ach.t-mixed .row.done{margin:14px 18px 20px;}#jj-ach.t-medieval .row.done .rbg,#jj-ach.t-mixed .row.done .rbg{display:block;inset:-15px;border:20px solid transparent;border-image:url(' + IMG.frame + ') 96 / 20px / 0 round;border-radius:0;box-sizing:border-box;}' +
    '#jj-ach.t-mixed .row.done .rbg{background:#f3e2ba;}' +
    '#jj-first .btns{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));width:min(100%,460px);margin-inline:auto;}#jj-first .btns .jj-sc-btn{width:100%;}' +
    'html[data-jj-theme] .jjst-ov .row{display:flex!important;flex-wrap:wrap;justify-content:center;gap:14px;width:min(100%,620px);margin-inline:auto;}html[data-jj-theme] .jjst-ov .row .jjst-glass{width:auto;min-width:0;padding:.85rem 1.5rem!important;font-size:1rem!important;}' +   // the prompt buttons hug their labels
    'html[data-jj-theme] .jjst-ov .row .jjst-glass{flex:1 1 0!important;min-width:0!important;width:auto!important;box-sizing:border-box;}html[data-jj-theme] .jjst-ov .row .jjst-glass.secondary,html[data-jj-theme] #jj-first .btns .jj-sc-btn.on{filter:brightness(.74) saturate(.7);opacity:.92;}html[data-jj-theme] .jjst-ov .row .jjst-glass.secondary:hover,html[data-jj-theme] #jj-first .btns .jj-sc-btn.on:hover{filter:brightness(.95) saturate(.9);opacity:1;}html[data-jj-theme] .jjst-ov .row .jjst-glass:not(.secondary),html[data-jj-theme] #jj-first .btns .jj-sc-btn.go{box-shadow:0 0 0 0 transparent,0 0 22px rgba(255,255,255,.22);}html[data-jj-theme="medieval"] .jjst-ov .row .jjst-glass:not(.secondary),html[data-jj-theme="mixed"] .jjst-ov .row .jjst-glass:not(.secondary),html[data-jj-theme="medieval"] #jj-first .btns .jj-sc-btn.go,html[data-jj-theme="mixed"] #jj-first .btns .jj-sc-btn.go{box-shadow:0 0 22px rgba(255,197,49,.35);}html[data-jj-theme="retro"] .jjst-ov .row .jjst-glass:not(.secondary),html[data-jj-theme="retro"] #jj-first .btns .jj-sc-btn.go{box-shadow:6px 6px 0 #FF00F5;}@media(max-width:760px){html[data-jj-theme] .jjst-ov .row .jjst-glass{flex:1 1 100%!important;}}@media(max-width:620px){#jj-ach .card{width:94vw;}#jj-first .btns,html[data-jj-theme] .jjst-ov .row{grid-template-columns:1fr;}#jj-ach .row,#jj-ach.t-retro .row{padding-right:54px;}#jj-ach .row .chk{right:12px;}}' +

    'html[data-jj-theme="classic"] .audio-container-controller{border:1px solid rgba(255,255,255,.5)!important;background:rgba(0,0,0,.4)!important;-webkit-backdrop-filter:blur(20px);backdrop-filter:blur(20px);}' +   // the sound bar joins the classic rule
    /* Special: the stone ring from Back to Exploring on every button */
    'html[data-jj-theme="mixed"] #jj-sc-hud .jn::before,html[data-jj-theme="mixed"] #jjst-hint::before,html[data-jj-theme="mixed"] #jjst-ctl .jb::before,html[data-jj-theme="mixed"] #jjms-next::before,html[data-jj-theme="mixed"] .next-section-button::before,html[data-jj-theme="mixed"] .jjch-back::before,#jj-ach.t-mixed .pill::before,#jj-ach.t-mixed .theme::before,#jj-ach.t-mixed .x::before,#jj-ach.t-mixed .st::before{border-radius:999px!important;border:4px dashed #a8a8a8!important;border-image:none!important;background:linear-gradient(160deg,#0e1a33,#070f1d)!important;box-shadow:inset 0 0 0 2px #6d6d6d,0 0 0 2px #6d6d6d,0 0 16px rgba(255,197,49,.14)!important;backdrop-filter:none!important;}' +
    'html[data-jj-theme="mixed"] #jj-sc-hud .jn,#jj-ach.t-mixed .pill,#jj-ach.t-mixed .theme,#jj-ach.t-mixed .x,#jj-ach.t-mixed .st{color:#ffe9b0;text-shadow:0 0 10px rgba(255,197,49,.5);}html[data-jj-theme="mixed"] #jj-sc-hud .jn:hover::before,html[data-jj-theme="mixed"] #jjst-hint:hover::before,html[data-jj-theme="mixed"] #jjst-ctl .jb:hover::before,html[data-jj-theme="mixed"] #jjms-next:hover::before,html[data-jj-theme="mixed"] .next-section-button:hover::before,html[data-jj-theme="mixed"] .jjch-back:hover::before,#jj-ach.t-mixed .theme:hover::before,#jj-ach.t-mixed .x:hover::before,#jj-ach.t-mixed .st:hover::before{background:linear-gradient(160deg,#16264a,#0a1428)!important;box-shadow:inset 0 0 0 2px #ffc531,0 0 0 2px #ffc531,0 0 24px rgba(255,197,49,.5)!important;}' +
    '#jj-ach.t-mixed .jjco-btn,#jj-first.t-mixed .jj-sc-btn,html[data-jj-theme="mixed"] .jjst-ov .jjst-glass{border:4px dashed #a8a8a8!important;border-image:none!important;border-radius:999px!important;background:linear-gradient(160deg,#0e1a33,#070f1d)!important;box-shadow:inset 0 0 0 2px #6d6d6d,0 0 0 2px #6d6d6d;color:#ffe9b0!important;text-shadow:0 0 10px rgba(255,197,49,.5);}#jj-ach.t-mixed .jjco-btn:hover,#jj-first.t-mixed .jj-sc-btn:hover,html[data-jj-theme="mixed"] .jjst-ov .jjst-glass:hover{background:linear-gradient(160deg,#16264a,#0a1428)!important;box-shadow:inset 0 0 0 2px #ffc531,0 0 0 2px #ffc531,0 0 24px rgba(255,197,49,.5);}#jj-ach.t-mixed .jjco-btn.buy{background:linear-gradient(160deg,#3a0c3a,#1a0620)!important;}' +
    '.jj-sc-conf{position:fixed;top:-20px;z-index:2147483300;pointer-events:none;animation:jjScConf linear forwards;}@keyframes jjScConf{0%{transform:translateY(0) rotate(0deg);opacity:1;}100%{transform:translateY(110vh) rotate(720deg);opacity:.9;}}' +
    '#jj-first.secret .card{--sw:32px;}#jj-first.secret h3{font-size:clamp(28px,4vw,44px);}#jj-first.secret .big{width:min(60vw,260px);height:auto;}' +
    'body .jj-planets.jj-mo *{pointer-events:none!important;}';
  document.head.appendChild(css);

  /* ---- HUD ---- */
  var hud, nStar, nCoin, icStar, icCoin, mounted = false, navOpen = null;
  function closeNav() { if (!navOpen) return; navOpen.classList.remove('on'); hud.querySelectorAll('.jn.open').forEach(function (b) { b.classList.remove('open'); }); navOpen = null; }
  function menuKey(e) { if ((e.key === 'Enter' || e.key === ' ') && e.target && e.target.classList.contains('ti')) { e.preventDefault(); e.target.click(); } }
  function mount() {
    if (mounted || !document.body) return; mounted = true;
    hud = document.createElement('div'); hud.id = 'jj-sc-hud';
    hud.innerHTML = '<button type="button" class="jn jn-th" data-cursor="hover"><i class="dot tdot"></i><span>Themes</span><svg class="chev" viewBox="0 0 12 7" fill="none"><path d="M1 1l5 5 5-5" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></button><div class="jj-tmenu th"></div>' +
      '<button type="button" class="jn jn-st" aria-label="Store" data-cursor="hover"><svg class="bk" viewBox="167 15 20 19" fill="currentColor"><path d="M170.024 33.5C169.474 33.5 169.003 33.3042 168.611 32.9125C168.219 32.5208 168.024 32.05 168.024 31.5V23.55C167.64 23.2 167.344 22.75 167.136 22.2C166.928 21.65 166.924 21.05 167.124 20.4L168.174 17C168.307 16.5667 168.544 16.2083 168.886 15.925C169.228 15.6417 169.624 15.5 170.074 15.5H183.974C184.424 15.5 184.815 15.6375 185.149 15.9125C185.482 16.1875 185.724 16.55 185.874 17L186.924 20.4C187.124 21.05 187.119 21.6417 186.911 22.175C186.703 22.7083 186.407 23.1667 186.024 23.55V31.5C186.024 32.05 185.828 32.5208 185.436 32.9125C185.044 33.3042 184.574 33.5 184.024 33.5H170.024ZM179.224 22.5C179.674 22.5 180.015 22.3458 180.249 22.0375C180.482 21.7292 180.574 21.3833 180.524 21L179.974 17.5H178.024V21.2C178.024 21.55 178.14 21.8542 178.374 22.1125C178.607 22.3708 178.89 22.5 179.224 22.5ZM174.724 22.5C175.107 22.5 175.419 22.3708 175.661 22.1125C175.903 21.8542 176.024 21.55 176.024 21.2V17.5H174.074L173.524 21C173.457 21.4 173.544 21.75 173.786 22.05C174.028 22.35 174.34 22.5 174.724 22.5ZM170.274 22.5C170.574 22.5 170.836 22.3917 171.061 22.175C171.286 21.9583 171.424 21.6833 171.474 21.35L172.024 17.5H170.074L169.074 20.85C168.974 21.1833 169.028 21.5417 169.236 21.925C169.444 22.3083 169.79 22.5 170.274 22.5ZM183.774 22.5C184.257 22.5 184.607 22.3083 184.824 21.925C185.04 21.5417 185.09 21.1833 184.974 20.85L183.924 17.5H182.024L182.574 21.35C182.624 21.6833 182.761 21.9583 182.986 22.175C183.211 22.3917 183.474 22.5 183.774 22.5ZM170.024 31.5H184.024V24.45C183.94 24.4833 183.886 24.5 183.861 24.5H183.774C183.324 24.5 182.928 24.425 182.586 24.275C182.244 24.125 181.907 23.8833 181.574 23.55C181.274 23.85 180.932 24.0833 180.549 24.25C180.165 24.4167 179.757 24.5 179.324 24.5C178.874 24.5 178.453 24.4167 178.061 24.25C177.669 24.0833 177.324 23.85 177.024 23.55C176.74 23.85 176.411 24.0833 176.036 24.25C175.661 24.4167 175.257 24.5 174.824 24.5C174.34 24.5 173.903 24.4167 173.511 24.25C173.119 24.0833 172.774 23.85 172.474 23.55C172.124 23.9 171.778 24.1458 171.436 24.2875C171.094 24.4292 170.707 24.5 170.274 24.5H170.161C170.119 24.5 170.074 24.4833 170.024 24.45V31.5Z"/></svg><svg class="chev" viewBox="0 0 12 7" fill="none"><path d="M1 1l5 5 5-5" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></button><div class="jj-tmenu stm right"></div>' +
      '<button type="button" class="jn jn-sc" aria-label="Score" data-cursor="hover"><span class="n" id="jj-sc-stars">0</span><img class="ic star" data-ico="star" src="' + ico('star') + '" alt=""><span class="n" id="jj-sc-coins">0</span><img class="ic coin" data-ico="coin" src="' + ico('coin') + '" alt=""><svg class="chev" viewBox="0 0 12 7" fill="none"><path d="M1 1l5 5 5-5" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg><i class="dot"></i></button><div class="jj-tmenu sc right"></div>';
    var storePeek = document.createElement('img'); storePeek.className = 'store-peek'; storePeek.src = GB + 'ach-alien-catch.webp'; storePeek.alt = ''; storePeek.setAttribute('aria-hidden', 'true'); storePeek.addEventListener('error', function () { storePeek.hidden = true; }); hud.querySelector('.jn-st').prepend(storePeek);
    var ml = document.querySelector('.menu-links'), mc = ml && ml.querySelector('.menu-container');
    if (ml && mc) { hud.classList.add('innav'); if (getComputedStyle(ml).display.indexOf('flex') < 0) { ml.style.display = 'flex'; ml.style.alignItems = 'center'; } ml.insertBefore(hud, mc); }
    else document.body.appendChild(hud);
    nStar = hud.querySelector('#jj-sc-stars'); nCoin = hud.querySelector('#jj-sc-coins'); icStar = hud.querySelector('.ic.star'); icCoin = hud.querySelector('.ic.coin');
    nStar.textContent = stars(); nCoin.textContent = coins(); hud.classList.toggle('has-new', unseen() > 0);
    var thB = hud.querySelector('.jn-th'); thB.classList.toggle('tnew', !!S.thNew); var thM = hud.querySelector('.jj-tmenu.th'), scB = hud.querySelector('.jn-sc'), scM = hud.querySelector('.jj-tmenu.sc');
    thB.addEventListener('mouseenter', function () { if (S.theme === 'alien') flick(thB.querySelector('span')); });
    thB.addEventListener('click', function (e) { e.stopPropagation(); if (S.thNew) { S.thNew = false; save(); thB.classList.remove('tnew'); } var wait = 0; setTimeout(function () { if (navOpen === thM) closeNav(); else { closeNav(); thM.innerHTML = menuHTML(); bindMenu(thM, closeNav, true); thM.classList.add('on'); thB.classList.add('open'); navOpen = thM; } }, wait); });   // from inside the main menu: the menu goes first, then the dropdown
    scB.addEventListener('click', function (e) { e.stopPropagation(); var wait = menuAway() ? 320 : 0; setTimeout(function () { if (navOpen === scM) closeNav(); else { closeNav(); var u = unseen();
      scM.innerHTML = '<div class="ti" role="button" tabindex="0" data-go="ach" data-cursor="hover"><img class="mi" data-ico="star" src="' + ico('star') + '" alt=""><span class="tx">Achievements' + (u ? '<span class="sub">' + u + ' new</span>' : '') + '</span></div><div class="ti" role="button" tabindex="0" data-go="store" data-cursor="hover"><svg class="bk" viewBox="167 15 20 19" fill="currentColor"><path d="M170.024 33.5C169.474 33.5 169.003 33.3042 168.611 32.9125C168.219 32.5208 168.024 32.05 168.024 31.5V23.55C167.64 23.2 167.344 22.75 167.136 22.2C166.928 21.65 166.924 21.05 167.124 20.4L168.174 17C168.307 16.5667 168.544 16.2083 168.886 15.925C169.228 15.6417 169.624 15.5 170.074 15.5H183.974C184.424 15.5 184.815 15.6375 185.149 15.9125C185.482 16.1875 185.724 16.55 185.874 17L186.924 20.4C187.124 21.05 187.119 21.6417 186.911 22.175C186.703 22.7083 186.407 23.1667 186.024 23.55V31.5C186.024 32.05 185.828 32.5208 185.436 32.9125C185.044 33.3042 184.574 33.5 184.024 33.5H170.024ZM179.224 22.5C179.674 22.5 180.015 22.3458 180.249 22.0375C180.482 21.7292 180.574 21.3833 180.524 21L179.974 17.5H178.024V21.2C178.024 21.55 178.14 21.8542 178.374 22.1125C178.607 22.3708 178.89 22.5 179.224 22.5ZM174.724 22.5C175.107 22.5 175.419 22.3708 175.661 22.1125C175.903 21.8542 176.024 21.55 176.024 21.2V17.5H174.074L173.524 21C173.457 21.4 173.544 21.75 173.786 22.05C174.028 22.35 174.34 22.5 174.724 22.5ZM170.274 22.5C170.574 22.5 170.836 22.3917 171.061 22.175C171.286 21.9583 171.424 21.6833 171.474 21.35L172.024 17.5H170.074L169.074 20.85C168.974 21.1833 169.028 21.5417 169.236 21.925C169.444 22.3083 169.79 22.5 170.274 22.5ZM183.774 22.5C184.257 22.5 184.607 22.3083 184.824 21.925C185.04 21.5417 185.09 21.1833 184.974 20.85L183.924 17.5H182.024L182.574 21.35C182.624 21.6833 182.761 21.9583 182.986 22.175C183.211 22.3917 183.474 22.5 183.774 22.5ZM170.024 31.5H184.024V24.45C183.94 24.4833 183.886 24.5 183.861 24.5H183.774C183.324 24.5 182.928 24.425 182.586 24.275C182.244 24.125 181.907 23.8833 181.574 23.55C181.274 23.85 180.932 24.0833 180.549 24.25C180.165 24.4167 179.757 24.5 179.324 24.5C178.874 24.5 178.453 24.4167 178.061 24.25C177.669 24.0833 177.324 23.85 177.024 23.55C176.74 23.85 176.411 24.0833 176.036 24.25C175.661 24.4167 175.257 24.5 174.824 24.5C174.34 24.5 173.903 24.4167 173.511 24.25C173.119 24.0833 172.774 23.85 172.474 23.55C172.124 23.9 171.778 24.1458 171.436 24.2875C171.094 24.4292 170.707 24.5 170.274 24.5H170.161C170.119 24.5 170.074 24.4833 170.024 24.45V31.5Z"/></svg><span class="tx">Store</span></div>';
      scM.querySelectorAll('.ti').forEach(function (it) { it.addEventListener('click', function (ev) { ev.stopPropagation(); closeNav(); openPanel(it.getAttribute('data-go') === 'store' ? 'store' : 'ach'); }); });
      scM.classList.add('on'); scB.classList.add('open'); navOpen = scM; } }, wait); });
    var hsB = hud.querySelector('.jn-st'), hsM = hud.querySelector('.jj-tmenu.stm'), hsT = 0;
    function hudStoreMenu() { clearTimeout(hsT); if (navOpen && navOpen !== hsM) closeNav();
      hsM.innerHTML = '<div class="ti" role="button" tabindex="0" data-go="comp" data-cursor="hover"><img class="mi" src="' + GB + 'co-alien-plain.webp" alt="" onerror="this.style.display=\'none\'"><span class="tx">Companion<span class="sub">Outfits &amp; friends</span></span></div><div class="ti" role="button" tabindex="0" data-go="store" data-cursor="hover"><svg class="bk mi" viewBox="167 15 20 19" fill="currentColor"><path d="M170.024 33.5C169.474 33.5 169.003 33.3042 168.611 32.9125C168.219 32.5208 168.024 32.05 168.024 31.5V23.55C167.64 23.2 167.344 22.75 167.136 22.2C166.928 21.65 166.924 21.05 167.124 20.4L168.174 17C168.307 16.5667 168.544 16.2083 168.886 15.925C169.228 15.6417 169.624 15.5 170.074 15.5H183.974C184.424 15.5 184.815 15.6375 185.149 15.9125C185.482 16.1875 185.724 16.55 185.874 17L186.924 20.4C187.124 21.05 187.119 21.6417 186.911 22.175C186.703 22.7083 186.407 23.1667 186.024 23.55V31.5C186.024 32.05 185.828 32.5208 185.436 32.9125C185.044 33.3042 184.574 33.5 184.024 33.5H170.024ZM179.224 22.5C179.674 22.5 180.015 22.3458 180.249 22.0375C180.482 21.7292 180.574 21.3833 180.524 21L179.974 17.5H178.024V21.2C178.024 21.55 178.14 21.8542 178.374 22.1125C178.607 22.3708 178.89 22.5 179.224 22.5ZM174.724 22.5C175.107 22.5 175.419 22.3708 175.661 22.1125C175.903 21.8542 176.024 21.55 176.024 21.2V17.5H174.074L173.524 21C173.457 21.4 173.544 21.75 173.786 22.05C174.028 22.35 174.34 22.5 174.724 22.5ZM170.274 22.5C170.574 22.5 170.836 22.3917 171.061 22.175C171.286 21.9583 171.424 21.6833 171.474 21.35L172.024 17.5H170.074L169.074 20.85C168.974 21.1833 169.028 21.5417 169.236 21.925C169.444 22.3083 169.79 22.5 170.274 22.5ZM183.774 22.5C184.257 22.5 184.607 22.3083 184.824 21.925C185.04 21.5417 185.09 21.1833 184.974 20.85L183.924 17.5H182.024L182.574 21.35C182.624 21.6833 182.761 21.9583 182.986 22.175C183.211 22.3917 183.474 22.5 183.774 22.5ZM170.024 31.5H184.024V24.45C183.94 24.4833 183.886 24.5 183.861 24.5H183.774C183.324 24.5 182.928 24.425 182.586 24.275C182.244 24.125 181.907 23.8833 181.574 23.55C181.274 23.85 180.932 24.0833 180.549 24.25C180.165 24.4167 179.757 24.5 179.324 24.5C178.874 24.5 178.453 24.4167 178.061 24.25C177.669 24.0833 177.324 23.85 177.024 23.55C176.74 23.85 176.411 24.0833 176.036 24.25C175.661 24.4167 175.257 24.5 174.824 24.5C174.34 24.5 173.903 24.4167 173.511 24.25C173.119 24.0833 172.774 23.85 172.474 23.55C172.124 23.9 171.778 24.1458 171.436 24.2875C171.094 24.4292 170.707 24.5 170.274 24.5H170.161C170.119 24.5 170.074 24.4833 170.024 24.45V31.5Z"/></svg><span class="tx">Store</span></div>';
      hsM.querySelectorAll('.ti').forEach(function (it) { it.addEventListener('click', function (ev) { ev.stopPropagation(); closeNav(); var go = it.getAttribute('data-go'); openPanel('store'); if (window.jjScore) setTimeout(function () { window.jjScore.setStoreTab('chars'); }, 60); }); });
      hsM.classList.add('on'); hsB.classList.add('open'); navOpen = hsM; }
    hsB.addEventListener('click', function (e) { e.stopPropagation(); var wait = menuAway() ? 320 : 0; setTimeout(function () { if (navOpen === hsM) closeNav(); else hudStoreMenu(); }, wait); });   // the same press-to-open as Themes and the score
    hud.querySelectorAll('.jn').forEach(function (b) { pinkPress(b); b.setAttribute('data-cursor', 'none'); });
    (function nsb() { document.querySelectorAll('.next-section-button').forEach(function (b) { b.setAttribute('data-cursor', 'none'); }); if (document.readyState !== 'complete') setTimeout(nsb, 800); })();   /* k88: the Next scene button too: a plain pointer, no big circle */   /* k88 (Joe: 'it shows a circle'): a plain pointer over the pills, like Click to begin, not the big hover bubble */
    document.addEventListener('click', function (e) { if (navOpen && !(e.target.closest && e.target.closest('#jj-sc-hud'))) closeNav(); }, true);
    hud.addEventListener('keydown', menuKey);
    place();
    setTimeout(checkMeta, 2500);                            // combination rows (Part Two, A Bit of Everything) catch up on parts earned before they existed
    /* the daily bonus: +10 coins on any visit on a later day than the first, once a day */
    var dn = new Date(), today = dn.getFullYear() + '-' + (dn.getMonth() + 1) + '-' + dn.getDate();
    if (!S.first) { S.first = today; save(); } else if (S.first !== today && S.daily !== today) { S.daily = today; save(); setTimeout(function () { credit(10, 'Daily bonus'); }, 4500); }
    /* the three case studies: reading each one is a part of Case Closed */
    var cs = (location.pathname.match(/^\/case-studies\/([a-z0-9-]+)/) || [])[1]; if (cs) setTimeout(function () { award('casestudies', { part: cs }); }, 1800);
    /* show with the nav on pages that hold it back (jj-nav-in gate), otherwise after a beat */
    var shown = false; function show() { if (shown) return; shown = true; place(); hud.classList.add('on'); setTimeout(place, 1200); }
    if (document.documentElement.classList.contains('jj-nav-in')) show();
    new MutationObserver(function () { if (document.documentElement.classList.contains('jj-nav-in')) show(); }).observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
    setTimeout(show, 6000);
    window.addEventListener('resize', place);
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') { if (navOpen) closeNav(); else if (menuOpen) closeMenu(); else if (panelOpen) closePanel(); if (firstOpen) closeFirst(false); } });
  }
  /* left of the Menu, centred on it — layout position (transforms ignored, so the nav's drop-in doesn't skew it) */
  function place() {
    if (!hud || hud.classList.contains('innav')) return;
    var m = document.querySelector('.menu-container') || document.querySelector('.w-nav-button') || document.querySelector('.menu');
    if (!m) { hud.style.top = '56px'; hud.style.right = '32px'; return; }
    var x = 0, y = 0, n = m; while (n) { x += n.offsetLeft; y += n.offsetTop; n = n.offsetParent; }
    hud.style.right = (window.innerWidth - x + 24) + 'px';
    hud.style.top = (y + m.offsetHeight / 2) + 'px';
  }
  function iconAt(kind) { var ic = kind === 'star' ? icStar : kind === 'coin' ? icCoin : hud; if (!ic) return { x: window.innerWidth - 120, y: 56 }; var r = ic.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; }

  /* ---- feedback: float, fly, land, count ---- */
  var GOLD = ['#ffd45a', '#ffb52e', '#fff1b8'], STARC = ['#ffe680', '#ffffff', '#ffd45a'];
  function floatAt(x, y, html, cls) {
    var f = document.createElement('div'); f.className = 'jj-sc-float' + (cls ? ' ' + cls : ''); f.innerHTML = html;
    f.style.left = x + 'px'; f.style.top = y + 'px'; document.body.appendChild(f); setTimeout(function () { f.remove(); }, 1400);
  }
  function fly(kind, x, y, done) {
    var im = document.createElement('img'); im.className = 'jj-sc-fly' + (kind === 'theme' ? ' theme' : ''); im.src = ico(kind); im.alt = '';
    im.style.left = x + 'px'; im.style.top = y + 'px'; document.body.appendChild(im);
    var to = iconAt(kind), dx = to.x - x, dy = to.y - y, mx = dx * .45, my = dy * .45 - 90;
    var frames = kind === 'coin'
      ? [ { transform: 'translate(-50%,-50%) translate(0,0) scale(.6)', offset: 0 },                     // coin: a little pop up, then an arc to the counter
          { transform: 'translate(-50%,-50%) translate(0,-34px) scale(1.25)', offset: .28 },
          { transform: 'translate(-50%,-50%) translate(' + mx + 'px,' + my + 'px) scale(1.1) rotate(180deg)', offset: .62 },
          { transform: 'translate(-50%,-50%) translate(' + dx + 'px,' + dy + 'px) scale(.45) rotate(540deg)', offset: 1 } ]
      : [ { transform: 'translate(-50%,-50%) translate(0,0) rotate(0deg) scale(.7)', offset: 0 },      // star / theme: up, a spin, a hold in the air, then off it goes
          { transform: 'translate(-50%,-50%) translate(0,-90px) rotate(360deg) scale(1.9)', offset: .35 },
          { transform: 'translate(-50%,-50%) translate(0,-96px) rotate(720deg) scale(1.9)', offset: .6 },
          { transform: 'translate(-50%,-50%) translate(' + mx + 'px,' + my + 'px) rotate(900deg) scale(1.2)', offset: .82 },
          { transform: 'translate(-50%,-50%) translate(' + dx + 'px,' + dy + 'px) rotate(1080deg) scale(.5)', offset: 1 } ];
    var dur = kind === 'coin' ? 1050 : 2100;
    var a = im.animate(frames, { duration: dur, easing: 'cubic-bezier(.4,0,.6,1)', fill: 'forwards' });
    var stopTr = window.jjFx && window.jjFx.trail ? window.jjFx.trail(im, { c: kind === 'coin' ? GOLD : STARC, n: 1, every: 45, sp: 45, z: 2.3, gr: 260, life: 480 }) : null;   /* k81 (Joe: 'the liquid'): it sheds drops as it flies */
    var fin = function () { if (stopTr) stopTr(); if (!im.parentNode) return; im.remove(); done(); }; a.onfinish = fin; setTimeout(fin, dur + 300);
  }
  function countTo(el, from, to, ms) {                     // 1, 2, 3 … really quickly
    var dir = to >= from ? 1 : -1, steps = Math.max(1, Math.abs(to - from)), i = 0, t = Math.max(18, Math.min(60, ms / steps));
    el.classList.add('up');
    (function tick() { i++; var v = from + dir * i; el.textContent = dir > 0 ? Math.min(to, v) : Math.max(to, v); if (i < steps) setTimeout(tick, t); else setTimeout(function () { el.classList.remove('up'); }, 220); })();
  }
  function splashAt(el, kind, down) { if (!el || !window.jjFx) return; var r = el.getBoundingClientRect(); if (!r.width) return;   /* k81: a splash where it lands; spending drains drops out */
    window.jjFx.drops(r.left + r.width / 2, r.top + r.height * (down ? .7 : .4), down ? { n: 9, c: kind === 'star' ? STARC : GOLD, dir: Math.PI / 2, spread: .9, sp: 90, z: 2.6, gr: 900, life: 800, stagger: 40 } : { n: 12, c: kind === 'star' ? STARC : GOLD, sp: 210, z: 2.6, spread: 2.6, life: 640 }); }
  function land(kind) {
    if (!hud) return; sfx(kind === 'star' ? 'star' : kind === 'theme' ? 'theme' : 'coin');
    splashAt(kind === 'star' ? icStar : icCoin, kind); if (window.jjFx) window.jjFx.jelly(hud, .6);
    hud.classList.add('on'); if (!panelOpen) hud.classList.toggle('has-new', unseen() > 0);
    if (kind === 'theme') { S.thNew = true; save(); var tb = hud.querySelector('.jn-th'); if (tb) tb.classList.add('tnew');
      icStar.classList.remove('shine'); void icStar.offsetWidth; icStar.classList.add('shine'); icCoin.classList.remove('jiggle'); void icCoin.offsetWidth; icCoin.classList.add('jiggle'); }
    else {
      var ic = kind === 'star' ? icStar : icCoin, n = kind === 'star' ? nStar : nCoin;
      ic.classList.remove('jiggle', 'shine'); void ic.offsetWidth; ic.classList.add(kind === 'star' ? 'shine' : 'jiggle');
      var cur = parseInt(n.textContent, 10) || 0, target = kind === 'star' ? stars() : coins();
      if (target > cur) countTo(n, cur, target, kind === 'star' ? 200 : 420);
    }
    if (panelOpen) renderRows();
  }
  function payout(a, o) {
    var kind = a.kind, x = (o && o.x != null) ? o.x : window.innerWidth / 2, y = (o && o.y != null) ? o.y : window.innerHeight / 2;
    floatAt(x, y - 18, (kind === 'star' ? '+' + (a.stars || 1) : kind === 'coin' ? '+' + (a.reward || COIN) : (a.star ? '+1 <img src="' + ico('star') + '" alt=""> · ' : '') + 'Theme unlocked!') + ' <img src="' + ico(kind) + '" alt="">');
    if (kind === 'theme' && a.star) setTimeout(function () { fly('star', x, y, function () { land('star'); }); }, 250);
    if (a.stars > 1) for (var k = 1; k < a.stars; k++) (function (k) { setTimeout(function () { fly('star', x + (k - 2) * 26, y, function () { land('star'); }); }, k * 140); })(k);   // five stars, a little fan of them
    fly(kind, x, y, function () {
      land(kind);
      try { window.dispatchEvent(new CustomEvent('jj:score', { detail: { id: a.id, kind: kind, stars: stars(), coins: coins() } })); } catch (e) {}
      if (a.secret) { setTimeout(function () { openFirst('secret', a); confetti(); }, 350); }
      else if (kind === 'theme') { setTimeout(function () { openFirst('theme', a); }, 350); }
      else if (!S.seen[kind]) { S.seen[kind] = Date.now(); save(); setTimeout(function () { openFirst(kind); }, 350); }
    });
  }
  function checkMeta() {                                    // combination achievements award themselves
    ACH.forEach(function (m) { if (S.done[m.id]) return;
      var rest = m.needs ? m.needs.map(function (id) { return BY[id]; }).filter(Boolean) : m.meta ? ACH.filter(function (a) { return a.tab === m.meta && a.id !== m.id; }) : [];
      if (rest.length && rest.every(function (a) { return S.done[a.id]; })) award(m.id, { n: m.target }); });
  }
  function award(id, o) {
    var a = BY[id]; if (!a || S.done[id]) return false;
    if (typeof o === 'number') o = { n: o }; o = o || {};
    if (o.part) { var pk = id + ':' + o.part; if (S.parts[pk]) return false; S.parts[pk] = Date.now(); S.p[id] = (S.p[id] || 0) + 1; }
    else S.p[id] = (S.p[id] || 0) + (o.n || 1);
    S.p[id] = Math.min(S.p[id], a.target);
    if (S.p[id] >= a.target) { S.done[id] = Date.now(); save(); payout(a, o); setTimeout(checkMeta, 1200); }
    else { save(); if (o.x != null) floatAt(o.x, o.y - 18, '<img src="' + ico(a.kind === 'theme' ? 'theme' : a.kind) + '" alt=""> ' + S.p[id] + '/' + a.target, 'part'); if (panelOpen) renderRows(); }
    return true;
  }
  function reset() { S = {}; shape(); save(); if (nStar) { nStar.textContent = '0'; nCoin.textContent = '0'; hud.classList.remove('has-new'); } if (panelOpen) { applyTheme(); renderRows(); } }

  /* ---- achievements panel ---- */
  var panel, listEl, totEl, panelOpen = false, curTab = 'general', paused = false, closingT = null, menuOpen = false, themeBtn, tmenu;
  function pause() { if (paused) return; paused = true; try { var L = window.lenis || window.__lenis; if (L && L.stop) L.stop(); } catch (e) {} try { window.dispatchEvent(new Event('jj:score:pause')); } catch (e) {} }
  function resume() { if (!paused) return; paused = false; try { var L = window.lenis || window.__lenis; if (L && L.start) L.start(); } catch (e) {} try { window.dispatchEvent(new Event('jj:score:resume')); } catch (e) {} }
  /* k77: body.jj-modal-open used to be followed by "*" in four rules here (.nav *, #jj-sc-hud *, .jj-planets *). A rule that ends in a bare
     "*" under a class on <body> makes the browser re-style EVERY element of the page when that class flips: 5,934 elements on My Story,
     ~45 ms on this Mac and ~190 ms on a slow laptop, on every open and every close of a card or panel. The same rules now hang off .jj-mo,
     a mirror of the body class put on the three containers themselves, so only their own handful of children are re-styled.
     The mirror follows the body class whoever sets it (Storytime's own dialogs do), in the same frame.
     #jjst gets the mirror too, for storytime.js to use: its own rule `body.jj-modal-open #jjst > :not(.jjst-ov)` has the same effect
     (":not(...)" at the end is as bad as "*") and is the one full re-style left on the Storytime / My Story page; written as
     `body #jjst.jj-mo > :not(.jjst-ov)` it costs nothing. */
  function mirror() { var on = document.body.classList.contains('jj-modal-open'), ns = document.querySelectorAll('.nav,#jj-sc-hud,.jj-planets,#jjst');
    for (var i = 0; i < ns.length; i++) if (ns[i].classList.contains('jj-mo') !== on) ns[i].classList.toggle('jj-mo', on); }
  function modal() { document.body.classList.toggle('jj-modal-open', panelOpen || firstOpen); mirror(); }
  (function () { function watch() { try { new MutationObserver(mirror).observe(document.body, { attributes: true, attributeFilter: ['class'] }); mirror(); } catch (e) {} }
    if (document.body) watch(); else document.addEventListener('DOMContentLoaded', watch); })();
  var TICK = '<svg class="tick" viewBox="0 0 16 16" fill="none"><path d="M3 8.5l3.2 3L13 4.5" stroke="#FF00F5" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  var LOCK = '<svg class="lk" viewBox="0 0 16 16" fill="none"><rect x="3" y="7" width="10" height="7" rx="1.6" stroke="currentColor" stroke-width="1.6"/><path d="M5 7V5.2a3 3 0 0 1 6 0V7" stroke="currentColor" stroke-width="1.6"/></svg>';
  function pinkPress(el) {                                   // the pink burst from click to begin, on any button
    if (!el || el._pp) return; el._pp = true;
    el.addEventListener('pointerdown', function (e) { if (/^(medieval|retro)$/.test(document.documentElement.getAttribute('data-jj-theme') || '')) return;   // the round pink burst belongs to rounded pills only — never on the square stone / pixel buttons
      var r = el.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top;
      var d = Math.max(Math.hypot(x, y), Math.hypot(r.width - x, y), Math.hypot(x, r.height - y), Math.hypot(r.width - x, r.height - y)) * 2.4;
      var w = el.querySelector(':scope > .pinkw'); if (!w) { w = document.createElement('i'); w.className = 'pinkw'; el.insertBefore(w, el.firstChild); }
      var c = document.createElement('i'); c.className = 'pink'; c.style.cssText = 'position:absolute;border-radius:50%;background:#FF00F5;opacity:.9;pointer-events:none;transform:scale(0);transition:transform .4s ease-out,opacity .4s ease;width:' + d + 'px;height:' + d + 'px;left:' + (x - d / 2) + 'px;top:' + (y - d / 2) + 'px;'; w.appendChild(c);
      void c.offsetWidth; c.style.transform = 'scale(1)'; setTimeout(function () { c.style.opacity = '0'; }, 600); setTimeout(function () { c.remove(); }, 1000); });
  }
  function buildPanel() {
    if (panel) return;
    panel = document.createElement('div'); panel.id = 'jj-ach'; panel.setAttribute('data-lenis-prevent', '');
    panel.innerHTML = '<div class="card"><i class="bgd"></i><img class="banner l" src="' + IMG.bannerL + '" alt=""><img class="banner r" src="' + IMG.bannerR + '" alt=""><img class="peek" src="' + ALIEN_PEEK + '" alt="">' +
      '<div class="head"><h2>Achievements</h2><span class="cnt" title="Collected"></span><div class="hr">' +
        '<button type="button" class="theme" data-cursor="hover"><span class="tn">Theme</span><svg viewBox="0 0 12 7" fill="none"><path d="M1 1l5 5 5-5" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></button>' +
        '<div class="jj-tmenu"></div>' +
        '<div class="tot pill"><span class="n ts"></span><img data-ico="star" src="' + ico('star') + '" alt=""><span class="n tc"></span><img data-ico="coin" src="' + ico('coin') + '" alt=""></div>' +
        '<button class="st" type="button" aria-label="Store" data-cursor="hover"><svg class="bk" viewBox="167 15 20 19" fill="currentColor"><path d="M170.024 33.5C169.474 33.5 169.003 33.3042 168.611 32.9125C168.219 32.5208 168.024 32.05 168.024 31.5V23.55C167.64 23.2 167.344 22.75 167.136 22.2C166.928 21.65 166.924 21.05 167.124 20.4L168.174 17C168.307 16.5667 168.544 16.2083 168.886 15.925C169.228 15.6417 169.624 15.5 170.074 15.5H183.974C184.424 15.5 184.815 15.6375 185.149 15.9125C185.482 16.1875 185.724 16.55 185.874 17L186.924 20.4C187.124 21.05 187.119 21.6417 186.911 22.175C186.703 22.7083 186.407 23.1667 186.024 23.55V31.5C186.024 32.05 185.828 32.5208 185.436 32.9125C185.044 33.3042 184.574 33.5 184.024 33.5H170.024ZM179.224 22.5C179.674 22.5 180.015 22.3458 180.249 22.0375C180.482 21.7292 180.574 21.3833 180.524 21L179.974 17.5H178.024V21.2C178.024 21.55 178.14 21.8542 178.374 22.1125C178.607 22.3708 178.89 22.5 179.224 22.5ZM174.724 22.5C175.107 22.5 175.419 22.3708 175.661 22.1125C175.903 21.8542 176.024 21.55 176.024 21.2V17.5H174.074L173.524 21C173.457 21.4 173.544 21.75 173.786 22.05C174.028 22.35 174.34 22.5 174.724 22.5ZM170.274 22.5C170.574 22.5 170.836 22.3917 171.061 22.175C171.286 21.9583 171.424 21.6833 171.474 21.35L172.024 17.5H170.074L169.074 20.85C168.974 21.1833 169.028 21.5417 169.236 21.925C169.444 22.3083 169.79 22.5 170.274 22.5ZM183.774 22.5C184.257 22.5 184.607 22.3083 184.824 21.925C185.04 21.5417 185.09 21.1833 184.974 20.85L183.924 17.5H182.024L182.574 21.35C182.624 21.6833 182.761 21.9583 182.986 22.175C183.211 22.3917 183.474 22.5 183.774 22.5ZM170.024 31.5H184.024V24.45C183.94 24.4833 183.886 24.5 183.861 24.5H183.774C183.324 24.5 182.928 24.425 182.586 24.275C182.244 24.125 181.907 23.8833 181.574 23.55C181.274 23.85 180.932 24.0833 180.549 24.25C180.165 24.4167 179.757 24.5 179.324 24.5C178.874 24.5 178.453 24.4167 178.061 24.25C177.669 24.0833 177.324 23.85 177.024 23.55C176.74 23.85 176.411 24.0833 176.036 24.25C175.661 24.4167 175.257 24.5 174.824 24.5C174.34 24.5 173.903 24.4167 173.511 24.25C173.119 24.0833 172.774 23.85 172.474 23.55C172.124 23.9 171.778 24.1458 171.436 24.2875C171.094 24.4292 170.707 24.5 170.274 24.5H170.161C170.119 24.5 170.074 24.4833 170.024 24.45V31.5Z"/></svg><svg class="md" viewBox="0 0 20 20" fill="none"><circle cx="10" cy="12.5" r="5.2" stroke="currentColor" stroke-width="1.8"/><path d="M6.5 8.5L4 2h4l2 5 2-5h4l-2.5 6.5" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg><svg class="chev" viewBox="0 0 12 7" fill="none"><path d="M1 1l5 5 5-5" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></button><div class="jj-tmenu stp"></div>' +
        '</div><button class="x" type="button" aria-label="Close" data-cursor="hover"><svg viewBox="0 0 16 16" fill="none"><path d="M2 2l12 12M14 2L2 14" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg></button></div>' +
      '<div class="tabs atabs">' + TABS.map(function (t) { var ic = GB + 'score-tab-' + TABICON[t[0]]; return '<div class="tab" role="tab" tabindex="0" data-tab="' + t[0] + '" data-cursor="hover"><i class="bb"></i><i class="ic"><img class="off" src="' + ic + '-off.webp" alt="" onerror="this.style.display=\'none\'"><img class="on" src="' + ic + '-on.webp" alt="" onerror="this.style.display=\'none\'"></i><span>' + t[1] + '</span><i class="ndot" aria-hidden="true"></i></div>'; }).join('') + '</div><div class="tabs stabs"></div>' +
      '<div class="lw"><div class="list" data-lenis-prevent></div><i class="fade t off"></i><i class="fade b"></i><button type="button" class="more" data-cursor="hover">MORE <svg viewBox="0 0 12 8" fill="none"><path d="M1 1l5 5 5-5" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg></button></div>' +
      '<div class="store"><svg class="big" viewBox="167 15 20 19" fill="currentColor"><path d="M170.024 33.5C169.474 33.5 169.003 33.3042 168.611 32.9125C168.219 32.5208 168.024 32.05 168.024 31.5V23.55C167.64 23.2 167.344 22.75 167.136 22.2C166.928 21.65 166.924 21.05 167.124 20.4L168.174 17C168.307 16.5667 168.544 16.2083 168.886 15.925C169.228 15.6417 169.624 15.5 170.074 15.5H183.974C184.424 15.5 184.815 15.6375 185.149 15.9125C185.482 16.1875 185.724 16.55 185.874 17L186.924 20.4C187.124 21.05 187.119 21.6417 186.911 22.175C186.703 22.7083 186.407 23.1667 186.024 23.55V31.5C186.024 32.05 185.828 32.5208 185.436 32.9125C185.044 33.3042 184.574 33.5 184.024 33.5H170.024ZM179.224 22.5C179.674 22.5 180.015 22.3458 180.249 22.0375C180.482 21.7292 180.574 21.3833 180.524 21L179.974 17.5H178.024V21.2C178.024 21.55 178.14 21.8542 178.374 22.1125C178.607 22.3708 178.89 22.5 179.224 22.5ZM174.724 22.5C175.107 22.5 175.419 22.3708 175.661 22.1125C175.903 21.8542 176.024 21.55 176.024 21.2V17.5H174.074L173.524 21C173.457 21.4 173.544 21.75 173.786 22.05C174.028 22.35 174.34 22.5 174.724 22.5ZM170.274 22.5C170.574 22.5 170.836 22.3917 171.061 22.175C171.286 21.9583 171.424 21.6833 171.474 21.35L172.024 17.5H170.074L169.074 20.85C168.974 21.1833 169.028 21.5417 169.236 21.925C169.444 22.3083 169.79 22.5 170.274 22.5ZM183.774 22.5C184.257 22.5 184.607 22.3083 184.824 21.925C185.04 21.5417 185.09 21.1833 184.974 20.85L183.924 17.5H182.024L182.574 21.35C182.624 21.6833 182.761 21.9583 182.986 22.175C183.211 22.3917 183.474 22.5 183.774 22.5ZM170.024 31.5H184.024V24.45C183.94 24.4833 183.886 24.5 183.861 24.5H183.774C183.324 24.5 182.928 24.425 182.586 24.275C182.244 24.125 181.907 23.8833 181.574 23.55C181.274 23.85 180.932 24.0833 180.549 24.25C180.165 24.4167 179.757 24.5 179.324 24.5C178.874 24.5 178.453 24.4167 178.061 24.25C177.669 24.0833 177.324 23.85 177.024 23.55C176.74 23.85 176.411 24.0833 176.036 24.25C175.661 24.4167 175.257 24.5 174.824 24.5C174.34 24.5 173.903 24.4167 173.511 24.25C173.119 24.0833 172.774 23.85 172.474 23.55C172.124 23.9 171.778 24.1458 171.436 24.2875C171.094 24.4292 170.707 24.5 170.274 24.5H170.161C170.119 24.5 170.074 24.4833 170.024 24.45V31.5Z"/></svg><h3>Customise Joe</h3><p>Outfits, extras and a few surprises for Joe, paid for with the coins you find around the site.</p><div class="soon">Coming soon</div></div></div>' +
      '<div class="ctaw"><button type="button" class="jj-sc-glass" id="jj-ach-back" data-cursor="hover"><i class="fill"></i><svg viewBox="0 0 24 24" fill="none"><path d="M15 5l-7 7 7 7" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg><span>Back to Exploring</span></button></div>' +
      '<i class="deco a"></i><i class="deco b"></i><video class="trog" autoplay muted loop playsinline poster="' + RETRO.trogLoop + '-poster.webp">' + jjClipSrc(RETRO.trogLoop) + '</video><video class="side l" muted loop playsinline poster="' + GB + 'alien-peek-tl-poster.webp">' + jjClipSrc(GB + 'alien-peek-tl') + '</video><video class="side r" muted loop playsinline poster="' + GB + 'alien-peek-bl-poster.webp">' + jjClipSrc(GB + 'alien-peek-bl') + '</video>' +
      '<img class="moon" src="' + SKY.moon + '" alt=""><img class="sw a" src="' + SKY.whirl + '" alt=""><img class="sw b" src="' + SKY.whirl + '" alt=""><img class="sw c" src="' + SKY.whirl + '" alt="">';
    document.body.appendChild(panel);
    panel.querySelectorAll('.card > .deco, .card > .trog, .card > .side, .card > .moon, .card > .sw').forEach(function (el) { panel.appendChild(el); });   // the dressing sits on the panel itself: behind the card, full viewport
    panel.addEventListener('keydown', menuKey);
    (function () { var tv = panel.querySelector('.trog'); if (!tv) return; tv.loop = false; tv.removeAttribute('loop'); var busy = false;
      var again = function () { tv.classList.add('pre'); tv.classList.remove('gone'); try { tv.currentTime = 0; } catch (e) {} var pp = tv.play(); if (pp && pp.catch) pp.catch(function () {}); setTimeout(function () { tv.classList.remove('pre'); busy = false; }, 60); };
      tv.addEventListener('timeupdate', function () { if (!busy && tv.duration && tv.currentTime > tv.duration - .75) { busy = true; tv.classList.add('gone'); } });   // off into the distance just before the clip ends
      tv.addEventListener('ended', function () { setTimeout(again, 1600); });
    })();
    listEl = panel.querySelector('.list'); totEl = panel.querySelector('.tot'); themeBtn = panel.querySelector('.theme'); tmenu = panel.querySelector('.jj-tmenu');
    var stB = panel.querySelector('.st'), stM = panel.querySelector('.jj-tmenu.stp'), stT = 0;
    function storeMenuHTML() { return '<div class="ti" role="button" tabindex="0" data-go="comp" data-cursor="hover"><img class="mi" src="' + GB + 'co-alien-plain.webp" alt="" onerror="this.style.display=\'none\'"><span class="tx">Companion<span class="sub">Outfits &amp; friends</span></span></div><div class="ti" role="button" tabindex="0" data-go="store" data-cursor="hover"><svg class="bk mi" viewBox="167 15 20 19" fill="currentColor"><path d="M170.024 33.5C169.474 33.5 169.003 33.3042 168.611 32.9125C168.219 32.5208 168.024 32.05 168.024 31.5V23.55C167.64 23.2 167.344 22.75 167.136 22.2C166.928 21.65 166.924 21.05 167.124 20.4L168.174 17C168.307 16.5667 168.544 16.2083 168.886 15.925C169.228 15.6417 169.624 15.5 170.074 15.5H183.974C184.424 15.5 184.815 15.6375 185.149 15.9125C185.482 16.1875 185.724 16.55 185.874 17L186.924 20.4C187.124 21.05 187.119 21.6417 186.911 22.175C186.703 22.7083 186.407 23.1667 186.024 23.55V31.5C186.024 32.05 185.828 32.5208 185.436 32.9125C185.044 33.3042 184.574 33.5 184.024 33.5H170.024ZM179.224 22.5C179.674 22.5 180.015 22.3458 180.249 22.0375C180.482 21.7292 180.574 21.3833 180.524 21L179.974 17.5H178.024V21.2C178.024 21.55 178.14 21.8542 178.374 22.1125C178.607 22.3708 178.89 22.5 179.224 22.5ZM174.724 22.5C175.107 22.5 175.419 22.3708 175.661 22.1125C175.903 21.8542 176.024 21.55 176.024 21.2V17.5H174.074L173.524 21C173.457 21.4 173.544 21.75 173.786 22.05C174.028 22.35 174.34 22.5 174.724 22.5ZM170.274 22.5C170.574 22.5 170.836 22.3917 171.061 22.175C171.286 21.9583 171.424 21.6833 171.474 21.35L172.024 17.5H170.074L169.074 20.85C168.974 21.1833 169.028 21.5417 169.236 21.925C169.444 22.3083 169.79 22.5 170.274 22.5ZM183.774 22.5C184.257 22.5 184.607 22.3083 184.824 21.925C185.04 21.5417 185.09 21.1833 184.974 20.85L183.924 17.5H182.024L182.574 21.35C182.624 21.6833 182.761 21.9583 182.986 22.175C183.211 22.3917 183.474 22.5 183.774 22.5ZM170.024 31.5H184.024V24.45C183.94 24.4833 183.886 24.5 183.861 24.5H183.774C183.324 24.5 182.928 24.425 182.586 24.275C182.244 24.125 181.907 23.8833 181.574 23.55C181.274 23.85 180.932 24.0833 180.549 24.25C180.165 24.4167 179.757 24.5 179.324 24.5C178.874 24.5 178.453 24.4167 178.061 24.25C177.669 24.0833 177.324 23.85 177.024 23.55C176.74 23.85 176.411 24.0833 176.036 24.25C175.661 24.4167 175.257 24.5 174.824 24.5C174.34 24.5 173.903 24.4167 173.511 24.25C173.119 24.0833 172.774 23.85 172.474 23.55C172.124 23.9 171.778 24.1458 171.436 24.2875C171.094 24.4292 170.707 24.5 170.274 24.5H170.161C170.119 24.5 170.074 24.4833 170.024 24.45V31.5Z"/></svg><span class="tx">Store</span></div>'; }
    function compTab() { return 'chars'; }   // the Companions tab holds the alien, its outfits and the Companion Store
    function openStoreMenu() { clearTimeout(stT); if (menuOpen) closeMenu(); stM.innerHTML = storeMenuHTML(); stM.querySelectorAll('.ti').forEach(function (it) { it.addEventListener('click', function (ev) { ev.stopPropagation(); closeStoreMenu(); setMode('store'); curStoreTab = it.getAttribute('data-go') === 'comp' ? compTab() : 'chars'; renderRows(); }); }); stM.classList.add('on'); stB.classList.add('open'); }
    function closeStoreMenu() { clearTimeout(stT); stM.classList.remove('on'); stB.classList.remove('open'); }
    stB.addEventListener('click', function (e) { e.stopPropagation(); if (menuOpen) closeMenu();
      if (panel.classList.contains('store')) { closeStoreMenu(); setMode('ach'); renderRows(); return; }   // in the Store this button is the way BACK to Achievements (the medal) — the Companion / Store menu belongs to the Achievements side only (k62)
      if (stM.classList.contains('on')) closeStoreMenu(); else openStoreMenu(); });
    buildStoreTabs();
    panel.querySelector('.x').addEventListener('click', closePanel);
    panel.addEventListener('click', function (e) { if (e.target === panel) closePanel(); else { if (menuOpen && !e.target.closest('.jj-tmenu, .theme')) closeMenu(); if (!e.target.closest('.jj-tmenu.stp, .st')) closeStoreMenu(); } });
    panel.querySelectorAll('.atabs .tab').forEach(function (b) { var go = function (e) { e.preventDefault(); e.stopPropagation(); curTab = b.getAttribute('data-tab'); seeTab(curTab); renderRows(); };
      b.addEventListener('click', go); b.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') go(e); }); });
    panel.addEventListener('wheel', function (e) { e.stopPropagation(); }, { passive: true });   // the list scrolls, not the page behind (Lenis / the horizontal scroll)
    var fadeT = panel.querySelector('.fade.t'), fadeB = panel.querySelector('.fade.b'), more = panel.querySelector('.more');
    function edges() { var atTop = listEl.scrollTop < 6, atEnd = listEl.scrollTop + listEl.clientHeight >= listEl.scrollHeight - 6, none = listEl.scrollHeight <= listEl.clientHeight + 6;
      listEl.classList.toggle('at-top', atTop); listEl.classList.toggle('at-end', atEnd || none); more.classList.toggle('off', atEnd || none || listEl.scrollTop > 40); }
    more.addEventListener('click', function (e) { e.stopPropagation(); listEl.scrollBy({ top: Math.round(listEl.clientHeight * 0.7), behavior: 'smooth' }); });
    listEl.addEventListener('scroll', edges, { passive: true }); panel._edges = edges; if (window.ResizeObserver) new ResizeObserver(edges).observe(listEl);
    var back = panel.querySelector('#jj-ach-back'); back.addEventListener('click', closePanel); back.addEventListener('mouseenter', function () { flick(back.querySelector('span')); });
    ['.theme', '.x', '.st'].forEach(function (q) { pinkPress(panel.querySelector(q)); });
    pinkPress(back);
    if (false) back.addEventListener('pointerdown', function (e) { var r = back.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top;   // the pink press, as on click to begin
      var d = Math.max(Math.hypot(x, y), Math.hypot(r.width - x, y), Math.hypot(x, r.height - y), Math.hypot(r.width - x, r.height - y)) * 2.4;
      var c = document.createElement('i'); c.className = 'pink'; c.style.cssText = 'width:' + d + 'px;height:' + d + 'px;left:' + (x - d / 2) + 'px;top:' + (y - d / 2) + 'px;'; back.appendChild(c);
      void c.offsetWidth; c.style.transform = 'scale(1)'; setTimeout(function () { c.style.opacity = '0'; }, 600); setTimeout(function () { c.remove(); }, 1000); });
    themeBtn.addEventListener('click', function (e) { e.stopPropagation(); closeStoreMenu(); if (menuOpen) closeMenu(); else openMenu(); });   // never two header menus at once
    themeBtn.addEventListener('mouseenter', function () { if (S.theme === 'alien') flick(themeBtn.querySelector('.tn')); });
    applyTheme();
  }
  /* ---- themes ---- */
  function applyTheme() {
    if (!panel) return; if (!themeUse(S.theme)) S.theme = 'classic';
    panel.classList.remove('t-classic', 't-medieval', 't-mixed', 't-retro', 't-alien'); panel.classList.add('t-' + S.theme); themeAttr();
    var th = THEMES.filter(function (t) { return t.id === S.theme; })[0]; themeBtn.querySelector('.tn').textContent = th ? th.name : 'Theme';
    var r = S.theme === 'retro'; panel.querySelector('.banner.l').src = r ? RETRO.banner : IMG.bannerL; panel.querySelector('.banner.r').src = r ? RETRO.banner : IMG.bannerR;
  }
  function menuHTML() {
    return THEMES.map(function (t) { var ok = themeOk(t.id), a = t.by && BY[t.by];
      return '<div class="ti' + (S.theme === t.id ? ' on' : '') + (ok ? '' : ' lock') + '" role="button" tabindex="0" data-theme="' + t.id + '" data-cursor="hover">' + (ok ? TICK : LOCK) + '<span class="tx">' + t.name + (ok ? '' : '<span class="sub">Locked · ' + (a ? a.name : '') + ' →</span>') + '</span></div>'; }).join('');
  }
  function bindMenu(el, close, quiet) {                     // the same list in the panel header and the nav's Themes pill; quiet = just switch, stay where you are
    el.querySelectorAll('.ti').forEach(function (it) { it.addEventListener('click', function (e) { e.stopPropagation(); var id = it.getAttribute('data-theme'), t = THEMES.filter(function (x) { return x.id === id; })[0];
      if (themeUse(id)) { S.theme = id; save(); themeAttr(); if (panel) { applyTheme(); renderRows(); } close(); if (!themeOk(id) && !quiet) hint(t.by); }   // in the panel a locked pick also shows the achievement that unlocks it
      else if (quiet) { close(); } else { close(); hint(t.by); } }); });
  }
  function openMenu() { tmenu.innerHTML = menuHTML(); bindMenu(tmenu, closeMenu, panel.classList.contains('store')); menuOpen = true; tmenu.classList.add('on'); themeBtn.classList.add('open'); }
  function closeMenu() { menuOpen = false; if (tmenu) tmenu.classList.remove('on'); if (themeBtn) themeBtn.classList.remove('open'); }
  var storeReg = null, curStoreTab = null;
  function buildStoreTabs() { if (!panel) return; var st = panel.querySelector('.stabs'); if (!st) return; st.innerHTML = storeReg ? storeReg.tabs.map(function (t) { return '<div class="tab" role="tab" tabindex="0" data-stab="' + t[0] + '" data-cursor="hover"><i class="bb"></i><span>' + t[1] + '</span></div>'; }).join('') : '';
    st.querySelectorAll('.tab').forEach(function (b) { var go = function (e) { e.preventDefault(); e.stopPropagation(); curStoreTab = b.getAttribute('data-stab'); renderRows(); }; b.addEventListener('click', go); b.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') go(e); }); }); }
  function tabsFade() { if (!panel) return; panel.querySelectorAll('.tabs').forEach(function (t) { var f = function () { t.classList.toggle('scr', t.scrollWidth > t.clientWidth + 4 && t.scrollLeft + t.clientWidth < t.scrollWidth - 4); }; if (!t._fd) { t._fd = true; t.addEventListener('scroll', f, { passive: true }); window.addEventListener('resize', f); } f(); }); }
  function inStore() { return !!(panel && panel.classList.contains('store') && storeReg); }
  function counts() { if (!panel) return; var c = panel.querySelector('.head .cnt'); if (!c) return; var st = panel.classList.contains('store'), n, t;
    if (st) { var k = storeReg && storeReg.count ? storeReg.count() : null; n = k ? k.own : 0; t = k ? k.total : 0; } else { n = ACH.filter(function (a) { return S.done[a.id]; }).length; t = ACH.length; }
    c.textContent = n + '/' + t; c.setAttribute('aria-label', n + ' of ' + t + (st ? ' owned' : ' collected')); }
  function setMode(m) { panel.classList.toggle('store', m === 'store'); panel.classList.toggle('noreg', !storeReg); panel.querySelector('h2').textContent = m === 'store' ? 'Store' : 'Achievements'; panel.querySelector('.st').setAttribute('aria-label', m === 'store' ? 'Achievements' : 'Store'); }
  function hint(id) {                                         // take the visitor to the achievement that unlocks it, outline it, give it a pulse
    var a = BY[id]; if (!a) return; if (panel && panel.classList.contains('store')) setMode('ach'); curTab = a.tab; renderRows();
    var row = listEl.querySelector('.row[data-id="' + id + '"]'); if (!row) return;
    row.scrollIntoView({ block: 'center', behavior: 'smooth' });
    setTimeout(function () { row.classList.remove('hint'); void row.offsetWidth; row.classList.add('hint'); setTimeout(function () { row.classList.remove('hint'); }, 2500); }, 350);
  }
  /* ---- rows ---- */
  function renderRows() {
    if (!panel) return;
    totEl.querySelector('.ts').textContent = stars(); totEl.querySelector('.tc').textContent = coins(); counts(); tabsFade();
    if (inStore()) {                                          // the store's own tabs + list come from jj-companion
      var tabs = storeReg.tabs; if (!tabs.some(function (t) { return t[0] === curStoreTab; })) curStoreTab = tabs[0][0];
      panel.querySelectorAll('.stabs .tab').forEach(function (b) { var on = b.getAttribute('data-stab') === curStoreTab; b.classList.toggle('on', on); b.setAttribute('aria-selected', on ? 'true' : 'false'); });
      listEl.innerHTML = ''; try { storeReg.render(curStoreTab, listEl); } catch (e) { listEl.innerHTML = '<div class="empty">The store is having a moment.</div>'; }
      listEl.scrollTop = 0; if (panel._edges) setTimeout(panel._edges, 30); return;
    }
    panel.querySelectorAll('.tab').forEach(function (b) { var id = b.getAttribute('data-tab'), on = id === curTab; b.classList.toggle('on', on); b.classList.toggle('new', tabNew(id)); b.setAttribute('aria-selected', on ? 'true' : 'false'); });
    totEl.querySelector('.ts').textContent = stars(); totEl.querySelector('.tc').textContent = coins();
    var rows = ACH.filter(function (a) { return a.tab === curTab; });
    var doneRows = rows.filter(function (a) { return S.done[a.id]; }).sort(function (a, b) { var r = { star: 0, theme: 1, coin: 2 }; if (a.kind !== b.kind) return r[a.kind] - r[b.kind]; return S.done[a.id] - S.done[b.id]; });
    rows = doneRows.concat(rows.filter(function (a) { return !S.done[a.id]; }));   // collected at the top: stars, then themes, then coins, in the order they were earned
    var segPour = {};
    listEl.innerHTML = rows.length ? rows.map(function (a) {
      var p = progress(a.id), d = !!S.done[a.id], ic = iconOf(a), n = Math.min(6, a.target), segs = '';
      var fN = Math.round(p / a.target * n), seen = Math.min(fN, (S.segSeen && S.segSeen[a.id]) || 0); segPour[a.id] = fN;   /* k84: segments earned since you last looked pour in, one after another */
      for (var i = 0; i < n; i++) segs += '<i class="seg' + (i < seen ? ' f' : i < fN ? ' nf' : '') + '"' + (i >= seen && i < fN ? ' style="--sd:' + ((i - seen) * 140 + 250) + 'ms"' : '') + '><i></i></i>';
      var nm = d && a.doneName ? a.doneName : a.name, ds = d && a.doneDesc ? a.doneDesc : a.desc;
      var rw = a.kind === 'theme' ? (a.star ? '<img src="' + ico('star') + '" alt=""><span>1</span> <span class="plus">+</span> ' : '') + '<img class="th" src="' + IMG.theme + '" alt=""><span>Theme</span>' : '<img src="' + ico(a.kind) + '" alt=""><span>' + (a.kind === 'star' ? (a.stars || 1) : (a.reward || COIN)) + '</span>';
      var im = '<img src="' + ic.src + '" alt="" onerror="if(this.src!==this.dataset.fb){this.src=this.dataset.fb;}" data-fb="' + ic.fb + '">';
      return '<div class="row ' + (d ? 'done' : 'lock') + (d && !S.seenAch[a.id] ? ' fresh' : '') + (d && a.go ? ' go" data-go="' + a.go + '" data-cursor="hover" role="button" tabindex="0' : '') + '" data-id="' + a.id + '"><i class="rbg"></i>' +
        '<div class="ico">' + im + '</div><div class="mid"><div class="nm">' + nm + '</div><div class="ds">' + ds + '</div>' +
        '<div class="pr"><div class="segs">' + segs + '</div><span class="cnt">' + p + '/' + a.target + '</span><span class="rw">' + rw + '</span><i class="chk"><svg viewBox="0 0 16 16" fill="none"><path d="M3 8.5l3.2 3L13 4.5" stroke="#3a2a12" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg></i></div></div>' +
        '<i class="wmw">' + im.replace('<img ', '<img class="wm" ') + '</i></div>';
    }).join('') : '<div class="empty">Nothing here yet.</div>';
    S.segSeen = S.segSeen || {}; var segCh = false; Object.keys(segPour).forEach(function (k) { if ((S.segSeen[k] || 0) !== segPour[k]) { S.segSeen[k] = segPour[k]; segCh = true; } }); if (segCh) save();
    requestAnimationFrame(function () { requestAnimationFrame(function () { listEl.querySelectorAll('.seg.nf').forEach(function (e) { e.classList.add('f'); }); }); });
    listEl.querySelectorAll('.row.go').forEach(function (r) { r.style.cursor = 'pointer'; r.addEventListener('click', function (e) { e.stopPropagation(); setMode('store'); curStoreTab = r.getAttribute('data-go'); renderRows(); }); });   // a collected row with somewhere to go (the Videos)
    listEl.scrollTop = 0; if (panel._edges) setTimeout(panel._edges, 30);
  }
  function menuAway() { var bd = document.body.classList; if (bd.contains('jj-menu-open')) { if (!bd.contains('jj-menu-closing')) { var b = document.querySelector('.menu-container'); if (b) b.click(); } return true; } return false; }   // already closing → just wait; a second press would reopen it
  function openPanel(mode) { if (menuAway()) { setTimeout(function () { openPanelNow(mode); }, 430); return; } openPanelNow(mode); }   // let the main menu finish closing first — pause() would freeze its animation half way
  function openPanelNow(mode) { buildPanel(); if (mode) setMode(mode); else if (!panelOpen && panel.classList.contains('store')) setMode('ach'); panelOpen = true; if (mode !== 'store') seeTab(curTab); applyTheme(); renderRows(); panel.querySelectorAll('video').forEach(function (tv) { try { tv.addEventListener('playing', function () { tv.removeAttribute('poster'); }, { once: true }); var tp = tv.play(); if (tp && tp.catch) tp.catch(function () {}); } catch (e) {} }); if (hud) hud.classList.remove('has-new'); clearTimeout(closingT); panel.classList.remove('closing'); panel.classList.add('on'); modal(); pause(); sfx('open'); }
  function closePanel() { if (!panel || !panelOpen) return; panelOpen = false; closeMenu(); panel.classList.remove('on'); panel.classList.add('closing');
    save();
    clearTimeout(closingT); closingT = setTimeout(function () { panel.classList.remove('closing'); modal(); panel.querySelectorAll('video').forEach(function (tv) { try { tv.pause(); } catch (e) {} }); }, 380);   // keep catching the pointer while it fades — the closing click never lands behind
    if (!firstOpen) resume(); sfx('close'); }

  /* ---- first coin / first star / a theme: a short pause and a word about what just happened ---- */
  var first, firstOpen = false;
  /* A card that lands while a page is still arriving (its loader, its entrance, its first seconds of choreography) pauses the
     world mid-flight and leaves timers out of step. So on a fresh page the first-unlock card waits for a quiet moment. */
  var firstQ = [], firstQT = 0, pageT0 = performance.now();
  (function () { var go = function () { try { buildFirst(); } catch (e) {} }, later = function () { setTimeout(function () { if (window.requestIdleCallback) window.requestIdleCallback(go, { timeout: 4000 }); else go(); }, 3500); };
    if (document.readyState === 'complete') later(); else window.addEventListener('load', later); })();   /* k77: built ahead, on an idle moment once the page has settled */
  /* k89 (UX audit: 'ALL-CAPS labels everywhere'; Joe's rule: sentence case): button and link labels that are all capitals (Webflow's CLICK TO BEGIN, NEXT SCENE,
     ALL PROJECTS...) become sentence case; real acronyms stay. A few passes after load, then it stops (no observer). */
  var ACRO = /^(BBC|CV|AI|UX|UI|CTV|IGN|FIFA|PES|II|III|IV|JJ|OK|VR|3D|2D|UK|US|NFT|FAQ|CTA|URL|PDF)$/;
  function sentence(t) { var first = true; return t.replace(/[A-Za-z0-9][A-Za-z0-9'’]*/g, function (w) { var u = w.toUpperCase(); if (ACRO.test(u)) { first = false; return u; } var out = first ? w.charAt(0).toUpperCase() + w.slice(1).toLowerCase() : w.toLowerCase(); first = false; return out; }); }
  function capsPass() { try { document.querySelectorAll('a, button, [role="button"], .next-section-button, .netflix-button, .w-button').forEach(function (el) {
      if (el.closest('#jjst, #jjms, .jj-marquee, [data-keep-case]')) return;   /* Storytime, My Story and marquees style their own text */
      var txt = (el.textContent || '').replace(/\s+/g, ' ').trim(); if (txt.length < 3 || txt.length > 40) return;
      if (/^click to begin$/i.test(txt)) return;   /* k90 (Joe, 2 Dec): Click to begin keeps its capitals, the one hero button */
      var cs = getComputedStyle(el), up = cs.textTransform === 'uppercase', caps = /[A-Z]/.test(txt) && !/[a-z]/.test(txt);
      if (!up && !caps) return; el.style.textTransform = 'none';
      var w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT), nd, first = true; while ((nd = w.nextNode())) { if (!/\S/.test(nd.nodeValue)) continue; var pe = nd.parentElement; if (pe && pe !== el) pe.style.textTransform = 'none';
        var v = (up && !caps) ? nd.nodeValue : nd.nodeValue; var sc = sentence(v.toLowerCase()); nd.nodeValue = first ? sc : sc.charAt(0).toLowerCase() === sc.charAt(0) ? sc : sc.replace(/^(\s*)([A-Z])(?![A-Z])/, function (m, sp, ch) { return sp + ch.toLowerCase(); }); first = false; } }); } catch (e) {} }
  [600, 2500, 6000, 12000].forEach(function (t) { setTimeout(capsPass, t); });
  /* k89 (UX audit H2): the case studies' 'Next case study in 5' (a Netflix-style countdown in the page's own Webflow code) goes straight to the next one,
     and reads 'Next case study' */
  document.addEventListener('click', function (e) { var b = e.target && e.target.closest && e.target.closest('.netflix-button'); if (!b) return; var h = b.getAttribute('href') || (b.dataset && b.dataset.href); if (!h) return;
    e.preventDefault(); e.stopImmediatePropagation(); window.location.href = h; }, true);
  (function nextCs() { var b = document.querySelector('.netflix-button'); if (b) { var c = b.querySelector('.case-study-countdown'); if (c) c.style.display = 'none'; var u = b.querySelector('.button-countdown-underlay'); if (u) u.style.display = 'none';
      var t = b.querySelector('.next-button-content'); if (t && t.firstChild && t.firstChild.nodeType === 3) t.firstChild.textContent = t.firstChild.textContent.replace(/\s*in\s*$/i, ' '); return; }
    if (document.readyState !== 'complete') setTimeout(nextCs, 500); })();
  /* k89 (UX audit: pop-ups at bad moments): never over the Big Bang, the chooser or its What next card, and never while the visitor is mid-scroll (reading); in the credits game no big card at all */
  var lastMove = 0; ['wheel', 'scroll', 'touchmove', 'keydown'].forEach(function (ev) { window.addEventListener(ev, function () { lastMove = Date.now(); }, { passive: true }); });
  function pageQuiet() { var H = document.documentElement, B = document.body; if (H.classList.contains('jj-bb-on') || (B && B.classList.contains('jj-choose-open')) || document.querySelector('#jj-next.on') || Date.now() - lastMove < 2500) return false; return !document.getElementById('jjld') && performance.now() - pageT0 > 6000 && !document.querySelector('.jj-cta-hidden, .jj-wait-hidden, #jjst-nosnd') && !document.documentElement.classList.contains('jjms-cut') && !document.documentElement.classList.contains('jj-hold-pop'); }   // k81: jj-hold-pop = My Story's first line is landing   // never over a film (the Taiwan cut-scene, the flight home): it waits for the credits
  function drainFirst() { clearTimeout(firstQT); if (!firstQ.length) return; if (firstOpen || !pageQuiet()) { firstQT = setTimeout(drainFirst, 500); return; } var n = firstQ.shift(); openFirstNow(n[0], n[1], n[2]); if (firstQ.length) firstQT = setTimeout(drainFirst, 1500); }
  function openFirst(kind, a, go) { if (document.documentElement.classList.contains('jj-credits-on')) { if (S.seen && !S.seen[kind]) { S.seen[kind] = Date.now(); save(); } return; } if (!pageQuiet() || firstOpen) { firstQ.push([kind, a, go]); drainFirst(); return; } openFirstNow(kind, a, go); }
  /* k77 · THE CARD'S HITCH (performance audit): opening it used to build it, write to the page (the body's modal class restyles the nav,
     the HUD and, on Storytime's page, My Story) and THEN stop the scroller, which reads the scroll position: one forced style + layout of
     the whole page, 40 ms on a fast machine, 210 ms at a quarter speed, 400 ms at a sixth. Now the card exists before it is needed
     (buildFirst, on an idle moment after the page has settled), and both opening and "Keep going" do their reading first (pause /
     resume, which stop / start the scroller) and their writing after, so the work rides the frame it would have had anyway. */
  function buildFirst() {
    if (first || !document.body) return;
    {
      first = document.createElement('div'); first.id = 'jj-first';
      first.innerHTML = '<div class="card jj-stone"><button type="button" class="fx" aria-label="Close" data-cursor="hover"><svg viewBox="0 0 16 16" fill="none"><path d="M2 2l12 12M14 2L2 14" stroke="#fff" stroke-width="2" stroke-linecap="round"/></svg></button><img class="big" alt=""><h3></h3><p></p><div class="btns">' +
        '<button type="button" class="jj-sc-btn jj-block go" data-cursor="hover"><i class="bb"></i><span>VIEW ACHIEVEMENTS</span></button><button type="button" class="jj-sc-btn jj-block on" data-cursor="hover"><i class="bb"></i><span>Keep going</span></button></div></div>';
      document.body.appendChild(first);
      first.querySelector('.fx').addEventListener('click', function () { closeFirst(false); });
      first.querySelector('.go').addEventListener('click', function () { closeFirst(true); if (first._go) { var g = first._go; first._go = null; g(); return; }
        if (first._theme && first._themeId && themeUse(first._themeId)) { S.theme = first._themeId; save(); themeAttr(); if (panel) applyTheme(); return; }   /* (Joe, 26 Nov: 'I thought when you pressed you got it'): Try it on puts the theme on, there and then, and leaves you where you were */
        openPanel(); });
      first.querySelector('.on').addEventListener('click', function () { closeFirst(false); });
    }
  }
  function openFirstNow(kind, a, go) {
    buildFirst();
    var c = FIRST[kind], th = a && THEMES.filter(function (t) { return t.id === a.theme; })[0];
    first._theme = kind === 'theme'; first._themeId = th ? th.id : null; first._go = go || null;
    first.querySelector('.big').src = c.img || ico(kind === 'custom' ? 'coin' : kind); first.querySelector('h3').textContent = c.title; first.querySelector('p').textContent = c.body.replace('{name}', th ? th.name : 'new');
    if (kind === 'secret' && a && !/portal/.test(a.id)) {   /* k86 (Joe: the octopus got the portal's 'five stars, the tale is complete'): every other secret speaks for itself */
      var rwd = a.kind === 'star' ? (a.stars || 1) + (a.stars > 1 ? ' stars are' : ' star is') + ' yours.' : (a.reward || COIN) + ' coins are yours.';
      first.querySelector('h3').textContent = a.doneName || 'Well done!'; first.querySelector('p').textContent = (a.doneDesc ? a.doneDesc + ' ' : 'You found a secret. ') + rwd;
      try { first.querySelector('.big').src = iconOf(a).src; } catch (e) {} }
    first.querySelector('.go span').textContent = kind === 'theme' ? 'Try it on' : kind === 'custom' ? 'Customise' : 'View achievements'; first.classList.toggle('secret', kind === 'secret');
    menuAway(); pause();                                           /* the read (the scroller stops and takes its position) BEFORE the writes */
    first.className = 't-' + (themeUse(S.theme) ? S.theme : 'classic'); firstOpen = true; modal(); first.classList.add('on');
  }
  function confetti() {                                      // a shower of stars + pink and gold bits for the secret
    var n = 70, cols = ['#FF00F5', '#FFC531', '#fff', '#4fe3ff', '#b04cff'];
    for (var i = 0; i < n; i++) (function (i) { var p = document.createElement('i'); p.className = 'jj-sc-conf'; var x = Math.random() * 100, d = 2.2 + Math.random() * 1.6, dl = Math.random() * .9;
      p.style.cssText = 'left:' + x + 'vw;background:' + cols[i % cols.length] + ';animation-duration:' + d + 's;animation-delay:' + dl + 's;transform:rotate(' + (Math.random() * 360) + 'deg);width:' + (6 + Math.random() * 8) + 'px;height:' + (6 + Math.random() * 10) + 'px;border-radius:' + (Math.random() > .5 ? '50%' : '2px');
      document.body.appendChild(p); setTimeout(function () { p.remove(); }, (d + dl) * 1000 + 100); })(i);
  }
  function closeFirst(keepPaused) { if (!first) return; if (!keepPaused && !panelOpen) resume();   /* the scroller's read first, as on the way in */ firstOpen = false; first.classList.remove('on'); modal(); }

  /* ---- delegated hooks ---- */
  document.addEventListener('click', function (e) {
    var t = e.target; if (!t || !t.closest) return;
    var el = t.closest('[data-jj-score]'); if (el) award(el.getAttribute('data-jj-score'), { part: el.getAttribute('data-jj-part') || undefined, x: e.clientX, y: e.clientY });
    var a = t.closest('a[href]'); if (a) { var h = a.getAttribute('href') || '';
      if (/linkedin\.com/i.test(h)) award('linkedin', { x: e.clientX, y: e.clientY });
      if (/^(mailto|tel):/i.test(h)) award('contact', { x: e.clientX, y: e.clientY });
      if (/credits=1|#credits$/i.test(h)) award('credits-click', { x: e.clientX, y: e.clientY }); }
    if (t.closest('#jj-sitting-alien')) award('alien', { x: e.clientX, y: e.clientY });
  }, true);

  window.jjScore = { award: award, has: has, progress: progress, stars: stars, coins: coins, earnedStars: earnedStars, earnedCoins: earnedCoins, spend: spend, credit: credit, open: function () { openPanel('ach'); }, store: function () { openPanel('store'); }, close: closePanel, reset: reset, ACH: ACH, THEMES: THEMES, BY: BY, GB: GB, ico: ico, themeOk: themeOk,
    registerStore: function (reg) { storeReg = reg; buildStoreTabs(); if (panel && panel.classList.contains('store')) { panel.classList.remove('noreg'); if (panelOpen) renderRows(); } },
    setStoreTab: function (id) { buildPanel(); curStoreTab = id; if (!panelOpen) openPanel('store'); else { if (!panel.classList.contains('store')) setMode('store'); renderRows(); } },
    goto: function (id) { openPanel('ach'); setTimeout(function () { hint(id); }, 60); },
    card: function (kind, go) { openFirst(kind, null, go); },
    music: function (id) { if (id) setMusic(id); return S.music || 'classic'; }, MUSIC: MUSIC, musicOk: musicOk,
    theme: function (t) { if (t && themeUse(t)) { S.theme = t; save(); themeAttr(); applyTheme(); if (panelOpen) renderRows(); } return S.theme; },
    state: function () { return JSON.parse(JSON.stringify(S)); } };
  if (document.body) mount(); else document.addEventListener('DOMContentLoaded', mount);
  if (S.music && S.music !== 'classic') applyMusic();
})();

/* ===== The J badge and the Menu frame follow the theme (Joe's framed set, 2026-09-14). The Webflow logo img is kept for
   layout and hidden; the badge is the link's background. The Menu keeps its live text + burger on top of the frame. ===== */
(function () {
  var GB = window.JJ_SCORE_BASE || 'https://rawcdn.githack.com/jacksonlaptop/joes-journey-code/50efbb480da54f2a61e9dc5dcf2444adfd5598e2/';
  var T = { classic: ['#ffffff', 'rgba(255,255,255,.55)'], medieval: ['#FFC531', 'rgba(255,197,49,.6)'], retro: ['#fff8e6', 'rgba(255,248,230,.6)'], alien: ['#DFF6FF', 'rgba(79,227,255,.7)'], mixed: ['#1a1a1a', 'rgba(26,26,26,.55)'] };   // text + line colour per theme, on that theme's frame
  var css = '.nav-logo-link{background:center/contain no-repeat;}.nav-logo-link .nav-logo{opacity:0!important;}' +
    '.menu-container{background:center/100% 100% no-repeat!important;padding:12px 28px 12px 30px!important;border-radius:0!important;}' +
    '.menu-container>.overflow-hidden{zoom:.7;}.menu-container>.menu-icon-container{zoom:.62;}' +   // the word and the lines sit inside a frame now: smaller, the Webflow interaction untouched (zoom scales it whole)
    '.menu-container .menu-text{transition:color .3s ease;}.menu-container .menu-line{transition:background-color .3s ease;}' +
    'html.jj-bb-white .nav-logo-link,html.jj-bb-white .menu-container{filter:drop-shadow(0 0 6px rgba(0,0,0,.55))!important;}';   // on the Big Bang's white the badges keep their own colours (no invert), just a shadow to sit on
  Object.keys(T).forEach(function (t) {
    var sel = 'html[data-jj-theme="' + t + '"]';
    css += sel + ' .nav-logo-link{background-image:url(' + GB + 'logo-' + t + '.webp);}' +
      sel + ' .menu-container{background-image:url(' + GB + 'menu-frame-' + t + '.webp)!important;}' +
      sel + ' .menu-container .menu-text{color:' + T[t][0] + '!important;}' +
      sel + ' .menu-container .menu-line{background:' + T[t][0] + '!important;}' +
      sel + ' .menu-container:hover .menu-line{background:' + T[t][1] + '!important;}';
  });
  /* Classic: no pill at all round the J or the Menu (too many of the same shape in the nav) — the bare swirl and the bare word + lines. Frames stay on the other themes. */
  var C = 'html[data-jj-theme="classic"]';
  css += C + ' .nav-logo-link{background:none!important;border:0!important;}' + C + ' .nav-logo-link .nav-logo{opacity:1!important;}' +
    C + ' .menu-container{background:none!important;border:0!important;box-shadow:none!important;backdrop-filter:none!important;-webkit-backdrop-filter:none!important;}';
  var st = document.createElement('style'); st.id = 'jj-nav-theme-style'; st.textContent = css; document.head.appendChild(st);
})();

/* ===== PHONES (Joe, 13 Nov, from his Android screenshots: "reduce the menu and logo size, the themes and coins and store can be in
   the menu, maybe the coins sit bottom left; be smart with the space"). A phone is a touch screen whose short side is under 520px
   (landscape about 795x295, portrait 393x794). html.jj-phone (+ -land / -port) then:
   - the nav is a slim bar: a 40px logo and a smaller Menu, no pills in it;
   - the stars and coins sit bottom left as one small chip (its dropdown opens upward);
   - with the main menu open, Themes and Store join the chip there, above the contact icons, and the links shrink to fit;
   - the moon sound button is smaller and closer to the corner.
   ?phone=1 shows the phone layout on any screen (to test on a desktop); ?phone=0 turns it off. ===== */
(function () {
  var Q = location.search, FORCE = /[?&]phone=1\b/.test(Q), OFF = /[?&]phone=0\b/.test(Q), mq = window.matchMedia ? matchMedia('(hover:none) and (pointer:coarse)') : { matches: false };
  function phone() { return !OFF && (FORCE || (mq.matches && Math.min(innerWidth, innerHeight) < 520)); }
  var P = 'html.jj-phone ', L = 'html.jj-phone-land ', T = 'html.jj-phone-port ';
  var css =
    /* the nav: slim */
    P + '.navbar,' + P + '.nav{padding:8px 12px!important;height:auto!important;}' +
    P + '.nav-logo-link,' + P + '.nav-logo-link .nav-logo{width:40px!important;height:40px!important;min-width:40px!important;flex:0 0 40px!important;}' + T + '.nav-logo-link,' + T + '.nav-logo-link .nav-logo{width:44px!important;height:44px!important;min-width:44px!important;flex:0 0 44px!important;}' +
    P + '.menu-links{width:auto!important;margin-left:auto!important;}' + P + '.menu-container{zoom:.7;}' +
    /* the stars and coins: one chip, bottom left */
    P + '#jj-sc-hud,' + P + '#jj-sc-hud.innav{position:fixed!important;left:12px!important;right:auto!important;top:auto!important;bottom:12px!important;transform:none!important;margin:0!important;z-index:9990!important;gap:6px!important;}' +
    P + '#jj-sc-hud .jn{height:38px!important;font-size:13px!important;}' + P + '#jj-sc-hud .jn-sc{min-width:0!important;padding:0 10px!important;gap:4px!important;}' + P + '#jj-sc-hud .ic{width:19px!important;height:18px!important;}' +
    P + '#jj-sc-hud .jn-th,' + P + '#jj-sc-hud .jn-st,' + P + '#jj-sc-hud .jj-tmenu.th,' + P + '#jj-sc-hud .jj-tmenu.stm{display:none!important;}' +
    P + '#jj-sc-hud .jj-tmenu{top:auto!important;bottom:calc(100% + 8px)!important;left:0!important;right:auto!important;}' +
    P + 'body.jj-modal-open #jj-sc-hud{opacity:0!important;pointer-events:none!important;}' +
    /* the main menu open: Themes and Store join the chip, above the contact icons; the links fit the screen */
    P + 'body.jj-menu-open #jj-sc-hud .jn-th,' + P + 'body.jj-menu-open #jj-sc-hud .jn-st{display:flex!important;}' + P + 'body.jj-menu-open #jj-sc-hud .jj-tmenu.th.on,' + P + 'body.jj-menu-open #jj-sc-hud .jj-tmenu.stm.on{display:block!important;}' +
    P + 'body.jj-menu-open #jj-sc-hud{bottom:62px!important;left:12px!important;}' +
    P + '#jj-menu-meta .jjmm-actions{left:12px!important;bottom:12px!important;gap:8px!important;}' + P + '#jj-menu-meta button,' + P + '#jj-menu-meta a{width:40px!important;height:40px!important;}' + P + '#jj-menu-meta a img{width:24px!important;height:24px!important;}' +
    P + '#jj-menu-meta .jjmm-left{display:none!important;}' +
    P + 'body.jj-menu-open #jj-sc-hud{z-index:2147483000!important;}' +
    L + '.menu-wrap .flex-down{gap:2px!important;margin-top:30px!important;}' + L + '.menu-wrap .menu-open-link{font-size:clamp(18px,9vh,32px)!important;line-height:1.08!important;}' +
    T + '.menu-wrap .menu-links-wrap{width:100%!important;left:0!important;margin:0!important;padding:0 20px!important;box-sizing:border-box!important;}' +
    T + '.menu-wrap .flex-down{width:100%!important;left:auto!important;margin:0!important;align-items:flex-end!important;gap:14px!important;transform:none!important;}' +
    T + '.menu-wrap .menu-open-link{font-size:clamp(28px,9.5vw,40px)!important;line-height:1.12!important;}' +
    /* Storytime on a sideways phone (html.jjst-dead, set by storytime.js s157 when the 16:9 scene leaves a band of --jj-bar either side): the logo and the Menu (its
       lines only) stand in the bands' top corners, the moon in the right band's foot, and the coins chip stays off the scene (the menu has them) */
    'html.jjst-dead .navbar,html.jjst-dead .nav{padding:8px calc((var(--jj-bar) - 40px) / 2)!important;}' +
    'html.jjst-dead .menu-container>.overflow-hidden{display:none!important;}html.jjst-dead .menu-container{padding:12px 16px!important;}' +
    'html.jjst-dead body:not(.jj-menu-open) #jj-sc-hud{opacity:0!important;pointer-events:none!important;}' +
    'html.jjst-dead #jj-sound-btn{right:calc((var(--jj-bar) - 45px) / 2 / .7)!important;}html.jjst-dead #jj-mixer{right:calc((var(--jj-bar) - 45px) / 2)!important;}' +
    /* the Store and Achievements panel: the whole screen, tighter header, tab names back, small pictures so the words have room */
    P + '#jj-ach{padding:58px 0 8px!important;}' + P + '#jj-ach .card{width:calc(100vw - 16px)!important;min-width:0!important;max-width:none!important;height:calc(100vh - 58px - 80px)!important;max-height:none!important;--sw:22px;}' +
    P + '#jj-ach .banner{display:none!important;}' +
    P + '#jj-ach .head{min-height:0!important;padding:4px 6px 0 10px!important;gap:8px 8px!important;}' + P + '#jj-ach h2{font-size:20px!important;}' +
    P + '#jj-ach .pill,' + P + '#jj-ach .theme,' + P + '#jj-ach .x,' + P + '#jj-ach .st{height:38px!important;font-size:13px!important;}' + P + '#jj-ach .x,' + P + '#jj-ach .st{width:38px!important;min-width:38px!important;}' + P + '#jj-ach .pill{min-width:0!important;padding:0 10px!important;}' +
    P + '#jj-ach .hr{gap:6px!important;}' +
    P + '#jj-ach .tabs{height:52px!important;padding:6px 8px!important;margin:0 8px!important;}' + P + '#jj-ach .tab{height:36px!important;padding:0 10px!important;font-size:12px!important;}' + P + '#jj-ach .tab span{display:inline!important;}' +
    P + '#jj-ach .list{padding:8px 6px 18px 8px!important;gap:8px!important;}' +
    P + '#jj-ach .row{grid-template-columns:52px minmax(0,1fr)!important;gap:0 12px!important;padding:10px 12px!important;min-height:0!important;}' + P + '#jj-ach .row .ico{width:52px!important;height:52px!important;}' +
    P + '#jj-ach .row .nm{font-size:16px!important;}' + P + '#jj-ach .row .ds{font-size:13px!important;line-height:1.3!important;}' +
    P + '#jj-ach-back{transform:scale(.8)!important;transform-origin:50% 100%!important;bottom:10px!important;}' +
    /* landscape: there is no height to spare, so the panel takes the screen and the X is the way out */
    L + '#jj-ach{padding:6px 0!important;}' + L + '#jj-ach .card{width:calc(100vw - 20px)!important;height:calc(100vh - 12px)!important;--sw:16px;}' + L + '#jj-ach .ctaw{display:none!important;}' +
    L + '#jj-ach .head{flex-wrap:nowrap!important;padding:2px 4px 0 8px!important;}' + L + '#jj-ach .head .hr{margin-left:auto!important;order:3!important;}' + L + '#jj-ach .head>.x{order:9!important;margin-left:6px!important;}' + L + '#jj-ach h2{font-size:17px!important;}' +
    L + '#jj-ach .pill,' + L + '#jj-ach .theme,' + L + '#jj-ach .x,' + L + '#jj-ach .st{height:32px!important;font-size:12px!important;}' + L + '#jj-ach .x,' + L + '#jj-ach .st{width:32px!important;min-width:32px!important;}' +
    L + '#jj-ach .tabs{height:42px!important;padding:4px 8px!important;}' + L + '#jj-ach .tab{height:30px!important;}' +
    L + '#jj-ach .row .ico{width:44px!important;height:44px!important;}' + L + '#jj-ach .row{grid-template-columns:44px minmax(0,1fr)!important;padding:8px 10px!important;}' +
    /* the moon: smaller, nearer the corner */
    P + '#jj-sound-btn{zoom:.7;bottom:16px!important;right:16px!important;}' +
    /* its sound panel grows out of the moon where the moon now is (it was pinned to the old 64px moon at 32px in: a gap the pointer fell through, and hovering across it closed the panel) */
    P + '#jj-mixer{right:11px!important;bottom:34px!important;width:45px;height:22px;}' + P + '#jj-mixer.open{width:min(300px,calc(100vw - 24px))!important;height:min(462px,calc(100vh - 46px))!important;}' +
    P + '#jj-mixer .mx-in{width:min(300px,calc(100vw - 24px))!important;height:min(462px,calc(100vh - 46px))!important;overflow-y:auto!important;}' + P + 'body.jj-modal-open #jj-sound-btn{opacity:0!important;pointer-events:none!important;}';   // and behind a panel, like the rest of the nav (RULE 0)
  var st = document.createElement('style'); st.id = 'jj-phone-style'; st.textContent = css; document.head.appendChild(st);
  function sync() {
    var de = document.documentElement, p = phone(), land = innerWidth > innerHeight;
    de.classList.toggle('jj-phone', p); de.classList.toggle('jj-phone-land', p && land); de.classList.toggle('jj-phone-port', p && !land);
    var hud = document.getElementById('jj-sc-hud'); if (!hud || !document.body) return;
    if (p && hud.parentNode !== document.body) { if (!hud._home) hud._home = { p: hud.parentNode, n: hud.nextSibling }; document.body.appendChild(hud); }   // out of the nav (the nav's own transforms would carry a fixed child with them)
    else if (!p && hud._home && hud.parentNode === document.body) hud._home.p.insertBefore(hud, hud._home.n && hud._home.n.parentNode === hud._home.p ? hud._home.n : null);
  }
  sync(); addEventListener('resize', sync); addEventListener('orientationchange', function () { setTimeout(sync, 300); });
  var n = 0, iv = setInterval(function () { sync(); if (++n > 20) clearInterval(iv); }, 500);   // the chip is made a little after load
  window.jjPhone = phone;
})();
