var RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
function clamp(v, a, b) { return Math.min(b, Math.max(a, v)); }
function $(s, r) { return (r || document).querySelector(s); }
function el(html) { var t = document.createElement('template'); t.innerHTML = html.trim(); return t.content.firstChild; }
function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
function slug(s) { return s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''); }

/* ---------- data ---------- */
var CATS = [
  { id: 'cursor', title: 'Cursor & hover', blurb: 'Effects that react to where the pointer is.', color: '#c8ff2e' },
  { id: 'scroll', title: 'Scroll', blurb: 'Effects driven by how far or how fast you scroll.', color: '#ff7a3d' },
  { id: 'text', title: 'Text', blurb: 'Ways to bring words on screen.', color: '#ff4fa3' },
  { id: 'surface', title: 'Surfaces & materials', blurb: 'How a surface looks and feels, as if made of real stuff.', color: '#3de0ff' },
  { id: 'layout', title: 'Layout & navigation', blurb: 'How content is arranged and how you move between it.', color: '#9a7bff' },
  { id: 'motion', title: 'Transitions & motion', blurb: 'Motion between states and screens.', color: '#ffd23a' },
  { id: 'depth', title: '3D & depth', blurb: 'Perspective, depth and spatial layouts.', color: '#4dffb0' }
];
var E = [
  ['cursor', 'Cursor glow border', 'spotlight card, spotlight border', 'A soft light follows the cursor over a card, and the border lights up only near the pointer.', 'keep'],
  ['cursor', 'Magnetic button', 'magnetic pull, cursor attraction', 'An element drifts toward the cursor when it gets close, then springs back when you leave.', 'keep'],
  ['cursor', 'Spotlight reveal', 'flashlight reveal, SVG mask reveal, cursor mask', 'A hidden layer shows only where the cursor passes, like a flashlight in the dark.', 'keep'],
  ['cursor', 'Dock magnification', 'macOS dock zoom', 'Icons grow as the cursor nears them, and their neighbours grow a little too.', 'keep'],
  ['cursor', 'Blob cursor', 'lagging blob, liquid cursor, goo cursor', 'The cursor is a soft blob that lags behind and stretches toward things you can click.', 'new'],
  ['cursor', 'Fluid cursor', 'splash cursor, WebGL fluid, ink splash', 'Moving the pointer stirs a real-time fluid simulation on the page, with splashes on click.', 'new'],
  ['cursor', 'Gravity trail', 'physics image trail, cursor drop trail', 'Images drop from the cursor as you move, get flung by your speed, then fall out of the box.', 'new'],
  ['cursor', 'Pixel trail', 'pixel cursor trail, gooey trail', 'The cursor leaves square pixels that fade out. A goo filter can melt them into blobs.', 'new'],
  ['cursor', 'Direction-aware hover', 'edge-aware hover, entry-side overlay', 'An overlay slides in from the side the cursor entered and leaves by the side it exits.', 'new'],
  ['cursor', 'Focus cards', 'peer blur, focus dimming', 'The hovered card stays sharp and its siblings blur back, so the eye goes to one card.', 'new'],
  ['cursor', 'Lens', 'magnifier, loupe, zoom lens', 'A round magnifier zooms into the content under the cursor, not the whole image.', 'new'],
  ['cursor', 'Canvas reveal', 'dot expansion, dot-field reveal', 'A field of dots grows and fills the card on hover.', 'new'],
  ['scroll', 'Parallax scrolling', 'counter-scroll columns, opposing parallax', 'Layers or columns move at different speeds, or in opposite directions, as you scroll, which adds depth.', 'keep'],
  ['scroll', 'Sticky scroll reveal', 'scrollytelling, pinned scroll', 'A visual stays pinned while text sections scroll past, and the visual changes with each section.', 'new'],
  ['scroll', 'Tracing beam', 'scroll path trace, reading beam', 'A line draws along the page content as you scroll, following the real content path.', 'new'],
  ['scroll', 'Scroll velocity marquee', 'velocity ticker, speed-linked marquee', 'Scrolling text whose speed follows how fast you scroll. It speeds up and slows down with you.', 'new'],
  ['scroll', 'Scroll stack', 'sticky card stack, pinned card stack', 'Cards pin one after another as you scroll, and each new card slides over the last like a deck.', 'new'],
  ['scroll', 'Kinetic typography on scroll', 'scroll-driven type, scroll-choreographed text', 'Large type moves, scales or rotates in step with scroll for the whole page, not just once.', 'new'],
  ['text', 'Text scramble', 'decode effect, encrypted text, hyper text', 'Text starts as random characters and resolves letter by letter into the real words.', 'keep'],
  ['text', 'Split text animation', 'scroll float, letter stagger, kinetic reveal', 'Words or letters animate in one by one, in an order like start, centre-out or edges-in.', 'keep'],
  ['text', 'Dia text reveal', 'shine sweep text, light-band reveal', 'A bright colour band sweeps across the text, then the text settles into its normal colour.', 'new'],
  ['text', 'Split-flap board', 'Solari board, flip board, Vestaboard', 'Each character flips in its own cell into a new value, like a station departure board.', 'new'],
  ['surface', 'Glassmorphism', 'frosted glass, backdrop blur', 'A translucent panel that blurs what is behind it, with a thin light border.', 'keep'],
  ['surface', 'Neumorphism', 'soft UI', 'Soft shapes that look pressed out of or into the background, using a light and a dark shadow.', 'keep'],
  ['surface', 'Holographic card', 'foil card, iridescent card', 'A rainbow foil sheen that shifts as the card or the pointer moves.', 'keep'],
  ['surface', 'Liquid glass', 'refractive glass, lensed glass, Apple-style glass', 'Glass that bends the content behind it, with a curved rim and colour fringing at the edges.', 'new'],
  ['surface', 'Metallic paint', 'liquid metal shader, chrome shader', 'A shader gives an image or shape a moving liquid-metal sheen that reacts to the pointer.', 'new'],
  ['surface', 'Progressive blur', 'variable blur, graduated blur', 'Blur that ramps up toward an edge, so content fades out softly and not on a hard line.', 'new'],
  ['surface', 'Gooey filter', 'metaball, goo effect, SVG threshold blur', 'Shapes merge and separate like liquid when they touch. It is an SVG blur plus a threshold.', 'new'],
  ['layout', 'Bento grid', 'modular tile grid', 'Tiles of different sizes packed into one tidy grid, like a bento box.', 'keep'],
  ['layout', 'Sliding tab indicator', 'shared-layout indicator, moving pill', 'One highlight slides from tab to tab and stretches to fit, instead of each tab lighting up alone.', 'keep'],
  ['layout', 'Layout grid', 'expand-in-place grid, FLIP expand', 'Click an item and it grows in place to a large view while the others move aside.', 'new'],
  ['layout', 'Card stack', 'deck carousel, card cycler', 'A pile of cards where the top card moves to the back on a timer, so each comes up in turn.', 'new'],
  ['motion', 'View transitions', 'shared element transition, page morph, parallel page transition', 'Old and new pages animate together, with shared elements carried across so it looks like one object moving.', 'new'],
  ['motion', 'Disintegrating gallery', 'pixel dissolve, shatter carousel', 'Images break into squares at the screen edges and rebuild as they move back in.', 'new'],
  ['motion', 'Physics particles', 'ballpit, cursor repel, gravity field', 'Many small bodies bounce and settle under physics, and push away from or pull toward the pointer.', 'new'],
  ['depth', 'Tilt card', '3D tilt, perspective tilt, vanilla-tilt', 'A card tilts in every direction by where the cursor is on it, up to 25 degrees, with a moving glare, layered depth and a spring return.', 'keep'],
  ['depth', 'Orbital gallery', 'ring gallery, orbit carousel', 'Images sit on a ring around a centre and rotate as a set, with depth shown by scale and fade.', 'new'],
  ['depth', 'Magnet lines', 'interactive dot field, deforming line grid', 'A grid of lines or dots bends and lights up around the cursor.', 'new'],
  ['depth', 'WebGPU cloth carousel', 'infinite carousel, looping poster strip', 'An endless loop of posters that move like cloth, drawn with WebGPU.', 'new']
];
var CUT = [
  ['Aurora background', 'Soft blurred colour blobs; everywhere and no special name.', 'aur'],
  ['Underline slide', 'Basic hover underline; one line of CSS.', 'ul'],
  ['Gradient text', 'Background-clip text; too common to need a guide entry.', 'gt'],
  ['Border beam', 'Animated border; basic and overused (your call).', 'bm'],
  ['Skeleton loader', 'Standard loading placeholder; everyone knows it.', 'sk'],
  ['Ripple effect', 'Material button click wave; basic and widely known.', 'rp'],
  ['Typewriter', 'Text types out letter by letter; obvious. Text scramble covers the interesting version.', 'tw'],
  ['Morphing blob', 'Border-radius blob; generic decoration. Gooey filter is the better, named version.', 'bl'],
  ['Card flip', 'Plain 180 degree rotate on hover; basic.', 'fl'],
  ['Count-up number', 'Number ticks up on view; basic.', 'ct'],
  ['Marquee', 'Plain scrolling ticker; replaced by the velocity-linked version.', 'mq'],
  ['Grain overlay', 'Noise texture layer; just a PNG or SVG filter on top.', 'gr'],
  ['Shine sweep', 'Gloss band across a button; basic. Holographic card and Dia Text Reveal cover the richer versions.', 'sh'],
  ['Scroll reveal', 'Fade-up on scroll; the most basic effect in the list. Split text and Sticky Scroll Reveal cover the real techniques.', 'sr'],
  ['Custom cursor', 'A dot following the mouse is basic; replaced by Blob cursor and Fluid cursor.', 'cu']
];
var MINI = {
  aur: '<div class="m-aur"><i style="background:#6d5bff;left:12%;top:8%"></i><i style="background:#ff4fa3;left:44%;top:30%;animation-delay:-2s"></i><i style="background:#3de0ff;left:62%;top:0;animation-delay:-3.5s"></i></div>',
  ul: '<span class="m-ul">Hover this link</span>',
  gt: '<b class="m-gt">Gradient</b>',
  bm: '<div class="m-bm"><div></div></div>',
  sk: '<div class="m-sk"><i></i><i></i><i></i></div>',
  rp: '<div class="m-rp">Click</div>',
  tw: '<div class="m-tw">Typing it out</div>',
  bl: '<div class="m-bl"></div>',
  fl: '<div class="m-fl"></div>',
  ct: '<div class="m-ct"></div>',
  mq: '<div class="m-mq"><span>SCROLLING TEXT &nbsp; SCROLLING TEXT &nbsp; </span><span>SCROLLING TEXT &nbsp; SCROLLING TEXT &nbsp; </span></div>',
  gr: '<div class="m-gr"></div>',
  sh: '<div class="m-sh">Shiny button</div>',
  sr: '<div class="m-sr"><i></i><i></i><i></i></div>',
  cu: '<div class="m-cu"><i></i></div>'
};

/* ---------- tile layout + hints ---------- */
var META = {
  'tilt-card': { c: 3, r: 3, bg: 'violet', hint: 'move across the card' },
  'cursor-glow-border': { c: 3, r: 3, bg: 'ink', hint: 'hover the cards' },
  'magnetic-button': { c: 2, r: 2, hint: 'come near' },
  'spotlight-reveal': { c: 2, r: 2, hint: 'sweep the dark' },
  'dock-magnification': { c: 2, r: 1, bg: 'ink', hint: 'slide across' },
  'blob-cursor': { c: 2, r: 2, bg: 'ink', hint: 'move, then hover a button' },
  'pixel-trail': { c: 2, r: 2, bg: 'ink', hint: 'draw with the cursor' },
  'direction-aware-hover': { c: 2, r: 2, hint: 'enter from each side' },
  'focus-cards': { c: 4, r: 2, bg: 'ink', hint: 'hover a card' },
  'lens': { c: 2, r: 2, hint: 'hover to magnify' },
  'canvas-reveal': { c: 2, r: 2, hint: 'hover the card' },
  'scroll-velocity-marquee': { c: 4, r: 1, bg: 'ink', hint: 'scroll the page' },
  'text-scramble': { c: 4, r: 1, bg: 'ink', hint: 'click to decode' },
  'split-text-animation': { c: 4, r: 2, hint: 'pick an order' },
  'dia-text-reveal': { c: 4, r: 1, bg: 'ink', hint: 'hover to replay' },
  'glassmorphism': { c: 4, r: 2, bg: 'ink', hint: 'drag the panel' },
  'neumorphism': { c: 2, r: 2, bg: 'light', hint: 'press everything' },
  'holographic-card': { c: 2, r: 2, bg: 'ink', hint: 'move over the foil' },
  'progressive-blur': { c: 2, r: 2, hint: 'scroll the list' },
  'gooey-filter': { c: 2, r: 2, bg: 'deep', hint: 'merge the blobs' },
  'sliding-tab-indicator': { c: 2, r: 1, hint: 'click a tab' },
  'card-stack': { c: 2, r: 2, bg: 'ink', hint: 'click to cycle' },
  'physics-particles': { c: 4, r: 2, bg: 'ink', hint: 'shove them with the blob, click to add' },
  'magnet-lines': { c: 4, r: 2, bg: 'ink', hint: 'move the cursor' },
  'orbital-gallery': { c: 4, r: 2, hint: 'drag to spin' }
};
var TILT_FIRST = 'tilt-card';

/* ---------- runtime helpers ---------- */
var loops = [];
(function tick(t) { for (var i = 0; i < loops.length; i++) { var l = loops[i]; if (l.cx.vis) l.fn(t); } requestAnimationFrame(tick); })(0);

function Ctx(stage) {
  var self = this; this.stage = stage; this.vis = true; this.offs = []; this.mine = [];
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (e) { self.vis = e[0].isIntersecting; }, { rootMargin: '80px' });
    io.observe(stage); this.offs.push(function () { io.disconnect(); });
  }
}
Ctx.prototype.on = function (t, ev, fn, o) { var self = this; t.addEventListener(ev, fn, o); this.offs.push(function () { t.removeEventListener(ev, fn, o); }); };
Ctx.prototype.loop = function (fn) { var l = { cx: this, fn: fn }; loops.push(l); this.mine.push(l); };
Ctx.prototype.timer = function (fn, ms) { var id = setInterval(fn, ms); this.offs.push(function () { clearInterval(id); }); };
Ctx.prototype.destroy = function () {
  this.offs.forEach(function (f) { f(); }); this.offs = [];
  var m = this.mine; loops = loops.filter(function (l) { return m.indexOf(l) < 0; });
};
Ctx.prototype.pointer = function (node, h) {
  function xy(e) { var r = node.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top, e, r]; }
  if (h.move) this.on(node, 'pointermove', function (e) { var a = xy(e); h.move(a[0], a[1], e, a[3]); });
  if (h.enter) this.on(node, 'pointerenter', function (e) { var a = xy(e); h.enter(a[0], a[1], e, a[3]); });
  if (h.leave) this.on(node, 'pointerleave', function (e) { h.leave(e); });
};
Ctx.prototype.canvas = function (node, onSize) {
  var c = document.createElement('canvas'), g = c.getContext('2d'), self = this, o = { c: c, g: g, w: 0, h: 0 };
  node.appendChild(c);
  function fit() {
    var dpr = Math.min(2, window.devicePixelRatio || 1), w = node.clientWidth, h = node.clientHeight;
    if (!w || !h) return;
    c.width = w * dpr; c.height = h * dpr; g.setTransform(dpr, 0, 0, dpr, 0, 0); o.w = w; o.h = h; onSize && onSize(o);
  }
  if ('ResizeObserver' in window) { var ro = new ResizeObserver(fit); ro.observe(node); this.offs.push(function () { ro.disconnect(); }); }
  fit(); return o;
};
function spring(s, dt) { var a = -170 * (s.p - s.t) - 15 * s.v; s.v += a * dt; s.p += s.v * dt; }
function mkIcon(path) { return '<svg viewBox="0 0 24 24"><path d="' + path + '"/></svg>'; }

/* ---------- demos ---------- */
var demos = {}, CODE = {};

demos['tilt-card'] = function (st, x) {
  st.innerHTML = '<div class="tscene"><div class="tshadow"></div><div class="tcard">' +
    '<div class="tl t-bg" style="--z:0;--d:0"></div><div class="tl t-grid" style="--z:12;--d:-8"></div>' +
    '<div class="tl t-ring" style="--z:40;--d:12"></div><div class="tl t-orb" style="--z:85;--d:22"></div>' +
    '<div class="tl t-word" style="--z:115;--d:30">Tilt</div><div class="tl t-chip num" style="--z:140;--d:38">x 0&deg; y 0&deg;</div>' +
    '<div class="t-glare"></div></div></div>';
  var scene = st.firstChild, card = $('.tcard', st), shadow = $('.tshadow', st), chip = $('.t-chip', st);
  var S = { rx: { p: 0, v: 0, t: 0 }, ry: { p: 0, v: 0, t: 0 }, px: { p: 0, v: 0, t: 0 }, py: { p: 0, v: 0, t: 0 }, sc: { p: 1, v: 0, t: 1 }, go: { p: 0, v: 0, t: 0 } };
  var touched = false, last = 0;
  x.pointer(scene, {
    move: function (px, py, e, r) {
      touched = true;
      var hw = card.offsetWidth / 2, hh = card.offsetHeight / 2;
      var nx = clamp((px - r.width / 2) / hw, -1, 1), ny = clamp((py - r.height / 2) / hh, -1, 1);
      S.ry.t = nx * 25; S.rx.t = -ny * 25; S.px.t = nx; S.py.t = ny; S.sc.t = 1.06; S.go.t = 1;
    },
    leave: function () { S.rx.t = S.ry.t = S.px.t = S.py.t = 0; S.sc.t = 1; S.go.t = 0; }
  });
  x.loop(function (t) {
    var dt = clamp((t - last) / 1000, 0, .033); last = t;
    if (!touched && !RM) { S.ry.t = Math.sin(t / 1100) * 14; S.rx.t = Math.cos(t / 1400) * 10; S.px.t = S.ry.t / 25; S.py.t = -S.rx.t / 25; S.go.t = .6; }
    for (var k in S) spring(S[k], dt);
    var cs = card.style;
    cs.setProperty('--rx', S.rx.p.toFixed(2) + 'deg'); cs.setProperty('--ry', S.ry.p.toFixed(2) + 'deg'); cs.setProperty('--sc', S.sc.p.toFixed(3));
    cs.setProperty('--px', S.px.p.toFixed(3)); cs.setProperty('--py', S.py.p.toFixed(3));
    cs.setProperty('--gx', (50 + S.px.p * 55).toFixed(1) + '%'); cs.setProperty('--gy', (50 + S.py.p * 55).toFixed(1) + '%'); cs.setProperty('--go', clamp(S.go.p, 0, 1).toFixed(2));
    shadow.style.setProperty('--shx', (S.ry.p * -1.4).toFixed(1) + 'px'); shadow.style.setProperty('--shy', (S.rx.p * 1.1).toFixed(1) + 'px');
    chip.innerHTML = 'x ' + S.rx.p.toFixed(0) + '&deg; y ' + S.ry.p.toFixed(0) + '&deg;';
  });
};
CODE['tilt-card'] = '/* HTML: <div class="scene"><div class="card"><div class="layer back"></div><div class="layer front">Tilt</div><div class="glare"></div></div></div> */\n.scene { perspective: 900px; }\n.card { transform-style: preserve-3d;\n  transform: rotateX(var(--rx)) rotateY(var(--ry)) scale(var(--sc)); }\n.layer { position: absolute; inset: 0;\n  transform: translate3d(calc(var(--px) * var(--d) * 1px),\n                         calc(var(--py) * var(--d) * 1px),\n                         calc(var(--z) * 1px)); }\n.front { --z: 100; --d: 28; }\n.glare { position: absolute; inset: 0; border-radius: inherit;\n  background: radial-gradient(circle at var(--gx) var(--gy), #fff8, #fff0 55%); }\n\n// JS: spring toward the cursor, max 25deg either way\nconst S = { rx:{p:0,v:0,t:0}, ry:{p:0,v:0,t:0} };\nscene.addEventListener("pointermove", e => {\n  const r = scene.getBoundingClientRect();\n  const nx = Math.max(-1, Math.min(1, (e.clientX - r.left - r.width / 2) / (card.offsetWidth / 2)));\n  const ny = Math.max(-1, Math.min(1, (e.clientY - r.top - r.height / 2) / (card.offsetHeight / 2)));\n  S.ry.t = nx * 25; S.rx.t = -ny * 25;\n});\nscene.addEventListener("pointerleave", () => { S.rx.t = S.ry.t = 0; });\nfunction step(s, dt) { s.v += (-170 * (s.p - s.t) - 15 * s.v) * dt; s.p += s.v * dt; }\nlet last = 0;\n(function frame(t) {\n  const dt = Math.min(.033, (t - last) / 1000); last = t;\n  step(S.rx, dt); step(S.ry, dt);\n  card.style.setProperty("--rx", S.rx.p + "deg");\n  card.style.setProperty("--ry", S.ry.p + "deg");\n  requestAnimationFrame(frame);\n})(0);';

var GLOW_ICONS = ['M4 12l5 5L20 6', 'M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.2L12 17l-5.4 3 1-6.2L3.2 9.5l6.1-.9z', 'M13 3L5 14h6l-1 7 8-11h-6z', 'M12 20s-7-4.5-7-10a4 4 0 0 1 7-2 4 4 0 0 1 7 2c0 5.5-7 10-7 10z', 'M4 5h16v11H9l-5 4z', 'M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z'];
demos['cursor-glow-border'] = function (st, x) {
  var names = [['Ship', 'Done is better'], ['Star', 'Pin the best'], ['Fast', 'Under 100ms'], ['Love', 'Small touches'], ['Talk', 'Say it plainly'], ['Grid', 'Keep it tidy']], h = '';
  names.forEach(function (n, i) { h += '<div class="gc">' + mkIcon(GLOW_ICONS[i]) + '<b>' + n[0] + '</b><span>' + n[1] + '</span></div>'; });
  st.innerHTML = '<div class="glowgrid">' + h + '</div>';
  var cards = st.querySelectorAll('.gc');
  function upd(e) { for (var i = 0; i < cards.length; i++) { var r = cards[i].getBoundingClientRect(); cards[i].style.setProperty('--x', (e.clientX - r.left) + 'px'); cards[i].style.setProperty('--y', (e.clientY - r.top) + 'px'); } }
  x.on(st, 'pointermove', upd);
  x.on(st, 'pointerleave', function () { for (var i = 0; i < cards.length; i++) { cards[i].style.setProperty('--x', '-400px'); cards[i].style.setProperty('--y', '-400px'); } });
};
CODE['cursor-glow-border'] = '.card { position: relative; border-radius: 18px; background: #0f0e14; }\n.card::before { /* the lit border */\n  content: ""; position: absolute; inset: 0; border-radius: inherit; padding: 1.5px;\n  background: radial-gradient(190px circle at var(--x) var(--y), #c8ff2e, transparent 70%),\n              linear-gradient(#2c2a37, #2c2a37);\n  -webkit-mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0);\n  -webkit-mask-composite: xor;\n  mask: linear-gradient(#000 0 0) content-box exclude, linear-gradient(#000 0 0);\n}\n.card::after { /* the soft light inside */\n  content: ""; position: absolute; inset: 0; border-radius: inherit; pointer-events: none;\n  background: radial-gradient(260px circle at var(--x) var(--y), #c8ff2e22, transparent 65%);\n}\n\n// JS: send the cursor position to every card, relative to that card\ngrid.addEventListener("pointermove", e => {\n  for (const card of grid.children) {\n    const r = card.getBoundingClientRect();\n    card.style.setProperty("--x", e.clientX - r.left + "px");\n    card.style.setProperty("--y", e.clientY - r.top + "px");\n  }\n});';

demos['magnetic-button'] = function (st, x) {
  st.innerHTML = '<div class="magwrap"><button class="mag"><span>Pull me in</span></button><button class="mag round" aria-label="Favourite"><span><svg viewBox="0 0 24 24"><path d="M12 20s-7-4.5-7-10a4 4 0 0 1 7-2 4 4 0 0 1 7 2c0 5.5-7 10-7 10z"/></svg></span></button></div>';
  var items = [].slice.call(st.querySelectorAll('.mag'));
  x.on(st, 'pointermove', function (e) {
    items.forEach(function (b) {
      var r = b.getBoundingClientRect(), cx = r.left + r.width / 2, cy = r.top + r.height / 2, dx = e.clientX - cx, dy = e.clientY - cy, d = Math.hypot(dx, dy), R = 130;
      b.classList.add('live');
      if (d < R) { var f = 1 - d / R; b.style.transform = 'translate(' + (dx * .42 * (.4 + f)) + 'px,' + (dy * .42 * (.4 + f)) + 'px)'; b.firstChild.style.transform = 'translate(' + dx * .12 + 'px,' + dy * .12 + 'px)'; }
      else { b.style.transform = ''; b.firstChild.style.transform = ''; }
    });
  });
  x.on(st, 'pointerleave', function () { items.forEach(function (b) { b.classList.remove('live'); b.style.transform = ''; b.firstChild.style.transform = ''; }); });
};
CODE['magnetic-button'] = 'const R = 130; // pull radius in px\nwindow.addEventListener("pointermove", e => {\n  const r = btn.getBoundingClientRect();\n  const dx = e.clientX - (r.left + r.width / 2);\n  const dy = e.clientY - (r.top + r.height / 2);\n  const d = Math.hypot(dx, dy);\n  btn.classList.toggle("live", d < R);\n  btn.style.transform = d < R\n    ? "translate(" + dx * 0.4 + "px," + dy * 0.4 + "px)"\n    : "";\n});\n\n/* CSS: springy return when the pull ends */\n.btn { transition: transform .6s cubic-bezier(.16, 1, .3, 1); }\n.btn.live { transition: transform .12s linear; }';

demos['spotlight-reveal'] = function (st, x) {
  st.innerHTML = '<div class="sr"><div class="sr-t sr-base">Nothing<br>to see<br>here</div><div class="sr-rev"><div class="sr-t">Look <i>closer</i><br>it was<br>always here</div></div></div>';
  var sr = $('.sr', st), rev = $('.sr-rev', st);
  x.pointer(sr, {
    enter: function () { rev.style.setProperty('--r', '120px'); },
    move: function (px, py) { sr.style.setProperty('--x', px + 'px'); sr.style.setProperty('--y', py + 'px'); },
    leave: function () { rev.style.setProperty('--r', '0px'); }
  });
};
CODE['spotlight-reveal'] = '@property --r { syntax: "<length>"; initial-value: 0px; inherits: true; }\n.reveal {\n  -webkit-mask-image: radial-gradient(circle var(--r) at var(--x) var(--y), #000 60%, transparent 100%);\n  mask-image: radial-gradient(circle var(--r) at var(--x) var(--y), #000 60%, transparent 100%);\n  transition: --r .5s cubic-bezier(.16, 1, .3, 1);\n}\n\n// JS\nbox.addEventListener("pointerenter", () => reveal.style.setProperty("--r", "120px"));\nbox.addEventListener("pointerleave", () => reveal.style.setProperty("--r", "0px"));\nbox.addEventListener("pointermove", e => {\n  const r = box.getBoundingClientRect();\n  box.style.setProperty("--x", e.clientX - r.left + "px");\n  box.style.setProperty("--y", e.clientY - r.top + "px");\n});';

demos['dock-magnification'] = function (st, x) {
  var cols = ['#c8ff2e', '#ff4fa3', '#3de0ff', '#ffd23a', '#9a7bff', '#ff7a3d'], h = '';
  cols.forEach(function (c, i) { h += '<div class="dk" style="background:' + c + '">' + mkIcon(GLOW_ICONS[i]) + '</div>'; });
  st.innerHTML = '<div class="dockwrap"><div class="dock">' + h + '</div></div>';
  // Every icon keeps a fixed 42px slot, so the bar never resizes. Icons only scale visually (up from the
  // bottom edge) and neighbours slide apart to make room, like the macOS dock.
  var BASE = 42, PEAK = 30, SPREAD = 42, GAP = 8;   // side padding (40px) holds the spread, so icons stay inside the bar
  var dock = $('.dock', st), pad = parseFloat(getComputedStyle(dock).paddingLeft) || 0;
  var items = [].slice.call(st.querySelectorAll('.dk')), size = items.map(function () { return BASE; }), mx = null;
  x.on(st, 'pointermove', function (e) { mx = e.clientX; });
  x.on(st, 'pointerleave', function () { mx = null; });
  x.loop(function () {
    var dr = dock.getBoundingClientRect(), k = dr.width / (dock.offsetWidth || 1), extra = [], total = 0; // k: any CSS scale on the dock
    items.forEach(function (it, i) {
      var c = dr.left + (pad + i * (BASE + GAP) + BASE / 2) * k, tgt = BASE;   // fixed slot centre, unaffected by the animation
      if (mx !== null) { var d = (mx - c) / k; tgt = BASE + PEAK * Math.exp(-(d * d) / (2 * SPREAD * SPREAD)); }
      size[i] += (tgt - size[i]) * .22;
      extra[i] = size[i] - BASE; total += extra[i];
    });
    var run = 0;
    items.forEach(function (it, i) {
      var shift = run + extra[i] / 2 - total / 2; run += extra[i];
      it.style.transform = 'translateX(' + shift.toFixed(2) + 'px) scale(' + (size[i] / BASE).toFixed(4) + ')';
    });
  });
};
CODE['dock-magnification'] = '/* Fixed slots: the bar never resizes; icons scale up from the bottom and push neighbours aside */\n.dock { display: flex; align-items: flex-end; gap: 8px; }\n.dock > * { width: 42px; height: 42px; flex: none; transform-origin: 50% 100%; will-change: transform; }\n\nconst BASE = 42, PEAK = 30, SPREAD = 42, GAP = 8, icons = [...dock.children], size = icons.map(() => BASE);\nlet mouseX = null;\ndock.addEventListener("pointermove", e => mouseX = e.clientX);\ndock.addEventListener("pointerleave", () => mouseX = null);\n\n(function frame() {\n  const left = icons[0].getBoundingClientRect().left;\n  const extra = icons.map((icon, i) => {\n    const d = mouseX === null ? 1e9 : mouseX - (left + i * (BASE + GAP) + BASE / 2); // fixed slot centre\n    const target = BASE + PEAK * Math.exp(-(d * d) / (2 * SPREAD * SPREAD));\n    size[i] += (target - size[i]) * 0.22;\n    return size[i] - BASE;\n  });\n  const total = extra.reduce((a, b) => a + b, 0);\n  let run = 0;\n  icons.forEach((icon, i) => {\n    const shift = run + extra[i] / 2 - total / 2; run += extra[i];\n    icon.style.transform = "translateX(" + shift + "px) scale(" + size[i] / BASE + ")";\n  });\n  requestAnimationFrame(frame);\n})();';

demos['blob-cursor'] = function (st, x) {
  st.innerHTML = '<div class="bc"><div class="bc-targets"><button class="bc-t">Say hello</button><button class="bc-t">Open menu</button><button class="bc-t">Buy now</button></div><div class="bc-blob"></div></div>';
  var bc = $('.bc', st), blob = $('.bc-blob', st), tx = 0, ty = 0, cx = null, cy = 0, w = 34, h = 34, tw = 34, th = 34, hot = null;
  x.pointer(bc, {
    move: function (px, py, e) {
      var t = e.target.closest ? e.target.closest('.bc-t') : null;
      if (t !== hot) { if (hot) hot.classList.remove('hot'); hot = t; if (t) t.classList.add('hot'); }
      if (t) { var a = bc.getBoundingClientRect(), b = t.getBoundingClientRect(); tx = b.left - a.left + b.width / 2; ty = b.top - a.top + b.height / 2; tw = b.width + 14; th = b.height + 10; }
      else { tx = px; ty = py; tw = th = 34; }
    },
    leave: function () { if (hot) hot.classList.remove('hot'); hot = null; tw = th = 34; }
  });
  var vx = 0, vy = 0, r = 17;
  x.loop(function () {
    if (cx === null) { cx = bc.clientWidth / 2; cy = bc.clientHeight / 2; tx = cx; ty = cy; }
    var dx = tx - cx, dy = ty - cy; cx += dx * .16; cy += dy * .16; w += (tw - w) * .2; h += (th - h) * .2;
    // Smooth the motion vector, so stretch and angle ease instead of snapping when leaving a button
    vx += (dx - vx) * .2; vy += (dy - vy) * .2;
    var small = clamp(34 / Math.max(w, h), 0, 1);           // a button-sized blob barely stretches
    var sp = clamp(Math.hypot(vx, vy) / 70, 0, .6) * small * small, ang = Math.atan2(vy, vx);
    r += ((hot ? 16 : Math.min(w, h) / 2) - r) * .2;           // corner radius eases too
    blob.style.width = w + 'px'; blob.style.height = h + 'px';
    blob.style.borderRadius = r + 'px';
    blob.style.transform = 'translate(' + (cx - w / 2) + 'px,' + (cy - h / 2) + 'px) rotate(' + ang + 'rad) scale(' + (1 + sp) + ',' + (1 - sp * .45) + ') rotate(' + (-ang) + 'rad)'; // stretch along motion, shape stays upright
  });
};
CODE['blob-cursor'] = '.blob { position: fixed; left: 0; top: 0; background: #c8ff2e; border-radius: 999px;\n  pointer-events: none; mix-blend-mode: difference; }\nbody { cursor: none; }\n\n// JS: ease toward the target, stretch along the direction of travel\nlet tx = 0, ty = 0, x = 0, y = 0, w = 34, h = 34, tw = 34, th = 34, vx = 0, vy = 0, r = 17, onButton = false;\naddEventListener("pointermove", e => {\n  const t = e.target.closest("button, a"); onButton = !!t;\n  if (t) { const b = t.getBoundingClientRect();\n    tx = b.left + b.width / 2; ty = b.top + b.height / 2; tw = b.width + 14; th = b.height + 10; }\n  else { tx = e.clientX; ty = e.clientY; tw = th = 34; }\n});\n(function frame() {\n  const dx = tx - x, dy = ty - y;\n  x += dx * 0.16; y += dy * 0.16; w += (tw - w) * 0.2; h += (th - h) * 0.2;\n  vx += (dx - vx) * 0.2; vy += (dy - vy) * 0.2; // smooth, so leaving a button does not snap\n  const small = Math.min(1, 34 / Math.max(w, h));\n  const stretch = Math.min(0.6, Math.hypot(vx, vy) / 70) * small * small;\n  r += ((onButton ? 16 : Math.min(w, h) / 2) - r) * 0.2;\n  blob.style.width = w + "px"; blob.style.height = h + "px"; blob.style.borderRadius = r + "px";\n  blob.style.transform = "translate(" + (x - w / 2) + "px," + (y - h / 2) + "px) rotate(" + Math.atan2(vy, vx) + "rad) scale(" + (1 + stretch) + "," + (1 - stretch * 0.45) + ") rotate(" + (-Math.atan2(vy, vx)) + "rad)";\n  requestAnimationFrame(frame);\n})();';

demos['pixel-trail'] = function (st, x) {
  st.innerHTML = '<div class="pt"><div class="pt-grid"></div><button class="pt-toggle" aria-pressed="false">Goo: off</button><div class="pt-label">Draw</div></div>';
  var grid = $('.pt-grid', st), tg = $('.pt-toggle', st), cell = 24, cols = 0, rows = 0, cells = [], hue = 0;
  function build() {
    var w = st.clientWidth, h = st.clientHeight; if (!w) return;
    cols = Math.ceil(w / cell); rows = Math.ceil(h / cell);
    grid.style.gridTemplateColumns = 'repeat(' + cols + ',' + cell + 'px)'; grid.style.gridAutoRows = cell + 'px';
    grid.innerHTML = ''; cells = [];
    for (var i = 0; i < cols * rows; i++) { var c = document.createElement('i'); grid.appendChild(c); cells.push(c); }
  }
  build();
  if ('ResizeObserver' in window) { var ro = new ResizeObserver(build); ro.observe(st); x.offs.push(function () { ro.disconnect(); }); }
  x.on(tg, 'click', function () { var on = tg.getAttribute('aria-pressed') !== 'true'; tg.setAttribute('aria-pressed', on); tg.textContent = 'Goo: ' + (on ? 'on' : 'off'); grid.classList.toggle('goo', on); });
  x.on(st, 'pointermove', function (e) {
    var r = st.getBoundingClientRect(), cx = Math.floor((e.clientX - r.left) / cell), cy = Math.floor((e.clientY - r.top) / cell), c = cells[cy * cols + cx];
    if (!c || cx < 0 || cx >= cols) return;
    hue = (hue + 7) % 360;
    c.style.transition = 'none'; c.style.background = 'hsl(' + (hue) + ' 95% 62%)'; void c.offsetWidth;
    c.style.transition = 'background 1.1s ease-out'; c.style.background = 'transparent';
  });
};
CODE['pixel-trail'] = '/* grid of square cells; the goo filter is optional */\n.grid { display: grid; grid-template-columns: repeat(var(--cols), 24px); grid-auto-rows: 24px; }\n.grid.goo { filter: url(#goo); }\n\n<svg width="0" height="0"><filter id="goo">\n  <feGaussianBlur in="SourceGraphic" stdDeviation="9" result="b"/>\n  <feColorMatrix in="b" mode="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 24 -10"/>\n</filter></svg>\n\n// JS: light the cell under the cursor, then let it fade\nlet hue = 0;\nstage.addEventListener("pointermove", e => {\n  const r = stage.getBoundingClientRect();\n  const cell = cells[Math.floor((e.clientY - r.top) / 24) * cols + Math.floor((e.clientX - r.left) / 24)];\n  if (!cell) return;\n  hue = (hue + 7) % 360;\n  cell.style.transition = "none"; cell.style.background = "hsl(" + hue + " 95% 62%)";\n  void cell.offsetWidth;\n  cell.style.transition = "background 1.1s ease-out"; cell.style.background = "transparent";\n});';

demos['direction-aware-hover'] = function (st, x) {
  var labels = ['Type', 'Colour', 'Motion', 'Space'], h = '';
  labels.forEach(function (l) { h += '<div class="dh-c">' + l + '<div class="dh-o"></div></div>'; });
  st.innerHTML = '<div class="dh">' + h + '</div>';
  function side(c, e) {
    var r = c.getBoundingClientRect(), dx = (e.clientX - r.left) / r.width - .5, dy = (e.clientY - r.top) / r.height - .5;
    return Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? 'right' : 'left') : (dy > 0 ? 'bottom' : 'top');
  }
  var T = { left: 'translate(-101%,0)', right: 'translate(101%,0)', top: 'translate(0,-101%)', bottom: 'translate(0,101%)' };
  [].slice.call(st.querySelectorAll('.dh-c')).forEach(function (c) {
    var o = $('.dh-o', c);
    x.on(c, 'pointerenter', function (e) { var s = side(c, e); o.style.transition = 'none'; o.style.transform = T[s]; o.textContent = 'from ' + s; void o.offsetWidth; o.style.transition = 'transform .45s cubic-bezier(.16,1,.3,1)'; o.style.transform = 'none'; });
    x.on(c, 'pointerleave', function (e) { var s = side(c, e); o.textContent = 'out ' + s; o.style.transition = 'transform .45s cubic-bezier(.16,1,.3,1)'; o.style.transform = T[s]; });
  });
};
CODE['direction-aware-hover'] = '.cell { position: relative; overflow: hidden; }\n.cell .overlay { position: absolute; inset: 0; pointer-events: none; }\n\n// JS: find the nearest edge, park the overlay there, then slide it in\nconst OFF = { left: "translate(-101%,0)", right: "translate(101%,0)", top: "translate(0,-101%)", bottom: "translate(0,101%)" };\nfunction side(cell, e) {\n  const r = cell.getBoundingClientRect();\n  const dx = (e.clientX - r.left) / r.width - 0.5, dy = (e.clientY - r.top) / r.height - 0.5;\n  return Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? "right" : "left") : (dy > 0 ? "bottom" : "top");\n}\ncell.addEventListener("pointerenter", e => {\n  overlay.style.transition = "none"; overlay.style.transform = OFF[side(cell, e)];\n  void overlay.offsetWidth; // commit the start position\n  overlay.style.transition = "transform .45s cubic-bezier(.16,1,.3,1)"; overlay.style.transform = "none";\n});\ncell.addEventListener("pointerleave", e => {\n  overlay.style.transform = OFF[side(cell, e)]; // leaves by the side the cursor exits\n});';

demos['focus-cards'] = function (st) {
  st.innerHTML = '<div class="fc"><div class="fcard"><b>Calm</b><span>Quiet layouts</span></div><div class="fcard"><b>Loud</b><span>Big type, bold colour</span></div><div class="fcard"><b>Clear</b><span>One idea per card</span></div></div>';
};
CODE['focus-cards'] = '.group:hover .card:not(:hover) {\n  filter: blur(5px) brightness(.55);\n  transform: scale(.95);\n}\n.group .card:hover { transform: scale(1.03); }\n.card { transition: filter .45s cubic-bezier(.16, 1, .3, 1), transform .45s cubic-bezier(.16, 1, .3, 1); }\n\n/* HTML: <div class="group"><div class="card"></div> ... </div> */';

demos['lens'] = function (st, x) {
  var para = 'Pixels hide in plain sight. Hold the lens over this paragraph and the small print becomes readable, while the rest of the scene stays calm and flat. A magnifier zooms into what is under the cursor and nothing else. Move slowly across the lines and watch the letters grow. ';
  var scene = '<div class="ls"><h4>Fine print</h4><p>' + para + para + para + '</p><i class="sh" style="width:70px;height:70px;background:#ff4fa3;right:24px;bottom:30px"></i><i class="sh" style="width:40px;height:40px;background:#c8ff2e;right:90px;bottom:90px"></i></div>';
  st.innerHTML = '<div class="lens">' + scene + '<div class="lens-z">' + scene + '</div><div class="lens-ring"></div></div>';
  var lens = $('.lens', st), z = $('.lens-z', st), ring = $('.lens-ring', st);
  z.style.setProperty('--lr', '0px');
  x.pointer(lens, {
    enter: function () { z.style.setProperty('--lr', '70px'); ring.style.setProperty('--ls', '1'); },
    move: function (px, py) { lens.style.setProperty('--x', px + 'px'); lens.style.setProperty('--y', py + 'px'); },
    leave: function () { z.style.setProperty('--lr', '0px'); ring.style.setProperty('--ls', '0'); }
  });
};
CODE['lens'] = '/* two copies of the same content: a flat one and a zoomed one clipped to a circle */\n@property --lr { syntax: "<length>"; initial-value: 0px; inherits: true; }\n.zoom {\n  position: absolute; inset: 0; pointer-events: none;\n  transform-origin: var(--x) var(--y);\n  transform: scale(2.6);\n  clip-path: circle(calc(var(--lr) / 2.6) at var(--x) var(--y));\n  transition: --lr .45s cubic-bezier(.16, 1, .3, 1);\n}\n\n// JS\nbox.addEventListener("pointerenter", () => zoom.style.setProperty("--lr", "70px"));\nbox.addEventListener("pointerleave", () => zoom.style.setProperty("--lr", "0px"));\nbox.addEventListener("pointermove", e => {\n  const r = box.getBoundingClientRect();\n  box.style.setProperty("--x", e.clientX - r.left + "px");\n  box.style.setProperty("--y", e.clientY - r.top + "px");\n});';

demos['canvas-reveal'] = function (st, x) {
  st.innerHTML = '<div class="cr"><div class="cr-l">Hover to fill</div></div>';
  var box = $('.cr', st), cs = 10, cells = [], p = 0, tgt = 0, ox = .5, oy = .5, last = 0, cv, dirty = true;
  var pal = ['#c8ff2e', '#3de0ff', '#ff4fa3'];
  cv = x.canvas(box, function (o) {
    cells = []; var cols = Math.ceil(o.w / cs), rows = Math.ceil(o.h / cs);
    for (var j = 0; j < rows; j++) for (var i = 0; i < cols; i++) cells.push({ i: i, j: j, r: Math.random(), c: pal[(Math.random() * 3) | 0] });
    dirty = true;
  });
  cv.c.style.position = 'absolute'; cv.c.style.inset = '0';
  x.pointer(box, { enter: function (px, py, e, r) { ox = px / r.width; oy = py / r.height; tgt = 1; }, leave: function () { tgt = 0; } });
  x.loop(function (t) {
    var dt = clamp((t - last) / 1000, 0, .05); last = t;
    if (p === tgt && !dirty) return;
    p += clamp(tgt - p, -dt * 1.3, dt * 1.3); dirty = false;
    var g = cv.g; g.clearRect(0, 0, cv.w, cv.h);
    for (var k = 0; k < cells.length; k++) {
      var c = cells[k], d = Math.hypot(c.i * cs / cv.w - ox, c.j * cs / cv.h - oy) / 1.2, dl = d * .6 + c.r * .35, a = clamp((p - dl) * 5, 0, 1);
      if (a <= 0) continue; g.globalAlpha = a * .9; g.fillStyle = c.c; g.fillRect(c.i * cs + 1, c.j * cs + 1, cs - 2, cs - 2);
    }
    g.globalAlpha = 1;
  });
};
CODE['canvas-reveal'] = '// a grid of squares; each has a delay from its distance to where the cursor entered, plus noise\nconst cell = 10, dots = [];\nfor (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++)\n  dots.push({ i, j, noise: Math.random() });\n\nlet progress = 0, target = 0, ox = .5, oy = .5;\ncard.addEventListener("pointerenter", e => {\n  const r = card.getBoundingClientRect();\n  ox = (e.clientX - r.left) / r.width; oy = (e.clientY - r.top) / r.height; target = 1;\n});\ncard.addEventListener("pointerleave", () => target = 0);\n\nfunction frame(dt) {\n  progress += Math.max(-dt * 1.3, Math.min(dt * 1.3, target - progress));\n  ctx.clearRect(0, 0, w, h);\n  for (const d of dots) {\n    const dist = Math.hypot(d.i * cell / w - ox, d.j * cell / h - oy) / 1.2;\n    const alpha = Math.min(1, Math.max(0, (progress - (dist * .6 + d.noise * .35)) * 5));\n    ctx.globalAlpha = alpha; ctx.fillRect(d.i * cell + 1, d.j * cell + 1, cell - 2, cell - 2);\n  }\n}';

demos['scroll-velocity-marquee'] = function (st, x) {
  function grp(words, c) { var s = ''; words.forEach(function (w) { s += '<b style="--c:' + c + '">' + w + '</b>'; }); return '<div class="mq-g">' + s + '</div>'; }
  var a = grp(['Faster you scroll', 'faster it runs'], '#ff7a3d'), b = grp(['Slow down', 'and it rests'], '#c8ff2e');
  st.innerHTML = '<div class="mq"><div class="mq-row">' + a + a + a + '</div><div class="mq-row o">' + b + b + b + '</div></div>';
  var rows = [].slice.call(st.querySelectorAll('.mq-row')), pos = [0, 0], v = 0, lastY = window.scrollY, dir = 1, kick = 0;
  x.on(st, 'wheel', function (e) { kick += e.deltaY * .02; }, { passive: true });
  x.loop(function () {
    var y = window.scrollY, dy = y - lastY; lastY = y; v += ((dy + kick) - v) * .12; kick *= .9;
    if (Math.abs(v) > .5) dir = v > 0 ? 1 : -1;
    var speed = (RM ? 0 : 1.1) + Math.min(Math.abs(v), 90) * .55;
    rows.forEach(function (r, i) {
      var seg = r.firstChild.offsetWidth || 1; pos[i] += speed * dir * (i ? -1 : 1);
      pos[i] = ((pos[i] % seg) + seg) % seg;
      r.style.transform = 'translateX(' + (-pos[i] - seg) + 'px) skewX(' + clamp(-v * .35, -14, 14) + 'deg)';
    });
  });
};
CODE['scroll-velocity-marquee'] = 'let pos = 0, v = 0, lastY = scrollY, dir = 1;\n(function frame() {\n  const dy = scrollY - lastY; lastY = scrollY;\n  v += (dy - v) * 0.12;                       // smoothed scroll velocity\n  if (Math.abs(v) > 0.5) dir = v > 0 ? 1 : -1; // direction follows the scroll\n  const speed = 1.1 + Math.min(Math.abs(v), 90) * 0.55;\n  const seg = row.firstElementChild.offsetWidth; // one copy of the text\n  pos = ((pos + speed * dir) % seg + seg) % seg;\n  row.style.transform = "translateX(" + (-pos - seg) + "px) skewX(" + Math.max(-14, Math.min(14, -v * 0.35)) + "deg)";\n  requestAnimationFrame(frame);\n})();\n\n/* HTML: the row holds the same group three times so it never runs out */';

demos['text-scramble'] = function (st, x) {
  st.innerHTML = '<div class="sc"><div class="sc-t"></div></div>';
  var out = $('.sc-t', st), phr = ['Decode the signal', 'Noise becomes a word', 'Letters find their place', 'Ship it to the wall'], idx = 0, q = [], frame = 0, acc = 0, last = 0, pause = 0, CH = '!<>-_/[]{}=+*^?#%&', cur = '';
  function set(nt) {
    var old = cur, L = Math.max(old.length, nt.length); q = [];
    for (var i = 0; i < L; i++) { var s = (Math.random() * 14) | 0; q.push({ f: old[i] || '', t: nt[i] || '', s: s, e: s + 6 + ((Math.random() * 16) | 0), c: '' }); }
    frame = 0; cur = nt;
  }
  function step() {
    var h = '', done = 0;
    q.forEach(function (c) {
      if (frame >= c.e) { done++; h += esc(c.t); }
      else if (frame >= c.s) { if (!c.c || Math.random() < .28) c.c = CH[(Math.random() * CH.length) | 0]; h += '<span>' + esc(c.c) + '</span>'; }
      else h += esc(c.f);
    });
    out.innerHTML = h; frame++; return done === q.length;
  }
  function next() { idx = (idx + 1) % phr.length; set(phr[idx]); pause = 0; }
  cur = ''; set(phr[0]);
  x.on($('.sc', st), 'click', next);
  x.on($('.sc', st), 'pointerenter', function () { if (pause > 0) next(); });
  x.loop(function (t) {
    var dt = t - last; last = t; acc += dt; if (acc < 32) return; acc = 0;
    if (q.length && !step()) return; if (!q.length) return;
    pause += 32; if (pause > 2200) next();
  });
};
CODE['text-scramble'] = 'const CHARS = "!<>-_/[]{}=+*^?#%&";\nfunction scramble(el, from, to) {\n  const len = Math.max(from.length, to.length);\n  const q = Array.from({ length: len }, (_, i) => {\n    const s = Math.floor(Math.random() * 14);\n    return { f: from[i] || "", t: to[i] || "", s, e: s + 6 + Math.floor(Math.random() * 16), c: "" };\n  });\n  let frame = 0;\n  (function tick() {\n    let html = "", done = 0;\n    for (const c of q) {\n      if (frame >= c.e) { done++; html += c.t; }\n      else if (frame >= c.s) {\n        if (!c.c || Math.random() < 0.28) c.c = CHARS[Math.floor(Math.random() * CHARS.length)];\n        html += "<span>" + c.c + "</span>"; // style the span with an accent colour\n      } else html += c.f;\n    }\n    el.innerHTML = html; frame++;\n    if (done < len) setTimeout(tick, 32);\n  })();\n}\nscramble(el, el.textContent, "Noise becomes a word");';

demos['split-text-animation'] = function (st, x) {
  st.innerHTML = '<div class="sp"><div class="sp-t" aria-label="Every letter finds its moment"></div><div class="seg" role="group" aria-label="Order"><button aria-pressed="true" data-o="start">Start</button><button aria-pressed="false" data-o="center">Centre out</button><button aria-pressed="false" data-o="edges">Edges in</button></div></div>';
  var t = $('.sp-t', st), text = 'Every letter finds its moment', order = 'start', chars = [], tm;
  text.split(' ').forEach(function (w, wi, arr) {
    var sp = document.createElement('span'); sp.className = 'sp-w'; sp.setAttribute('aria-hidden', 'true');
    w.split('').forEach(function (ch) { var c = document.createElement('span'); c.className = 'sp-c'; c.textContent = ch; sp.appendChild(c); chars.push(c); });
    t.appendChild(sp); if (wi < arr.length - 1) t.appendChild(document.createTextNode(' '));
  });
  function play() {
    var N = chars.length, mid = (N - 1) / 2; t.classList.remove('in');
    chars.forEach(function (c, i) {
      var d = order === 'start' ? i * 24 : order === 'center' ? Math.abs(i - mid) * 40 : Math.min(i, N - 1 - i) * 40;
      c.style.setProperty('--dl', d + 'ms');
    });
    clearTimeout(tm); void t.offsetWidth; tm = setTimeout(function () { t.classList.add('in'); }, 60);
  }
  if (RM) t.classList.add('in'); else play();
  x.offs.push(function () { clearTimeout(tm); });
  var btns = [].slice.call(st.querySelectorAll('.seg button'));
  btns.forEach(function (b) { x.on(b, 'click', function () { order = b.dataset.o; btns.forEach(function (o) { o.setAttribute('aria-pressed', o === b); }); play(); }); });
  x.on(t, 'click', play);
};
CODE['split-text-animation'] = '/* each letter is its own span with a staggered delay */\n.c { display: inline-block; opacity: 0; transform: translateY(.7em) rotate(10deg); filter: blur(8px);\n  transition: opacity .6s var(--e) var(--dl), transform .7s var(--e) var(--dl), filter .6s var(--e) var(--dl); }\n.in .c { opacity: 1; transform: none; filter: none; }\n\n// JS: build spans, then pick the delay by the order you want\nconst chars = [...el.textContent].map(ch => {\n  const s = document.createElement("span"); s.className = "c"; s.textContent = ch; return s;\n});\nel.replaceChildren(...chars);\nconst N = chars.length, mid = (N - 1) / 2;\nchars.forEach((c, i) => {\n  const delay = {\n    start:  i * 24,\n    center: Math.abs(i - mid) * 40,           // middle first\n    edges:  Math.min(i, N - 1 - i) * 40       // outside first\n  }[order];\n  c.style.setProperty("--dl", delay + "ms");\n});\nrequestAnimationFrame(() => el.classList.add("in"));';

demos['dia-text-reveal'] = function (st, x) {
  st.innerHTML = '<div class="dia"><div class="dia-t">A band of light<br>writes the words</div></div>';
  var t = $('.dia-t', st), start = null, dur = 1800, hold = 0, last = 0;
  function go() { start = null; hold = 0; }
  x.on($('.dia', st), 'pointerenter', go); x.on($('.dia', st), 'click', go);
  x.loop(function (ts) {
    if (start === null) start = ts;
    var k = clamp((ts - start) / dur, 0, 1), e = 1 - Math.pow(1 - k, 3);
    t.style.setProperty('--p', (RM ? 140 : -25 + e * 165).toFixed(1));
    if (k >= 1) { hold += ts - last; if (hold > 2600) go(); } last = ts;
  });
};
CODE['dia-text-reveal'] = '.dia {\n  color: transparent; -webkit-background-clip: text; background-clip: text;\n  background-image: linear-gradient(100deg,\n    #fff calc(var(--p) * 1% - 22%),     /* settled colour behind the band */\n    #ffd23a calc(var(--p) * 1%),        /* the bright band */\n    #4a4757 calc(var(--p) * 1% + 22%)); /* not yet reached */\n}\n\n// JS: move the band from -25 to 140 with ease-out\nconst t0 = performance.now();\n(function frame(now) {\n  const k = Math.min(1, (now - t0) / 1800), e = 1 - Math.pow(1 - k, 3);\n  el.style.setProperty("--p", -25 + e * 165);\n  if (k < 1) requestAnimationFrame(frame);\n})(t0);';

demos['glassmorphism'] = function (st, x) {
  st.innerHTML = '<div class="gl"><i class="gl-s a"></i><i class="gl-s b"></i><i class="gl-s c"></i><div class="gl-p"><b>Frosted panel</b><span>Blurs what sits behind it. Drag me over the shapes.</span><div class="row"><i></i><i></i></div></div></div>';
  var p = $('.gl-p', st), gl = $('.gl', st), ox = 0, oy = 0, px = 0, py = 0, drag = false, sx, sy;
  function pos() { p.style.transform = 'translate(' + px + 'px,' + py + 'px)'; }
  x.on(p, 'pointerdown', function (e) { drag = true; sx = e.clientX - px; sy = e.clientY - py; p.setPointerCapture(e.pointerId); });
  x.on(p, 'pointermove', function (e) { if (!drag) return; var r = gl.getBoundingClientRect(); px = clamp(e.clientX - sx, -r.width / 2 + 135, r.width / 2 - 135); py = clamp(e.clientY - sy, -r.height / 2 + 80, r.height / 2 - 80); pos(); });
  x.on(p, 'pointerup', function () { drag = false; });
  x.on(p, 'pointercancel', function () { drag = false; });
};
CODE['glassmorphism'] = '.glass {\n  background: rgba(255, 255, 255, .13);\n  -webkit-backdrop-filter: blur(20px) saturate(1.7);\n  backdrop-filter: blur(20px) saturate(1.7);\n  border: 1px solid rgba(255, 255, 255, .34);\n  border-radius: 26px;\n  box-shadow: 0 24px 50px rgba(0, 0, 0, .35),        /* lift */\n              inset 0 1px 0 rgba(255, 255, 255, .45); /* lit top edge */\n}\n/* needs something colourful behind it, or there is nothing to blur */';

demos['neumorphism'] = function (st, x) {
  st.innerHTML = '<div class="neu"><button class="neu-toggle" aria-pressed="false" aria-label="Toggle"><i></i></button><button class="neu-round" aria-pressed="false" aria-label="Play"><svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg></button><div class="neu-slider" role="slider" aria-valuemin="0" aria-valuemax="100" aria-valuenow="40" tabindex="0"><i></i></div><button class="neu-btn">Press and hold</button></div>';
  var tg = $('.neu-toggle', st), rd = $('.neu-round', st), sl = $('.neu-slider', st), dragging = false;
  [tg, rd].forEach(function (b) { x.on(b, 'click', function () { b.setAttribute('aria-pressed', b.getAttribute('aria-pressed') !== 'true'); }); });
  function set(e) { var r = sl.getBoundingClientRect(), v = clamp((e.clientX - r.left - 16) / (r.width - 32), 0, 1); sl.style.setProperty('--v', v); sl.setAttribute('aria-valuenow', Math.round(v * 100)); }
  x.on(sl, 'pointerdown', function (e) { dragging = true; sl.setPointerCapture(e.pointerId); set(e); });
  x.on(sl, 'pointermove', function (e) { if (dragging) set(e); });
  x.on(sl, 'pointerup', function () { dragging = false; });
  x.on(sl, 'keydown', function (e) { var v = parseFloat(sl.style.getPropertyValue('--v') || .4); if (e.key === 'ArrowRight') v += .05; else if (e.key === 'ArrowLeft') v -= .05; else return; v = clamp(v, 0, 1); sl.style.setProperty('--v', v); sl.setAttribute('aria-valuenow', Math.round(v * 100)); });
};
CODE['neumorphism'] = '/* background and element share one colour; depth is only two shadows */\n:root { --bg: #e3e7ef; --dark: #bcc2d1; --light: #ffffff; }\n.raised  { background: var(--bg); box-shadow:  9px  9px 18px var(--dark), -9px -9px 18px var(--light); }\n.pressed { background: var(--bg); box-shadow: inset 6px 6px 12px var(--dark), inset -6px -6px 12px var(--light); }\n.btn:active { box-shadow: inset 5px 5px 10px var(--dark), inset -5px -5px 10px var(--light); }\n\n/* keep text at 4.5:1 or better: this soft look hides low contrast easily */';

demos['holographic-card'] = function (st, x) {
  st.innerHTML = '<div class="ho"><div class="ho-c"><div class="ho-art"><svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="40"/><circle cx="50" cy="50" r="28"/><path d="M50 10L90 50 50 90 10 50z"/><circle cx="50" cy="50" r="6"/></svg></div><div class="ho-foil"></div><div class="ho-glare"></div><div class="ho-name">Foil No. 7</div></div></div>';
  var ho = $('.ho', st), c = $('.ho-c', st);
  x.pointer(ho, {
    enter: function () { c.classList.add('live'); },
    move: function (px, py, e, r) { var nx = clamp((px - r.width / 2) / (c.offsetWidth / 2), -1, 1), ny = clamp((py - r.height / 2) / (c.offsetHeight / 2), -1, 1); c.style.setProperty('--hx', (-ny * 14) + 'deg'); c.style.setProperty('--hy', (nx * 14) + 'deg'); c.style.setProperty('--mx', (50 + nx * 50) + '%'); c.style.setProperty('--my', (50 + ny * 50) + '%'); },
    leave: function () { c.classList.remove('live'); c.style.setProperty('--hx', '0deg'); c.style.setProperty('--hy', '0deg'); c.style.setProperty('--mx', '50%'); c.style.setProperty('--my', '50%'); }
  });
};
CODE['holographic-card'] = '.foil {\n  position: absolute; inset: 0; mix-blend-mode: color-dodge;\n  background:\n    linear-gradient(115deg, transparent 15%, #ff0096bf 30%, #ffe600b3 42%, #00ffc8bf 54%, #465affbf 66%, transparent 82%),\n    repeating-linear-gradient(60deg, #ffffff1f 0 2px, transparent 2px 7px); /* fine foil lines */\n  background-size: 260% 260%, auto;\n  background-position: var(--mx) var(--my), 0 0; /* the sheen slides with the pointer */\n  filter: brightness(.85) contrast(1.15);\n}\n.glare { background: radial-gradient(circle at var(--mx) var(--my), #ffffff59, transparent 45%); mix-blend-mode: overlay; }\n\n// JS: pointer to percentages\ncard.addEventListener("pointermove", e => {\n  const r = card.getBoundingClientRect();\n  card.style.setProperty("--mx", (e.clientX - r.left) / r.width * 100 + "%");\n  card.style.setProperty("--my", (e.clientY - r.top) / r.height * 100 + "%");\n});';

demos['progressive-blur'] = function (st, x) {
  var cols = ['#c8ff2e', '#ff4fa3', '#3de0ff', '#ffd23a', '#9a7bff', '#ff7a3d', '#4dffb0'], items = ['Moodboard', 'Type specimen', 'Colour study', 'Motion test', 'Icon set', 'Launch page', 'Brand kit', 'Poster draft', 'Wireframes', 'Style tiles', 'Prototype', 'Handoff notes'], rows = '';
  items.forEach(function (n, i) { rows += '<div class="pb-r" style="--cc:' + cols[i % cols.length] + '"><i></i><div>' + n + '<span>' + (3 + i * 2) + ' files, edited today</span></div></div>'; });
  function edge(cls) {
    var n = 6, bl = [.5, 1, 2, 4, 8, 16], h = '';
    for (var i = 0; i < n; i++) {
      var a = i / n * 100, b = (i + 1) / n * 100, c = (i + 2) / n * 100, d = (i + 3) / n * 100;
      var m = 'linear-gradient(to bottom, transparent ' + a + '%, #000 ' + b + '%, #000 ' + Math.min(c, 100) + '%, transparent ' + Math.min(d, 100) + '%)';
      if (i === n - 1) m = 'linear-gradient(to bottom, transparent ' + a + '%, #000 ' + b + '%)';
      h += '<i style="backdrop-filter:blur(' + bl[i] + 'px);-webkit-backdrop-filter:blur(' + bl[i] + 'px);-webkit-mask-image:' + m + ';mask-image:' + m + '"></i>';
    }
    return '<div class="pb-edge ' + cls + '">' + h + '</div>';
  }
  st.innerHTML = '<div class="pb"><div class="pb-s">' + rows + rows + '</div>' + edge('b') + edge('t') + '</div>';
  var s = $('.pb-s', st), dir = 1, hold = 0;
  x.on(s, 'wheel', function () { hold = 120; }, { passive: true }); x.on(s, 'pointerdown', function () { hold = 200; }); x.on(s, 'touchmove', function () { hold = 200; }, { passive: true });
  x.loop(function () { if (RM) return; if (hold > 0) { hold--; return; } s.scrollTop += .5 * dir; if (s.scrollTop + s.clientHeight >= s.scrollHeight - 1) dir = -1; else if (s.scrollTop <= 0) dir = 1; });
};
CODE['progressive-blur'] = '/* stack layers; each blurs a bit more and is masked to its own band */\n.edge { position: absolute; left: 0; right: 0; bottom: 0; height: 110px; pointer-events: none; }\n.edge i { position: absolute; inset: 0; }\n.edge i:nth-child(1) { backdrop-filter: blur(.5px);\n  mask-image: linear-gradient(to bottom, transparent 0%,  #000 16.6%, #000 33%, transparent 50%); }\n.edge i:nth-child(2) { backdrop-filter: blur(1px);\n  mask-image: linear-gradient(to bottom, transparent 16%, #000 33%, #000 50%, transparent 66%); }\n.edge i:nth-child(3) { backdrop-filter: blur(2px);\n  mask-image: linear-gradient(to bottom, transparent 33%, #000 50%, #000 66%, transparent 83%); }\n.edge i:nth-child(4) { backdrop-filter: blur(4px);\n  mask-image: linear-gradient(to bottom, transparent 50%, #000 66%, #000 83%, transparent 100%); }\n.edge i:nth-child(5) { backdrop-filter: blur(8px);\n  mask-image: linear-gradient(to bottom, transparent 66%, #000 83%); }\n.edge i:nth-child(6) { backdrop-filter: blur(16px);\n  mask-image: linear-gradient(to bottom, transparent 83%, #000 100%); }';

demos['gooey-filter'] = function (st, x) {
  var bs = '', sizes = [64, 38, 30, 44, 26, 34, 52];
  sizes.forEach(function (s, i) { bs += '<i class="gy-b" style="width:' + s + 'px;height:' + s + 'px;background:' + (i === 0 ? '#c8ff2e' : ['#9a7bff', '#3de0ff', '#ff4fa3', '#9a7bff', '#3de0ff'][i % 5]) + '"></i>'; });
  st.innerHTML = '<div class="gy"><div class="gy-g">' + bs + '</div><div class="gy-lab">Lime blob follows you. Bring it near the others.</div></div>';
  var gy = $('.gy', st), blobs = [].slice.call(st.querySelectorAll('.gy-b')), mx = null, my = 0, cx = 0, cy = 0, init = false;
  x.pointer(gy, { move: function (px, py) { mx = px; my = py; }, leave: function () { mx = null; } });
  x.loop(function (t) {
    var W = gy.clientWidth, H = gy.clientHeight, mid = [W / 2, H * .46];
    if (!init) { cx = mid[0]; cy = mid[1]; init = true; }
    var tx = mx === null ? mid[0] + Math.cos(t / 1300) * W * .3 : mx, ty = mx === null ? mid[1] + Math.sin(t / 1700) * H * .25 : my;
    cx += (tx - cx) * .1; cy += (ty - cy) * .1;
    blobs.forEach(function (b, i) {
      var s = sizes[i], px, py;
      if (i === 0) { px = cx; py = cy; }
      else { var a = t / (1100 + i * 260) * (i % 2 ? 1 : -1) + i * 1.3, rr = 50 + i * 12; px = mid[0] + Math.cos(a) * rr * 1.5; py = mid[1] + Math.sin(a * 1.2) * rr * .8; }
      b.style.transform = 'translate(' + (px - s / 2) + 'px,' + (py - s / 2) + 'px)';
    });
  });
};
CODE['gooey-filter'] = '.goo { filter: url(#goo); } /* wrap only the shapes, never the text */\n\n<svg width="0" height="0"><filter id="goo">\n  <feGaussianBlur in="SourceGraphic" stdDeviation="9" result="b"/>\n  <!-- alpha x24 minus 10: blurry edges snap back to hard edges, so blobs fuse -->\n  <feColorMatrix in="b" mode="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 24 -10"/>\n</filter></svg>\n\n/* HTML: <div class="goo"><i class="blob"></i><i class="blob"></i></div> */\n/* any shapes inside .goo that touch will merge, then split as they move apart */';

demos['sliding-tab-indicator'] = function (st, x) {
  var tabs = ['Overview', 'Specs', 'Reviews', 'Pricing'], txt = ['One pill, four tabs.', 'It stretches to fit each label.', 'Width and position ease separately.', 'Click any tab to move it.'], h = '';
  tabs.forEach(function (t, i) { h += '<button role="tab" aria-selected="' + (i === 0) + '">' + t + '</button>'; });
  st.innerHTML = '<div class="tb"><div class="tb-bar" role="tablist"><i class="tb-pill"></i>' + h + '</div><p class="tb-p"></p></div>';
  var bar = $('.tb-bar', st), pill = $('.tb-pill', st), ps = [].slice.call(bar.querySelectorAll('button')), p = $('.tb-p', st);
  function sel(b) { var i = ps.indexOf(b); ps.forEach(function (o) { o.setAttribute('aria-selected', o === b); }); pill.style.left = b.offsetLeft + 'px'; pill.style.width = b.offsetWidth + 'px'; p.textContent = txt[i]; }
  ps.forEach(function (b) { x.on(b, 'click', function () { sel(b); }); });
  requestAnimationFrame(function () { pill.style.transition = 'none'; sel(ps[0]); void pill.offsetWidth; pill.style.transition = ''; });
  if ('ResizeObserver' in window) { var ro = new ResizeObserver(function () { var a = ps.filter(function (b) { return b.getAttribute('aria-selected') === 'true'; })[0]; if (a) { pill.style.transition = 'none'; pill.style.left = a.offsetLeft + 'px'; pill.style.width = a.offsetWidth + 'px'; void pill.offsetWidth; pill.style.transition = ''; } }); ro.observe(bar); x.offs.push(function () { ro.disconnect(); }); }
};
CODE['sliding-tab-indicator'] = '.bar { position: relative; display: flex; }\n.pill { position: absolute; top: 5px; bottom: 5px; border-radius: 999px; background: #9a7bff;\n  transition: left .45s cubic-bezier(.16, 1, .3, 1), width .6s cubic-bezier(.16, 1, .3, 1); }\n.bar button { position: relative; z-index: 1; } /* labels sit above the pill */\n\n// JS: one pill, moved to the selected tab\nfunction select(tab) {\n  pill.style.left = tab.offsetLeft + "px";\n  pill.style.width = tab.offsetWidth + "px";\n  tabs.forEach(t => t.setAttribute("aria-selected", t === tab));\n}\ntabs.forEach(t => t.addEventListener("click", () => select(t)));';

demos['card-stack'] = function (st, x) {
  var data = [['Design', 'Make it clear', '#c8ff2e'], ['Motion', 'Make it alive', '#ff4fa3'], ['Type', 'Make it speak', '#3de0ff'], ['Colour', 'Make it bold', '#ffd23a']], h = '';
  data.forEach(function (d) { h += '<div class="cs-c" style="background:' + d[2] + '"><b>' + d[0] + '</b><span>' + d[1] + '</span></div>'; });
  st.innerHTML = '<div class="cs" tabindex="0" role="button" aria-label="Next card">' + h + '</div>';
  var cs = $('.cs', st), cards = [].slice.call(cs.children), order = cards.slice(), busy = false, hover = false;
  function place() { order.forEach(function (c, i) { c.style.zIndex = 10 - i; c.style.transform = 'translateY(' + (i * 20 - 30) + 'px) scale(' + (1 - i * .07) + ')'; c.style.opacity = i > 2 ? 0 : 1; c.style.filter = i ? 'brightness(' + (1 - i * .16) + ')' : 'none'; }); }
  function next() { if (busy) return; busy = true; var top = order[0]; top.style.transform = 'translateY(-84px) rotate(-5deg) scale(1.02)'; top.style.opacity = '0'; setTimeout(function () { order.push(order.shift()); top.style.zIndex = 0; place(); busy = false; }, 340); }
  place();
  x.on(cs, 'click', next); x.on(cs, 'keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); next(); } });
  x.on(cs, 'pointerenter', function () { hover = true; }); x.on(cs, 'pointerleave', function () { hover = false; });
  if (!RM) x.timer(function () { if (!hover) next(); }, 2600);
};
CODE['card-stack'] = '.card { position: absolute; transition: transform .65s cubic-bezier(.16, 1, .3, 1), opacity .5s; transform-origin: 50% 100%; }\n\n// JS: lay the cards out by position in the array; the top one flies off and goes to the back\nfunction place() {\n  order.forEach((c, i) => {\n    c.style.zIndex = 10 - i;\n    c.style.transform = "translateY(" + (i * 20 - 30) + "px) scale(" + (1 - i * 0.07) + ")";\n    c.style.opacity = i > 2 ? 0 : 1;\n  });\n}\nfunction next() {\n  const top = order[0];\n  top.style.transform = "translateY(-84px) rotate(-5deg) scale(1.02)"; top.style.opacity = 0;\n  setTimeout(() => { order.push(order.shift()); top.style.zIndex = 0; place(); }, 340);\n}\nplace(); setInterval(next, 2600);';

demos['physics-particles'] = function (st, x) {
  st.innerHTML = '<div class="abs"></div>';
  var box = st.firstChild, pal = ['#c8ff2e', '#ff4fa3', '#3de0ff', '#ffd23a', '#9a7bff', '#ff7a3d'], B = [], mx = -999, my = -999, last = 0, cv;
  function add(px, py) { B.push({ x: px, y: py, vx: (Math.random() - .5) * 300, vy: (Math.random() - .5) * 300, r: 9 + Math.random() * 13, c: pal[(Math.random() * pal.length) | 0] }); }
  var cx = -999, cy = -999, pvx = 0, pvy = 0, R = 15; box.style.cursor = 'none';
  cv = x.canvas(box, function (o) { if (!B.length) for (var i = 0; i < 38; i++) add(Math.random() * o.w, Math.random() * o.h * .6); });
  x.pointer(box, { move: function (px, py) { mx = px; my = py; }, leave: function () { mx = my = -999; } });
  x.on(box, 'pointerdown', function (e) { var r = box.getBoundingClientRect(); for (var i = 0; i < 6; i++) add(e.clientX - r.left, e.clientY - r.top); if (B.length > 100) B.splice(0, B.length - 100); });
  x.loop(function (t) {
    var dt = clamp((t - last) / 1000, 0, .03); last = t; var W = cv.w, H = cv.h, g = cv.g, i, j;
    // Blob cursor: eases after the mouse; its velocity is used to kick the balls
    if (mx > -900) { if (cx < -900) { cx = mx; cy = my; } var ncx = cx + (mx - cx) * .35, ncy = cy + (my - cy) * .35; pvx = (ncx - cx) / Math.max(dt, .001); pvy = (ncy - cy) / Math.max(dt, .001); cx = ncx; cy = ncy; } else { cx = cy = -999; pvx = pvy = 0; }
    for (i = 0; i < B.length; i++) {
      var b = B[i]; b.vy += 900 * dt;
      if (cx > -900) { var dx = b.x - cx, dy = b.y - cy, d = Math.hypot(dx, dy), mm = R + b.r;
        if (d < mm && d > .1) { var nx = dx / d, ny = dy / d; b.x = cx + nx * mm; b.y = cy + ny * mm; var rv = (b.vx - pvx) * nx + (b.vy - pvy) * ny; if (rv < 0) { b.vx -= nx * rv * 1.6; b.vy -= ny * rv * 1.6; } } }
      b.vx *= .995; b.x += b.vx * dt; b.y += b.vy * dt;
      if (b.x < b.r) { b.x = b.r; b.vx *= -.7; } if (b.x > W - b.r) { b.x = W - b.r; b.vx *= -.7; }
      if (b.y > H - b.r) { b.y = H - b.r; b.vy *= -.62; b.vx *= .985; } if (b.y < b.r) { b.y = b.r; b.vy *= -.5; }
    }
    for (i = 0; i < B.length; i++) for (j = i + 1; j < B.length; j++) {
      var p = B[i], q = B[j], ddx = q.x - p.x, ddy = q.y - p.y, dd = Math.hypot(ddx, ddy), m = p.r + q.r;
      if (dd < m && dd > .01) { var nx = ddx / dd, ny = ddy / dd, ov = (m - dd) / 2; p.x -= nx * ov; p.y -= ny * ov; q.x += nx * ov; q.y += ny * ov; var rv = (q.vx - p.vx) * nx + (q.vy - p.vy) * ny; if (rv < 0) { var im = -rv * .8; p.vx -= nx * im; p.vy -= ny * im; q.vx += nx * im; q.vy += ny * im; } }
    }
    g.clearRect(0, 0, W, H);
    for (i = 0; i < B.length; i++) { g.fillStyle = B[i].c; g.beginPath(); g.arc(B[i].x, B[i].y, B[i].r, 0, 6.2832); g.fill(); }
    if (cx > -900) {
      var sp = Math.min(Math.hypot(pvx, pvy) / 1600, .45), ux = sp ? pvx / Math.hypot(pvx, pvy) : 0, uy = sp ? pvy / Math.hypot(pvx, pvy) : 0;
      g.fillStyle = '#f5f2ec'; g.beginPath();
      for (var k = 0; k <= 36; k++) { var a = k / 36 * 6.2832, rr = R * (1 + .1 * Math.sin(a * 3 + t * .004) + .07 * Math.sin(a * 5 - t * .006)), px2 = Math.cos(a) * rr, py2 = Math.sin(a) * rr, dot = px2 * ux + py2 * uy;
        px2 += ux * dot * sp; py2 += uy * dot * sp; if (k) g.lineTo(cx + px2, cy + py2); else g.moveTo(cx + px2, cy + py2); }
      g.fill();
    }
  });
};
CODE['physics-particles'] = 'const balls = Array.from({ length: 38 }, () => ({ x: rand(W), y: rand(H / 2), vx: 0, vy: 0, r: 9 + rand(13) }));\nfunction step(dt) {\n  for (const b of balls) {\n    b.vy += 900 * dt;                                   // gravity\n    // cursor = a solid blob (radius R) that eases after the mouse; cv = its velocity\n    const dx = b.x - blob.x, dy = b.y - blob.y, d = Math.hypot(dx, dy), m = R + b.r;\n    if (d < m) { const nx = dx / d, ny = dy / d; b.x = blob.x + nx * m; b.y = blob.y + ny * m;\n      const rv = (b.vx - cv.x) * nx + (b.vy - cv.y) * ny; if (rv < 0) { b.vx -= nx * rv * 1.6; b.vy -= ny * rv * 1.6; } }\n    b.x += b.vx * dt; b.y += b.vy * dt;\n    if (b.y > H - b.r) { b.y = H - b.r; b.vy *= -0.62; }  // floor bounce\n    if (b.x < b.r || b.x > W - b.r) b.vx *= -0.7;         // walls\n  }\n  for (let i = 0; i < balls.length; i++) for (let j = i + 1; j < balls.length; j++) {\n    const p = balls[i], q = balls[j], dx = q.x - p.x, dy = q.y - p.y, d = Math.hypot(dx, dy), m = p.r + q.r;\n    if (d < m) { /* push apart by half the overlap each, then trade velocity along the normal */ }\n  }\n}';

demos['magnet-lines'] = function (st, x) {
  st.innerHTML = '<div class="abs"></div>';
  var box = st.firstChild, mx = null, my = 0, sx = 0, sy = 0, cv = x.canvas(box);
  x.pointer(box, { move: function (px, py) { mx = px; my = py; }, leave: function () { mx = null; } });
  x.loop(function (t) {
    var W = cv.w, H = cv.h, g = cv.g, gap = 30;
    var tx = mx === null ? W / 2 + Math.cos(t / 1500) * W * .32 : mx, ty = mx === null ? H / 2 + Math.sin(t / 1100) * H * .3 : my;
    sx += (tx - sx) * .14; sy += (ty - sy) * .14;
    g.clearRect(0, 0, W, H); g.lineCap = 'round';
    for (var yy = gap / 2; yy < H; yy += gap) for (var xx = gap / 2; xx < W; xx += gap) {
      var dx = sx - xx, dy = sy - yy, d = Math.hypot(dx, dy), a = Math.atan2(dy, dx), p = clamp(1 - d / 190, 0, 1), L = 5 + p * 17;
      g.lineWidth = 2 + p * 1.6;
      g.strokeStyle = p > .02 ? 'rgba(' + Math.round(70 + 130 * p) + ',' + Math.round(70 + 185 * p) + ',' + Math.round(80 - 34 * p) + ',' + (.55 + p * .45).toFixed(2) + ')' : 'rgba(110,106,130,.55)';
      var ox = Math.cos(a) * L / 2, oy = Math.sin(a) * L / 2;
      g.beginPath(); g.moveTo(xx - ox, yy - oy); g.lineTo(xx + ox, yy + oy); g.stroke();
    }
  });
};
CODE['magnet-lines'] = 'const gap = 30;\nfunction draw(mx, my) {\n  ctx.clearRect(0, 0, W, H); ctx.lineCap = "round";\n  for (let y = gap / 2; y < H; y += gap) for (let x = gap / 2; x < W; x += gap) {\n    const dx = mx - x, dy = my - y, d = Math.hypot(dx, dy), a = Math.atan2(dy, dx);\n    const near = Math.max(0, Math.min(1, 1 - d / 190)); // 1 at the cursor, 0 far away\n    const len = 5 + near * 17;                           // lines grow near the cursor\n    ctx.lineWidth = 2 + near * 1.6;\n    ctx.strokeStyle = near > 0.02 ? "rgba(200,255,46," + (0.55 + near * 0.45) + ")" : "rgba(110,106,130,.55)";\n    ctx.beginPath();\n    ctx.moveTo(x - Math.cos(a) * len / 2, y - Math.sin(a) * len / 2); // every line points at the cursor\n    ctx.lineTo(x + Math.cos(a) * len / 2, y + Math.sin(a) * len / 2);\n    ctx.stroke();\n  }\n}';

demos['orbital-gallery'] = function (st, x) {
  var n = 8, h = '', hues = [320, 95, 190, 45, 270, 15, 150, 230];
  for (var i = 0; i < n; i++) {
    var hu = hues[i], rad = ['50%', '14px', '50% 50% 4px 4px', '4px'][i % 4];
    h += '<div class="ob-p" style="--g:radial-gradient(circle at 28% 24%, hsl(' + hu + ' 100% 72%), transparent 55%), linear-gradient(160deg, hsl(' + hu + ' 85% 52%), hsl(' + (hu + 40) + ' 70% 22%));--rad:' + rad + ';transform:rotateY(' + i * 45 + 'deg) translateZ(230px)"><i></i></div>';
  }
  st.innerHTML = '<div class="ob"><div class="ob-ring">' + h + '</div></div>';
  var ob = $('.ob', st), ring = $('.ob-ring', st), ps = [].slice.call(st.querySelectorAll('.ob-p')), ang = 0, vel = 0, drag = false, lx = 0, base = RM ? 0 : .22;
  x.on(ob, 'pointerdown', function (e) { drag = true; lx = e.clientX; ob.setPointerCapture(e.pointerId); });
  x.on(ob, 'pointermove', function (e) { if (!drag) return; var dx = e.clientX - lx; lx = e.clientX; ang += dx * .45; vel = dx * .45; });
  x.on(ob, 'pointerup', function () { drag = false; }); x.on(ob, 'pointercancel', function () { drag = false; });
  x.loop(function () {
    if (!drag) { ang += vel; vel += (base - vel) * .04; }
    ring.style.transform = 'translateY(-6px) rotateX(-9deg) rotateY(' + ang + 'deg)';
    ps.forEach(function (p, i) { var d = Math.cos((i * 45 + ang) * Math.PI / 180); p.style.opacity = (.22 + .78 * (d + 1) / 2).toFixed(2); p.style.filter = 'brightness(' + (.55 + .45 * (d + 1) / 2).toFixed(2) + ')'; });
  });
};
CODE['orbital-gallery'] = '.scene { perspective: 1100px; }\n.ring { transform-style: preserve-3d; }\n.panel { position: absolute; inset: 0; } /* panel i: */\n/* transform: rotateY(calc(var(--i) * 45deg)) translateZ(230px); */\n\n// JS: spin the ring, fade panels that face away\nlet angle = 0, vel = 0;\nscene.addEventListener("pointermove", e => { if (e.buttons) { angle += e.movementX * 0.45; vel = e.movementX * 0.45; } });\n(function frame() {\n  angle += vel; vel += (0.22 - vel) * 0.04;            // drifts back to a slow spin\n  ring.style.transform = "rotateX(-9deg) rotateY(" + angle + "deg)";\n  panels.forEach((p, i) => {\n    const facing = Math.cos((i * 45 + angle) * Math.PI / 180); // 1 = toward you\n    p.style.opacity = 0.22 + 0.78 * (facing + 1) / 2;          // fade with depth\n  });\n  requestAnimationFrame(frame);\n})();';
