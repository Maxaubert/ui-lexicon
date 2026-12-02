
/* ================= shell ================= */
function svgI(d, cls) { return '<svg class="i' + (cls ? ' ' + cls : '') + '" viewBox="0 0 24 24"><path d="' + d + '"/></svg>'; }
var ICON = {
  all: 'M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z',
  live: 'M3 12h4l2.5-6 5 12 2.5-6h4',
  essentials: 'M8 6h8a6 6 0 0 1 0 12H8A6 6 0 0 1 8 6zM16 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6z',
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
var effects = E.map(function (r) {
  var id = slug(r[1]);
  return { id: id, cat: r[0], name: r[1], aka: r[2], what: r[3], st: r[4], live: !!demos[id], meta: META[id] || {} };
});
/* order: category order, live demos first inside a category */
effects.sort(function (a, b) {
  var ca = CATS.indexOf(catById[a.cat]), cb = CATS.indexOf(catById[b.cat]);
  return ca - cb || (b.live - a.live);
});
var byId = {}; effects.forEach(function (e) { byId[e.id] = e; });
var liveCount = effects.filter(function (e) { return e.live; }).length;

var body = document.body, content = $('#content'), nav = $('#nav'), qIn = $('#q'), clrBtn = $('#clr'), qKbd = $('#qk');
var titleEl = $('#title'), countEl = $('#count');
var S = { view: 'all', q: '', cur: null };

/* ---------- sidebar ---------- */
function navItem(view, label, icon, n, color, key) {
  return '<button class="ni" data-view="' + view + '"' + (color ? ' style="--c:' + color + '"' : '') + ' title="' + esc(label) + (key != null ? '  (' + key + ')' : '') + '">' +
    '<span class="ic">' + svgI(icon) + '</span><span class="lb">' + esc(label) + '</span><span class="ct">' + n + '</span></button>';
}
var navH = navItem('all', 'All effects', ICON.all, effects.length, null, 0) + navItem('live', 'Live demos', ICON.live, liveCount, null) + '<div class="grp">Categories</div>';
CATS.forEach(function (c, i) { navH += navItem(c.id, c.title, ICON[c.id], effects.filter(function (e) { return e.cat === c.id; }).length, c.color, i + 1); });
navH += '<div class="grp">Review</div>' + navItem('cut', 'Cut list', ICON.cut, CUT.length, '#ff5a4d');
nav.innerHTML = navH;
nav.addEventListener('click', function (ev) { var b = ev.target.closest('.ni'); if (!b) return; setView(b.dataset.view); body.classList.remove('navopen'); });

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
var cards = [];
CATS.forEach(function (c) {
  var list = effects.filter(function (e) { return e.cat === c.id; });
  var sec = el('<section class="sec" data-cat="' + c.id + '"><div class="sec-h" style="--c:' + c.color + '"><i class="sw"></i><b>' + esc(c.title) + '</b><span class="num"></span></div><div class="grid"></div></section>');
  var grid = $('.grid', sec);
  list.forEach(function (e) {
    var card = document.createElement('article');
    card.className = 'card'; card.dataset.id = e.id; card.style.setProperty('--cat', c.color);
    card.innerHTML = '<div class="stage' + (e.meta.bg ? ' bg-' + e.meta.bg : '') + '"></div>' +
      '<div class="foot"><button class="name" aria-label="Open ' + esc(e.name) + '"><i class="d"></i><span class="t">' + esc(e.name) + '</span><span class="go"><b>Open</b>' + svgI(ICON.go) + '</span></button></div>';
    var stage = $('.stage', card);
    if (e.live) demos[e.id](stage, new Ctx(stage));
    else { stage.innerHTML = still(e); stage.classList.add('nodemo'); stage.addEventListener('click', function () { openInsp(e.id); }); }
    $('.name', card).addEventListener('click', function () { openInsp(e.id); });
    grid.appendChild(card);
    e.card = card; e.sec = sec; cards.push(e);
  });
  content.appendChild(sec);
});

var emptyEl = el('<div class="empty" hidden><b></b><span>Try a shorter word, or another name for it, like glow, tilt or blur.</span><br><button type="button">Clear search</button></div>');
content.appendChild(emptyEl);
$('button', emptyEl).addEventListener('click', function () { setQ(''); qIn.focus(); });

var cutEl = el('<section class="sec cutview" hidden></section>');
content.appendChild(cutEl);

/* ---------- filtering ---------- */
function matches(e, words) {
  if (!words.length) return true;
  var hay = (e.name + ' ' + e.aka + ' ' + e.what + ' ' + catById[e.cat].title).toLowerCase();
  return words.every(function (w) { return hay.indexOf(w) >= 0; });
}
function visible() { return cards.filter(function (e) { return !e.card.hidden && !e.sec.hidden; }); }

function apply() {
  var words = S.q.toLowerCase().split(/\s+/).filter(Boolean), searching = words.length > 0, isCut = S.view === 'cut' && !searching;
  body.classList.toggle('single', !searching && !!catById[S.view]);
  var n = 0;
  cards.forEach(function (e) {
    var inView = searching || S.view === 'all' || (S.view === 'live' && e.live) || S.view === e.cat;
    e.card.hidden = isCut || !(inView && matches(e, words));
  });
  CATS.forEach(function (c) {
    var sec = content.querySelector('.sec[data-cat="' + c.id + '"]');
    var k = cards.filter(function (e) { return e.cat === c.id && !e.card.hidden; }).length;
    sec.hidden = k === 0; $('.sec-h .num', sec).textContent = k; n += k;
  });
  cutEl.hidden = !isCut; if (isCut) renderCut();
  emptyEl.hidden = isCut || n > 0;
  if (!emptyEl.hidden) $('b', emptyEl).textContent = 'Nothing matches “' + S.q.trim() + '”';
  var label = searching ? 'Search' : S.view === 'all' ? 'All effects' : S.view === 'live' ? 'Live demos' : isCut ? 'Cut list' : catById[S.view].title;
  titleEl.firstChild.nodeValue = label + ' ';
  countEl.textContent = isCut ? CUT.length : n;
  [].forEach.call(nav.querySelectorAll('.ni'), function (b) { b.setAttribute('aria-current', !searching && b.dataset.view === S.view); });
  clrBtn.hidden = !S.q; qKbd.hidden = !!S.q;
  if (S.cur && (byId[S.cur].card.hidden)) closeInsp(true);
  else if (S.cur) updatePos();
}
function setView(v) {
  if (!(v === 'all' || v === 'live' || v === 'cut' || catById[v])) v = 'all';
  S.view = v; if (S.q) { S.q = ''; qIn.value = ''; }
  anchorPad.style.height = '0'; apply(); writeHash(); window.scrollTo(0, 0);
}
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
    '<div class="stage in-stage' + (e.meta.bg ? ' bg-' + e.meta.bg : '') + '"></div>' +
    (e.live ? '<p class="hint">' + svgI(ICON.hand) + esc((e.meta.hint || 'try it').replace(/^./, function (c) { return c.toUpperCase(); })) + '</p>' : '') +
    '<div class="code"><div class="code-h">' + svgI('M8 7l-5 5 5 5M16 7l5 5-5 5') + 'Code' +
    (code ? '<button class="copy" type="button">' + svgI(ICON.copy) + 'Copy</button></div><pre><code></code></pre>' : '</div><p class="nocode">The snippet arrives with the demo.</p>') + '</div>';
  var stage = $('.in-stage', inBody);
  if (e.live) { drCtx = new Ctx(stage); demos[id](stage, drCtx); }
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
  if (/^[0-9]$/.test(k) && (k === '0' || CATS[+k - 1])) { setView(k === '0' ? 'all' : CATS[+k - 1].id); }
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
S.view = (h0[0] === 'live' || h0[0] === 'cut' || catById[h0[0]]) ? h0[0] : 'all';
apply();
if (h0[1] && byId[h0[1]] && !byId[h0[1]].card.hidden) openInsp(h0[1], true);
})();
