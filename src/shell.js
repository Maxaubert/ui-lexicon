
/* ================= shell ================= */
function svgI(d, cls) { return '<svg class="i' + (cls ? ' ' + cls : '') + '" viewBox="0 0 24 24"><path d="' + d + '"/></svg>'; }
var ICON = {
  all: 'M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z',
  live: 'M3 12h4l2.5-6 5 12 2.5-6h4',
  essentials: 'M8 6h8a6 6 0 0 1 0 12H8A6 6 0 0 1 8 6zM16 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6z',
  micro: 'M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5L18 18M6 18l2.5-2.5M15.5 8.5L18 6',
  cursor: 'M5 3l14 7-6.2 1.8L11 18z',
  scroll: 'M12 3a5 5 0 0 1 5 5v8a5 5 0 0 1-10 0V8a5 5 0 0 1 5-5zM12 7v3',
  text: 'M5 7V5h14v2M12 5v14M9 19h6',
  surface: 'M12 3l9 5-9 5-9-5zM3 13l9 5 9-5',
  layout: 'M4 4h16v16H4zM4 10h16M10 10v10',
  motion: 'M3 12h9M8 7l5 5-5 5M17 5v14M21 8v8',
  depth: 'M12 3l8 4.5v9L12 21l-8-4.5v-9zM12 12l8-4.5M12 12v9M12 12L4 7.5',
  cut: 'M6 9a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM6 21a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM20 4L8.1 15.9M14.5 14.5L20 20M8.1 8.1L12 12',
  go: 'M9 6l6 6-6 6',
  copy: 'M9 9h10v10H9zM5 15V5h10',
  check: 'M5 12l5 5L20 7',
  hand: 'M8 13V5.5a1.5 1.5 0 0 1 3 0V12M11 11.5v-2a1.5 1.5 0 0 1 3 0V12M14 10.5a1.5 1.5 0 0 1 3 0V15a6 6 0 0 1-6 6h-.5a6 6 0 0 1-4.6-2.2L3.5 16a1.6 1.6 0 0 1 2.4-2.1L8 16'
};

var catById = {}; CATS.forEach(function (c) { catById[c.id] = c; });
var effects = E.map(function (r, i) {
  var id = slug(r[1]);
  return { id: id, i: i, cat: r[0], name: r[1], aka: r[2], what: r[3], st: r[4], live: !!demos[id], meta: META[id] || {}, sub: SUB[id] || '' };
});
/* order: category, then subgroup (SUBS order), then live demos first, then the order in SUB.
   The grid, search, J/K and the inspector position all follow this one order. */
function subRank(e) { var i = (SUBS[e.cat] || []).indexOf(e.sub); return i < 0 ? 99 : i; }
var SUB_ORDER = Object.keys(SUB);   // inside a subgroup, the order the SUB map lists them in
function subPos(e) { var i = SUB_ORDER.indexOf(e.id); return i < 0 ? 999 : i; }
effects.sort(function (a, b) {
  var ca = CATS.indexOf(catById[a.cat]), cb = CATS.indexOf(catById[b.cat]);
  return ca - cb || subRank(a) - subRank(b) || (b.live - a.live) || subPos(a) - subPos(b) || a.i - b.i;
});
var byId = {}; effects.forEach(function (e) { byId[e.id] = e; });
var liveCount = effects.filter(function (e) { return e.live; }).length;

var body = document.body, content = $('#content'), nav = $('#nav'), qIn = $('#q'), clrBtn = $('#clr'), qKbd = $('#qk');
var titleEl = $('#title'), countEl = $('#count');
var S = { view: 'all', q: '', cur: null };

/* ---------- sidebar ----------
   Two zones, Basics and Effects. Each category folds out its subsections. A click jumps (smooth scroll), it never
   filters; the scrollspy below keeps the current category and subsection lit and the open fold in step. */
function navItem(view, label, icon, n, color, key) {
  return '<button class="ni" data-view="' + view + '"' + (color ? ' style="--c:' + color + '"' : '') + ' title="' + esc(label) + (key != null ? '  (' + key + ')' : '') + '">' +
    '<span class="ic">' + svgI(icon) + '</span><span class="lb">' + esc(label) + '</span><span class="ct">' + n + '</span></button>';
}
var ZONES = [['Basics', ['essentials', 'micro']], ['Effects', ['cursor', 'scroll', 'text', 'surface', 'layout', 'motion', 'depth']]];
function subsOf(cid) { /* SUBS order, then any subgroup the map forgot, so nothing is lost */
  var out = (SUBS[cid] || []).slice();
  effects.forEach(function (e) { if (e.cat === cid && out.indexOf(e.sub) < 0) out.push(e.sub); });
  return out.filter(function (sb) { return effects.some(function (e) { return e.cat === cid && e.sub === sb; }); });
}
function subId(cid, sb) { return 'sub-' + cid + '-' + (slug(sb) || 'other'); }
var navH = '';
ZONES.forEach(function (z) {
  navH += '<div class="grp">' + z[0] + '</div>';
  z[1].forEach(function (cid) {
    var c = catById[cid], k = CATS.indexOf(c) + 1, n = effects.filter(function (e) { return e.cat === cid; }).length;
    navH += '<div class="nc" data-cat="' + cid + '" style="--c:' + c.color + '">' +
      '<button class="ni" data-cat="' + cid + '" aria-expanded="false" aria-controls="ns-' + cid + '" title="' + esc(c.title) + '  (' + k + ')">' +
      '<span class="ic">' + svgI(ICON[cid]) + '</span><span class="lb">' + esc(c.title) + '</span><span class="ct">' + n + '</span>' +
      '<span class="chev" aria-hidden="true">' + svgI('M9 6l6 6-6 6') + '</span></button>' +
      '<div class="ns" id="ns-' + cid + '" inert><div class="ns-in"><div class="ns-rail">' +
      subsOf(cid).map(function (sb) {
        var m = effects.filter(function (e) { return e.cat === cid && e.sub === sb; }).length;
        return '<button class="nsi" data-cat="' + cid + '" data-sub="' + esc(sb) + '"><span class="lb">' + esc(sb || 'Other') + '</span><span class="ct">' + m + '</span></button>';
      }).join('') + '</div></div></div></div>';
  });
});
navH += '<div class="grp">Views</div>' + navItem('live', 'Live demos only', ICON.live, liveCount, null) + navItem('cut', 'Cut list', ICON.cut, CUT.length, '#ff5a4d');
nav.innerHTML = navH;
nav.addEventListener('click', function (ev) {
  var sb = ev.target.closest('.nsi'), b = ev.target.closest('.ni');
  if (sb) jumpTo(sb.dataset.cat, sb.dataset.sub);
  else if (b && b.dataset.cat) {
    /* the arrow, or a click on the category you are already in, folds it open or shut; otherwise it jumps */
    if (ev.target.closest('.chev') || b.dataset.cat === spyCat) { setFold(foldCat === b.dataset.cat ? null : b.dataset.cat); return; }
    jumpTo(b.dataset.cat);
  }
  else if (b) setView(S.view === b.dataset.view ? 'all' : b.dataset.view);   // a view is a toggle: click again for everything
  else return;
  body.classList.remove('navopen');
});

/* ---------- grid ---------- */
var STILL = {
  'fluid-cursor': 'M12 3c3 4.5 6 7.5 6 11a6 6 0 0 1-12 0c0-3.5 3-6.5 6-11z',
  'gravity-trail': 'M4 3h4v4H4zM10 8h4v4h-4zM15 14h4v4h-4zM9 20h2',
  'parallax-scrolling': 'M3 6h10M7 12h14M3 18h12',
  'sticky-scroll-reveal': 'M3 4h8v16H3zM14 6h7M14 10h7M14 14h7M14 18h4',
  'tracing-beam': 'M6 3v5a3 3 0 0 0 3 3h6a3 3 0 0 1 3 3v7',
  'scroll-stack': 'M5 10h14v10H5zM7 7h10M9 4h6',
  'kinetic-typography-on-scroll': 'M3 7V5h10v2M8 5v14M14 13h7M17.5 13v6',
  'split-flap-board': 'M3 5h8v14H3zM13 5h8v14h-8zM3 12h8M13 12h8',
  'liquid-glass': 'M12 4a8 8 0 1 0 0 16 8 8 0 0 0 0-16zM8 10a4 4 0 0 1 4-3',
  'metallic-paint': 'M12 3l2 7 7 2-7 2-2 7-2-7-7-2 7-2z',
  'bento-grid': 'M4 4h9v7H4zM15 4h5v16h-5zM4 13h9v7H4z',
  'layout-grid': 'M4 4h16v16H4zM13 11l5-5M14 6h4v4',
  'view-transitions': 'M3 6h7v12H3zM14 6h7v12h-7zM7 12h10M15 10l2 2-2 2',
  'disintegrating-gallery': 'M4 6h10v12H4zM16 6h2v2h-2zM19 10h2v2h-2zM16 14h2v2h-2zM19 17h2v2h-2z',
  'webgpu-cloth-carousel': 'M4 6c4-2 6 2 10 0s6-2 6-2v12s-2 0-6 2-6-2-10 0z'
};
function still(e, label) { return '<div class="still">' + (label ? '<em>No demo yet</em>' : '') + svgI(STILL[e.id] || ICON[e.cat]) + '</div>'; }
/* ---------- action hints ----------
   A small chip on each interactive stage says what to do (META act, such as 'Drag or click'). It fades out after the
   first real interaction with that tile and comes back after some idle seconds. On a tile with an inner scroll area it
   also shows the scroll guard's state: "Scrolling inside" while the tile has the wheel. */
var TOUCH = matchMedia('(hover: none)').matches;
var VERB = { // verb: [mouse label, touch label, icon]
  Hover: ['Hover', 'Tap', ICON.cursor], Move: ['Move', 'Drag', ICON.cursor], Drag: ['Drag', 'Drag', 'M12 3v18M3 12h18M9 6l3-3 3 3M9 18l3 3 3-3M6 9l-3 3 3 3M18 9l3 3-3 3'],
  Click: ['Click', 'Tap', 'M9 11.5V5.5a1.5 1.5 0 0 1 3 0V11M12 10.5V9a1.5 1.5 0 0 1 3 0v2M15 10.5a1.5 1.5 0 0 1 3 0V15a6 6 0 0 1-6 6h-.5a6 6 0 0 1-4.6-2.2L4.5 16a1.6 1.6 0 0 1 2.4-2.1L9 16'],
  Hold: ['Hold', 'Hold', 'M12 21a8 8 0 1 0 0-16 8 8 0 0 0 0 16zM12 9v4l2.5 1.5M10 2.5h4'],
  Scroll: ['Scroll', 'Scroll', ICON.scroll], Page: ['Scroll the page', 'Scroll the page', ICON.scroll],
  Type: ['Type', 'Type', 'M3 7h18v11H3zM7 11h.01M11 11h.01M15 11h.01M8 14.5h8'], Keys: ['Press keys', 'Press keys', 'M3 7h18v11H3zM7 11h.01M11 11h.01M15 11h.01M8 14.5h8'],
  Tab: ['Press Tab', 'Tap', 'M3 7h18v11H3zM7 11h.01M11 11h.01M15 11h.01M8 14.5h8'],
  Swipe: ['Swipe', 'Swipe', 'M4 12h16M8 8l-4 4 4 4M16 8l4 4-4 4'],
  Watch: ['Watch', 'Watch', 'M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6S2 12 2 12zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z']
};
var HINT_CORNER = 'tl'; // the corner that covers the least demo content across all tiles (measured); META hc overrides it per tile
function actLabel(act, guarded) {
  var seen = {}, words = act.split(' or ').map(function (v) {
    v = v.charAt(0).toUpperCase() + v.slice(1);
    var w = VERB[v] ? VERB[v][TOUCH ? 1 : 0] : v;
    if (v === 'Scroll' && guarded) w = (TOUCH ? 'Tap' : 'Hover') + ', then scroll';
    return w;
  }).filter(function (w) { var k = w.toLowerCase(); if (seen[k]) return false; seen[k] = 1; return true; });
  return words.map(function (w, i) { return i ? w.charAt(0).toLowerCase() + w.slice(1) : w; }).join(' or ');
}
function actHint(e, stage, wrap, x) {
  var act = e.meta.act; if (!act) return;
  var root = stage.firstElementChild; // a Move tile: a finger drag must reach the demo, after a tap (a swipe still scrolls the page)
  if (TOUCH && /^Move/.test(act) && root && getComputedStyle(root).touchAction !== 'none') { root.style.touchAction = 'none'; x.dragArea(root); }
  sgScan(stage); stage._sg.scanned = true;
  var first = act.split(' or ')[0], guarded = !!stage.querySelector('.sg-s, .sg-z'), label = actLabel(act, guarded);
  if (TOUCH && !guarded && /^(Move|Drag)/.test(act) && stage.querySelector('.sg-t')) label = 'Tap, then ' + label.replace(/ or tap$/, '').toLowerCase();
  var chip = el('<span class="ah ah-' + (e.meta.hc || HINT_CORNER) + '" aria-hidden="true"><span class="ah-a">' + svgI((VERB[TOUCH && first === 'Move' ? 'Drag' : TOUCH && (first === 'Hover' || first === 'Tab') ? 'Click' : first] || VERB.Click)[2]) + '<b>' + esc(label) + '</b></span>' +
    (guarded ? '<span class="ah-s">' + svgI(ICON.scroll) + '<b>Scrolling inside</b></span>' : '') + '</span>');
  wrap.appendChild(chip);
  if (first === 'Watch') return;
  var used = false, on = false, over = false, idle = 0, run = 0, px = null, py = 0;
  function show(v) { chip.classList.toggle('ah-off', !v); }
  function back() { if (over || on) { idle = setTimeout(back, 1500); return; } used = false; run = 0; show(true); }
  function use() { used = true; if (!on) show(false); clearTimeout(idle); idle = setTimeout(back, 7000); }
  x.offs.push(function () { clearTimeout(idle); });
  ['keydown', 'input'].forEach(function (t) { x.on(stage, t, use, { passive: true }); });
  x.on(stage, 'pointerdown', function (ev) { if (ev.pointerType !== 'touch') use(); }, { passive: true }); // a finger may only be scrolling the page
  x.on(stage, 'click', function () { if (SG.downType === 'touch') use(); }, { passive: true });
  x.on(stage, 'pointerup', function (ev) { if (ev.pointerType === 'touch') use(); }, { passive: true }); // a touch drag that the tile kept (no pointercancel)
  x.on(stage, 'wheel', function () { if (x.engaged()) use(); }, { passive: true });
  x.on(stage, 'scroll', function () { if (x.engaged()) use(); }, { capture: true, passive: true }); // a finger scrolling inside
  x.on(stage, 'pointerenter', function () { over = true; px = null; });
  x.on(stage, 'pointerleave', function () { over = false; });
  if (/Hover|Move/.test(act)) x.on(stage, 'pointermove', function (ev) { // hovering is the interaction: count real travel
    if (px !== null) run += Math.abs(ev.clientX - px) + Math.abs(ev.clientY - py);
    px = ev.clientX; py = ev.clientY; if (run > 90 && !used) use();
  }, { passive: true });
  x.onEngage(function (v) { if (!guarded) return; on = v; wrap.classList.toggle('sg-on', v); chip.classList.toggle('ah-sg', v); if (v) show(true); else if (used) show(false); });
}

var cards = [];
/* One continuous page: a heading per category, and each subsection in its own soft box with its name on the top edge. */
CATS.forEach(function (c) {
  var list = effects.filter(function (e) { return e.cat === c.id; });
  var sec = el('<section class="sec" data-cat="' + c.id + '" id="cat-' + c.id + '" style="--c:' + c.color + '" aria-labelledby="h-' + c.id + '">' +
    '<header class="sec-h"><i class="sw" aria-hidden="true"></i><h2 id="h-' + c.id + '">' + esc(c.title) + '</h2><span class="num"></span>' +
    '<p class="blurb">' + esc(c.blurb) + '</p></header></section>');
  subsOf(c.id).forEach(function (sb) {
    var items = list.filter(function (e) { return e.sub === sb; });
    var box = el('<div class="sbox" role="group" data-cat="' + c.id + '" data-sub="' + esc(sb) + '" id="' + subId(c.id, sb) + '" aria-label="' + esc(sb || 'Other') + '">' +
      '<div class="sbox-l"><b>' + esc(sb || 'Other') + '</b><span class="num"></span></div><div class="grid"></div></div>');
    var grid = $('.grid', box);
    items.forEach(function (e) {
      var card = document.createElement('article');
      card.className = 'card'; card.dataset.id = e.id; card.style.setProperty('--cat', c.color);
      card.innerHTML = '<div class="stw"><div class="stage' + (e.meta.bg ? ' bg-' + e.meta.bg : '') + '"></div></div>' +
        '<div class="foot"><button class="name" aria-label="Open ' + esc(e.name) + '"><i class="d"></i><span class="t">' + esc(e.name) + '</span><span class="go"><b>Open</b>' + svgI(ICON.go) + '</span></button></div>';
      var stage = $('.stage', card);
      if (e.live) { var cx = new Ctx(stage); demos[e.id](stage, cx); e.cx = cx; }
      else { stage.innerHTML = still(e); stage.classList.add('nodemo'); stage.addEventListener('click', function () { openInsp(e.id); }); }
      $('.name', card).addEventListener('click', function () { openInsp(e.id); });
      grid.appendChild(card);
      e.card = card; e.sec = sec; e.box = box; cards.push(e);
    });
    sec.appendChild(box);
  });
  content.appendChild(sec);
});
/* the J/K order follows the page, box by box */
cards.sort(function (a, b) { return a.card.compareDocumentPosition(b.card) & 2 ? 1 : -1; });

/* hints go on once the grid is in the page, so the scroll guard can measure each stage */
cards.forEach(function (e) { if (e.live) actHint(e, $('.stage', e.card), $('.stw', e.card), e.cx); });

var emptyEl = el('<div class="empty" hidden><b></b><span>Try a shorter word, or another name for it, like glow, tilt or blur.</span><br><button type="button">Clear search</button></div>');
content.appendChild(emptyEl);
$('button', emptyEl).addEventListener('click', function () { setQ(''); qIn.focus(); });

var cutEl = el('<section class="sec cutview" hidden></section>');
content.appendChild(cutEl);

/* ---------- filtering ---------- */
function matches(e, words) {
  if (!words.length) return true;
  var hay = (e.name + ' ' + e.aka + ' ' + e.what + ' ' + catById[e.cat].title + ' ' + e.sub).toLowerCase();
  return words.every(function (w) { return hay.indexOf(w) >= 0; });
}
function visible() { return cards.filter(function (e) { return !e.card.hidden && !e.sec.hidden; }); }

function apply() {
  var words = S.q.toLowerCase().split(/\s+/).filter(Boolean), searching = words.length > 0, isCut = S.view === 'cut' && !searching;
  var n = 0;
  cards.forEach(function (e) {
    var inView = searching || S.view === 'all' || (S.view === 'live' && e.live);
    e.card.hidden = isCut || !(inView && matches(e, words));
  });
  [].forEach.call(content.querySelectorAll('.sbox'), function (box) {
    var k = box.querySelectorAll('.card:not([hidden])').length;
    box.hidden = k === 0; $('.sbox-l .num', box).textContent = k;
  });
  CATS.forEach(function (c) {
    var sec = content.querySelector('.sec[data-cat="' + c.id + '"]');
    var k = cards.filter(function (e) { return e.cat === c.id && !e.card.hidden; }).length;
    sec.hidden = k === 0; $('.sec-h .num', sec).textContent = k; n += k;
    var nc = nav.querySelector('.nc[data-cat="' + c.id + '"]'); nc.classList.toggle('zero', k === 0);
  });
  cutEl.hidden = !isCut; if (isCut) renderCut();
  emptyEl.hidden = isCut || n > 0;
  if (!emptyEl.hidden) $('b', emptyEl).textContent = 'Nothing matches “' + S.q.trim() + '”';
  var label = searching ? 'Search' : S.view === 'live' ? 'Live demos' : isCut ? 'Cut list' : 'All effects';
  titleEl.firstChild.nodeValue = label + ' ';
  countEl.textContent = isCut ? CUT.length : n;
  [].forEach.call(nav.querySelectorAll('.ni[data-view]'), function (b) { b.setAttribute('aria-current', !searching && b.dataset.view === S.view); });
  clrBtn.hidden = !S.q; qKbd.hidden = !!S.q;
  if (S.cur && (byId[S.cur].card.hidden)) closeInsp(true);
  else if (S.cur) updatePos();
  spyPinY = null; spyNow();
}
function setView(v) {
  if (!(v === 'all' || v === 'live' || v === 'cut')) v = 'all';
  S.view = v; if (S.q) { S.q = ''; qIn.value = ''; }
  anchorPad.style.height = '0'; apply(); writeHash(); window.scrollTo(0, 0);
}

/* ---------- jump + scrollspy ---------- */
var foldCat = null;
function setFold(cid) { /* folds open only on request: the arrow, or a second click on the current category */
  foldCat = cid;
  [].forEach.call(nav.querySelectorAll('.nc'), function (nc) {
    var on = nc.dataset.cat === cid;
    $('.ni', nc).setAttribute('aria-expanded', on); nc.classList.toggle('open', on); $('.ns', nc).inert = !on;
  });
  if (cid) setTimeout(keepNavInView, RM ? 0 : 320);
}
var spyCat = null, spySub = null, spyLock = false, spyIdle = 0, spyRaf = 0, spyPinY = null, spyTarget = null;
function setActive(cid, sb) {
  if (cid === spyCat && sb === spySub) return;
  var catChanged = cid !== spyCat; spyCat = cid; spySub = sb;
  [].forEach.call(nav.querySelectorAll('.nc'), function (nc) {
    $('.ni', nc).setAttribute('aria-current', nc.dataset.cat === cid);
  });
  if (catChanged && foldCat && foldCat !== cid) setFold(null);   // an open fold closes once you leave its category
  [].forEach.call(nav.querySelectorAll('.nsi'), function (b) { b.setAttribute('aria-current', b.dataset.cat === cid && b.dataset.sub === sb); });
  keepNavInView();
}
function keepNavInView() { /* scroll only the sidebar, never the page */
  var t = nav.querySelector('.nsi[aria-current="true"]') || nav.querySelector('.nc .ni[aria-current="true"]'); if (!t) return;
  var nr = nav.getBoundingClientRect(), r = t.getBoundingClientRect(), head = $('.ni', t.closest('.nc')).getBoundingClientRect();
  if (head.top < nr.top + 8) nav.scrollTo({ top: nav.scrollTop + head.top - nr.top - 8, behavior: RM ? 'auto' : 'smooth' });
  else if (r.bottom > nr.bottom - 8) nav.scrollTo({ top: nav.scrollTop + r.bottom - nr.bottom + 8, behavior: RM ? 'auto' : 'smooth' });
}
function spyNow() {
  if (spyLock) return;
  /* after a jump the clicked item stays lit until the page moves again (near the page end a box cannot reach the bar) */
  if (spyPinY != null) { if (Math.abs(window.scrollY - spyPinY) < 2) return; spyPinY = null; }
  var secs = [].filter.call(content.querySelectorAll('.sec[data-cat]'), function (x) { return !x.hidden; });
  if (!secs.length) { setActive(null, null); return; }
  var vh = window.innerHeight, line = $('.bar').getBoundingClientRect().bottom + Math.min(140, vh * .22), cur = secs[0];
  /* near the page end the reading line slides down to the window bottom, so the last boxes light in order on any screen size */
  var left = document.documentElement.scrollHeight - vh - window.scrollY, reach = vh - line;
  if (left < reach) line += reach - Math.max(0, left);
  secs.forEach(function (x) { if (x.getBoundingClientRect().top <= line) cur = x; });
  var boxes = [].filter.call(cur.querySelectorAll('.sbox'), function (x) { return !x.hidden; }), sb = boxes[0];
  boxes.forEach(function (x) { if (x.getBoundingClientRect().top <= line) sb = x; });
  setActive(cur.dataset.cat, sb ? sb.dataset.sub : null);
}
window.addEventListener('scroll', function () {
  if (spyLock) { clearTimeout(spyIdle); spyIdle = setTimeout(unlockSpy, 140); return; }
  if (!spyRaf) spyRaf = requestAnimationFrame(function () { spyRaf = 0; spyNow(); });
}, { passive: true });
window.addEventListener('resize', function () { spyNow(); }, { passive: true });
function unlockSpy() { /* pin only when the jump really arrived (or hit the page end); if the reader scrolled away, spy as usual */
  spyLock = false;
  var t = spyTarget, end = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
  var there = t && Math.abs(t.getBoundingClientRect().top - parseFloat(getComputedStyle(t).scrollMarginTop)) < 4;
  spyTarget = null;
  if (t && (there || (end && t.getBoundingClientRect().top < window.innerHeight))) spyPinY = window.scrollY; else spyNow();
}
function jumpTo(cid, sb, instant) {
  if (S.q || S.view === 'cut') { S.q = ''; qIn.value = ''; S.view = 'all'; anchorPad.style.height = '0'; apply(); writeHash(); }
  var sec = content.querySelector('.sec[data-cat="' + cid + '"]'); if (!sec) return;
  var target = sb != null ? document.getElementById(subId(cid, sb)) : sec;
  if (!target || target.hidden || sec.hidden) { S.view = 'all'; apply(); writeHash(); target = sb != null ? document.getElementById(subId(cid, sb)) : sec; }
  var firstBox = [].filter.call(sec.querySelectorAll('.sbox'), function (x) { return !x.hidden; })[0];
  spyLock = true; spyPinY = null; spyTarget = target; setActive(cid, sb != null ? sb : firstBox ? firstBox.dataset.sub : null);
  target.scrollIntoView({ block: 'start', behavior: RM || instant ? 'auto' : 'smooth' });
  clearTimeout(spyIdle); spyIdle = setTimeout(unlockSpy, RM || instant ? 60 : 260);   // released once scrolling goes quiet
  if (sb != null && !RM) { target.classList.remove('hit'); void target.offsetWidth; target.classList.add('hit'); }
}
content.addEventListener('animationend', function (ev) { if (ev.animationName === 'sbox-hit') ev.target.classList.remove('hit'); });
function setQ(q) { S.q = q; if (qIn.value !== q) qIn.value = q; anchorPad.style.height = '0'; apply(); window.scrollTo(0, 0); }
qIn.addEventListener('input', function () { setQ(qIn.value); });
clrBtn.addEventListener('click', function () { setQ(''); qIn.focus(); });

function writeHash() { history.replaceState(null, '', '#' + S.view + (S.cur ? '/' + S.cur : '')); }

/* ---------- cut list ---------- */
var decisions = {};
function renderCut() {
  var yes = 0, no = 0; CUT.forEach(function (c) { if (decisions[c[0]] === 'y') yes++; else if (decisions[c[0]] === 'n') no++; });
  var h = '<div class="cutbar"><span class="pill num">' + yes + ' cut</span><span class="pill num">' + no + ' kept</span><span class="pill num">' + (CUT.length - yes - no) + ' open</span><button type="button" id="copyDec">Copy decisions</button></div><div class="grid" style="margin-top:12px">';
  CUT.forEach(function (c) {
    var d = decisions[c[0]];
    h += '<article class="card cutcard' + (d === 'y' ? ' isCut' : '') + '" style="--cat:#ff5a4d" data-n="' + esc(c[0]) + '" title="' + esc(c[1]) + '"><div class="mini">' + MINI[c[2]] + '</div>' +
      '<div class="foot"><span class="name"><i class="d"></i><span class="t">' + esc(c[0]) + '</span></span>' +
      '<button class="vote y" aria-pressed="' + (d === 'y') + '">Cut</button><button class="vote n" aria-pressed="' + (d === 'n') + '">Keep</button></div></article>';
  });
  cutEl.innerHTML = h + '</div>';
}
cutEl.addEventListener('click', function (ev) {
  var card = ev.target.closest('.cutcard'), b = ev.target.closest('.vote');
  if (b && card) { var n = card.dataset.n, v = b.classList.contains('y') ? 'y' : 'n'; decisions[n] = decisions[n] === v ? undefined : v; renderCut(); return; }
  if (ev.target.id === 'copyDec') {
    function pick(k) { return CUT.filter(function (c) { return decisions[c[0]] === k; }).map(function (c) { return c[0]; }).join(', '); }
    copyText('Cut: ' + pick('y') + '\nKeep: ' + pick('n') + '\nOpen: ' + CUT.filter(function (c) { return !decisions[c[0]]; }).map(function (c) { return c[0]; }).join(', '), 'Decisions copied');
  }
});

/* ---------- copy + toast ---------- */
var toastEl = $('#toast'), toastT = 0;
function toast(msg) { toastEl.innerHTML = svgI(ICON.check) + esc(msg); toastEl.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(function () { toastEl.classList.remove('on'); }, 1600); }
function copyText(txt, msg, btn) {
  function done() {
    toast(msg);
    if (btn) { btn.classList.add('done'); btn.lastChild.nodeValue = 'Copied'; setTimeout(function () { btn.classList.remove('done'); btn.lastChild.nodeValue = 'Copy'; }, 1400); }
  }
  function fallback() { var ta = document.createElement('textarea'); ta.value = txt; ta.style.position = 'fixed'; ta.style.opacity = '0'; document.body.appendChild(ta); ta.select(); try { document.execCommand('copy'); } catch (e) {} ta.remove(); done(); }
  if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(txt).then(done, fallback); else fallback();
}

/* ---------- inspector ---------- */
var insp = $('#insp'), inBody = $('#in-body'), crumb = $('#crumb'), posEl = $('#pos'), scrim = $('#scrim'), drCtx = null, closeT = 0;
/* Opening or closing the inspector changes the grid's width, so cards reflow (3 to 2 columns). The width change
   is instant (see .main in shell.css), so we can apply it, read the card's new position and scroll back in the
   same frame, before anything is painted: the card stays exactly where it was, with no visible jump. */
var anchorPad = el('<div class="anchor-pad" aria-hidden="true"></div>');
content.appendChild(anchorPad);
function anchorCard(card, apply) {
  var y0 = card.getBoundingClientRect().top;
  apply();
  anchorPad.style.height = '0';
  var dy = card.getBoundingClientRect().top - y0;   // forces layout now
  if (Math.abs(dy) > .5) {
    /* a card in the last rows can need more scroll than the page has: lend it the missing height */
    var doc = document.documentElement, short = window.scrollY + dy - (doc.scrollHeight - window.innerHeight);
    if (short > 0) anchorPad.style.height = Math.ceil(short) + 'px';
    window.scrollBy(0, dy);
  }
}
function openInsp(id, keepFocus) {
  var e = byId[id], cat = catById[e.cat]; if (!e) return;
  clearTimeout(closeT);
  var wasOpen = body.classList.contains('inspecting');
  if (drCtx) { drCtx.destroy(); drCtx = null; }
  if (S.cur && byId[S.cur]) byId[S.cur].card.classList.remove('cur');
  S.cur = id; e.card.classList.add('cur');
  insp.style.setProperty('--cat', cat.color);
  crumb.innerHTML = '<i></i>' + esc(cat.title);
  var code = CODE[id];
  inBody.innerHTML = '<h2 id="in-title">' + esc(e.name) + '</h2>' +
    '<div class="akas">' + e.aka.split(', ').map(function (a) { return '<span>' + esc(a) + '</span>'; }).join('') + '</div>' +
    '<p class="what">' + esc(e.what) + '</p>' +
    '<div class="stw in-stw"><div class="stage in-stage' + (e.meta.bg ? ' bg-' + e.meta.bg : '') + '"></div></div>' +
    (e.live ? '<p class="hint">' + svgI(ICON.hand) + esc((e.meta.hint || 'try it').replace(/^./, function (c) { return c.toUpperCase(); })) + '</p>' : '') +
    '<div class="code"><div class="code-h">' + svgI('M8 7l-5 5 5 5M16 7l5 5-5 5') + 'Code' +
    (code ? '<button class="copy" type="button">' + svgI(ICON.copy) + 'Copy</button></div><pre><code></code></pre>' : '</div><p class="nocode">The snippet arrives with the demo.</p>') + '</div>';
  var stage = $('.in-stage', inBody);
  if (e.live) { drCtx = new Ctx(stage); demos[id](stage, drCtx); actHint(e, stage, $('.in-stw', inBody), drCtx); }
  else stage.innerHTML = still(e, true);
  if (code) {
    $('code', inBody).textContent = code;
    var cb = $('.copy', inBody); cb.addEventListener('click', function () { copyText(code, e.name + ' code copied', cb); });
  }
  inBody.scrollTop = 0;
  if (!wasOpen) anchorCard(e.card, function () { body.classList.add('inspecting'); });
  else e.card.scrollIntoView({ block: 'nearest', behavior: RM ? 'auto' : 'smooth' });
  updatePos(); writeHash();
  if (!keepFocus) $('#close').focus({ preventScroll: true });
}
function updatePos() { var v = visible(), i = v.indexOf(byId[S.cur]); posEl.textContent = (i + 1) + ' / ' + v.length; }
function step(d) {
  var v = visible(); if (!v.length || !S.cur) return;
  var i = v.indexOf(byId[S.cur]); i = (i + d + v.length) % v.length;
  var active = document.activeElement, inGrid = active && active.classList && active.classList.contains('name');
  openInsp(v[i].id, true);
  if (inGrid) $('.name', v[i].card).focus({ preventScroll: true });
}
function closeInsp(silent) {
  if (!S.cur) return;
  var e = byId[S.cur]; e.card.classList.remove('cur');
  if (!e.card.hidden) anchorCard(e.card, function () { body.classList.remove('inspecting'); });
  else body.classList.remove('inspecting');
  S.cur = null;
  if (drCtx) { drCtx.destroy(); drCtx = null; }
  closeT = setTimeout(function () { if (!S.cur) inBody.innerHTML = ''; }, 300);
  writeHash();
  if (!silent && !e.card.hidden) $('.name', e.card).focus({ preventScroll: true });
}
$('#prev').addEventListener('click', function () { step(-1); });
$('#next').addEventListener('click', function () { step(1); });
$('#close').addEventListener('click', function () { closeInsp(); });
scrim.addEventListener('click', function () { if (body.classList.contains('navopen')) body.classList.remove('navopen'); else closeInsp(); });

/* ---------- density + sidebar ---------- */
var dC = $('#dComfy'), dK = $('#dCompact');
function setDensity(compact) {
  body.classList.toggle('compact', compact); dC.setAttribute('aria-pressed', !compact); dK.setAttribute('aria-pressed', compact);
  try { localStorage.setItem('fx-density', compact ? 'compact' : 'comfy'); } catch (err) {}
}
dC.addEventListener('click', function () { setDensity(false); });
dK.addEventListener('click', function () { setDensity(true); });
function setCollapsed(c) {
  body.classList.toggle('collapsed', c);
  $('#collapse').setAttribute('aria-label', c ? 'Expand sidebar' : 'Collapse sidebar');
  try { localStorage.setItem('fx-side', c ? '1' : '0'); } catch (err) {}
}
$('#collapse').addEventListener('click', function () { setCollapsed(!body.classList.contains('collapsed')); });
$('#menu').addEventListener('click', function () { body.classList.add('navopen'); });

/* ---------- keyboard ---------- */
function typing(t) { return t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.isContentEditable); }
function gridMove(from, key) {
  var names = visible().map(function (e) { return $('.name', e.card); }), i = names.indexOf(from);
  if (i < 0) return null;
  if (key === 'ArrowRight') return names[Math.min(i + 1, names.length - 1)];
  if (key === 'ArrowLeft') return names[Math.max(i - 1, 0)];
  var r = from.getBoundingClientRect(), best = null, bd = 1e9, down = key === 'ArrowDown';
  names.forEach(function (n) {
    var q = n.getBoundingClientRect(), dy = q.top - r.top;
    if (down ? dy <= 4 : dy >= -4) return;
    var d = Math.abs(dy) * 4 + Math.abs(q.left - r.left);
    if (d < bd) { bd = d; best = n; }
  });
  return best;
}
document.addEventListener('keydown', function (ev) {
  var t = ev.target, k = ev.key, mod = ev.ctrlKey || ev.metaKey;
  if (ev.defaultPrevented) return;   // a demo already used this key (arrow keys in a tab list, Esc in a menu)
  if ((mod && k.toLowerCase() === 'k') || (k === '/' && !typing(t))) { ev.preventDefault(); qIn.focus(); qIn.select(); return; }
  if (t === qIn) {
    if (k === 'Escape') { ev.preventDefault(); if (qIn.value) setQ(''); else qIn.blur(); }
    else if (k === 'Enter' || k === 'ArrowDown') {
      var v = visible(); if (!v.length) return; ev.preventDefault();
      if (k === 'Enter') openInsp(v[0].id, true);
      $('.name', v[0].card).focus({ preventScroll: true });
    }
    return;
  }
  if (typing(t) || ev.altKey || mod) return;
  if (k === 'Escape') { if (body.classList.contains('navopen')) body.classList.remove('navopen'); else closeInsp(); return; }
  if (t.classList && t.classList.contains('name') && /^Arrow/.test(k)) {
    var nx = gridMove(t, k);
    if (nx) { ev.preventDefault(); nx.focus(); nx.scrollIntoView({ block: 'nearest' }); if (S.cur) openInsp(nx.closest('.card').dataset.id, true); }
    return;
  }
  if (S.cur) {
    if (k === 'j' || k === 'J' || k === 'ArrowRight') { ev.preventDefault(); step(1); return; }
    if (k === 'k' || k === 'K' || k === 'ArrowLeft') { ev.preventDefault(); step(-1); return; }
    if ((k === 'c' || k === 'C') && $('.copy', inBody)) { ev.preventDefault(); $('.copy', inBody).click(); return; }
  } else if (k === 'j' || k === 'J') {
    var vv = visible(); if (vv.length) { ev.preventDefault(); openInsp(vv[0].id); } return;
  }
  if (k === '[') { setCollapsed(!body.classList.contains('collapsed')); return; }
  if (k === 'd' || k === 'D') { setDensity(!body.classList.contains('compact')); return; }
  if (k === '0') { setView('all'); return; }
  if (/^[1-9]$/.test(k) && CATS[+k - 1]) { ev.preventDefault(); jumpTo(CATS[+k - 1].id); }
});
/* simple focus trap only when the inspector covers the page (narrow screens) */
insp.addEventListener('keydown', function (ev) {
  if (ev.key !== 'Tab' || window.innerWidth >= 1280) return;
  var f = [].slice.call(insp.querySelectorAll('button, [href], [tabindex]:not([tabindex="-1"])')).filter(function (n) { return n.offsetParent !== null; });
  if (!f.length) return; var first = f[0], last = f[f.length - 1];
  if (ev.shiftKey && document.activeElement === first) { ev.preventDefault(); last.focus(); }
  else if (!ev.shiftKey && document.activeElement === last) { ev.preventDefault(); first.focus(); }
});

/* ---------- start ---------- */
try { if (localStorage.getItem('fx-density') === 'compact') setDensity(true); if (localStorage.getItem('fx-side') === '1') setCollapsed(true); } catch (err) {}
var h0 = location.hash.slice(1).split('/');
S.view = (h0[0] === 'live' || h0[0] === 'cut') ? h0[0] : 'all';
apply();
if (catById[h0[0]]) jumpTo(h0[0], null, true);
if (h0[1] && byId[h0[1]] && !byId[h0[1]].card.hidden) openInsp(h0[1], true);
})();
