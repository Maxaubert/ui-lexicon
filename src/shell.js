
/* ================= shell ================= */
function svgI(d, cls) { return '<svg class="i' + (cls ? ' ' + cls : '') + '" viewBox="0 0 24 24"><path d="' + d + '"/></svg>'; }
var ICON = {
  all: 'M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z',
  live: 'M3 12h4l2.5-6 5 12 2.5-6h4',
  cursor: 'M5 3l14 7-6.2 1.8L11 18z',
  scroll: 'M12 3a5 5 0 0 1 5 5v8a5 5 0 0 1-10 0V8a5 5 0 0 1 5-5zM12 7v3',
  /* the fifteen groups (CATS in effects.js), in rail order */
  buttons: 'M9 9l5 12 1.8-5.2L21 14zM7.2 2.2L8 5.1M5.1 8l-2.9-.8M14 4.1L12 6M6 12l-1.9 2',
  inputs: 'M3 7h18v10H3zM7 10v4M15 4h-2a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h2',
  lists: 'M9 6h11M9 12h11M9 18h11M4.5 6h.01M4.5 12h.01M4.5 18h.01',
  cards: 'M4 10a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2M10 16a2 2 0 0 1-2-2v-4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2M16 14h4a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2h-4a2 2 0 0 1-2-2v-4a2 2 0 0 1 2-2z',
  nav: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM15.5 8.5l-2 5-5 2 2-5z',
  menus: 'M12 2.5l9 4.5-9 4.5L3 7zM3 12l9 4.5 9-4.5M3 16.5L12 21l9-4.5',
  feedback: 'M6 16v-5a6 6 0 0 1 12 0v5l2 2H4zM10 21h4',
  text: 'M5 7V5h14v2M12 5v14M9 19h6',
  heroes: 'M11 3l1.8 5.2L18 10l-5.2 1.8L11 17l-1.8-5.2L4 10l5.2-1.8zM18.5 15l.9 2.1 2.1.9-2.1.9-.9 2.1-.9-2.1-2.1-.9 2.1-.9z',
  page: 'M12 3a5 5 0 0 1 5 5v8a5 5 0 0 1-10 0V8a5 5 0 0 1 5-5zM12 7v3M4 9l-2 2 2 2M20 9l2 2-2 2',
  media: 'M3 5h18v14H3zM8.5 8a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3zM21 15l-5-5L5 19',
  pointer: 'M5 3l14 7-6.2 1.8L11 18zM13 13l6 6',
  apple: 'M12 7.6C10.6 6.6 8 6.4 6.4 7.9C4.6 9.6 4.6 13 6.3 16.2C7.4 18.4 8.6 20.4 10 20.4C10.9 20.4 11.2 19.9 12 19.9C12.8 19.9 13.1 20.4 14 20.4C15.4 20.4 16.7 18.5 17.6 16.6C18.1 15.7 18.4 15 18.6 14.4C17 13.7 16 12.3 16 10.7C16 9.4 16.6 8.4 17.6 7.8C16.2 6.2 13.6 6.4 12 7.6zM12.1 6.4C12 4.6 13.4 3 15.2 2.8C15.3 4.6 13.9 6.2 12.1 6.4z',   // the Apple logo
  android: 'M4 18a8 8 0 0 1 16 0zM7.6 11.3L5.8 8.5M16.4 11.3l1.8-2.8M9 14.5h.01M15 14.5h.01',   // the robot head
  windows: 'M4 5.6L20 3.5v17L4 18.4zM4 12h16M12 4.55v14.9',   // a four-pane window, drawn in the rail's line style (not the Microsoft logo)
  go: 'M9 6l6 6-6 6',
  copy: 'M9 9h10v10H9zM5 15V5h10',
  check: 'M5 12l5 5L20 7',
  open: 'M14 4h6v6M10 20H4v-6M20 4l-6.5 6.5M4 20l6.5-6.5',
  hand: 'M8 13V5.5a1.5 1.5 0 0 1 3 0V12M11 11.5v-2a1.5 1.5 0 0 1 3 0V12M14 10.5a1.5 1.5 0 0 1 3 0V15a6 6 0 0 1-6 6h-.5a6 6 0 0 1-4.6-2.2L3.5 16a1.6 1.6 0 0 1 2.4-2.1L8 16'
};
/* one line icon per subsection (SUBS in effects.js), shown in the rail flyouts and the phone drawer; SUBICON[''] is the fallback */
var SUBICON = {
  /* Buttons and actions */
  'Button basics': 'M8 7h8a5 5 0 0 1 0 10H8A5 5 0 0 1 8 7zM9 12h6',
  'Press feedback': 'M12 10a2 2 0 1 0 0 4 2 2 0 0 0 0-4zM12 6a6 6 0 1 0 0 12 6 6 0 0 0 0-12zM21 12a9 9 0 0 1-9 9M3 12a9 9 0 0 1 9-9',
  'Hover effects': 'M10 10l9.5 3.5-4.2 1.6-1.6 4.2zM4.5 4.5l2 2M10 3v2.8M3 10h2.8',
  'Confirm and change state': 'M21 12a9 9 0 1 1-9-9M8 12.5l3 3 5-6',
  'Animated icons': 'M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z',
  /* Inputs and forms */
  'Text fields': 'M3 7h18v10H3zM7 10v4',
  'Passwords, codes and validation': 'M6 11h12v9H6zM8.5 11V8a3.5 3.5 0 0 1 7 0v3M12 14.5v2',
  'Choices and switches': 'M8 7h8a5 5 0 0 1 0 10H8A5 5 0 0 1 8 7zM16 9.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5z',
  'Sliders and pickers': 'M4 8h9M17 8h3M4 16h3M11 16h9M15 6a2 2 0 1 0 0 4 2 2 0 0 0 0-4zM9 14a2 2 0 1 0 0 4 2 2 0 0 0 0-4z',
  'Keys, knobs and machines': 'M3 8h8v8H3zM5.5 10.5h3v3h-3zM13 12a4 4 0 1 0 8 0 4 4 0 0 0-8 0zM17 12l2.2-2.2',
  /* Lists and collections */
  'Lists and trees': 'M4 4h6v4H4zM7 8v10h4M7 13h4M11 11h9v4h-9zM11 16h9v4h-9z',
  'Swipe and pull': 'M12 3v9M8 8l4 4 4-4M4 16c3 3.5 13 3.5 16 0M7 21h10',
  'Drag, drop and reorder': 'M12 3v18M3 12h18M9 6l3-3 3 3M9 18l3 3 3-3M6 9l-3 3 3 3M18 9l3 3-3 3',
  'Grids and panes': 'M4 4h16v16H4zM4 9.3h16M4 14.7h16M9.3 4v16M14.7 4v16',
  'Carousels and galleries': 'M7 5h10v14H7zM3 8v8M21 8v8',
  /* Cards and panels */
  'Card hover and light': 'M6 7h12v12H6zM12 2v2M4.2 4.2l1.4 1.4M19.8 4.2l-1.4 1.4M2 12h2M20 12h2',
  '3D and tactile cards': 'M4 6.5l10-2.5v16L4 17.5zM14 4l6 3v10l-6 3',
  'Card stacks': 'M8 4h8M6 7.5h12M4 11h16v9H4z',
  'Surfaces and materials': 'M7 4h10l4 5.5L12 20 3 9.5zM3 9.5h18M9.5 4L12 20l2.5-16',
  /* Navigation */
  'Bars and docks': 'M3 4h18v4H3zM5 16h14a2 2 0 0 1 2 2v2H3v-2a2 2 0 0 1 2-2zM7 20v-1M12 20v-1M17 20v-1',
  'Tabs and view switches': 'M3 20V8h5V5h7v3h6v12zM8 8h7',
  'Steps and paths': 'M5 10a2 2 0 1 0 0 4 2 2 0 0 0 0-4zM12 10a2 2 0 1 0 0 4 2 2 0 0 0 0-4zM19 10a2 2 0 1 0 0 4 2 2 0 0 0 0-4zM7 12h3M14 12h3',
  /* Menus and overlays */
  'Action menus and tooltips': 'M4 5h16v10h-9l-4 4v-4H4zM8 9h8M8 12h5',
  'Site menus and launchers': 'M9 6a3 3 0 1 0-3 3h12a3 3 0 1 0-3-3v12a3 3 0 1 0 3-3H6a3 3 0 1 0 3 3z',
  'Press-and-hold menus': 'M12 10a2 2 0 1 0 0 4 2 2 0 0 0 0-4zM12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M5.6 18.4l2.1-2.1M16.3 7.7l2.1-2.1',
  'Dialogs and banners': 'M2 4h20v16H2zM6 8h12v8H6zM9 13h6',
  'Drawers, sheets and windows': 'M3 4h18v16H3zM14 4v16M16.5 8h2M16.5 11h2',
  /* Feedback and status */
  'Loading and progress': 'M21 12a9 9 0 1 1-6.2-8.6',
  'Badges and alerts': 'M18 3a3 3 0 1 0 0 6 3 3 0 0 0 0-6zM13 5H5v15h15v-8',
  'Success and celebration': 'M4 20l4-11 7 7zM14 4l1 2M20 10l-2 1M17 3l-1 3M21 7l-3 1',
  'Game feel': 'M12 3l1.8 5.2L19 7l-3.2 4.4L20 15l-5.3-.3L12 20l-2.7-5.3L4 15l4.2-3.6L5 7l5.2 1.2z',
  /* Text and numbers */
  'Text reveals': 'M2.5 12S6 6 12 6s9.5 6 9.5 6-3.5 6-9.5 6-9.5-6-9.5-6zM12 9.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5z',
  'Glowing and moving type': 'M13 2L4 14h7l-1 8 9-12h-7z',
  'Springy and physical type': 'M12 2v3M12 5l-3 1.5 6 1.5-6 1.5 6 1.5-3 1.5M7 21l5-8 5 8M8.8 18h6.4',
  'Breaking and falling type': 'M4 4h8M8 4v6M15 10l4 2-2 4-4-2zM8.5 14.5l3 .8-.8 3-3-.8zM3 21h18',
  'Numbers and boards': 'M10 4L8 20M16 4l-2 16M5 9h15M4 15h15',
  /* Heroes and backgrounds */
  'Hero section and centrepieces': 'M4 4h16v7H4zM4 15h16M4 19.5h10',
  'Animated backgrounds': 'M3 5h18v14H3zM3 12c3-3 5-3 9 0s6 3 9 0M3 16c3-3 5-3 9 0s6 3 9 0',
  '3D backdrops': 'M3 20h18l-5-12H8zM12 8v12M5.5 14h13M10 4h4',
  'Interactive simulations': 'M6 4a2 2 0 1 0 0 4 2 2 0 0 0 0-4zM17 6a2 2 0 1 0 0 4 2 2 0 0 0 0-4zM10 15a2 2 0 1 0 0 4 2 2 0 0 0 0-4zM7 7.8l2.4 7.3M15.7 9.6l-4.3 5.6M8 6.3l7 1.3',
  /* Page and scroll */
  'Scroll reveals and progress': 'M12 4v16M8 8l4-4 4 4M8 16l4 4 4-4',
  'Pinned and paged scrolling': 'M9 3h6l-1 6 3 3H7l3-3zM12 12v9',
  'Page and theme transitions': 'M3 6h7v12H3zM14 6h7v12h-7zM7 12h10M15 10l2 2-2 2',
  /* Images and media */
  'Compare and reveal': 'M3 5h18v14H3zM12 3v18M9 10l-2 2 2 2M15 10l2 2-2 2',
  'Distort and filter': 'M9 4a5 5 0 1 0 0 10 5 5 0 0 0 0-10zM15 4a5 5 0 1 0 0 10 5 5 0 0 0 0-10zM12 10a5 5 0 1 0 0 10 5 5 0 0 0 0-10z',
  /* Cursor and pointer */
  'Cursors and trails': 'M16 4a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM10.5 13.5L4 20M14 15.5L9.5 20M8.5 10L4 14.5',
  'Grab and throw': 'M8 13V5.5a1.5 1.5 0 0 1 3 0V12M11 11.5v-2a1.5 1.5 0 0 1 3 0V12M14 10.5a1.5 1.5 0 0 1 3 0V15a6 6 0 0 1-6 6h-.5a6 6 0 0 1-4.6-2.2L3.5 16a1.6 1.6 0 0 1 2.4-2.1L8 16',
  /* Apple native */
  'Liquid Glass': 'M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11zM9 14a3 3 0 0 0 3 3',
  'Sheets and navigation': 'M6 3h12v18H6zM6 10h12M11 12.5h2',
  'Gestures and scrolling': 'M16 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6zM3 12h9M6 9l-3 3 3 3',
  'System surfaces': 'M5 4h14a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2zM5 14.5h14M7 18h10',
  'Home and Lock Screen': 'M8 2h8a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2zM9.5 7.5h1.5M13 7.5h1.5M9.5 11h1.5M13 11h1.5M10.5 18.5h3',
  'Mac, iPad and Watch': 'M3 4h18v12H3zM7 13h10M12 16v4M8 20h8',
  /* Android native */
  'Lock screen and system UI': 'M7 2h10a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2zM8.5 6h7v4h-7zM8.5 13h7',
  'Navigation': 'M9 8l-4 4 4 4M13.5 12a2.5 2.5 0 1 0 5 0 2.5 2.5 0 0 0-5 0',
  'Personalisation and search': 'M10.5 3a7.5 7.5 0 1 0 0 15 7.5 7.5 0 0 0 0-15zM16 16l5 5M7.5 9h.01M10.5 7h.01M13.5 9h.01M8 12.5h.01',
  'Watch': 'M12 6.5a5.5 5.5 0 1 0 0 11 5.5 5.5 0 0 0 0-11zM9 7.4L9.6 3h4.8l.6 4.4M9 16.6l.6 4.4h4.8l.6-4.4M12 9.5V12l1.7 1.1',
  /* Windows native */
  'Taskbar and Start': 'M3 4h18v16H3zM3 16.5h18M10.2 18.2h1.4v-1.4h-1.4zM12.4 18.2h1.4v-1.4h-1.4zM6 6.5h7v7H6z',
  '': 'M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8z'
};

var catById = {}; CATS.forEach(function (c) { catById[c.id] = c; });
var effects = E.map(function (r, i) {
  var id = slug(r[1]);
  return { id: id, i: i, cat: r[0], name: r[1], aka: r[2], what: r[3], st: r[4], live: !!demos[id], meta: META[id] || {}, sub: SUB[id] || '' };
});
/* order: group (CATS), then subsection (SUBS order), then the order in SUB (basic to advanced).
   The grid, search, J/K and the inspector position all follow this one order. */
function subRank(e) { var i = (SUBS[e.cat] || []).indexOf(e.sub); return i < 0 ? 99 : i; }
var SUB_ORDER = Object.keys(SUB);   // inside a subgroup, the order the SUB map lists them in
function subPos(e) { var i = SUB_ORDER.indexOf(e.id); return i < 0 ? 999 : i; }
effects.sort(function (a, b) {
  var ca = CATS.indexOf(catById[a.cat]), cb = CATS.indexOf(catById[b.cat]);
  return ca - cb || subRank(a) - subRank(b) || subPos(a) - subPos(b) || a.i - b.i;
});
var byId = {}; effects.forEach(function (e) { byId[e.id] = e; });
var liveCount = effects.filter(function (e) { return e.live; }).length;

var body = document.body, content = $('#content'), nav = $('#nav'), qIn = $('#q'), clrBtn = $('#clr'), qKbd = $('#qk');
var titleEl = $('#title'), countEl = $('#count');
var S = { view: 'all', q: '', cur: null };

/* ---------- sidebar ----------
   One list of the fifteen groups, in page order. Wider than a phone it is an icon rail, and each category's
   subsections open in a flyout (FLY below); in the phone drawer each category folds them out instead. A click jumps
   (smooth scroll), it never filters; the scrollspy below keeps the current category and subsection lit (on the rail,
   in the flyout and in the drawer) and the open fold in step. */
/* keys follow the rail order (Apple native is 1, Android native 2, Windows native 3): 1 to 9 and 0 jump to groups 1 to 10. Groups 11 and 12 use the two keys right of 0, group 13 the second key right
   of P and group 14 the key next to it (event.code Backslash: above Enter on a US board, where it types \, and left of
   Enter on a Nordic one, where it types '). All four are read by physical position (event.code Minus, Equal, BracketRight
   and Backslash), so they work on any layout (BracketRight is ] on a US board and a dead key on a Nordic one, which still
   fires keydown with that code).
   They show no keycap, since its label differs per layout. Group 15, the last one, has no key. */
var KEYCHAR = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '0'], KEYCODE = { Minus: 10, Equal: 11, BracketRight: 12, Backslash: 13 };
function subsOf(cid) { /* SUBS order, then any subgroup the map forgot, so nothing is lost */
  var out = (SUBS[cid] || []).slice();
  effects.forEach(function (e) { if (e.cat === cid && out.indexOf(e.sub) < 0) out.push(e.sub); });
  return out.filter(function (sb) { return effects.some(function (e) { return e.cat === cid && e.sub === sb; }); });
}
function subId(cid, sb) { return 'sub-' + cid + '-' + (slug(sb) || 'other'); }
var navH = '';
CATS.forEach(function (c) {
  (function (cid) {
    var k = KEYCHAR[CATS.indexOf(c)], n = effects.filter(function (e) { return e.cat === cid; }).length;
    navH += '<div class="nc" data-cat="' + cid + '" style="--c:' + c.color + '">' +
      '<button class="ni" data-cat="' + cid + '" aria-expanded="false" aria-controls="ns-' + cid + '" aria-label="' + esc(c.title) + '"' + (k ? ' aria-keyshortcuts="' + k + '"' : '') + '>' +
      '<span class="ic">' + svgI(ICON[cid]) + '</span><span class="lb">' + esc(c.title) + '</span><span class="ct">' + n + '</span>' +
      '<span class="chev" aria-hidden="true">' + svgI('M9 6l6 6-6 6') + '</span></button>' +
      '<div class="ns" id="ns-' + cid + '" role="group" aria-label="' + esc(c.title) + '" inert><i class="tt-ar" aria-hidden="true"></i><div class="ns-in">' +
      '<div class="ns-h" aria-hidden="true"><span class="ns-ic">' + svgI(ICON[cid]) + '</span><b>' + esc(c.title) + '</b><span class="ct">' + n + '</span>' + (k ? '<kbd>' + k + '</kbd>' : '') + '</div><div class="ns-rail">' +
      subsOf(cid).map(function (sb) {
        var m = effects.filter(function (e) { return e.cat === cid && e.sub === sb; }).length;
        return '<button class="nsi" data-cat="' + cid + '" data-sub="' + esc(sb) + '"><span class="si" aria-hidden="true">' + svgI(SUBICON[sb] || SUBICON['']) + '</span><span class="lb">' + esc(sb || 'Other') + '</span><span class="ct">' + m + '</span></button>';
      }).join('') + '</div></div></div></div>';
  })(c.id);
  /* the three native groups sit first; a hairline divider sets them apart from the web groups */
  if (c.id === 'windows') navH += '<div class="nav-div" role="separator" aria-hidden="true"></div>';
});
/* the Live demos and Cut list views are no longer in the sidebar (#live and #cut still work) */
nav.innerHTML = navH;
nav.addEventListener('click', function (ev) {
  var sb = ev.target.closest('.nsi'), b = ev.target.closest('.ni');
  if (sb) jumpTo(sb.dataset.cat, sb.dataset.sub);
  else if (b && b.dataset.cat) {
    /* in the drawer, the arrow or a click on the category you are already in folds it open or shut; otherwise (and always on the rail) it jumps */
    if (!railMode() && (ev.target.closest('.chev') || b.dataset.cat === spyCat)) { setFold(foldCat === b.dataset.cat ? null : b.dataset.cat); return; }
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
  'Right-click': ['Right-click', 'Long-press', 'M9 11.5V5.5a1.5 1.5 0 0 1 3 0V11M12 10.5V9a1.5 1.5 0 0 1 3 0v2M15 10.5a1.5 1.5 0 0 1 3 0V15a6 6 0 0 1-6 6h-.5a6 6 0 0 1-4.6-2.2L4.5 16a1.6 1.6 0 0 1 2.4-2.1L9 16'],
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
        '<div class="foot"><button class="name" aria-label="Open ' + esc(e.name) + '"><i class="d"></i><span class="t">' + esc(e.name) + '</span></button>' +
        '<button class="fx-open" type="button" tabindex="-1" aria-label="Open details for ' + esc(e.name) + '" data-tip="Open details">' + svgI(ICON.open) + '</button></div>';
      var stage = $('.stage', card);
      if (e.live) { card._fx = e; stage.innerHTML = still(e); }   // the still stands in until the demo is built (mountCard below)
      else { stage.innerHTML = still(e); stage.classList.add('nodemo'); stage.addEventListener('click', function () { openInsp(e.id); }); }
      $('.name', card).addEventListener('click', function () { openInsp(e.id); });
      $('.fx-open', card).addEventListener('click', function () { openInsp(e.id); });
      grid.appendChild(card);
      e.card = card; e.sec = sec; e.box = box; cards.push(e);
    });
    sec.appendChild(box);
  });
  content.appendChild(sec);
});
/* the J/K order follows the page, box by box */
cards.sort(function (a, b) { return a.card.compareDocumentPosition(b.card) & 2 ? 1 : -1; });

/* Lazy mount (perf audit 2026-12-11): a live demo is built when its card comes within one screen of the view, from one
   shared observer, so the page does not build 300 demos at load. Observer hits go in a queue that builds the cards in
   view first, then the nearest, one or more per frame within about 8 ms, so a jump (End, a group key, the scrollbar)
   never builds a whole screen in one long task. Until then the card shows its still. From load on, the rest are built
   in idle time (about 5 s on a desktop, longer on a tablet), so later jumps find them ready; a built tile off screen
   costs nothing (Attention keeps it at mode 0).
   While the inspector is open the gallery builds nothing; it catches up on close. The hint goes on once the demo is in
   the page, so the scroll guard can measure its stage. The inspector builds its own copy (openInsp), and a Tab press
   builds the cards around the focus first, so keyboard focus never skips a demo that is not built yet. */
function mountCard(e) {
  if (!e || !e.live || e.cx) return;
  var stage = $('.stage', e.card);
  if (MOUNT_IO) MOUNT_IO.unobserve(e.card);
  var i = MQ.indexOf(e); if (i >= 0) MQ.splice(i, 1);
  stage.textContent = '';   // the still goes
  var cx = e.cx = new Ctx(stage); demos[e.id](stage, cx);
  actHint(e, stage, $('.stw', e.card), cx);
}
var MQ = [], mqRaf = 0;
function mqKick() { if (!mqRaf && MQ.length) mqRaf = requestAnimationFrame(mqRun); }
function mqRun() {
  mqRaf = 0; if (AT.insp) return;   // closeInsp kicks it again
  var h = window.innerHeight, mid = h / 2, d = new Map();
  MQ = MQ.filter(function (e) { // read every rect before building anything
    if (e.cx) return false;
    var r = e.card.getBoundingClientRect();
    d.set(e, r.bottom > 0 && r.top < h && r.height ? -1 : Math.abs(r.top + r.height / 2 - mid));
    return true;
  });
  MQ.sort(function (a, b) { return d.get(a) - d.get(b); });
  var t0 = performance.now();
  while (MQ.length) { mountCard(MQ[0]); if (performance.now() - t0 > 8) break; }
  mqKick();
}
var MOUNT_IO = 'IntersectionObserver' in window ? new IntersectionObserver(function (es) {
  es.forEach(function (en) {
    var e = en.target._fx; if (!e || e.cx) return;
    var i = MQ.indexOf(e);
    if (en.isIntersecting) { if (i < 0) MQ.push(e); } else if (i >= 0) MQ.splice(i, 1);   // passed by before its turn: idle time builds it
  });
  mqKick();
}, { rootMargin: '100% 0px' }) : null;
cards.forEach(function (e) { if (!e.live) return; if (MOUNT_IO) MOUNT_IO.observe(e.card); else mountCard(e); });
/* idle prebuild: in page order, a few ms at a time, never while the screen still waits for its cards or the inspector
   is open. Hidden cards (a search, a view) are left to the observer. */
var ric = window.requestIdleCallback ? function (f) { requestIdleCallback(f, { timeout: 1000 }); }
  : function (f) { setTimeout(function () { var t = performance.now(); f({ didTimeout: false, timeRemaining: function () { return Math.max(0, 12 - (performance.now() - t)); } }); }, 20); }; // Safari: 12 ms slices
var idleI = 0;
function idleBuild(dl) {
  if (AT.insp || MQ.length) { setTimeout(function () { ric(idleBuild); }, 250); return; }
  var one = dl.didTimeout;   // a busy page still moves on, one card per call
  while (idleI < cards.length && (one || dl.timeRemaining() > 2)) {
    var e = cards[idleI++]; if (!e.live || e.cx || e.card.hidden) continue;
    mountCard(e); if (one) break;
  }
  if (idleI < cards.length) ric(idleBuild);
}
function idleStart() { ric(idleBuild); }
if (document.readyState === 'complete') idleStart(); else window.addEventListener('load', idleStart);
document.addEventListener('keydown', function (ev) {
  if (ev.key !== 'Tab' || body.classList.contains('inspecting')) return;
  var f = document.activeElement, i = 0;
  if (f && f !== document.body) { for (; i < cards.length; i++) if (cards[i].card.contains(f) || (f.compareDocumentPosition(cards[i].card) & 4)) break; }
  for (var k = Math.max(0, i - 2); k < Math.min(cards.length, i + 3); k++) if (!cards[k].card.hidden) mountCard(cards[k]);
}, true);

var emptyEl = el('<div class="empty" hidden><b></b><span>Try a shorter word, or another name for it, like glow, tilt or blur.</span><br><button type="button">Clear search</button></div>');
content.appendChild(emptyEl);
$('button', emptyEl).addEventListener('click', function () { setQ(''); qIn.focus(); });

var cutEl = el('<section class="sec cutview" hidden></section>');
content.appendChild(cutEl);

/* ---------- filtering ---------- */
function matches(e, words) {
  if (!words.length) return true;
  var c = catById[e.cat], hay = (e.name + ' ' + e.aka + ' ' + e.what + ' ' + c.title + ' ' + (c.keys || '') + ' ' + e.sub).toLowerCase();   // keys: search-only words for the group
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
  apply(); writeHash(); window.scrollTo(0, 0);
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
var spyCat = null, spySub = null, spyLock = false, spyIdle = 0, spyRaf = 0, spyPinY = null, spyTarget = null, spyUser = false;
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
function keepNavInView() { /* scroll only the sidebar, never the page (on the rail the subsections live in the flyout) */
  var t = (!railMode() && nav.querySelector('.nsi[aria-current="true"]')) || nav.querySelector('.nc .ni[aria-current="true"]'); if (!t) return;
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
  var t = spyTarget, end = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
  var there = t && Math.abs(t.getBoundingClientRect().top - parseFloat(getComputedStyle(t).scrollMarginTop)) < 4;
  /* a slow renderer (software WebGL, a weak GPU) can stop a smooth jump short, for example while a heavy demo mounts.
     If the reader did not scroll, wheel, touch or press a key since the jump, and the page has stood still for two frames
     (at a few frames a second the 140 ms quiet gap can fall inside a jump that is still moving), finish it in one step.
     If it still moves, the scroll listener re-arms this check, since the lock stays on. */
  if (t && !there && !end && !spyUser && t.getClientRects().length) {
    var y = window.scrollY;
    requestAnimationFrame(function () { requestAnimationFrame(function () {
      if (spyTarget !== t || !spyLock || Math.abs(window.scrollY - y) > 1) return;   // a newer jump, or still moving
      if (!spyUser) t.scrollIntoView({ block: 'start', behavior: 'auto' });
      spyLock = false; spyTarget = null;
      if (!spyUser) spyPinY = window.scrollY; else spyNow();
    }); });
    return;
  }
  spyLock = false; spyTarget = null;
  if (t && (there || (end && t.getBoundingClientRect().top < window.innerHeight))) spyPinY = window.scrollY; else spyNow();
}
/* any input of the reader's own during a jump: unlockSpy then leaves the page where the reader put it. Capture on window
   runs first, so the key or click that starts a jump is cleared again by jumpTo itself */
['wheel', 'touchstart', 'keydown', 'pointerdown'].forEach(function (t) { window.addEventListener(t, function () { if (spyLock) spyUser = true; }, { capture: true, passive: true }); });
function jumpTo(cid, sb, instant) {
  if (S.q || S.view === 'cut') { S.q = ''; qIn.value = ''; S.view = 'all'; apply(); writeHash(); }
  var sec = content.querySelector('.sec[data-cat="' + cid + '"]'); if (!sec) return;
  var target = sb != null ? document.getElementById(subId(cid, sb)) : sec;
  if (!target || target.hidden || sec.hidden) { S.view = 'all'; apply(); writeHash(); target = sb != null ? document.getElementById(subId(cid, sb)) : sec; }
  var firstBox = [].filter.call(sec.querySelectorAll('.sbox'), function (x) { return !x.hidden; })[0];
  spyLock = true; spyUser = false; spyPinY = null; spyTarget = target; setActive(cid, sb != null ? sb : firstBox ? firstBox.dataset.sub : null);
  target.scrollIntoView({ block: 'start', behavior: RM || instant ? 'auto' : 'smooth' });
  clearTimeout(spyIdle); spyIdle = setTimeout(unlockSpy, RM || instant ? 60 : 260);   // released once scrolling goes quiet
  if (sb != null && !RM) { target.classList.remove('hit'); void target.offsetWidth; target.classList.add('hit'); }
}
content.addEventListener('animationend', function (ev) { if (ev.animationName === 'sbox-hit') ev.target.classList.remove('hit'); });
function setQ(q) { S.q = q; if (qIn.value !== q) qIn.value = q; apply(); window.scrollTo(0, 0); }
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
    h += '<article class="card cutcard' + (d === 'y' ? ' isCut' : '') + '" style="--cat:#ff5a4d" data-n="' + esc(c[0]) + '" data-tip="' + esc(c[1]) + '"><div class="mini">' + MINI[c[2]] + '</div>' +
      '<div class="foot"><span class="name"><i class="d"></i><span class="t">' + esc(c[0]) + '</span></span>' +
      '<button class="vote y" aria-pressed="' + (d === 'y') + '">Cut</button><button class="vote n" aria-pressed="' + (d === 'n') + '">Keep</button></div></article>';
  });
  cutEl.innerHTML = h + '</div>'; TT.sync();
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
/* the copy button is an icon: on success the copy icon turns into a check that draws itself, with a short ring; it turns back after 1.4 s */
var COPY_ICONS = '<svg class="i ci-copy" viewBox="0 0 24 24" aria-hidden="true"><path d="' + ICON.copy + '"/></svg>' +
  '<svg class="i ci-check" viewBox="0 0 24 24" aria-hidden="true"><path pathLength="24" d="' + ICON.check + '"/></svg>';
function copyText(txt, msg, btn) {
  function done() {
    toast(msg);
    if (!btn) return;
    clearTimeout(btn._t); btn.classList.add('reset'); btn.classList.remove('done'); void btn.offsetWidth; btn.classList.remove('reset');   // a second copy snaps back first, so the whole animation plays again
    btn.classList.add('done'); btn.setAttribute('aria-label', 'Copied'); btn.setAttribute('data-tip', 'Copied'); btn.removeAttribute('data-tip-key'); TT.update(btn);
    btn._t = setTimeout(function () { btn.classList.remove('done'); btn.setAttribute('aria-label', 'Copy code'); btn.setAttribute('data-tip', 'Copy code'); btn.setAttribute('data-tip-key', 'C'); TT.update(btn); }, 1400);
  }
  function fallback() { var ta = document.createElement('textarea'); ta.value = txt; ta.style.position = 'fixed'; ta.style.opacity = '0'; document.body.appendChild(ta); ta.select(); try { document.execCommand('copy'); } catch (e) {} ta.remove(); done(); }
  if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(txt).then(done, fallback); else fallback();
}

/* ---------- syntax highlighting ----------
   A small tokeniser for the code snippets, which mix HTML, CSS and JS (and GLSL) in one text. One pass, left to right.
   At the start of each top-level line it guesses the language of that line, then each token goes out escaped in a
   span with a tk- class. Text between tokens is escaped too, so a snippet can never inject markup. */
var HL = (function () {
  var JS_KW = /^(?:break|case|catch|class|const|continue|default|delete|do|else|export|extends|finally|for|from|function|if|import|in|instanceof|let|new|of|return|static|super|switch|this|throw|try|typeof|var|void|while|yield|async|await|true|false|null|undefined|NaN|Infinity|float|int|uint|bool|vec2|vec3|vec4|ivec2|ivec3|ivec4|mat2|mat3|mat4|sampler2D|uniform|varying|attribute|precision|highp|mediump|lowp|out|inout|discard)$/;
  var JS_BI = /^(?:document|window|Math|console|Array|Object|JSON|Promise|navigator|performance|globalThis|Number|String|Date|Map|Set|WeakMap|Symbol|Error|Intl|CSS|URL)$/;
  var NEST = /^(?:media|supports|container|layer|starting-style|document|scope)$/;
  var R = {
    bcom: /\/\*[\s\S]*?(?:\*\/|$)/y, lcom: /\/\/[^\n]*/y, hcom: /<!--[\s\S]*?(?:-->|$)/y,
    str: /"(?:\\.|[^"\\\n])*"?|'(?:\\.|[^'\\\n])*'?/y, tpl: /`(?:\\[\s\S]|[^\\`])*`?/y,
    rx: /\/(?![*\/\s])(?:\\.|\[(?:\\.|[^\]\\\n])*\]|[^\/\\\n\[])+\/[dgimsuy]*/y,
    num: /(?:0[xX][\da-fA-F]+|(?:\d[\d_]*\.?\d*|\.\d+)(?:[eE][+-]?\d+)?)[a-zA-Z%]*/y,
    id: /[A-Za-z_$][\w$]*/y, pre: /#[a-z]+/y, ws: /[ \t]+/y,
    cid: /-?[A-Za-z_][\w-]*/y, cvar: /--[\w-]+/y, cat: /@[\w-]+/y, chex: /#[\da-fA-F]{3,8}(?![\w-])/y,
    csel: /[.#][\w-]+/y, cpse: /::?[\w-]+/y, cattr: /\[([\w-]+)((?:[~|^$*]?=)?)([^\]\n]*)\]/y, cimp: /!important/y,
    cnum: /-?(?:\d+\.?\d*|\.\d+)(?:[a-zA-Z]+|%)?/y, nested: /[^;{}]*\{/y,
    htag: /<\/?(?=[A-Za-z])/y, hname: /[A-Za-z][\w:.-]*/y, hattr: /[^\s"'<>\/=]+/y, hend: /\/?>/y, htext: /[^<\n]+/y
  };
  function at(re, s, i) { re.lastIndex = i; var m = re.exec(s); return m && m.index === i ? m : null; }
  /* which language a top-level line starts: 'js', 'css', 'cssd' (a bare declaration), 'html', or null to keep */
  function kind(line) {
    var t = line.trim(); if (!t) return null;
    if (/^(?:\/\/|\/\*)\s*(?:JS|JavaScript)\b/i.test(t)) return 'js';
    if (/^\/\*\s*CSS\b/i.test(t)) return 'css';
    if (/^(?:\/\/|\/\*|\*|<!--)/.test(t)) return null;
    if (/^<[A-Za-z!\/]/.test(t)) return 'html';
    if (/^(?:if|else|for|while|do|try|catch|finally|switch|return|function|class|const|let|var|async|await|new|import|export|throw|float|int|void|vec[234]|mat[234]|uniform|precision|in|out|bool|#\w+)\b/.test(t)) return 'js';
    var pre = t.split('{')[0];   // the selector part; the rule body after the brace may hold var( or calc(
    if (/^(?:[.#*\[:@&>~+]|[a-z][\w-]*(?=[\s.#:\[,>+~{]))[^;=]*\{/.test(t) && !/=>|\bfunction\b/.test(pre) && (t[0] === '@' || !/(?:^|[^:\w-])[\w$]+\s*\(/.test(pre))) return 'css';
    if (/^-{0,2}[a-z][\w-]*\s*:\s*[^=]*;\s*(?:\/\*.*)?$/.test(t) && !/^[a-z]+\s*:\s*\/\//.test(t)) return 'cssd';
    if (/^(?:[\w$.\[\]]+\s*(?:\(|[-+*\/%]?=(?!=)|\.\w)|\(|\[|[\w$]+\s*=>)/.test(t)) return 'js';
    return null;
  }
  function run(s) {
    var out = '', i = 0, n = s.length, mode = 'js', jd = 0, cs = [], topDecl = false, declStart = true, nestSel = 0, pendAt = '',
      inTag = false, tagName = '', closing = false, prev = '', m, c;
    function put(cls, t) { out += cls ? '<span class="tk-' + cls + '">' + esc(t) + '</span>' : esc(t); }
    function plain(t) { out += esc(t); }
    while (i < n) {
      c = s[i];
      /* top of a line: maybe a new language */
      if ((i === 0 || s[i - 1] === '\n') && ((mode === 'html' && !inTag) || (mode === 'js' && jd === 0) || (mode === 'css' && !cs.length))) {
        var eol = s.indexOf('\n', i), k = kind(s.slice(i, eol < 0 ? n : eol));
        if (k) { topDecl = k === 'cssd'; mode = k === 'cssd' ? 'css' : k; declStart = true; nestSel = 0; pendAt = ''; prev = ''; }
      }
      if (c === '\n' || c === ' ' || c === '\t') { m = at(R.ws, s, i); var w = m ? m[0] : c; plain(w); i += w.length; continue; }
      if (mode === 'html') {
        if (!inTag) {
          if ((m = at(R.hcom, s, i))) { put('c', m[0]); i += m[0].length; continue; }
          /* a CSS or JS comment line that follows markup (the language of the line is unknown, so the mode stays) */
          if (c === '/' && /(?:^|\n)[ \t]*$/.test(s.slice(Math.max(0, i - 80), i)) && ((m = at(R.bcom, s, i)) || (m = at(R.lcom, s, i)))) { put('c', m[0]); i += m[0].length; continue; }
          if ((m = at(R.htag, s, i))) {
            closing = m[0].length === 2; put('pu', m[0]); i += m[0].length;
            m = at(R.hname, s, i); tagName = m[0].toLowerCase(); put('tag', m[0]); i += m[0].length; inTag = true; continue;
          }
          m = at(R.htext, s, i); if (m) { plain(m[0]); i += m[0].length; } else { plain(c); i++; }
          continue;
        }
        if ((m = at(R.hend, s, i))) {
          put('pu', m[0]); i += m[0].length; inTag = false;
          if (!closing && tagName === 'style') { mode = 'css'; cs = []; topDecl = false; declStart = true; }
          else if (!closing && tagName === 'script') { mode = 'js'; jd = 0; }
          continue;
        }
        if ((m = at(R.str, s, i))) { put('s', m[0]); i += m[0].length; continue; }
        if ((m = at(R.hattr, s, i))) { put('attr', m[0]); i += m[0].length; continue; }
        plain(c); i++; continue;
      }
      if ((m = at(R.bcom, s, i))) { put('c', m[0]); i += m[0].length; continue; }
      if (mode === 'css') {
        var ctx = cs.length ? cs[cs.length - 1] : (topDecl ? 'd' : 'r');
        if (c === '/' && s[i + 1] === '/' && /(?:^|\n)[ \t]*$/.test(s.slice(Math.max(0, i - 80), i))) { m = at(R.lcom, s, i); put('c', m[0]); i += m[0].length; continue; }
        if (c === '<' && /^<\/style/i.test(s.slice(i, i + 8))) { mode = 'html'; cs = []; continue; }
        if ((m = at(R.str, s, i))) { put('s', m[0]); i += m[0].length; declStart = false; continue; }
        if (c === '{') {
          plain(c); i++;
          cs.push(ctx === 'd' && !nestSel ? 'd' : pendAt ? (NEST.test(pendAt) || /keyframes$/.test(pendAt) ? 'r' : 'd') : 'd');
          pendAt = ''; nestSel = 0; declStart = true; continue;
        }
        if (c === '}') { plain(c); i++; cs.pop(); declStart = true; nestSel = 0; continue; }
        if (ctx === 'd' && declStart && !nestSel && (m = at(R.nested, s, i)) && !/^\s*-{0,2}[a-z][\w-]*\s*:\s*[^:]*\{/.test(m[0])) nestSel = 1;
        if (ctx === 'r' || nestSel) { /* selectors and at-rule preludes */
          if ((m = at(R.cat, s, i))) { pendAt = m[0].slice(1).toLowerCase(); put('at', m[0]); i += m[0].length; continue; }
          if ((m = at(R.cvar, s, i))) { put('var', m[0]); i += m[0].length; continue; }
          if (!pendAt && (m = at(R.csel, s, i))) { put('sel', m[0]); i += m[0].length; continue; }
          if ((m = at(R.cattr, s, i))) { plain('['); put('attr', m[1]); plain(m[2]); if (m[3]) put(/^["']/.test(m[3]) ? 's' : null, m[3]); plain(']'); i += m[0].length; continue; }
          if (!pendAt && (m = at(R.cpse, s, i))) { put('pse', m[0]); i += m[0].length; continue; }
          if ((m = at(R.cnum, s, i))) { put('n', m[0]); i += m[0].length; continue; }
          if ((m = at(R.cid, s, i))) {
            var after = s.slice(i + m[0].length).match(/^\s*(.)/);
            put(pendAt ? (after && after[1] === ':' ? 'p' : after && after[1] === '(' ? 'f' : null) : 'tag', m[0]); i += m[0].length; continue;
          }
          plain(c); i++; continue;
        }
        /* declarations */
        if (c === ';') { plain(c); i++; declStart = true; continue; }
        if ((m = at(R.cvar, s, i))) { put(declStart ? 'p' : 'var', m[0]); i += m[0].length; declStart = false; continue; }
        if ((m = at(R.cimp, s, i))) { put('k', m[0]); i += m[0].length; continue; }
        if ((m = at(R.chex, s, i))) { put('n', m[0]); i += m[0].length; declStart = false; continue; }
        if ((m = at(R.cnum, s, i)) && !/[\w-]/.test(s[i - 1] || '')) { put('n', m[0]); i += m[0].length; declStart = false; continue; }
        if ((m = at(R.cid, s, i))) {
          var nx = s.slice(i + m[0].length).match(/^\s*(.)/), nc = nx ? nx[1] : '';
          put(declStart && nc === ':' ? 'p' : nc === '(' && s[i + m[0].length] === '(' ? 'f' : null, m[0]);
          i += m[0].length; declStart = false; continue;
        }
        plain(c); i++; continue;
      }
      /* js (and GLSL) */
      if ((m = at(R.lcom, s, i))) { put('c', m[0]); i += m[0].length; continue; }
      if ((m = at(R.str, s, i)) || (m = at(R.tpl, s, i))) { put('s', m[0]); i += m[0].length; prev = 's'; continue; }
      if (c === '/' && (prev === '' || prev === 'op' || prev === 'kw') && (m = at(R.rx, s, i))) { put('s', m[0]); i += m[0].length; prev = 's'; continue; }
      if (c === '#' && /(?:^|\n)[ \t]*$/.test(s.slice(Math.max(0, i - 80), i)) && (m = at(R.pre, s, i))) { put('k', m[0]); i += m[0].length; prev = 'kw'; continue; }
      if ((m = at(R.num, s, i)) && (c !== '.' || /\d/.test(s[i + 1]))) { put('n', m[0]); i += m[0].length; prev = 'v'; continue; }
      if ((m = at(R.id, s, i))) {
        var wd = m[0], isProp = s[i - 1] === '.', nn = s.slice(i + wd.length).match(/^\s*(.)/);
        if (!isProp && JS_KW.test(wd)) { put('k', wd); prev = /^(?:return|typeof|case|in|of|new|delete|void|yield|await|else|do)$/.test(wd) ? 'kw' : 'v'; }
        else if (nn && nn[1] === '(') { put('f', wd); prev = 'v'; }
        else if (!isProp && JS_BI.test(wd)) { put('bi', wd); prev = 'v'; }
        else { plain(wd); prev = 'v'; }
        i += wd.length; continue;
      }
      if (c === '{') jd++;
      else if (c === '}') jd = Math.max(0, jd - 1);
      plain(c); i++;
      prev = /[)\]}]/.test(c) ? 'v' : 'op';
    }
    return out;
  }
  return run;
})();

/* ---------- details modal ----------
   A centered dialog over a blurred backdrop (see .modal in shell.css). It floats over the page, so opening it never
   changes the grid. While it is open, the sidebar and the page are inert (focus stays in the dialog) and the page does
   not scroll: the root gets overflow hidden, and the body takes the scrollbar's width as padding, so nothing moves. */
var modal = $('#modal'), insp = $('#insp'), inBody = $('#in-body'), crumb = $('#crumb'), posEl = $('#pos'), scrim = $('#scrim'), mbd = $('#mbd'), drCtx = null, closeT = 0;
var sideEl = $('#side'), mainEl = $('#main'), barEl = $('.bar');
function lockPage(on) {
  var de = document.documentElement;
  if (on) { var sbw = window.innerWidth - de.clientWidth; de.style.overflow = 'hidden'; body.style.paddingRight = sbw > 0 ? sbw + 'px' : ''; }
  else { de.style.overflow = ''; body.style.paddingRight = ''; }
  sideEl.inert = on; mainEl.inert = on;
  FLY.shut(); TT.hide();
}
/* the card behind follows J/K: if it is out of view, the page moves at once (it is blurred, and a smooth scroll would
   fight the next key press); a card already in view does not move. On first open only a card that is wholly off
   screen (a deep link) brings the page along, so a half-visible card that was just clicked never jumps. */
function revealCard(card, first) {
  var r = card.getBoundingClientRect(), top = barEl.getBoundingClientRect().bottom + 16, bot = window.innerHeight - 16;
  if (first ? r.bottom > top - 16 && r.top < bot + 16 : r.top >= top && r.bottom <= bot) return;
  window.scrollTo({ top: window.scrollY + r.top + r.height / 2 - (top + bot) / 2, behavior: 'instant' });
}
function openInsp(id, keepFocus) {
  var e = byId[id]; if (!e) return; var cat = catById[e.cat];
  clearTimeout(closeT);
  var wasOpen = body.classList.contains('inspecting');
  if (drCtx) { drCtx.destroy(); drCtx = null; }
  if (S.cur && byId[S.cur]) byId[S.cur].card.classList.remove('cur');
  S.cur = id; e.card.classList.add('cur');
  insp.style.setProperty('--cat', cat.color);
  crumb.innerHTML = '<i></i><span>' + esc(cat.title + (e.sub ? ' / ' + e.sub : '')) + '</span>';   // group / subsection, so J and K show where you are
  revealCard(e.card, !wasOpen);   // before the demo is built, so a scroll-driven demo never reads this jump as input
  var code = CODE[id], how = typeof HOW === 'object' && HOW[id];
  /* the live demo and its hint on the left; name, other names, what it is, how it works and the code on the right
     (one column on narrow screens, demo first) */
  inBody.innerHTML = '<div class="in-demo"><div class="stw in-stw"><div class="stage in-stage' + (e.meta.bg ? ' bg-' + e.meta.bg : '') + '"></div></div>' +
    (e.live ? '<p class="hint">' + svgI(ICON.hand) + esc((e.meta.hint || 'try it').replace(/^./, function (c) { return c.toUpperCase(); })) + '</p>' : '') + '</div>' +
    '<div class="in-text"><h2 id="in-title">' + esc(e.name) + '</h2>' +
    '<div class="akas">' + e.aka.split(', ').map(function (a) { return '<span>' + esc(a) + '</span>'; }).join('') + '</div>' +
    '<div class="in-desc"><p class="what">' + esc(e.what) + '</p>' +
    (how ? '<div class="in-how"><h3>How it works</h3><p>' + esc(how).replace(/`([^`\n]+)`/g, '<code>$1</code>')
      .replace(/https:\/\/[^\s)<\]]+[^\s)<\].,;]/g, function (u) { return '<a href="' + u + '" target="_blank" rel="noopener">' + u.replace(/^https:\/\/(www\.)?/, '') + '</a>'; }) + '</p></div>' : '') + '</div>' +
    '<div class="code"><div class="code-h">' + svgI('M8 7l-5 5 5 5M16 7l5 5-5 5') + 'Code' +
    (code ? '<button class="copy" type="button" aria-label="Copy code" data-tip="Copy code" data-tip-key="C">' + COPY_ICONS + '</button></div><pre><code></code></pre>' : '</div><p class="nocode">The snippet arrives with the demo.</p>') + '</div></div>';
  TT.sync();   // the copy button was replaced: its tooltip goes with it
  var stage = $('.in-stage', inBody);
  if (e.live) { drCtx = new Ctx(stage); demos[id](stage, drCtx); actHint(e, stage, $('.in-stw', inBody), drCtx); }
  else stage.innerHTML = still(e, true);
  if (code) {
    $('pre code', inBody).innerHTML = HL(code);
    var cb = $('.copy', inBody); cb.addEventListener('click', function () { copyText(code, e.name + ' code copied', cb); });
  }
  inBody.scrollTop = 0; $('.in-text', inBody).scrollTop = 0;
  if (!wasOpen) { lockPage(true); body.classList.add('inspecting'); atInspect(true); }   // the gallery behind holds still
  updatePos(); writeHash();
  /* focus always lands in the dialog: on open, and when the element that had it was replaced */
  if (!wasOpen || !keepFocus || !insp.contains(document.activeElement)) TT.quiet(function () { $('#close').focus({ preventScroll: true }); });
}
function updatePos() { var v = visible(), i = v.indexOf(byId[S.cur]); posEl.textContent = (i + 1) + ' / ' + v.length; }
function step(d) {
  var v = visible(); if (!v.length || !S.cur) return;
  var i = v.indexOf(byId[S.cur]); i = (i + d + v.length) % v.length;
  openInsp(v[i].id, true);
}
function closeInsp(silent) {
  if (!S.cur) return;
  var e = byId[S.cur]; e.card.classList.remove('cur');
  body.classList.remove('inspecting'); lockPage(false);   // inert goes first, so focus can return to the card
  S.cur = null;
  if (drCtx) { drCtx.destroy(); drCtx = null; }
  atInspect(false); if (!e.card.hidden) mountCard(e); mqKick();   // the gallery plays again; the card behind is built before it gets focus
  closeT = setTimeout(function () { if (!S.cur) inBody.innerHTML = ''; }, 300);
  writeHash();
  if (!silent && !e.card.hidden) $('.name', e.card).focus({ preventScroll: true });
}
$('#prev').addEventListener('click', function () { step(-1); });
$('#next').addEventListener('click', function () { step(1); });
$('#close').addEventListener('click', function () { closeInsp(); });
scrim.addEventListener('click', function () { body.classList.remove('navopen'); });
/* a click on the backdrop closes; both the press and the release must be on it, so a drag in a demo that ends outside does not */
var downOnBd = false;
modal.addEventListener('pointerdown', function (ev) { downOnBd = ev.target === mbd; });
mbd.addEventListener('click', function () { if (downOnBd) closeInsp(); downOnBd = false; });

/* ---------- density + phone drawer ---------- */
var dC = $('#dComfy'), dK = $('#dCompact');
function setDensity(compact) {
  body.classList.toggle('compact', compact); dC.setAttribute('aria-pressed', !compact); dK.setAttribute('aria-pressed', compact);
  try { localStorage.setItem('fx-density', compact ? 'compact' : 'comfy'); } catch (err) {}
}
dC.addEventListener('click', function () { setDensity(false); });
dK.addEventListener('click', function () { setDensity(true); });
$('#menu').addEventListener('click', function () { body.classList.add('navopen'); });

/* ---------- tooltips ----------
   One tooltip for the whole shell, after the Tooltip effect (.tt in shell.css). Any element with data-tip gets it:
   data-tip-key adds key chips, data-tip-side picks the preferred side (default top). TT.place puts it on that side, or
   flips to the opposite one, or takes the side with the most room; it stays inside the window, and its arrow sits on
   the edge that faces the anchor with the tip at the anchor's centre. The first one waits a moment; moving on to a
   neighbour shows the next at once. Keyboard focus shows it at once. Touch gets none: the aria-label is the name.
   A tooltip goes away with its anchor when the shell re-renders it (TT.sync).
   The rail flyouts (FLY below) use the same TT.place and arrow. */
var TT = (function () {
  var GAP = 11, EDGE = 8, OPP = { top: 'bottom', bottom: 'top', left: 'right', right: 'left' };
  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
  function place(t, a, pref) {
    var r = a.getBoundingClientRect(), de = document.documentElement, vw = de.clientWidth, vh = de.clientHeight;
    t.style.left = '0px'; t.style.top = '0px';   // measure at the origin, so the window edge never squeezes it
    var w = t.offsetWidth, h = t.offsetHeight, side = OPP[pref] ? pref : 'top';
    function room(s) { return s === 'top' ? r.top : s === 'bottom' ? vh - r.bottom : s === 'left' ? r.left : vw - r.right; }
    function need(s) { return (s === 'top' || s === 'bottom' ? h : w) + GAP + EDGE; }
    var order = [side, OPP[side]].concat(side === 'top' || side === 'bottom' ? ['right', 'left'] : ['bottom', 'top']);
    var fit = order.filter(function (s) { return room(s) >= need(s); });
    side = fit.length ? fit[0] : order.slice().sort(function (p, q) { return (room(q) - need(q)) - (room(p) - need(p)); })[0];
    var x, y, off, cx = r.left + r.width / 2, cy = r.top + r.height / 2, keep = 13;   // keep: the arrow stays clear of the rounded corners
    if (side === 'top' || side === 'bottom') {
      x = clamp(cx - w / 2, EDGE, Math.max(EDGE, vw - EDGE - w));
      x = Math.round(clamp(clamp(x, cx - w + keep, cx - keep), 2, Math.max(2, vw - 2 - w)));   // an anchor in a corner: give up some margin so the arrow still reaches its centre
      y = Math.round(side === 'top' ? r.top - GAP - h : r.bottom + GAP);
      off = clamp(cx - x, keep, w - keep);
    } else {
      y = clamp(cy - h / 2, EDGE, Math.max(EDGE, vh - EDGE - h));
      y = Math.round(clamp(clamp(y, cy - h + keep, cy - keep), 2, Math.max(2, vh - 2 - h)));
      x = Math.round(side === 'left' ? r.left - GAP - w : r.right + GAP);
      off = clamp(cy - y, keep, h - keep);
    }
    t.style.left = x + 'px'; t.style.top = y + 'px'; t.style.setProperty('--tt-a', off.toFixed(1) + 'px'); t.setAttribute('data-tt-side', side);
  }
  var tip = el('<div class="tt" id="tt" aria-hidden="true"><i class="tt-ar"></i><span class="tt-c"></span></div>');
  body.appendChild(tip);
  var tc = $('.tt-c', tip), hoverMQ = matchMedia('(hover: hover)'), cur = null, pend = null, wait = 0, warm = 0, muted = null, still = false;
  function anchorOf(n) { return n && n.closest ? n.closest('[data-tip]') : null; }
  function fill(a) {
    var k = a.getAttribute('data-tip-key');
    tc.innerHTML = '<span>' + esc(a.getAttribute('data-tip')) + '</span>' + (k ? k.split(' ').map(function (x) { return '<kbd>' + esc(x) + '</kbd>'; }).join('') : '');
  }
  function show(a) {
    clearTimeout(wait); pend = null;
    if (!a.isConnected || a.closest('[inert]') || !a.getClientRects().length || !a.getAttribute('data-tip')) return;
    var was = tip.classList.contains('on');
    cur = a; fill(a); place(tip, a, a.getAttribute('data-tip-side'));
    if (!was) void tip.offsetWidth;   // start from the hidden pose of the new side, so it slides out from this anchor
    tip.classList.add('on');
  }
  function hide() { clearTimeout(wait); pend = null; if (cur) { tip.classList.remove('on'); warm = performance.now() + 450; } cur = null; }
  function want(a, now) {
    if (a === cur) return;
    clearTimeout(wait);
    if (now || cur || performance.now() < warm) show(a);
    else { pend = a; wait = setTimeout(function () { show(a); }, 420); }
  }
  document.addEventListener('pointerover', function (ev) {
    if (ev.pointerType === 'touch' || !hoverMQ.matches) return;
    var a = anchorOf(ev.target);
    if (cur && !cur.isConnected) hide();
    if (!a) return;
    if (muted && !muted.isConnected) muted = a;   // the clicked anchor was re-rendered under the pointer (a cut card vote): still no tooltip until it leaves
    if (a === muted || (a.contains(document.activeElement) && typing(document.activeElement))) { if (cur && cur !== a) hide(); return; }   // not over a search box you are typing in
    want(a);
  });
  document.addEventListener('pointerout', function (ev) {
    var a = anchorOf(ev.target), to = ev.relatedTarget; if (!a || (to && a.contains(to))) return;
    if (a === muted) muted = null;
    if (a === pend) { clearTimeout(wait); pend = null; }
    if (a === cur && !anchorOf(to)) hide();   // onto another anchor: pointerover takes over without a blink
  });
  document.addEventListener('pointerdown', function (ev) { muted = anchorOf(ev.target); hide(); }, true);   // a click puts it away until the pointer leaves
  document.addEventListener('focusin', function (ev) {
    var a = anchorOf(ev.target);
    if (!a || typing(ev.target)) { if (cur && cur !== a) hide(); return; }
    if (!still && ev.target.matches(':focus-visible')) want(a, true);
  });
  document.addEventListener('focusout', function (ev) { if (cur && cur === anchorOf(ev.target) && !(ev.relatedTarget && cur.contains(ev.relatedTarget))) hide(); });
  document.addEventListener('keydown', function (ev) { if (ev.key === 'Escape' && cur) hide(); }, true);
  window.addEventListener('scroll', function (ev) { if (cur && (ev.target === document || (ev.target.contains && ev.target.contains(cur)))) hide(); }, { capture: true, passive: true });
  window.addEventListener('resize', hide, { passive: true });
  return {
    place: place, hide: hide, el: tip,
    update: function (a) { if (a === cur) show(a); },   // the text of a showing anchor changed (the copy button)
    sync: function () { if (cur && !cur.isConnected) hide(); },   // the shell replaced some content: a tooltip never outlives its anchor
    quiet: function (f) { still = true; try { f(); } finally { still = false; } }   // focus moved by code: no tooltip
  };
})();

/* ---------- rail flyouts ----------
   Wider than a phone the sidebar is an icon rail. Hover or keyboard focus on a category opens its flyout: the name, the
   count, a key chip and the subsection links. It is the category's own .ns fold, restyled as a bubble with an arrow
   (shell.css) and placed by TT.place, so the scrollspy marks and the nav click handler work in it unchanged. It stays
   open while the pointer travels from the icon into it (a grace delay, and an invisible bridge over the gap), and
   switching to a neighbour waits a moment while the pointer heads for the open flyout. Esc or leaving closes it. Tab or
   the arrow keys reach its links. On touch a tap on an icon only jumps. */
function railMode() { return matchMedia('(min-width: 601px)').matches; }
var FLY = (function () {
  var hoverMQ = matchMedia('(hover: hover)'), open = null, openT = 0, closeT = 0, warm = 0, lx = 0, vx = 0, still = false;
  function head(nc) { return $('.ni', nc); }
  function show(nc) {
    clearTimeout(openT); clearTimeout(closeT);
    if (!railMode() || body.classList.contains('inspecting')) return;
    if (open && open !== nc) shut();
    var b = head(nc), ns = $('.ns', nc);
    TT.hide();
    if (open !== nc) {
      open = nc; ns.inert = false; b.setAttribute('aria-expanded', 'true');
      TT.place(ns, b, 'right'); void ns.offsetWidth; nc.classList.add('fly');
    } else TT.place(ns, b, 'right');
  }
  function shut() {
    clearTimeout(openT); clearTimeout(closeT);
    if (!open) return;
    var nc = open, ns = $('.ns', nc); open = null;
    nc.classList.remove('fly'); head(nc).setAttribute('aria-expanded', 'false');
    if (ns.contains(document.activeElement)) { still = true; head(nc).focus({ preventScroll: true }); still = false; }
    if (railMode()) ns.inert = true;
    warm = performance.now() + 450;
  }
  function soon() { clearTimeout(closeT); closeT = setTimeout(shut, 320); }
  nav.addEventListener('pointermove', function (ev) { vx = ev.clientX - lx; lx = ev.clientX; }, { passive: true });
  nav.addEventListener('pointerover', function (ev) {
    if (!railMode() || ev.pointerType === 'touch' || !hoverMQ.matches) return;
    var nc = ev.target.closest('.nc'); if (!nc) return;
    if (nc === open) { clearTimeout(closeT); clearTimeout(openT); return; }
    if (!head(nc).contains(ev.target)) return;
    clearTimeout(openT);
    if (open && vx > 0) {   // heading right, maybe for the open flyout across this icon: switch only if the pointer stays
      openT = setTimeout(function () { if (head(nc).matches(':hover')) { clearTimeout(closeT); show(nc); } }, 140);
    } else if (open || performance.now() < warm) show(nc);
    else openT = setTimeout(function () { show(nc); }, 280);
  });
  nav.addEventListener('pointerout', function (ev) {
    if (ev.pointerType === 'touch') return;
    var nc = ev.target.closest('.nc'), to = ev.relatedTarget;
    if (nc && !(to && nc.contains(to)) && !open) clearTimeout(openT);   // left before the delay ran out
    if (!open || (to && open.contains(to))) return;
    var f = document.activeElement;
    if (open.contains(f) && f.matches(':focus-visible')) return;   // the keyboard is in it: keep it
    soon();
  });
  nav.addEventListener('focusin', function (ev) {
    if (still || !railMode()) return;
    var b = ev.target.closest('.nc > .ni');
    if (b && b.matches(':focus-visible')) show(b.parentNode);
  });
  nav.addEventListener('focusout', function (ev) {
    if (!open || (ev.relatedTarget && open.contains(ev.relatedTarget)) || open.matches(':hover')) return;
    shut();
  });
  nav.addEventListener('keydown', function (ev) {
    if (!railMode() || ev.altKey || ev.ctrlKey || ev.metaKey) return;
    var t = ev.target, nc = t.closest('.nc'), k = ev.key; if (!nc) return;
    var b = head(nc), links = [].slice.call(nc.querySelectorAll('.nsi')), i = links.indexOf(t);
    if (k === 'Escape') { if (open) { ev.preventDefault(); shut(); } return; }
    if (t === b) {
      var heads = [].slice.call(nav.querySelectorAll('.nc > .ni')), j = heads.indexOf(b);
      if (k === 'ArrowDown' || k === 'ArrowUp') { ev.preventDefault(); heads[(j + (k === 'ArrowDown' ? 1 : heads.length - 1)) % heads.length].focus(); }
      else if (k === 'ArrowRight' && links.length) { ev.preventDefault(); show(nc); links[0].focus(); }
      return;
    }
    if (i < 0) return;
    var to = k === 'ArrowDown' ? links[(i + 1) % links.length] : k === 'ArrowUp' ? links[(i + links.length - 1) % links.length] :
      k === 'Home' ? links[0] : k === 'End' ? links[links.length - 1] : k === 'ArrowLeft' ? b : null;
    if (to) { ev.preventDefault(); to.focus(); }
  });
  document.addEventListener('keydown', function (ev) { if (ev.key === 'Escape' && open && !ev.defaultPrevented) { ev.preventDefault(); shut(); } });
  nav.addEventListener('scroll', function () { if (open) TT.place($('.ns', open), head(open), 'right'); }, { passive: true });
  var wasRail = railMode();
  window.addEventListener('resize', function () {
    if (open) TT.place($('.ns', open), head(open), 'right');
    var r = railMode(); if (r === wasRail) return; wasRail = r;
    shut(); setFold(null); body.classList.remove('navopen');   // rail and drawer swapped: start both closed
  }, { passive: true });
  return { shut: shut };
})();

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
  if (S.cur) {   // the details dialog is open: only its own keys, nothing that changes the page behind it
    if (typing(t) || ev.altKey || mod) return;
    if (k === 'Escape') { ev.preventDefault(); closeInsp(); return; }
    if (k === 'j' || k === 'J' || k === 'ArrowRight') { ev.preventDefault(); step(1); return; }
    if (k === 'k' || k === 'K' || k === 'ArrowLeft') { ev.preventDefault(); step(-1); return; }
    if ((k === 'c' || k === 'C') && $('.copy', inBody)) { ev.preventDefault(); $('.copy', inBody).click(); return; }
    return;
  }
  if ((mod && k.toLowerCase() === 'k') || (k === '/' && !typing(t))) { ev.preventDefault(); qIn.focus(); qIn.select(); return; }
  if (t === qIn) {
    if (k === 'Escape') { ev.preventDefault(); if (qIn.value) setQ(''); else qIn.blur(); }
    else if (k === 'Enter' || k === 'ArrowDown') {
      var v = visible(); if (!v.length) return; ev.preventDefault();
      if (k === 'Enter') openInsp(v[0].id);   // focus moves into the dialog, and back to this card's name on close
      else $('.name', v[0].card).focus({ preventScroll: true });
    }
    return;
  }
  if (typing(t) || ev.altKey || mod) return;
  if (k === 'Escape') { body.classList.remove('navopen'); return; }
  if (t.classList && t.classList.contains('name') && /^Arrow/.test(k)) {
    var nx = gridMove(t, k);
    if (nx) { ev.preventDefault(); nx.focus(); nx.scrollIntoView({ block: 'nearest' }); }
    return;
  }
  if (k === 'j' || k === 'J') {
    var vv = visible(); if (vv.length) { ev.preventDefault(); openInsp(vv[0].id); } return;
  }
  if (k === 'd' || k === 'D') { setDensity(!body.classList.contains('compact')); return; }
  var gi = /^[0-9]$/.test(k) ? KEYCHAR.indexOf(k) : (!ev.shiftKey && KEYCODE.hasOwnProperty(ev.code)) ? KEYCODE[ev.code] : -1;   // Shift there types ? or + or _, never a jump
  if (gi >= 0 && CATS[gi]) { ev.preventDefault(); jumpTo(CATS[gi].id); }
});
/* focus trap: the page behind is inert, and Tab wraps around inside the dialog instead of leaving for the browser */
insp.addEventListener('keydown', function (ev) {
  if (ev.key !== 'Tab') return;
  var f = [].slice.call(insp.querySelectorAll('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])')).filter(function (n) { return !n.disabled && n.getClientRects().length && !n.closest('[inert]'); });
  if (!f.length) { ev.preventDefault(); return; } var first = f[0], last = f[f.length - 1], a = document.activeElement;
  if (ev.shiftKey && (a === first || a === insp)) { ev.preventDefault(); last.focus(); }
  else if (!ev.shiftKey && (a === last || a === insp)) { ev.preventDefault(); first.focus(); }
});

/* ---------- start ---------- */
try { if (localStorage.getItem('fx-density') === 'compact') setDensity(true); localStorage.removeItem('fx-side'); } catch (err) {}   // fx-side: the old expanded or collapsed choice; the rail is the only desktop layout now
/* links from before the regroup (2026-12): the nine old category ids (#cursor, or the anchor #cat-cursor) go to the group
   most of their effects moved to, and an old subsection anchor (#sub-micro-buttons) to the subsection most of its effects
   moved to. Effect links (#all/tilt-card) keep working; an effect that was renamed keeps its old id in OLD_ID. */
var OLD_CAT = { cursor: 'pointer', scroll: 'page', text: 'text', surface: 'heroes', layout: 'lists', motion: 'heroes', depth: 'heroes', micro: 'buttons', essentials: 'inputs' };
var OLD_ID = {   // old effect id: current id
  'section-index-scrubber': 'index-scrubber-bubble',   // Section index scrubber, 2026-12, went back to Index scrubber bubble
  'pause-to-reveal-app-switcher': 'ios-swipe-up-home-or-switcher'   // 2026-12: replaced by iOS swipe-up: Home or switcher
};
var OLD_SUB = {
  'sub-essentials-navigation': ['nav', 'Steps and paths'],
  'sub-essentials-menus-and-overlays': ['menus', 'Action menus and tooltips'],
  'sub-essentials-buttons-and-actions': ['buttons', 'Button basics'],
  'sub-essentials-form-controls': ['inputs', 'Choices and switches'],
  'sub-essentials-drag-and-drop': ['lists', 'Drag, drop and reorder'],
  'sub-essentials-feedback-and-loading': ['feedback', 'Loading and progress'],
  'sub-essentials-content-blocks': ['lists', 'Lists and trees'],
  'sub-essentials-page-sections': ['heroes', 'Hero section and centrepieces'],
  'sub-micro-buttons': ['buttons', 'Confirm and change state'],
  'sub-micro-success-and-celebration': ['feedback', 'Success and celebration'],
  'sub-micro-progress-and-attention': ['feedback', 'Loading and progress'],
  'sub-micro-icons-and-text': ['buttons', 'Animated icons'],
  'sub-micro-apple-interactions': ['menus', 'Press-and-hold menus'],
  'sub-micro-ios-controls': ['inputs', 'Sliders and pickers'],
  'sub-cursor-cursor-replacements': ['pointer', 'Cursors and trails'],
  'sub-cursor-trails-and-physics': ['pointer', 'Cursors and trails'],
  'sub-cursor-hover-reactions': ['cards', 'Card hover and light'],
  'sub-scroll-scroll-linked': ['page', 'Scroll reveals and progress'],
  'sub-scroll-pinning-and-paging': ['page', 'Pinned and paged scrolling'],
  'sub-scroll-scroll-physics': ['lists', 'Swipe and pull'],
  'sub-text-reveals-and-motion': ['text', 'Text reveals'],
  'sub-text-glow-and-glitch': ['text', 'Glowing and moving type'],
  'sub-text-numbers-and-boards': ['text', 'Numbers and boards'],
  'sub-surface-glass-and-materials': ['cards', 'Surfaces and materials'],
  'sub-surface-filters': ['media', 'Distort and filter'],   // a 2-2 tie with Cards; the name match wins
  'sub-surface-animated-backgrounds': ['heroes', 'Animated backgrounds'],
  'sub-layout-grids': ['lists', 'Grids and panes'],
  'sub-layout-stacks-and-sliders': ['cards', 'Card stacks'],
  'sub-motion-state-and-page-transitions': ['page', 'Page and theme transitions'],
  'sub-motion-ambient-motion': ['heroes', 'Interactive simulations'],
  'sub-depth-3d-cards': ['cards', '3D and tactile cards'],
  'sub-depth-spatial-scenes': ['heroes', '3D backdrops']
};
function route(start) {
  var h0 = location.hash.slice(1).split('/'), oldSub = OLD_SUB[h0[0]], cat0 = h0[0].replace(/^cat-/, '');
  if (!h0[1] && OLD_ID[h0[0]]) { h0 = ['all', OLD_ID[h0[0]]]; history.replaceState(null, '', '#' + h0.join('/')); }   // a bare old effect id
  if (h0[1] && OLD_ID[h0[1]]) { h0[1] = OLD_ID[h0[1]]; history.replaceState(null, '', '#' + h0.join('/')); }
  if (!catById[cat0] && OLD_CAT[cat0]) cat0 = OLD_CAT[cat0];
  S.view = (h0[0] === 'live' || h0[0] === 'cut') ? h0[0] : 'all';
  if (!start && S.cur && h0[1] !== S.cur) closeInsp(true);   // the page behind an open dialog is locked, so close it before a jump
  if (!start && S.q) { S.q = ''; qIn.value = ''; }
  apply();
  if (oldSub) jumpTo(oldSub[0], oldSub[1], start);
  else if (catById[cat0]) jumpTo(cat0, null, start);
  if (h0[1] && byId[h0[1]] && !byId[h0[1]].card.hidden) openInsp(h0[1], start);
}
route(true);
/* a link or hash typed into an open tab (writeHash uses replaceState, so the page's own changes never land here) */
window.addEventListener('hashchange', function () {   // only real page links: a demo's href="#" must not close its own dialog
  var h = location.hash.slice(1).split('/')[0], c = h.replace(/^cat-/, '');
  if (h === 'all' || h === 'live' || h === 'cut' || catById[c] || OLD_CAT[c] || OLD_SUB[h] || OLD_ID[h]) route(false);
});
})();
