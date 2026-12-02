var RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
/* with reduced motion the global 1 ms transition keeps a panel visibility:hidden for one more frame, so a first focus() can miss: try again */
function focusIn(n, tries) {
  if (document.activeElement !== n) n.focus({ preventScroll: true });
  tries = tries === undefined ? 4 : tries;
  if (RM && tries && n.isConnected) requestAnimationFrame(function () { focusIn(n, tries - 1); });   // about 4 frames, then leave focus alone
}
function clamp(v, a, b) { return Math.min(b, Math.max(a, v)); }
function $(s, r) { return (r || document).querySelector(s); }
function el(html) { var t = document.createElement('template'); t.innerHTML = html.trim(); return t.content.firstChild; }
function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
function slug(s) { return s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''); }

/* ---------- data ---------- */
var CATS = [
  { id: 'essentials', title: 'Essentials', blurb: 'Common UI patterns everyone has seen. Know their names to describe a site precisely.', color: '#c3ccda' },
  { id: 'cursor', title: 'Cursor & hover', blurb: 'Effects that react to where the pointer is.', color: '#c8ff2e' },
  { id: 'scroll', title: 'Scroll', blurb: 'Effects driven by how far or how fast you scroll.', color: '#ff7a3d' },
  { id: 'text', title: 'Text', blurb: 'Ways to bring words on screen.', color: '#ff4fa3' },
  { id: 'surface', title: 'Surfaces & materials', blurb: 'How a surface looks and feels, as if made of real stuff.', color: '#3de0ff' },
  { id: 'layout', title: 'Layout & navigation', blurb: 'How content is arranged and how you move between it.', color: '#9a7bff' },
  { id: 'motion', title: 'Transitions & motion', blurb: 'Motion between states and screens.', color: '#ffd23a' },
  { id: 'depth', title: '3D & depth', blurb: 'Perspective, depth and spatial layouts.', color: '#4dffb0' }
];
var E = [
  ['essentials', 'Tab underline on hover', 'hover underline, link underline animation, active tab bar', 'A thin line grows under a tab or link when the pointer is over it, and stays under the selected tab.', 'keep'],
  ['essentials', 'Chip', 'tag, pill, filter chip, token', 'A small rounded label that shows a tag or a filter, often with a close button.', 'keep'],
  ['essentials', 'Toggle switch', 'switch, on/off switch, slider toggle', 'A small track with a knob that slides to turn one setting on or off, with instant effect.', 'keep'],
  ['essentials', 'Checkbox', 'tick box, check control', 'A square box you tick to include an item, used when several choices can be on together.', 'keep'],
  ['essentials', 'Radio button', 'radio group, option button', 'A round control where only one choice in a group can be selected at a time.', 'keep'],
  ['essentials', 'Segmented control', 'button group, pill toggle, iOS segmented picker', 'A row of joined buttons where exactly one is selected, used to switch a view.', 'keep'],
  ['essentials', 'Sticky header', 'sticky nav, fixed navbar, pinned header', 'A top bar that stays at the top of the screen while the page scrolls under it.', 'keep'],
  ['essentials', 'Hamburger menu', 'menu icon, three-line icon, nav toggle', 'A button with three stacked lines that opens the navigation, mostly on small screens.', 'keep'],
  ['essentials', 'Mega menu', 'big dropdown, rich nav panel', 'A wide dropdown panel under a nav item that shows many links in columns, often with icons.', 'keep'],
  ['essentials', 'Breadcrumb', 'breadcrumb trail, path nav', 'A row of links showing where you are in the site, like Home / Shop / Shoes.', 'keep'],
  ['essentials', 'Accordion', 'collapsible, expandable section, FAQ list', 'A stack of headings where clicking one opens its content and often closes the others.', 'keep'],
  ['essentials', 'Tooltip', 'hint bubble, hover label', 'A small text bubble that appears near an element on hover or focus to explain it.', 'keep'],
  ['essentials', 'Popover', 'popup panel, flyout, floating card', 'A small floating panel with richer content that opens next to a button and closes when you click away.', 'keep'],
  ['essentials', 'Dropdown menu', 'select menu, overflow menu, kebab menu', 'A list of actions or options that drops down from a button when you click it.', 'keep'],
  ['essentials', 'Modal dialog', 'modal, popup, lightbox dialog', 'A box centred over the page that blocks everything behind it until you answer or close it.', 'keep'],
  ['essentials', 'Drawer', 'side sheet, slide-over, off-canvas panel, bottom sheet', 'A panel that slides in from an edge of the screen to show extra content or controls.', 'keep'],
  ['essentials', 'Backdrop', 'scrim, overlay, dimmer', 'The dark layer behind a modal or drawer that dims the page and catches outside clicks.', 'keep'],
  ['essentials', 'Toast', 'snackbar, notification pop, flash message', 'A short message that pops up at a screen edge, then disappears by itself.', 'keep'],
  ['essentials', 'Badge', 'notification dot, counter bubble, status dot', 'A tiny dot or number on an icon that shows something new or a count.', 'keep'],
  ['essentials', 'Avatar stack', 'avatar group, face pile', 'A row of overlapping profile pictures, often ending with a +N count.', 'keep'],
  ['essentials', 'Skeleton loader', 'skeleton screen, placeholder shimmer, ghost loading', 'Grey placeholder shapes shaped like the content, with a shimmer, shown while data loads.', 'keep'],
  ['essentials', 'Spinner', 'loading circle, activity indicator, throbber', 'A small rotating ring or dots that tells you something is loading.', 'keep'],
  ['essentials', 'Progress bar', 'loading bar, progress indicator', 'A bar that fills from left to right to show how much of a task is done.', 'keep'],
  ['essentials', 'Stepper', 'wizard steps, multi-step form, step indicator', 'A row of numbered steps that shows where you are in a multi-step flow.', 'keep'],
  ['essentials', 'Pagination', 'page numbers, pager', 'Numbered links and arrows that split a long list into pages.', 'keep'],
  ['essentials', 'Carousel', 'slider, slideshow, image rotator', 'A row of slides you move through with arrows, dots, or swipe, one view at a time.', 'keep'],
  ['essentials', 'Command palette', 'command bar, Cmd+K menu, quick switcher', 'A search box that opens over the page with a key shortcut and lets you jump to any action.', 'keep'],
  ['essentials', 'Autocomplete', 'combobox, typeahead, search suggestions', 'A text field that shows matching suggestions under it as you type.', 'keep'],
  ['essentials', 'Empty state', 'blank slate, zero state, no results screen', 'The friendly screen shown when a list has no content yet, usually with an icon and a button.', 'keep'],
  ['essentials', 'Hero section', 'hero, header banner, above-the-fold', 'The large opening block at the top of a page with a headline, short text and a main button.', 'keep'],
  ['essentials', 'Call to action', 'CTA, primary button, action button', 'The one button that most clearly tells you what to do next, like Get started.', 'keep'],
  ['essentials', 'Focus ring', 'focus outline, focus-visible, keyboard focus', 'An outline drawn around the element you have reached with the keyboard.', 'keep'],
  ['essentials', 'Ripple', 'Material ripple, touch ripple, click wave', 'A circle that spreads from the click point across a button to confirm the press.', 'keep'],
  ['essentials', 'Floating action button', 'FAB, speed dial, round add button', 'A round button that floats over the page corner for the main action, such as add.', 'keep'],
  ['essentials', 'Scroll-to-top button', 'back to top, jump to top', 'A button that appears after you scroll down and takes you back to the top in one click.', 'keep'],
  ['essentials', 'Cookie banner', 'consent bar, cookie notice, GDPR banner', 'A bar or box at the screen edge asking you to accept or manage cookies.', 'keep'],
  ['essentials', 'Keyboard key hint', 'kbd, shortcut badge, keycap', 'A small keycap-styled label that shows a keyboard shortcut, like Ctrl K.', 'keep'],
  ['essentials', 'Sliding tab indicator', 'shared-layout indicator, moving pill', 'One highlight slides from tab to tab and stretches to fit, instead of each tab lighting up alone.', 'keep'],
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
  'orbital-gallery': { c: 4, r: 2, hint: 'drag to spin' },
  'tab-underline-on-hover': { c: 2, r: 1, hint: 'hover a tab, click to keep it' },
  'chip': { c: 2, r: 1, hint: 'click to filter, x to remove' },
  'toggle-switch': { c: 2, r: 1, hint: 'flip a switch' },
  'checkbox': { c: 2, r: 2, hint: 'tick items, or select all' },
  'radio-button': { c: 2, r: 1, hint: 'pick one' },
  'segmented-control': { c: 2, r: 1, bg: 'ink', hint: 'pick a range' },
  'sticky-header': { c: 2, r: 2, hint: 'scroll the page' },
  'hamburger-menu': { c: 2, r: 2, hint: 'tap the menu icon' },
  'mega-menu': { c: 4, r: 2, bg: 'ink', hint: 'hover or click Products' },
  'breadcrumb': { c: 2, r: 1, hint: 'go back up, then down again' },
  'accordion': { c: 2, r: 2, bg: 'ink', hint: 'open a question' },
  'tooltip': { c: 2, r: 2, bg: 'ink', hint: 'hover, focus or tap a button' },
  'popover': { c: 2, r: 2, bg: 'ink', hint: 'click outside to close, click the name to open' },
  'dropdown-menu': { c: 2, r: 2, bg: 'ink', hint: 'click the dots, or use the arrow keys' },
  'modal-dialog': { c: 2, r: 2, hint: 'click the backdrop, then press Esc' },
  'drawer': { c: 2, r: 2, hint: 'switch edges, drag the header to close' },
  'backdrop': { c: 2, r: 2, hint: 'drag the sliders, click outside to close' },
  'toast': { c: 2, r: 2, bg: 'ink', hint: 'fire a few, hover the stack' },
  'badge': { c: 2, r: 1, hint: 'click each icon' },
  'avatar-stack': { c: 2, r: 1, hint: 'hover the faces' },
  'skeleton-loader': { c: 2, r: 2, bg: 'ink', hint: 'press reload' },
  'spinner': { c: 2, r: 1, hint: 'click save' },
  'progress-bar': { c: 2, r: 1, bg: 'ink', hint: 'switch the mode' },
  'stepper': { c: 2, r: 2, hint: 'click Next and Back' },
  'pagination': { c: 2, r: 2, hint: 'pick a page, or use the arrow keys' },
  'carousel': { c: 2, r: 2, hint: 'swipe, drag or use the arrows' },
  'command-palette': { c: 2, r: 2, bg: 'ink', hint: 'type to filter, Esc closes, click Search to reopen' },
  'autocomplete': { c: 2, r: 2, hint: 'type a fruit, pick with the arrow keys' },
  'empty-state': { c: 2, r: 2, hint: 'add an item, then clear the list' },
  'hero-section': { c: 2, r: 2, bg: 'ink', hint: 'hover or tap each part' },
  'call-to-action': { c: 2, r: 2, bg: 'ink', hint: 'hover, press, then Tab' },
  'focus-ring': { c: 2, r: 2, bg: 'ink', hint: 'press Tab, then click a button' },
  'ripple': { c: 2, r: 2, bg: 'ink', hint: 'press anywhere on a button' },
  'floating-action-button': { c: 2, r: 2, bg: 'ink', hint: 'click the plus' },
  'scroll-to-top-button': { c: 2, r: 2, bg: 'ink', hint: 'scroll the box, then jump back' },
  'cookie-banner': { c: 2, r: 2, bg: 'ink', hint: 'accept, reject or manage' },
  'keyboard-key-hint': { c: 2, r: 2, bg: 'ink', hint: 'click, then press the shortcuts' }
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
  function sel(b) { var i = ps.indexOf(b); ps.forEach(function (o) { o.setAttribute('aria-selected', o === b); o.tabIndex = o === b ? 0 : -1; }); pill.style.left = b.offsetLeft + 'px'; pill.style.width = b.offsetWidth + 'px'; p.textContent = txt[i]; }
  ps.forEach(function (b) { x.on(b, 'click', function () { sel(b); }); });
  x.on(bar, 'keydown', function (e) {
    var d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0, i = ps.indexOf(document.activeElement); if (!d || i < 0) return;
    e.preventDefault(); var n = ps[(i + d + ps.length) % ps.length]; n.focus({ preventScroll: true }); sel(n);
  });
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

/* ---------- essentials 1 ---------- */
demos['tab-underline-on-hover'] = function (st, x) {
  var names = ['Home', 'Work', 'About'], pages = [[62, 92, 70], [44, 80, 88], [74, 54, 82]], h = '';
  names.forEach(function (n, i) { h += '<button class="tu-t" role="tab" aria-selected="' + (i === 0) + '" tabindex="' + (i ? -1 : 0) + '">' + n + '<i></i></button>'; });
  st.innerHTML = '<div class="tu"><div class="tu-hd"><span class="tu-logo"></span><div class="tu-tl" role="tablist" aria-label="Sections">' + h + '</div></div><div class="tu-pg" aria-hidden="true"><i style="width:62%"></i><i style="width:92%"></i><i style="width:70%"></i></div></div>';
  var tabs = [].slice.call(st.querySelectorAll('.tu-t')), bars = [].slice.call(st.querySelectorAll('.tu-pg i'));
  tabs.forEach(function (t) {
    var line = t.lastChild; t._l = line; t._done = true;
    x.on(line, 'transitionend', function (e) { if (e.propertyName === 'clip-path' && line.className === 'out') t._done = true; });
    x.on(t, 'pointerenter', function () { t._h = true; upd(t); });
    x.on(t, 'pointerleave', function () { t._h = false; upd(t); });
    x.on(t, 'focus', function () { t._f = t.matches(':focus-visible'); upd(t); });
    x.on(t, 'blur', function () { t._f = false; upd(t); });
    x.on(t, 'click', function () { sel(t); });
    x.on(t, 'keydown', function (e) {
      var d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0; if (!d) return;
      e.preventDefault(); var n = tabs[(tabs.indexOf(t) + d + tabs.length) % tabs.length]; n.focus(); sel(n);
    });
  });
  function upd(t) {
    var line = t._l, want = t._h || t._f || t.getAttribute('aria-selected') === 'true';
    t.classList.toggle('hov', !!(t._h || t._f));
    if (want) {
      if (line.className === 'on') return;
      if (line.className === 'out' && t._done) { line.style.transition = 'none'; line.className = ''; void line.offsetWidth; line.style.transition = ''; }
      line.className = 'on';
    } else if (line.className === 'on') { t._done = false; line.className = 'out'; }
  }
  function sel(t) {
    var i = tabs.indexOf(t);
    tabs.forEach(function (o) { o.setAttribute('aria-selected', o === t); o.tabIndex = o === t ? 0 : -1; upd(o); });
    bars.forEach(function (b, k) { b.style.width = pages[i][k] + '%'; });
  }
  sel(tabs[0]);
};
CODE['tab-underline-on-hover'] = '.tab { position: relative; }\n.tab::after {\n  content: ""; position: absolute; left: 10px; right: 10px; bottom: 0; height: 2px;\n  background: currentColor;\n  transform: scaleX(0); transform-origin: right;   /* leaves toward the right */\n  transition: transform .4s cubic-bezier(.16, 1, .3, 1);\n}\n.tab:hover::after,\n.tab:focus-visible::after,\n.tab[aria-selected="true"]::after {\n  transform: scaleX(1); transform-origin: left;    /* grows from the left */\n}\n.tab[aria-selected="true"] { color: #c8ff2e; }  /* the selected tab keeps its line */';

demos['chip'] = function (st, x) {
  var all = [['Design', '#c8ff2e', 1], ['Motion', '#ff4fa3', 0], ['Type', '#3de0ff', 1], ['Colour', '#ffd23a', 0], ['Layout', '#9a7bff', 0]], gone = [];
  var ck = '<svg viewBox="0 0 14 14"><path d="M2.5 7.5l3 3 6-7"/></svg>', xx = '<svg viewBox="0 0 12 12"><path d="M3 3l6 6M9 3l-6 6"/></svg>';
  function mk(d) {
    return el('<span class="ch-c' + (d[2] ? ' sel' : '') + '"><button class="ch-t" aria-pressed="' + !!d[2] + '"><span class="ch-ic" style="--cc:' + d[1] + '"><i></i>' + ck + '</span>' + d[0] + '</button><button class="ch-x" aria-label="Remove ' + d[0] + '">' + xx + '</button></span>');
  }
  st.innerHTML = '<div class="ch"><div class="ch-w"><button class="ch-add" disabled><svg viewBox="0 0 12 12"><path d="M6 2v8M2 6h8"/></svg>Add</button></div></div>';
  var w = $('.ch-w', st), add = $('.ch-add', st);
  all.forEach(function (d) { var c = mk(d); c._d = d; w.insertBefore(c, add); });
  function flip(mutate) {
    var kids = [].slice.call(w.children), before = kids.map(function (k) { return k.getBoundingClientRect(); });
    mutate();
    kids.forEach(function (k, i) {
      if (!k.parentNode) return;
      k.style.transitionDuration = '0s'; k.style.translate = '0px 0px'; /* stops a running slide but keeps the fade going */
      var r = k.getBoundingClientRect(), dx = before[i].left - r.left, dy = before[i].top - r.top;
      if (dx || dy) k.style.translate = dx + 'px ' + dy + 'px';
      void k.offsetWidth; k.style.transitionDuration = ''; k.style.translate = '';
    });
  }
  x.on(w, 'click', function (e) {
    var t = e.target.closest('.ch-t'), rm = e.target.closest('.ch-x');
    if (t) { var c = t.parentNode, on = !c.classList.contains('sel'); c.classList.toggle('sel', on); t.setAttribute('aria-pressed', on); c._d[2] = on ? 1 : 0; }
    else if (rm) {
      var chip = rm.parentNode; if (chip.classList.contains('gone')) return;
      var next = chip.nextElementSibling, kb = document.activeElement === rm;
      chip.classList.add('gone');
      setTimeout(function () {
        flip(function () { chip.remove(); });
        gone.push(chip._d); add.disabled = false;
        if (kb) (next && next.parentNode && next.classList.contains('ch-c') ? $('.ch-t', next) : add).focus();
      }, RM ? 0 : 200);
    } else if (e.target.closest('.ch-add') && gone.length) {
      var d = gone.pop(), c2 = mk(d); c2._d = d; c2.classList.add('gone');
      var at = null; [].forEach.call(w.querySelectorAll('.ch-c'), function (k) { if (!at && all.indexOf(k._d) > all.indexOf(d)) at = k; });
      flip(function () { w.insertBefore(c2, at || add); });
      void c2.offsetWidth; c2.classList.remove('gone');
      if (!gone.length) { if (document.activeElement === add) $('.ch-t', c2).focus(); add.disabled = true; }
    }
  });
};
CODE['chip'] = '/* <span class="chip"><button aria-pressed="false">Design</button>\n         <button aria-label="Remove Design">×</button></span> */\n.chip {\n  display: inline-flex; align-items: center; height: 32px; padding-left: 12px;\n  border-radius: 999px; border: 1px solid #26242f; background: #1c1b24;\n  transition: opacity .2s, scale .2s, background .25s, border-color .25s;\n}\n.chip:has([aria-pressed="true"]) { background: #c8ff2e1a; border-color: #c8ff2e6b; }\n.chip.gone { opacity: 0; scale: .82; }\n\n// JS: click toggles, x fades the chip out, then removes it\ntoggle.addEventListener("click", () =>\n  toggle.setAttribute("aria-pressed", toggle.getAttribute("aria-pressed") !== "true"));\nclose.addEventListener("click", () => {\n  chip.classList.add("gone");\n  setTimeout(() => chip.remove(), 200);\n});';

demos['toggle-switch'] = function (st, x) {
  var rows = [['Notifications', true], ['Dark mode', false]], h = '';
  rows.forEach(function (r) { h += '<div class="ts-r' + (r[1] ? ' on' : '') + '"><span class="ts-l">' + r[0] + '</span><span class="ts-s" aria-hidden="true"><b>On</b><b>Off</b></span><button class="ts-sw" role="switch" aria-checked="' + r[1] + '" aria-label="' + r[0] + '"><i></i></button></div>'; });
  st.innerHTML = '<div class="ts"><div class="ts-p">' + h + '</div></div>';
  [].forEach.call(st.querySelectorAll('.ts-r'), function (row) {
    var sw = $('.ts-sw', row);
    function up() { sw.classList.remove('press'); }
    x.on(row, 'pointerdown', function () { sw.classList.add('press'); });
    x.on(row, 'pointerup', up); x.on(row, 'pointerleave', up); x.on(row, 'pointercancel', up);
    x.on(row, 'click', function (e) {
      var on = sw.getAttribute('aria-checked') !== 'true';
      sw.setAttribute('aria-checked', on); row.classList.toggle('on', on);
    });
  });
};
CODE['toggle-switch'] = '/* <button class="switch" role="switch" aria-checked="false" aria-label="Dark mode"><i></i></button> */\n.switch { --w: 48px; --knob: 22px; position: relative; width: var(--w); height: 28px;\n  border: 0; border-radius: 999px; background: #383645; transition: background .3s; }\n.switch i { position: absolute; left: 3px; top: 3px; width: var(--knob); height: 22px;\n  border-radius: 999px; background: #fff;\n  transition: transform .4s cubic-bezier(.16, 1, .3, 1), width .4s cubic-bezier(.16, 1, .3, 1); }\n.switch[aria-checked="true"] { background: #c8ff2e; }\n.switch[aria-checked="true"] i { transform: translateX(calc(var(--w) - 6px - var(--knob))); }\n.switch:active { --knob: 28px; } /* the knob stretches while pressed */\n\n// JS: flip the state; CSS does the motion\nsw.addEventListener("click", () =>\n  sw.setAttribute("aria-checked", sw.getAttribute("aria-checked") !== "true"));';

demos['checkbox'] = function (st, x) {
  var items = [['Photos', true], ['Videos', false], ['Files', true]], box = '<span class="cb-b"><svg viewBox="0 0 20 20"><path class="cb-ck" d="M5 10.5l3.2 3.2L15 6.5"/><path class="cb-ds" d="M5.5 10h9"/></svg></span>', h = '';
  items.forEach(function (it) { h += '<label class="cb-r"><input type="checkbox"' + (it[1] ? ' checked' : '') + '>' + box + it[0] + '</label>'; });
  st.innerHTML = '<div class="cb"><div class="cb-p"><label class="cb-r"><input type="checkbox" class="cb-all">' + box + 'Select all<em class="cb-n num"></em></label><div class="cb-kids">' + h + '</div></div></div>';
  var allIn = $('.cb-all', st), kids = [].slice.call(st.querySelectorAll('.cb-kids input')), n = $('.cb-n', st);
  function sync() {
    var c = kids.filter(function (k) { return k.checked; }).length;
    allIn.checked = c === kids.length; allIn.indeterminate = c > 0 && c < kids.length;
    n.textContent = c + '/' + kids.length;
  }
  kids.forEach(function (k) { x.on(k, 'change', sync); });
  x.on(allIn, 'change', function () { kids.forEach(function (k) { k.checked = allIn.checked; }); sync(); });
  sync();
};
CODE['checkbox'] = '/* <label><input type="checkbox"> Photos</label> */\n\n// "Select all" shows a dash when only some items are ticked\nfunction sync() {\n  const on = items.filter(i => i.checked).length;\n  all.checked = on === items.length;\n  all.indeterminate = on > 0 && on < items.length; // the dash state\n}\nitems.forEach(i => i.addEventListener("change", sync));\nall.addEventListener("change", () => {\n  items.forEach(i => (i.checked = all.checked));\n  sync();\n});\n\n/* custom look: hide the input, style the box after it */\ninput:checked + .box, input:indeterminate + .box { background: #c8ff2e; }\n.box .tick { stroke-dasharray: 15; stroke-dashoffset: 15; transition: stroke-dashoffset .35s; }\ninput:checked + .box .tick { stroke-dashoffset: 0; } /* the tick draws itself */';

var rdN = 0;
demos['radio-button'] = function (st, x) {
  var name = 'rd' + (++rdN), h = '';
  ['Standard', 'Express', 'Pickup'].forEach(function (o, i) { h += '<label class="rd-r"><input type="radio" name="' + name + '" value="' + o + '"' + (i === 0 ? ' checked' : '') + '><span class="rd-o"></span>' + o + '</label>'; });
  st.innerHTML = '<div class="rd"><div class="rd-p" role="radiogroup" aria-label="Delivery"><div class="rd-h" aria-hidden="true">Delivery</div>' + h + '</div></div>';
};
CODE['radio-button'] = '/* One name = one group: picking one clears the others, arrow keys move between them.\n   <label><input type="radio" name="delivery" checked><span class="dot"></span> Standard</label>\n   <label><input type="radio" name="delivery"><span class="dot"></span> Express</label> */\n.dot { position: relative; width: 20px; height: 20px; border-radius: 50%;\n  box-shadow: inset 0 0 0 1.5px #4d4a5a; transition: box-shadow .25s; }\n.dot::after { content: ""; position: absolute; inset: 5px; border-radius: 50%;\n  background: #c8ff2e; scale: 0; transition: scale .2s ease-in; }\ninput:checked + .dot { box-shadow: inset 0 0 0 2px #c8ff2e; }\ninput:checked + .dot::after { scale: 1; transition: scale .45s cubic-bezier(.34, 1.9, .5, 1); } /* pop */';

/* ---------- essentials 2 ---------- */
demos['segmented-control'] = function (st, x) {
  var opts = [['Day', 'Today', [.32, .5, .78, .6, .92, .44, .24]], ['Week', 'This week', [.62, .74, .5, .9, .8, .42, .3]], ['Month', 'This month', [.4, .55, .7, .64, .82, .96, .86]]], b = '', bars = '';
  opts.forEach(function (o, i) { b += '<button type="button" role="radio" aria-checked="false" tabindex="-1">' + o[0] + '</button>'; });
  for (var i = 0; i < 7; i++) bars += '<i style="--d:' + i * 28 + 'ms"></i>';
  st.innerHTML = '<div class="sgc"><div class="sgc-ctl" role="radiogroup" aria-label="Range" style="--i:1"><i class="sgc-th"></i>' + b + '</div><div class="sgc-view"><div class="sgc-bars" aria-hidden="true">' + bars + '</div><p class="sgc-lab" aria-live="polite"></p></div></div>';
  var ctl = $('.sgc-ctl', st), btns = [].slice.call(ctl.querySelectorAll('button')), bs = [].slice.call(st.querySelectorAll('.sgc-bars i')), lab = $('.sgc-lab', st), cur = -1, tm = 0, raf = 0;
  x.offs.push(function () { clearTimeout(tm); cancelAnimationFrame(raf); });
  function sel(i, focus) {
    if (focus) btns[i].focus();
    if (i === cur) return;
    var first = cur < 0; cur = i;
    btns.forEach(function (o, j) { o.setAttribute('aria-checked', j === i); o.tabIndex = j === i ? 0 : -1; });
    ctl.style.setProperty('--i', i);
    function grow() { bs.forEach(function (bar, j) { bar.style.setProperty('--h', opts[i][2][j]); }); }
    if (first) raf = requestAnimationFrame(function () { raf = requestAnimationFrame(grow); }); else grow();
    clearTimeout(tm);
    if (first || RM) { lab.classList.remove('out'); lab.textContent = opts[i][1]; return; }
    lab.classList.add('out');
    tm = setTimeout(function () { lab.textContent = opts[i][1]; lab.classList.remove('out'); }, 160);
  }
  function up() { ctl.classList.remove('press'); }
  x.on(ctl, 'pointerdown', function (e) { var t = e.target.closest('button'); if (t && t.getAttribute('aria-checked') === 'true') ctl.classList.add('press'); });
  x.on(ctl, 'pointerup', up); x.on(ctl, 'pointerleave', up); x.on(ctl, 'pointercancel', up);
  x.on(ctl, 'click', function (e) { var t = e.target.closest('button'); if (t) sel(btns.indexOf(t)); });
  x.on(ctl, 'keydown', function (e) {
    var n = { ArrowRight: cur + 1, ArrowDown: cur + 1, ArrowLeft: cur - 1, ArrowUp: cur - 1, Home: 0, End: btns.length - 1 }[e.key];
    if (n === undefined) return;
    e.preventDefault(); e.stopPropagation();
    sel((n + btns.length) % btns.length, true);
  });
  sel(1);
};
CODE['segmented-control'] = [
  '<div class="seg" role="radiogroup" aria-label="Range">',
  '  <i class="thumb"></i>',
  '  <button role="radio" aria-checked="true">Day</button>',
  '  <button role="radio" aria-checked="false" tabindex="-1">Week</button>',
  '  <button role="radio" aria-checked="false" tabindex="-1">Month</button>',
  '</div>',
  '',
  '.seg { position: relative; display: grid; grid-template-columns: repeat(3, 1fr);',
  '  padding: 3px; border-radius: 10px; background: #1d1c25; }',
  '.seg button { position: relative; z-index: 1; border: 0; background: none; padding: 8px; color: #a29fb2; }',
  '.seg button[aria-checked="true"] { color: #fff; }',
  '.thumb { position: absolute; top: 3px; bottom: 3px; left: 3px; width: calc((100% - 6px) / 3);',
  '  border-radius: 7px; background: #3b3947; box-shadow: 0 3px 8px #0006;',
  '  transform: translateX(calc(var(--i, 0) * 100%));',
  '  transition: transform .45s cubic-bezier(.16, 1, .3, 1); }',
  '',
  '// JS: exactly one is selected; arrow keys move it, like radio buttons',
  'const btns = [...seg.querySelectorAll("button")];',
  'function select(i) {',
  '  seg.style.setProperty("--i", i);',
  '  btns.forEach((b, j) => { b.setAttribute("aria-checked", j === i); b.tabIndex = j === i ? 0 : -1; });',
  '  showView(i); // your code: swap the content below',
  '}',
  'btns.forEach((b, i) => b.addEventListener("click", () => select(i)));',
  'seg.addEventListener("keydown", e => {',
  '  const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (!d) return;',
  '  const i = (btns.indexOf(document.activeElement) + d + btns.length) % btns.length;',
  '  select(i); btns[i].focus();',
  '});'
].join('\n');

demos['sticky-header'] = function (st, x) {
  var cs = ['var(--violet)', 'var(--cyan)', 'var(--pink)', 'var(--yellow)', 'var(--mint)', 'var(--orange)'], cards = '';
  cs.forEach(function (c) { cards += '<div class="sth-c" style="--c:' + c + '"><i></i><b></b><b></b></div>'; });
  st.innerHTML = '<div class="sthw"><div class="sth" tabindex="0" role="region" aria-label="Scrollable demo page">' +
    '<header class="sth-h"><span class="sth-logo"><i></i>Nova</span><span class="sth-nav"><span>Work</span><span>About</span><span class="sth-cta">Contact</span></span></header>' +
    '<div class="sth-hero"><b></b><b></b><span></span></div><div class="sth-g">' + cards + '</div><div class="sth-ln"><b></b><b></b><b></b><b></b></div></div></div>';
  var sc = $('.sth', st);
  function upd() { sc.classList.toggle('on', sc.scrollTop > 4); }
  x.on(sc, 'scroll', upd, { passive: true }); upd();
  // idle demo: drift down and back until the visitor takes over
  var dir = 1, hold = 70, pos = 0;
  function wait() { hold = 260; }
  x.on(sc, 'wheel', wait, { passive: true }); x.on(sc, 'pointerdown', wait); x.on(sc, 'touchmove', wait, { passive: true }); x.on(sc, 'keydown', wait);
  x.loop(function () {
    if (RM) return; if (hold > 0) { hold--; pos = sc.scrollTop; return; }
    var max = sc.scrollHeight - sc.clientHeight; if (max < 8) return;
    pos = Math.max(0, Math.min(max, pos + .5 * dir)); sc.scrollTop = pos;
    if (pos >= max) { dir = -1; hold = 50; } else if (pos <= 0) { dir = 1; hold = 90; }
  });
};
CODE['sticky-header'] = [
  '<header class="site-header">...</header>',
  '',
  '.site-header { position: sticky; top: 0; z-index: 10;',
  '  transition: background-color .35s, box-shadow .35s, backdrop-filter .35s; }',
  '.site-header.scrolled {',
  '  background: rgba(16, 15, 22, .7);',
  '  backdrop-filter: blur(14px);',
  '  box-shadow: 0 12px 24px -10px rgba(0, 0, 0, .75);',
  '}',
  '/* sticky stops working if a parent has overflow: hidden or auto */',
  '',
  '// JS: show the shadow only once the page has moved',
  'addEventListener("scroll", () => {',
  '  header.classList.toggle("scrolled", scrollY > 4);',
  '}, { passive: true });'
].join('\n');

demos['hamburger-menu'] = function (st, x) {
  var links = ['Home', 'Work', 'About', 'Contact'], h = '';
  links.forEach(function (l, i) { h += '<a href="#" style="--i:' + i + '"' + (i ? '' : ' aria-current="page"') + '>' + l + '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg></a>'; });
  st.innerHTML = '<div class="hbg"><div class="hbg-top"><span class="hbg-logo"><i></i>Nova</span><button type="button" class="hbg-btn" aria-expanded="false" aria-label="Open menu"><span></span><span></span><span></span></button></div>' +
    '<div class="hbg-page"><b></b><b></b><span></span></div><div class="hbg-scrim"></div><nav class="hbg-menu" aria-label="Main">' + h + '</nav></div>';
  var root = st.firstChild, btn = $('.hbg-btn', st), menu = $('.hbg-menu', st), as = [].slice.call(menu.querySelectorAll('a')), open = false, raf = 0;
  x.offs.push(function () { cancelAnimationFrame(raf); });
  function set(o, focusFirst) {
    if (o === open) return; open = o;
    root.classList.toggle('open', o); btn.setAttribute('aria-expanded', o); btn.setAttribute('aria-label', o ? 'Close menu' : 'Open menu');
    cancelAnimationFrame(raf);
    if (o && focusFirst) raf = requestAnimationFrame(function () { raf = requestAnimationFrame(function () { if (open) as[0].focus({ preventScroll: true }); }); });
  }
  x.on(btn, 'click', function (e) { set(!open, e.detail === 0); });
  x.on($('.hbg-scrim', st), 'click', function () { set(false); });
  x.on(menu, 'click', function (e) {
    var a = e.target.closest('a'); if (!a) return; e.preventDefault();
    as.forEach(function (o) { if (o === a) o.setAttribute('aria-current', 'page'); else o.removeAttribute('aria-current'); });
    var kb = e.detail === 0; set(false); if (kb) btn.focus({ preventScroll: true });
  });
  x.on(root, 'keydown', function (e) {
    if (e.key === 'Escape' && open) { e.preventDefault(); e.stopPropagation(); set(false); btn.focus({ preventScroll: true }); }
  });
  x.on(root, 'focusout', function (e) { if (open && e.relatedTarget && !root.contains(e.relatedTarget)) set(false); });
};
CODE['hamburger-menu'] = [
  '<button class="burger" aria-expanded="false" aria-controls="menu" aria-label="Menu">',
  '  <span></span><span></span><span></span>',
  '</button>',
  '<nav id="menu" class="menu">...</nav>',
  '',
  '.burger { position: relative; width: 40px; height: 40px; }',
  '.burger span { position: absolute; left: 10px; top: 19px; width: 20px; height: 2px; background: currentColor;',
  '  transition: rotate .2s, translate .3s .15s, opacity .1s .15s; } /* closing: unrotate, then spread */',
  '.burger span:nth-child(1) { translate: 0 -6px; }',
  '.burger span:nth-child(3) { translate: 0 6px; }',
  '.burger[aria-expanded="true"] span { translate: 0 0;',
  '  transition: translate .2s, rotate .3s .15s, opacity .1s; }    /* opening: meet, then rotate */',
  '.burger[aria-expanded="true"] span:nth-child(1) { rotate: 45deg; }',
  '.burger[aria-expanded="true"] span:nth-child(2) { opacity: 0; }',
  '.burger[aria-expanded="true"] span:nth-child(3) { rotate: -45deg; }',
  '',
  '.menu { clip-path: inset(0 0 100% 0); visibility: hidden; transition: clip-path .4s, visibility 0s .4s; }',
  '.menu.open { clip-path: inset(0); visibility: visible; transition: clip-path .5s; }',
  '',
  '// JS',
  'burger.addEventListener("click", () => {',
  '  const open = burger.getAttribute("aria-expanded") !== "true";',
  '  burger.setAttribute("aria-expanded", open);',
  '  menu.classList.toggle("open", open);',
  '});'
].join('\n');

demos['mega-menu'] = function (st, x) {
  var P = [
    [['Build', [['Editor', '#9a7bff'], ['Canvas', '#3de0ff'], ['Assets', '#ff4fa3']]], ['Ship', [['Deploy', '#c8ff2e'], ['Domains', '#ffd23a'], ['Edge', '#4dffb0']]], ['Grow', [['Analytics', '#ff7a3d'], ['Forms', '#9a7bff'], ['Email', '#3de0ff']]]],
    [['Learn', [['Docs', '#4dffb0'], ['Guides', '#ffd23a'], ['Videos', '#ff4fa3']]], ['Connect', [['Forum', '#3de0ff'], ['Events', '#c8ff2e'], ['Blog', '#ff7a3d']]], ['Help', [['Support', '#9a7bff'], ['Status', '#4dffb0'], ['Contact', '#ffd23a']]]]
  ], cv = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>', cards = '';
  P.forEach(function (p) {
    cards += '<div class="mgm-card">';
    p.forEach(function (col) { cards += '<div><p class="mgm-h">' + col[0] + '</p>'; col[1].forEach(function (l) { cards += '<a href="#"><i style="--c:' + l[1] + '"></i>' + l[0] + '</a>'; }); cards += '</div>'; });
    cards += '</div>';
  });
  st.innerHTML = '<div class="mgm"><div class="mgm-page" aria-hidden="true"><b></b><b></b><span><i></i><i></i><i></i></span></div><div class="mgm-scrim"></div>' +
    '<div class="mgm-w" tabindex="-1"><nav class="mgm-bar" aria-label="Main"><i class="mgm-logo"></i>' +
    '<button type="button" class="mgm-t" aria-expanded="false">Products' + cv + '</button><button type="button" class="mgm-t" aria-expanded="false">Resources' + cv + '</button><a href="#" class="mgm-plain">Pricing</a></nav>' +
    '<div class="mgm-dd"><div class="mgm-in">' + cards + '</div></div></div></div>';
  var root = st.firstChild, w = $('.mgm-w', st), trig = [].slice.call(st.querySelectorAll('.mgm-t')), cardEls = [].slice.call(st.querySelectorAll('.mgm-card')), cur = -1, tOpen = 0, tClose = 0, ptype = '', raf = 0;
  x.offs.push(function () { clearTimeout(tOpen); clearTimeout(tClose); cancelAnimationFrame(raf); });
  function show(i) {
    clearTimeout(tOpen); clearTimeout(tClose); cancelAnimationFrame(raf);
    if (i === cur) return; var was = cur; cur = i;
    root.classList.toggle('open', i >= 0);
    trig.forEach(function (t, j) { t.setAttribute('aria-expanded', j === i); });
    if (i < 0) return;
    if (was < 0) cardEls.forEach(function (c) { c.style.transition = 'none'; }); // opening from closed: swap at once, no ghost of the old card
    cardEls.forEach(function (c, j) { c.classList.toggle('on', j === i); });
    if (was < 0) { void root.offsetWidth; cardEls.forEach(function (c) { c.style.transition = ''; }); }
  }
  function firstLink(i) { return cardEls[i].querySelector('a'); }
  trig.forEach(function (t, j) {
    x.on(t, 'pointerenter', function (e) { if (e.pointerType !== 'mouse') return; clearTimeout(tClose); clearTimeout(tOpen); if (cur >= 0) show(j); else tOpen = setTimeout(function () { show(j); }, 80); });
    x.on(t, 'pointerleave', function (e) { if (e.pointerType === 'mouse') clearTimeout(tOpen); });
    x.on(t, 'click', function (e) {
      if (ptype === 'mouse' && e.detail > 0) show(j);  // mouse: a click never closes what hover opened
      else show(cur === j ? -1 : j);                    // touch and keyboard: toggle
      ptype = '';
    });
    x.on(t, 'keydown', function (e) {
      if (e.key === 'ArrowDown') { e.preventDefault(); e.stopPropagation(); show(j); raf = requestAnimationFrame(function () { raf = requestAnimationFrame(function () { if (cur === j) firstLink(j).focus({ preventScroll: true }); }); }); } // wait until the panel is visible
    });
  });
  x.on(w, 'pointerdown', function (e) { ptype = e.pointerType; });
  x.on(w, 'pointerenter', function (e) { if (e.pointerType === 'mouse') clearTimeout(tClose); });
  x.on(w, 'pointerleave', function (e) { if (e.pointerType !== 'mouse') return; clearTimeout(tOpen); if (cur >= 0) tClose = setTimeout(function () { show(-1); }, 200); });
  x.on($('.mgm-plain', st), 'pointerenter', function (e) { if (e.pointerType === 'mouse' && cur >= 0) tClose = setTimeout(function () { show(-1); }, 120); });
  x.on($('.mgm-scrim', st), 'click', function () { show(-1); });
  x.on(w, 'click', function (e) {
    var a = e.target.closest('a'); if (!a) return; e.preventDefault();
    if (cur >= 0 && a.closest('.mgm-card')) { var back = trig[cur], kb = e.detail === 0; show(-1); if (kb) back.focus({ preventScroll: true }); }
  });
  x.on(w, 'keydown', function (e) {
    var bar = trig.concat([].slice.call(st.querySelectorAll('.mgm-plain'))).filter(function (b) { return b.offsetParent; }), k = bar.indexOf(document.activeElement);
    if (e.key === 'Escape' && cur >= 0) { e.preventDefault(); e.stopPropagation(); var back = trig[cur]; show(-1); back.focus({ preventScroll: true }); }
    else if (k >= 0 && (e.key === 'ArrowRight' || e.key === 'ArrowLeft')) { e.preventDefault(); e.stopPropagation(); bar[(k + (e.key === 'ArrowRight' ? 1 : -1) + bar.length) % bar.length].focus(); }
    else if (cur >= 0 && /^Arrow/.test(e.key) && cardEls[cur].contains(document.activeElement)) {   // arrows walk the link grid, the page stays still
      var cols = [].slice.call(cardEls[cur].children), c = cols.indexOf(document.activeElement.parentNode), rows = [].slice.call(cols[c].querySelectorAll('a')), r = rows.indexOf(document.activeElement);
      e.preventDefault(); e.stopPropagation();
      if (e.key === 'ArrowUp' && r === 0) { trig[cur].focus({ preventScroll: true }); return; }
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') r = Math.min(rows.length - 1, r + (e.key === 'ArrowDown' ? 1 : -1));
      else c = (c + (e.key === 'ArrowRight' ? 1 : -1) + cols.length) % cols.length;
      var to = cols[c].querySelectorAll('a')[r]; if (to) to.focus({ preventScroll: true });
    }
  });
  x.on(w, 'focusout', function (e) { if (cur >= 0 && !w.contains(e.relatedTarget)) show(-1); });
};
CODE['mega-menu'] = [
  '<div class="item">  <!-- trigger and panel share one parent: no gap to fall through -->',
  '  <button class="trigger" aria-expanded="false">Products</button>',
  '  <div class="panel"><div>...</div><div>...</div><div>...</div></div>',
  '</div>',
  '',
  '.item { position: relative; }',
  '.panel { position: absolute; top: 100%; left: 0; display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px;',
  '  opacity: 0; transform: translateY(-6px); visibility: hidden;',
  '  transition: opacity .2s, transform .3s, visibility 0s .3s; }',
  '.item.open .panel { opacity: 1; transform: none; visibility: visible;',
  '  transition: opacity .25s, transform .4s; }',
  '',
  '// JS: hover opens (with a short close delay), click works for touch and keyboard, Esc closes',
  'let t;',
  'function setOpen(o) { item.classList.toggle("open", o); trigger.setAttribute("aria-expanded", o); }',
  'item.addEventListener("pointerenter", e => { if (e.pointerType === "mouse") { clearTimeout(t); setOpen(true); } });',
  'item.addEventListener("pointerleave", e => { if (e.pointerType === "mouse") t = setTimeout(() => setOpen(false), 200); });',
  'trigger.addEventListener("click", e =>',
  '  setOpen(e.pointerType === "mouse" || !item.classList.contains("open"))); // mouse click never closes it',
  'item.addEventListener("keydown", e => { if (e.key === "Escape") { setOpen(false); trigger.focus(); } });'
].join('\n');

demos['breadcrumb'] = function (st, x) {
  var T = { Home: ['Shop', 'Blog'], Shop: ['Shoes', 'Bags'], Blog: ['News', 'Guides'], Shoes: ['Running', 'Trail'], Bags: ['Totes', 'Backpacks'] };
  var SEP = '<svg class="brc-sep" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg>', ARR = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg>';
  st.innerHTML = '<div class="brc" data-dir="down"><div class="brc-in"><nav aria-label="Breadcrumb"><ol class="brc-ol"></ol></nav><div class="brc-ttl" aria-live="polite"></div><div class="brc-kids"></div></div></div>';
  var root = st.firstChild, ol = $('.brc-ol', st), ttl = $('.brc-ttl', st), kids = $('.brc-kids', st), lis = [], path = [], timers = [];
  x.offs.push(function () { timers.forEach(clearTimeout); });
  function later(fn, ms) { timers.push(setTimeout(fn, ms)); }
  function mark() { lis.forEach(function (li, i) { var b = $('button', li); if (i === lis.length - 1) b.setAttribute('aria-current', 'page'); else b.removeAttribute('aria-current'); }); }
  function push(name, anim) {
    var li = el('<li' + (anim ? ' class="brc-new"' : '') + '>' + (lis.length ? SEP : '') + '<button type="button">' + esc(name) + '</button></li>');
    ol.insertBefore(li, $('.brc-gone', ol)); lis.push(li); path.push(name);
    if (anim) { void li.offsetWidth; li.classList.remove('brc-new'); }
  }
  function cut(d) {
    var gone = lis.splice(d + 1); path.splice(d + 1);
    gone.forEach(function (li, k) { li.style.transitionDelay = (gone.length - 1 - k) * 40 + 'ms'; li.classList.add('brc-gone'); li.inert = true; later(function () { li.remove(); }, 520 + gone.length * 40); });
  }
  function swap(box, html, anim) {
    [].slice.call(box.children).forEach(function (o) { if (o.classList.contains('brc-leave')) return; if (!anim) { o.remove(); return; } o.classList.add('brc-leave'); o.inert = true; later(function () { o.remove(); }, 460); });
    var n = el('<div class="brc-l' + (anim ? ' brc-enter' : '') + '">' + html + '</div>');
    box.appendChild(n);
    if (anim) { void n.offsetWidth; n.classList.remove('brc-enter'); }
    return n;
  }
  function render(anim) {
    var here = path[path.length - 1], ks = T[here], h = '';
    swap(ttl, '<p class="brc-h">' + esc(here) + '</p>', anim);
    if (ks) ks.forEach(function (k) { h += '<button type="button" class="brc-k" data-k="' + esc(k) + '">' + esc(k) + ARR + '</button>'; });
    else h = '<span class="brc-sk" aria-hidden="true"><i></i><i></i><i></i><i></i></span>';
    return swap(kids, h, anim);
  }
  ['Home', 'Shop', 'Shoes'].forEach(function (n) { push(n, false); });
  mark(); render(false);
  x.on(ol, 'click', function (e) {
    var b = e.target.closest('button'); if (!b) return;
    var d = lis.indexOf(b.parentNode); if (d < 0 || d === lis.length - 1) return;
    root.dataset.dir = 'up'; cut(d); mark(); render(!RM);
  });
  x.on(kids, 'click', function (e) {
    var b = e.target.closest('.brc-k'); if (!b || b.closest('.brc-leave')) return;
    var kb = e.detail === 0;
    root.dataset.dir = 'down'; push(b.dataset.k, !RM); mark();
    var layer = render(!RM);
    if (kb) ($('.brc-k', layer) || $('button', lis[lis.length - 1])).focus({ preventScroll: true });
  });
};
CODE['breadcrumb'] = [
  '<nav aria-label="Breadcrumb">',
  '  <ol class="crumbs">',
  '    <li><a href="/">Home</a></li>',
  '    <li><a href="/shop">Shop</a></li>',
  '    <li><a href="/shop/shoes" aria-current="page">Shoes</a></li>',
  '  </ol>',
  '</nav>',
  '',
  '.crumbs { display: flex; align-items: center; gap: 6px; margin: 0; padding: 0; list-style: none; }',
  '.crumbs li + li::before { content: "/"; margin-right: 6px; color: #5c596b; }',
  '.crumbs a { color: #a29fb2; text-decoration: none; }',
  '.crumbs a:hover { color: #fff; text-decoration: underline; text-underline-offset: 3px; }',
  '.crumbs [aria-current="page"] { color: #fff; pointer-events: none; } /* the last crumb is this page */'
].join('\n');

demos['accordion'] = function (st, x) {
  var Q = [['Can I cancel any time?', 'Yes. Cancel from Settings, no fees.'], ['Is there a free trial?', 'Yes, 14 days with every feature.'], ['Do you offer refunds?', 'Within 30 days, no questions asked.']], h = '';
  var uid = 'acd' + Math.random().toString(36).slice(2, 8);
  Q.forEach(function (q, i) {
    h += '<div class="acd-i' + (i ? '' : ' open') + '"><h4 class="acd-q"><button type="button" class="acd-b" id="' + uid + 'b' + i + '" aria-expanded="' + !i + '" aria-controls="' + uid + 'p' + i + '">' + q[0] +
      '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg></button></h4><div class="acd-p" id="' + uid + 'p' + i + '" role="region" aria-labelledby="' + uid + 'b' + i + '"><div><p>' + q[1] + '</p></div></div></div>';
  });
  st.innerHTML = '<div class="acd"><div class="acd-l">' + h + '</div></div>';
  var items = [].slice.call(st.querySelectorAll('.acd-i')), bs = items.map(function (it) { return $('.acd-b', it); });
  function toggle(i) {
    var willOpen = !items[i].classList.contains('open');
    items.forEach(function (it, j) { var on = j === i && willOpen; it.classList.toggle('open', on); bs[j].setAttribute('aria-expanded', on); });
  }
  bs.forEach(function (b, i) { x.on(b, 'click', function () { toggle(i); }); });
  x.on($('.acd-l', st), 'keydown', function (e) {
    var k = bs.indexOf(document.activeElement); if (k < 0) return;
    var n = { ArrowDown: k + 1, ArrowUp: k - 1, Home: 0, End: bs.length - 1 }[e.key];
    if (n === undefined) return;
    e.preventDefault(); e.stopPropagation();
    bs[(n + bs.length) % bs.length].focus();
  });
};
CODE['accordion'] = [
  '<div class="item">',
  '  <h3><button aria-expanded="false" aria-controls="a1">Is there a free trial?</button></h3>',
  '  <div class="panel" id="a1"><div><p>Yes, 14 days with every feature.</p></div></div>',
  '</div>',
  '',
  '.panel { display: grid; grid-template-rows: 0fr; transition: grid-template-rows .45s cubic-bezier(.16, 1, .3, 1); }',
  '.panel > div { overflow: hidden; min-height: 0; }',
  '.item.open .panel { grid-template-rows: 1fr; } /* animates to the real height, no max-height guess */',
  '.item svg { transition: rotate .4s; }',
  '.item.open svg { rotate: 180deg; }',
  '',
  '// JS: open one, close the rest',
  'items.forEach(item => item.querySelector("button").addEventListener("click", () => {',
  '  const willOpen = !item.classList.contains("open");',
  '  items.forEach(o => {',
  '    const on = o === item && willOpen;',
  '    o.classList.toggle("open", on);',
  '    o.querySelector("button").setAttribute("aria-expanded", on);',
  '  });',
  '}));',
  '',
  '/* no-JS option: <details name="faq"> lets only one stay open, but is harder to animate */'
].join('\n');

/* ---------- essentials 3 ---------- */
/* ---------- essentials, batch 3: tooltip, popover, dropdown, modal, drawer, backdrop ---------- */
var ESS3 = {
  n: 0,
  I: {
    link: 'M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1',
    share: 'M12 15V4M8 8l4-4 4 4M5 13v6h14v-6',
    star: 'M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.2L12 17l-5.4 3 1-6.2L3.2 9.5l6.1-.9z',
    trash: 'M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3',
    dots: 'M12 5.5v.01M12 12v.01M12 18.5v.01',
    pen: 'M4 20l4-1 11-11-3-3L5 16zM14 6l3 3',
    dup: 'M8 8h11v11H8zM5 16V5h11',
    file: 'M6 3h8l4 4v14H6zM14 3v4h4M9 13h6M9 17h4',
    sliders: 'M4 7h9M17 7h3M4 17h3M11 17h9M15 5v4M9 15v4',
    close: 'M7 7l10 10M17 7L7 17'
  },
  svg: function (d) { return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="' + d + '"/></svg>'; },
  id: function (p) { return 'e3-' + p + '-' + (++ESS3.n); },
  has: function (node) { var a = document.activeElement; return !!a && a !== node && node.contains(a); },
  page: function (title, btn, body) {
    return '<div class="e3pg"><div class="e3pg-top"><i class="e3pg-logo"></i><div class="e3pg-nav"><i></i><i></i><i></i></div>' + btn + '</div>' +
      '<div class="e3pg-body"><div class="e3pg-h">' + title + '</div><i class="e3pg-s"></i>' + body + '</div></div>';
  },
  // Tab stays inside the open overlay, but only once the user opened it themselves
  trap: function (e, list) {
    var f = list.filter(function (n) { return n.offsetParent !== null; }), i = f.indexOf(document.activeElement);
    if (!f.length) return;
    if (e.shiftKey && i <= 0) { e.preventDefault(); f[f.length - 1].focus({ preventScroll: true }); }
    else if (!e.shiftKey && (i === f.length - 1 || i < 0)) { e.preventDefault(); f[0].focus({ preventScroll: true }); }
  }
};

demos['tooltip'] = function (st, x) {
  var L = [['Copy link', ESS3.I.link], ['Share', ESS3.I.share], ['Favourite', ESS3.I.star], ['Delete', ESS3.I.trash]], h = '';
  L.forEach(function (it) { h += '<button class="ttp-b" type="button" aria-label="' + it[0] + '">' + ESS3.svg(it[1]) + '<span class="ttp-t" aria-hidden="true">' + it[0] + '</span></button>'; });
  st.innerHTML = '<div class="ttp" tabindex="-1"><div class="ttp-bar" role="toolbar" aria-label="Actions">' + h + '</div></div>';
  var wrap = $('.ttp', st), bs = [].slice.call(st.querySelectorAll('.ttp-b')), cur = null, byAuto = false, inside = false;
  var delay = 0, touchT = 0, warmUntil = 0, quietUntil = 0, tick = 0;
  x.offs.push(function () { clearTimeout(delay); clearTimeout(touchT); });
  function show(b, auto) {
    clearTimeout(delay);
    if (cur && cur !== b) cur.classList.remove('tip', 'hot');
    cur = b; byAuto = !!auto; b.classList.add('tip'); b.classList.toggle('hot', !!auto);
  }
  function hide() {
    clearTimeout(delay);
    if (cur) { cur.classList.remove('tip', 'hot'); if (!byAuto) warmUntil = performance.now() + 500; }
    cur = null; byAuto = false;
  }
  function user() { if (byAuto) { hide(); warmUntil = performance.now() + 500; } quietUntil = performance.now() + 2500; }   // taking over from the idle demo counts as warm: no blink
  bs.forEach(function (b) {
    x.on(b, 'pointerenter', function (e) {
      if (e.pointerType === 'touch') return;
      user(); clearTimeout(delay);
      // first tooltip waits a moment; moving to a neighbour, or onto the tip the idle demo is showing, shows it at once
      if (cur || performance.now() < warmUntil) show(b); else delay = setTimeout(function () { show(b); }, 380);
    });
    x.on(b, 'pointerleave', function (e) { if (e.pointerType !== 'touch') hide(); });
    x.on(b, 'pointerdown', function (e) {
      if (e.pointerType !== 'touch') return;
      user(); show(b); clearTimeout(touchT); touchT = setTimeout(hide, 1500);
    });
    x.on(b, 'focus', function () { if (b.matches(':focus-visible')) { user(); show(b); } });
    x.on(b, 'blur', function () { if (cur === b && !byAuto) hide(); });
  });
  x.on(wrap, 'pointerenter', function (e) { if (e.pointerType !== 'touch') { inside = true; user(); } });
  x.on(wrap, 'pointerleave', function () { inside = false; });
  x.on(wrap, 'keydown', function (e) { if (e.key === 'Escape' && cur) { e.stopPropagation(); hide(); } });
  // idle: walk through the buttons so the tile reads as a tooltip at a glance
  if (RM) show(bs[0], true);
  else x.timer(function () {
    var f = document.activeElement, busy = inside || performance.now() < quietUntil || (wrap.contains(f) && f.matches(':focus-visible'));
    if (busy) { tick = 0; return; }
    if (cur && !byAuto) return;
    var ph = tick++ % 10;
    if (ph === 2) show(bs[Math.floor(tick / 10) % bs.length], true);
    else if (ph === 9) hide();
  }, 200);
};
CODE['tooltip'] = '<button class="icon" aria-label="Share">\n  <svg>...</svg><span class="tip" aria-hidden="true">Share</span>\n</button>\n\n.icon { position: relative; }\n.tip { position: absolute; left: 50%; bottom: calc(100% + 10px);\n  padding: 6px 10px; border-radius: 8px; background: #f3f1ec; color: #0d0c12;\n  white-space: nowrap; pointer-events: none;\n  opacity: 0; visibility: hidden; transform: translate(-50%, 4px) scale(.96);\n  transition: opacity .12s, transform .16s, visibility 0s .16s; }\n.tip::after { content: ""; position: absolute; left: 50%; top: 100%; margin-left: -5px;\n  border: 5px solid transparent; border-top-color: #f3f1ec; } /* the arrow */\n.icon.show .tip { opacity: 1; visibility: visible; transform: translate(-50%, 0);\n  transition: opacity .16s, transform .26s cubic-bezier(.16, 1, .3, 1), visibility 0s; }\n\n// JS: short delay on hover, at once on keyboard focus, Esc hides it\nlet timer;\nbtn.addEventListener("pointerenter", () => { timer = setTimeout(() => btn.classList.add("show"), 400); });\nbtn.addEventListener("pointerleave", () => { clearTimeout(timer); btn.classList.remove("show"); });\nbtn.addEventListener("focus", () => { if (btn.matches(":focus-visible")) btn.classList.add("show"); });\nbtn.addEventListener("blur", () => btn.classList.remove("show"));\nbtn.addEventListener("keydown", e => { if (e.key === "Escape") btn.classList.remove("show"); });';

demos['popover'] = function (st, x) {
  var id = ESS3.id('pop');
  st.innerHTML = '<div class="pop" tabindex="-1"><div class="pop-anch">' +
    '<button class="pop-trig" type="button" aria-expanded="true" aria-controls="' + id + '"><span class="pop-av" aria-hidden="true">MH</span>Mira Holt</button>' +
    '<div class="pop-card on" id="' + id + '" role="dialog" aria-label="Mira Holt">' +
    '<div class="pop-hd"><span class="pop-av lg" aria-hidden="true">MH</span><div><b>Mira Holt</b><span>Product designer</span></div></div>' +
    '<p class="pop-bio">Designs calm interfaces in Oslo.</p>' +
    '<div class="pop-row"><button class="e3-btn pri pop-fol" type="button" aria-pressed="false">Follow</button><button class="e3-btn ghost pop-msg" type="button">Message</button></div>' +
    '</div></div></div>';
  var wrap = $('.pop', st), anch = $('.pop-anch', st), trig = $('.pop-trig', st), card = $('.pop-card', st), fol = $('.pop-fol', st), open = true;
  function set(on, back) {
    var had = ESS3.has(card);
    open = on; card.classList.toggle('on', on); trig.setAttribute('aria-expanded', on);
    if (!on && back && had) trig.focus({ preventScroll: true });
  }
  x.on(trig, 'click', function () { set(!open, true); });
  x.on(wrap, 'pointerdown', function (e) { if (open && !anch.contains(e.target)) set(false); });   // light dismiss
  x.on(anch, 'focusout', function (e) { if (open && e.relatedTarget && !anch.contains(e.relatedTarget)) set(false); });
  x.on(wrap, 'keydown', function (e) { if (e.key === 'Escape' && open) { e.stopPropagation(); set(false, true); } });
  x.on(fol, 'click', function () { var on = fol.getAttribute('aria-pressed') !== 'true'; fol.setAttribute('aria-pressed', on); fol.textContent = on ? 'Following' : 'Follow'; });
  x.on($('.pop-msg', st), 'click', function () { set(false, true); });
};
CODE['popover'] = '<div class="anchor">\n  <button class="trigger" aria-expanded="false" aria-controls="card">Mira Holt</button>\n  <div class="popover" id="card" role="dialog" aria-label="Mira Holt">...</div>\n</div>\n\n.anchor { position: relative; }\n.popover { position: absolute; left: 50%; bottom: calc(100% + 12px); width: 232px; margin-left: -116px;\n  transform-origin: 50% 100%; opacity: 0; visibility: hidden; transform: translateY(6px) scale(.95);\n  transition: opacity .14s, transform .18s, visibility 0s .18s; }\n.popover.open { opacity: 1; visibility: visible; transform: none;\n  transition: opacity .18s, transform .32s cubic-bezier(.16, 1, .3, 1), visibility 0s; }\n\nfunction setOpen(on) { pop.classList.toggle("open", on); trigger.setAttribute("aria-expanded", on); }\ntrigger.addEventListener("click", () => setOpen(!pop.classList.contains("open")));\ndocument.addEventListener("pointerdown", e => { if (!anchor.contains(e.target)) setOpen(false); }); // click away\ndocument.addEventListener("keydown", e => { if (e.key === "Escape") { setOpen(false); trigger.focus(); } });\n\n/* newer browsers: <div popover> with popovertarget gives click-away and Esc for free */';

demos['dropdown-menu'] = function (st, x) {
  var id = ESS3.id('ddm'), I = ESS3.I, L = [['Rename', I.pen], ['Duplicate', I.dup], ['Share', I.share], null, ['Delete', I.trash, 'del']], h = '';
  L.forEach(function (it) { h += it ? '<button class="ddm-it' + (it[2] ? ' del' : '') + '" type="button" role="menuitem" tabindex="-1" data-a="' + it[0] + '">' + ESS3.svg(it[1]) + it[0] + '</button>' : '<i class="ddm-sep" role="separator"></i>'; });
  st.innerHTML = '<div class="ddm" tabindex="-1"><div class="ddm-box"><div class="ddm-row"><span class="ddm-ic">' + ESS3.svg(I.file) + '</span>' +
    '<span class="ddm-tx"><b>Brand guide.pdf</b><span class="ddm-sub">2.4 MB, edited today</span></span>' +
    '<button class="ddm-k" type="button" aria-label="More actions" aria-haspopup="menu" aria-expanded="true" aria-controls="' + id + '">' + ESS3.svg(I.dots) + '</button></div>' +
    '<div class="ddm-menu on" id="' + id + '" role="menu" tabindex="-1" aria-label="File actions">' + h + '</div></div></div>';
  var wrap = $('.ddm', st), k = $('.ddm-k', st), menu = $('.ddm-menu', st), sub = $('.ddm-sub', st), its = [].slice.call(menu.querySelectorAll('.ddm-it'));
  var open = true, subT = 0, SUB = sub.textContent, DONE = { Rename: 'Renamed', Duplicate: 'Duplicated', Share: 'Link copied', Delete: 'Moved to bin' };
  x.offs.push(function () { clearTimeout(subT); });
  function go(n) { focusIn(n); }
  function set(on, how) {
    var had = ESS3.has(menu) || document.activeElement === menu;
    open = on; menu.classList.toggle('on', on); k.setAttribute('aria-expanded', on); hl(null);
    if (on) go(how === 'first' ? its[0] : how === 'last' ? its[its.length - 1] : menu);
    else if (had && how !== 'away') go(k);
  }
  function hl(it) { its.forEach(function (n) { n.classList.toggle('hl', n === it); }); }
  function move(d) { hl(null); var i = its.indexOf(document.activeElement); i = i < 0 ? (d > 0 ? 0 : its.length - 1) : (i + d + its.length) % its.length; go(its[i]); }
  function swap(t, acc) {
    clearTimeout(subT); sub.style.opacity = 0;
    subT = setTimeout(function () { sub.textContent = t; sub.classList.toggle('acc', acc); sub.style.opacity = ''; if (acc) subT = setTimeout(function () { swap(SUB, false); }, 1600); }, 140);
  }
  x.on(k, 'click', function (e) { set(!open, e.detail === 0 ? 'first' : 'menu'); });   // detail 0: opened by Enter or Space
  x.on(k, 'keydown', function (e) { if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); e.stopPropagation(); set(true, e.key === 'ArrowDown' ? 'first' : 'last'); } });
  x.on(menu, 'keydown', function (e) {
    var key = e.key;
    if (key === 'ArrowDown') move(1); else if (key === 'ArrowUp') move(-1);
    else if (key === 'Home') go(its[0]); else if (key === 'End') go(its[its.length - 1]);
    else if (key === 'Tab') { set(false, 'away'); return; }
    else return;
    e.preventDefault(); e.stopPropagation();
  });
  x.on(wrap, 'keydown', function (e) { if (e.key === 'Escape' && open) { e.preventDefault(); e.stopPropagation(); set(false); } });
  // hover and keyboard share one highlight: once the tile has focus, hovering an item focuses it;
  // before that (menu open on load) hover only paints the highlight, so it never steals focus from the page
  its.forEach(function (it) {
    x.on(it, 'pointermove', function (e) {
      if (e.pointerType === 'touch' || document.activeElement === it) return;
      if (wrap.contains(document.activeElement)) { hl(null); go(it); } else hl(it);
    });
    x.on(it, 'click', function () { set(false); swap(DONE[it.dataset.a], true); });
  });
  x.on(menu, 'pointerleave', function (e) { hl(null); if (e.pointerType !== 'touch' && ESS3.has(menu)) go(menu); });
  x.on(wrap, 'pointerdown', function (e) { if (open && !menu.contains(e.target) && !k.contains(e.target)) set(false, 'away'); });
};
CODE['dropdown-menu'] = '<button class="kebab" aria-haspopup="menu" aria-expanded="false" aria-controls="m">...</button>\n<div class="menu" id="m" role="menu">\n  <button role="menuitem" tabindex="-1">Rename</button>\n  <button role="menuitem" tabindex="-1">Duplicate</button>\n</div>\n\n.menu { position: absolute; right: 0; top: 100%; transform-origin: top right;\n  opacity: 0; visibility: hidden; transform: translateY(-4px) scale(.96);\n  transition: opacity .12s, transform .16s, visibility 0s .16s; }\n.menu.open { opacity: 1; visibility: visible; transform: none;\n  transition: opacity .16s, transform .26s cubic-bezier(.16, 1, .3, 1), visibility 0s; }\n.menu [role=menuitem]:focus { background: #ffffff14; outline: none; } /* one highlight */\n\nconst items = [...menu.querySelectorAll("[role=menuitem]")];\nfunction setOpen(on, first) {\n  menu.classList.toggle("open", on); kebab.setAttribute("aria-expanded", on);\n  if (on && first) items[0].focus(); else if (!on) kebab.focus();\n}\nkebab.addEventListener("click", e => setOpen(!menu.classList.contains("open"), e.detail === 0));\nitems.forEach(it => it.addEventListener("pointermove", () => it.focus())); // hover = focus\ndocument.addEventListener("pointerdown", e => { // click away\n  if (!menu.contains(e.target) && !kebab.contains(e.target)) menu.classList.remove("open");\n});\nmenu.addEventListener("keydown", e => {\n  const i = items.indexOf(document.activeElement);\n  if (e.key === "ArrowDown") items[(i + 1) % items.length].focus();\n  else if (e.key === "ArrowUp") items[(i - 1 + items.length) % items.length].focus();\n  else if (e.key === "Escape") setOpen(false);\n  else return;\n  e.preventDefault();\n});';

demos['modal-dialog'] = function (st, x) {
  var tid = ESS3.id('mdl'), I = ESS3.I;
  st.innerHTML = '<div class="mdl e3ov open" tabindex="-1">' +
    ESS3.page('Projects', '<button class="e3pg-btn mdl-open" type="button">' + ESS3.svg(I.trash) + 'Delete</button>', '<div class="e3pg-rows"><div><i></i><span></span></div><div><i></i><span></span></div><div><i></i><span></span></div><div><i></i><span></span></div></div>') +
    '<div class="e3-scr mdl-scr"></div><div class="mdl-lay"><div class="mdl-dlg" role="dialog" aria-modal="true" aria-labelledby="' + tid + '">' +
    '<span class="mdl-ic">' + ESS3.svg(I.trash) + '</span><b id="' + tid + '">Delete project?</b><p>This cannot be undone.</p>' +
    '<div class="mdl-row"><button class="e3-btn ghost mdl-no" type="button">Cancel</button><button class="e3-btn red mdl-yes" type="button">Delete</button></div></div></div></div>';
  var wrap = $('.mdl', st), pg = $('.e3pg', st), scr = $('.mdl-scr', st), dlg = $('.mdl-dlg', st), op = $('.mdl-open', st), no = $('.mdl-no', st), yes = $('.mdl-yes', st);
  var open = true, trap = false;
  pg.inert = true;
  function set(on) {
    var had = ESS3.has(dlg);
    open = on; trap = on; wrap.classList.toggle('open', on); pg.inert = on;
    if (on) focusIn(no);
    else if (had) op.focus({ preventScroll: true });
  }
  x.on(op, 'click', function () { set(true); });
  x.on(no, 'click', function () { set(false); });
  x.on(yes, 'click', function () { set(false); });
  // a modal blocks the page: clicking outside does not close it, the box just nudges
  x.on(scr, 'click', function () {
    no.focus({ preventScroll: true });
    if (!RM && dlg.animate) dlg.animate([{ transform: 'scale(1)' }, { transform: 'scale(1.035)' }, { transform: 'scale(1)' }], { duration: 300, easing: 'cubic-bezier(.3, 0, .3, 1)' });
  });
  x.on(wrap, 'keydown', function (e) {
    if (!open) return;
    if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); set(false); }
    else if (e.key === 'Tab' && trap) ESS3.trap(e, [no, yes]);
  });
};
CODE['modal-dialog'] = '<button id="ask">Delete</button>\n<dialog id="dlg" aria-labelledby="t">\n  <b id="t">Delete project?</b><p>This cannot be undone.</p>\n  <form method="dialog"><button value="cancel">Cancel</button> <button value="delete">Delete</button></form>\n</dialog>\n\ndialog { border: 0; border-radius: 18px; padding: 18px;\n  opacity: 0; transform: translateY(10px) scale(.96);\n  transition: opacity .2s, transform .3s cubic-bezier(.16, 1, .3, 1),\n              overlay .3s allow-discrete, display .3s allow-discrete; }\ndialog[open] { opacity: 1; transform: none; }\n@starting-style { dialog[open] { opacity: 0; transform: translateY(10px) scale(.96); } }\ndialog::backdrop { background: rgb(6 5 10 / .62); backdrop-filter: blur(3px); }\n\n// showModal() blocks the page, keeps focus inside and closes on Esc by itself\nconst ask = document.getElementById("ask"), dlg = document.getElementById("dlg");\nask.addEventListener("click", () => dlg.showModal());\ndlg.addEventListener("close", () => console.log(dlg.returnValue)); // "cancel" or "delete", empty after Esc';

demos['drawer'] = function (st, x) {
  var tid = ESS3.id('drw'), I = ESS3.I;
  st.innerHTML = '<div class="drw e3ov open" data-m="side" tabindex="-1">' +
    ESS3.page('Shop', '<button class="e3pg-btn drw-open" type="button">' + ESS3.svg(I.sliders) + 'Filters</button>', '<div class="e3pg-grid"><i></i><i></i><i></i></div>') +
    '<div class="e3-scr drw-scr"></div>' +
    '<div class="drw-p on" role="dialog" aria-modal="true" aria-labelledby="' + tid + '">' +
    '<div class="drw-hd"><i class="drw-grab" aria-hidden="true"></i><b id="' + tid + '">Filters</b><button class="drw-x" type="button" aria-label="Close">' + ESS3.svg(I.close) + '</button></div>' +
    '<div class="drw-bd"><span class="drw-lab">Open from</span><div class="drw-seg" role="group" aria-label="Open from"><button type="button" data-m="side" aria-pressed="true">Side</button><button type="button" data-m="bottom" aria-pressed="false">Bottom</button></div>' +
    '<div class="drw-opt"><i class="on"></i><span></span></div><div class="drw-opt"><i></i><span></span></div><div class="drw-opt"><i class="on"></i><span></span></div></div>' +
    '<button class="e3-btn pri drw-go" type="button">Show 24 results</button></div></div>';
  var wrap = $('.drw', st), pg = $('.e3pg', st), scr = $('.drw-scr', st), p = $('.drw-p', st), hd = $('.drw-hd', st), op = $('.drw-open', st);
  var segs = [].slice.call(st.querySelectorAll('.drw-seg button')), xb = $('.drw-x', st), goB = $('.drw-go', st);
  var open = true, trap = false, swT = 0, drag = null;
  x.offs.push(function () { clearTimeout(swT); });
  pg.inert = true;
  function set(on) {
    var had = ESS3.has(p);
    open = on; trap = on; wrap.classList.toggle('open', on); p.classList.toggle('on', on); pg.inert = on;
    if (on) focusIn(xb);
    else if (had) op.focus({ preventScroll: true });
  }
  // move the closed panel to the other edge with no transition, so it never flies across
  function snap(m) { p.style.transition = 'none'; wrap.dataset.m = m; void p.offsetWidth; p.style.transition = ''; }
  function mode(m) {
    if (m === wrap.dataset.m) return;
    segs.forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.m === m); });
    var had = ESS3.has(p);
    clearTimeout(swT);
    p.classList.remove('on');                       // scrim stays, the panel leaves...
    swT = setTimeout(function () {
      snap(m);
      requestAnimationFrame(function () {           // ...and comes back from the new edge
        if (!open) return;
        p.classList.add('on');
        if (had) focusIn(segs.filter(function (b) { return b.dataset.m === m; })[0]);
      });
    }, RM ? 0 : 290);
  }
  x.on(op, 'click', function () { set(true); });
  x.on(xb, 'click', function () { set(false); });
  x.on(goB, 'click', function () { set(false); });
  x.on(scr, 'click', function () { set(false); });
  segs.forEach(function (b) { x.on(b, 'click', function () { mode(b.dataset.m); }); });
  x.on(wrap, 'keydown', function (e) {
    if (!open) return;
    if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); set(false); }
    else if (e.key === 'Tab' && trap) ESS3.trap(e, [xb].concat(segs, [goB]));
  });
  // drag the header toward the edge to close, like a sheet
  function pos(e) { return wrap.dataset.m === 'side' ? e.clientX : e.clientY; }
  x.on(hd, 'pointerdown', function (e) {
    if (!open || !p.classList.contains('on') || e.button > 0 || e.target.closest('button')) return;
    drag = { s: pos(e), d: 0, v: 0, t: performance.now(), size: wrap.dataset.m === 'side' ? p.offsetWidth : p.offsetHeight };
    hd.setPointerCapture(e.pointerId); hd.classList.add('grab');
    p.style.transition = 'none'; scr.style.transition = 'none';
  });
  x.on(hd, 'pointermove', function (e) {
    if (!drag) return;
    var d = Math.max(0, pos(e) - drag.s), now = performance.now();
    drag.v = (d - drag.d) / Math.max(1, now - drag.t); drag.d = d; drag.t = now;
    p.style.transform = (wrap.dataset.m === 'side' ? 'translateX(' : 'translateY(') + d + 'px)';
    scr.style.opacity = clamp(1 - d / drag.size, 0, 1).toFixed(3);
  });
  function end() {
    if (!drag) return;
    var shut = drag.d > drag.size * .3 || drag.v > .5;
    drag = null; hd.classList.remove('grab');
    // clear the inline values and change state in one go: the CSS transition starts from where the finger let go
    p.style.transition = ''; p.style.transform = ''; scr.style.transition = ''; scr.style.opacity = '';
    if (shut) set(false);
  }
  x.on(hd, 'pointerup', end); x.on(hd, 'pointercancel', end);
};
CODE['drawer'] = '.drawer { position: fixed; top: 0; right: 0; bottom: 0; width: min(360px, 85vw);\n  transform: translateX(100%); visibility: hidden;\n  transition: transform .28s cubic-bezier(.32, .72, 0, 1), visibility 0s .28s; }\n.drawer.open { transform: none; visibility: visible;\n  transition: transform .44s cubic-bezier(.32, .72, 0, 1), visibility 0s; }\n/* bottom sheet: same idea from the bottom edge */\n.drawer.bottom { top: auto; left: 0; width: auto; height: 66vh; border-radius: 18px 18px 0 0; transform: translateY(100%); }\n.drawer.bottom.open { transform: none; }\n.scrim { position: fixed; inset: 0; background: rgb(6 5 10 / .55);\n  opacity: 0; visibility: hidden; transition: opacity .28s, visibility 0s .28s; }\n.scrim.open { opacity: 1; visibility: visible; transition: opacity .28s, visibility 0s; }\n\nfunction setOpen(on) {\n  drawer.classList.toggle("open", on); scrim.classList.toggle("open", on);\n  page.inert = on; // nothing behind it can be clicked or focused\n  (on ? closeBtn : openBtn).focus();\n}\nopenBtn.addEventListener("click", () => setOpen(true));\nscrim.addEventListener("click", () => setOpen(false));\naddEventListener("keydown", e => { if (e.key === "Escape") setOpen(false); });';

demos['backdrop'] = function (st, x) {
  var a = ESS3.id('bdp'), b = ESS3.id('bdp');
  st.innerHTML = '<div class="bdp e3ov open" style="--o:.55;--b:4px" tabindex="-1">' +
    ESS3.page('Night trains', '<button class="e3pg-btn bdp-open" type="button">Open dialog</button>', '<div class="e3pg-hero"><b>North line</b></div>') +
    '<div class="e3-scr bdp-scr"></div><div class="bdp-lay"><div class="bdp-dlg" role="dialog" aria-modal="true" aria-label="Backdrop settings"><b>Backdrop</b>' +
    '<div class="bdp-f"><label for="' + a + '">Dim</label><output>55%</output></div><input class="bdp-rg" id="' + a + '" type="range" min="0" max="90" value="55">' +
    '<div class="bdp-f"><label for="' + b + '">Blur</label><output>4px</output></div><input class="bdp-rg" id="' + b + '" type="range" min="0" max="12" value="4">' +
    '</div></div></div>';
  var wrap = $('.bdp', st), pg = $('.e3pg', st), scr = $('.bdp-scr', st), dlg = $('.bdp-dlg', st), op = $('.bdp-open', st);
  var rs = [].slice.call(st.querySelectorAll('.bdp-rg')), outs = st.querySelectorAll('.bdp-f output'), open = true, trap = false;
  pg.inert = true;
  function upd() {
    var o = +rs[0].value, bl = +rs[1].value;
    wrap.style.setProperty('--o', (o / 100).toFixed(2)); wrap.style.setProperty('--b', bl + 'px');
    outs[0].textContent = o + '%'; outs[1].textContent = bl + 'px';
    rs.forEach(function (r) { r.style.setProperty('--p', ((r.value - r.min) / (r.max - r.min) * 100) + '%'); });
  }
  upd();
  rs.forEach(function (r) { x.on(r, 'input', upd); });
  function set(on) {
    var had = ESS3.has(dlg);
    open = on; trap = on; wrap.classList.toggle('open', on); pg.inert = on;
    if (on) focusIn(rs[0]);
    else if (had) op.focus({ preventScroll: true });
  }
  x.on(op, 'click', function () { set(true); });
  x.on(scr, 'click', function () { set(false); });   // the backdrop catches the outside click
  x.on(wrap, 'keydown', function (e) {
    if (!open) return;
    if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); set(false); }
    else if (e.key === 'Tab' && trap) ESS3.trap(e, rs);
  });
};
CODE['backdrop'] = '.backdrop { position: fixed; inset: 0; z-index: 10;\n  background: rgb(6 5 10 / var(--dim, .55));\n  -webkit-backdrop-filter: blur(var(--blur, 4px)); backdrop-filter: blur(var(--blur, 4px));\n  opacity: 0; visibility: hidden; transition: opacity .28s, visibility 0s .28s; }\n.backdrop.open { opacity: 1; visibility: visible; transition: opacity .28s, visibility 0s; }\n.dialog { position: fixed; z-index: 11; } /* sits above the backdrop */\n\n// the backdrop is what an outside click lands on\nbackdrop.addEventListener("click", closeDialog);\ndimSlider.addEventListener("input", () => backdrop.style.setProperty("--dim", dimSlider.value / 100));\nblurSlider.addEventListener("input", () => backdrop.style.setProperty("--blur", blurSlider.value + "px"));\n\n/* with <dialog>.showModal() the browser makes one for you: style dialog::backdrop */';

/* ---------- essentials 4 ---------- */
/* ---------- essentials: toast, badge, avatar stack, skeleton, spinner, progress ---------- */
demos['toast'] = function (st, x) {
  st.innerHTML = '<div class="tst"><div class="tst-top"><button class="tst-btn">Show toast</button></div><ol class="tst-list" role="status" aria-live="polite"></ol></div>';
  var list = $('.tst-list', st), btn = $('.tst-btn', st), tst = $('.tst', st), items = [], open = false, hov = false, foc = false, n = 0, last = 0, touched = false, LIFE = 4200, H = 46, GAP = 8;
  var MSG = [['Changes saved', 'var(--lime)', 'M5 12l5 5L20 7'], ['Link copied', 'var(--cyan)', 'M10 14a4 4 0 0 0 6 0l3-3a4 4 0 0 0-6-6l-1 1M14 10a4 4 0 0 0-6 0l-3 3a4 4 0 0 0 6 6l1-1'], ['Invite sent', 'var(--pink)', 'M4 12l16-8-6 16-2.5-5.5z'], ['File uploaded', 'var(--violet)', 'M12 19V6M6 11l6-6 6 6']];
  // newest is index 0, in front; older ones peek out above it (collapsed) or fan out (open)
  // the fan never grows over the button: in a short tile the toasts overlap a little instead
  function layout() {
    var room = tst.clientHeight - 12 - H - (btn.offsetTop + btn.offsetHeight) - 8;
    var step = Math.round(clamp(room / Math.max(1, items.length - 1), 24, H + GAP));
    // the list is the hover area; when open it covers the whole fan, gaps included, so hover never drops between toasts
    list.style.height = (open ? (items.length - 1) * step + H : H) + 'px';
    items.forEach(function (t, i) {
      var s = t.el.style;
      s.setProperty('--y', (open ? -i * step : -i * 10) + 'px');
      s.setProperty('--s', open ? 1 : (1 - i * .05).toFixed(2));
      s.zIndex = 50 - i;
      t.el.classList.toggle('back', !open && i > 0);
    });
  }
  function dismiss(t) {
    var i = items.indexOf(t); if (i < 0) return;
    items.splice(i, 1);
    if (t.el.contains(document.activeElement)) btn.focus();
    t.el.classList.add('out');
    setTimeout(function () { t.el.remove(); }, 520);
    sync();
  }
  function add() {
    var m = MSG[n++ % MSG.length];
    var li = el('<li class="tst-t" style="--ac:' + m[1] + '"><i class="tst-ic">' + mkIcon(m[2]) + '</i><span class="tst-m">' + m[0] + '</span><button class="tst-x" aria-label="Dismiss">' + mkIcon('M6 6l12 12M18 6L6 18') + '</button><b class="tst-bar"></b></li>');
    list.appendChild(li); void li.offsetWidth;   // commit the start pose (below the edge) so it slides up
    li.classList.add('in');
    items.unshift({ el: li, life: LIFE, bar: $('.tst-bar', li) });
    while (items.length > 3) dismiss(items[items.length - 1]);
    layout();
  }
  x.on(btn, 'click', function () { touched = true; add(); });
  x.on(list, 'click', function (e) {
    var b = e.target.closest('.tst-x'); if (!b) return;
    var li = b.closest('.tst-t'); touched = true;
    for (var i = 0; i < items.length; i++) if (items[i].el === li) { dismiss(items[i]); break; }
  });
  // open while hovered or focused; the two are tracked apart, so a click on a close button (which moves focus) does not fold the stack under the cursor
  function sync() { open = (hov || foc) && items.length > 0; layout(); }
  x.on(list, 'pointerenter', function () { hov = true; sync(); });
  x.on(list, 'pointerleave', function (e) { if (e.pointerType === 'touch') return; hov = false; sync(); });   // touch: stays open until a tap outside
  x.on(document, 'pointerdown', function (e) { if (hov && !list.contains(e.target)) { hov = false; sync(); } });
  x.on(list, 'focusin', function () { foc = true; sync(); });
  x.on(list, 'focusout', function (e) { if (!list.contains(e.relatedTarget)) { foc = false; sync(); } });
  if ('ResizeObserver' in window) { var ro = new ResizeObserver(layout); ro.observe(tst); x.offs.push(function () { ro.disconnect(); }); }
  // timers pause while the stack is open (hovered or focused), like most toast libraries
  x.loop(function (t) {
    var dt = clamp(t - last, 0, 50); last = t;
    if (open) return;
    items.slice().forEach(function (it) {
      it.life -= dt;
      it.bar.style.transform = 'scaleX(' + clamp(it.life / LIFE, 0, 1).toFixed(3) + ')';
      if (it.life <= 0) dismiss(it);
    });
  });
  var first = setTimeout(add, 700); x.offs.push(function () { clearTimeout(first); });
  if (!RM) x.timer(function () { if (!touched && x.vis && !open) add(); }, 3200);
};
CODE['toast'] = '/* HTML: <ol class="toasts" role="status" aria-live="polite"></ol> */\n.toasts { position: fixed; right: 16px; bottom: 16px; width: 320px; height: 46px; }\n.toast { position: absolute; inset: 0; opacity: 0;\n  transform: translateY(var(--y, 64px)) scale(var(--s, 1)); transform-origin: 50% 0;\n  transition: transform .5s cubic-bezier(.16, 1, .3, 1), opacity .35s; }\n.toast.in { opacity: 1; }\n.toast.out { opacity: 0; transform: translate(110%, var(--y)) scale(var(--s)); }\n\n// JS: newest in front, older ones peek out above it\nconst box = document.querySelector(".toasts"), list = [];\nfunction layout() {\n  list.forEach((t, i) => {\n    t.style.setProperty("--y", -i * 10 + "px");\n    t.style.setProperty("--s", 1 - i * 0.05);\n    t.style.zIndex = 99 - i;\n  });\n}\nfunction toast(text, ms = 4000) {\n  const t = document.createElement("li");\n  t.className = "toast"; t.textContent = text;\n  box.appendChild(t); t.offsetWidth; // commit the start pose\n  t.classList.add("in"); list.unshift(t); layout();\n  setTimeout(() => {\n    t.classList.add("out"); list.splice(list.indexOf(t), 1); layout();\n    setTimeout(() => t.remove(), 500);\n  }, ms);\n}';

demos['badge'] = function (st, x) {
  st.innerHTML = '<div class="bdg">' +
    '<div class="bdg-it"><button class="bdg-b bdg-bell">' + mkIcon('M6 16v-5a6 6 0 0 1 12 0v5l1.5 2.5h-15zM10 20.5a2 2 0 0 0 4 0') + '<span class="bdg-n"></span></button><em>count</em></div>' +
    '<div class="bdg-it"><button class="bdg-b bdg-mail" aria-pressed="true" aria-label="Messages, unread">' + mkIcon('M4 6h16v12H4zM4.5 7l7.5 6 7.5-6') + '<i class="bdg-dot"></i></button><em>dot</em></div>' +
    '<div class="bdg-it"><button class="bdg-b bdg-av" data-s="0" aria-label="Status: online">AL<i class="bdg-st"></i></button><em>status</em></div></div>';
  var bell = $('.bdg-bell', st), nEl = $('.bdg-n', st), mail = $('.bdg-mail', st), av = $('.bdg-av', st), cnt = 3, cur = null;
  // the number rolls: old value slides up and out, new value slides in from below
  function show(v, anim) {
    var txt = v > 99 ? '99+' : String(v), s = el('<span>' + txt + '</span>');
    nEl.style.width = Math.max(22, 12 + txt.length * 7.4) + 'px';
    if (cur && anim && !RM) {
      var old = cur; old.classList.add('up'); setTimeout(function () { old.remove(); }, 420);
      s.classList.add('dn'); nEl.appendChild(s); void s.offsetWidth; s.classList.remove('dn');
    } else { if (cur) cur.remove(); nEl.appendChild(s); }
    cur = s; bell.setAttribute('aria-label', 'Notifications, ' + txt + ' new');
  }
  show(cnt);
  x.on(bell, 'click', function () {
    show(++cnt, true);
    if (RM || !nEl.animate) return;
    nEl.animate([{ transform: 'scale(1)' }, { transform: 'scale(1.3)', offset: .35 }, { transform: 'scale(1)' }], { duration: 520, easing: 'cubic-bezier(.2, .9, .3, 1.2)' });
    $('svg', bell).animate([{ transform: 'rotate(0)' }, { transform: 'rotate(14deg)' }, { transform: 'rotate(-10deg)' }, { transform: 'rotate(5deg)' }, { transform: 'rotate(0)' }], { duration: 600, easing: 'ease-out' });
  });
  x.on(mail, 'click', function () { var on = mail.getAttribute('aria-pressed') !== 'true'; mail.setAttribute('aria-pressed', on); mail.setAttribute('aria-label', 'Messages' + (on ? ', unread' : '')); });
  var ST = ['online', 'away', 'busy', 'offline'];
  x.on(av, 'click', function () { var s = (+av.dataset.s + 1) % 4; av.dataset.s = s; av.setAttribute('aria-label', 'Status: ' + ST[s]); });
};
CODE['badge'] = '.icon-btn { position: relative; }\n.badge { position: absolute; top: -7px; right: -7px; min-width: 22px; height: 22px; padding: 0 6px;\n  border-radius: 999px; background: #ff4fa3; color: #0d0c12; font: 700 12px/22px monospace;\n  text-align: center; box-shadow: 0 0 0 3px var(--bg); /* ring cuts it out of the icon */ }\n.dot { position: absolute; top: 9px; right: 9px; width: 12px; height: 12px; border-radius: 50%;\n  background: #3de0ff; transition: transform .5s cubic-bezier(.3, 1.6, .5, 1); }\n.dot.read { transform: scale(0); }\n\n// JS: update the count and give it a small pop\nfunction setCount(n) {\n  badge.textContent = n > 99 ? "99+" : n;\n  badge.hidden = n === 0;\n  badge.animate([{ transform: "scale(1)" }, { transform: "scale(1.3)" }, { transform: "scale(1)" }],\n    { duration: 500, easing: "cubic-bezier(.2, .9, .3, 1.2)" });\n}';

demos['avatar-stack'] = function (st, x) {
  var P = [['Ana Berg', '#c8ff2e', '#4dffb0'], ['Jon Vik', '#ff4fa3', '#ff7a3d'], ['Mia Lund', '#3de0ff', '#9a7bff'], ['Sam Holm', '#ffd23a', '#ff7a3d'], ['Eli Dahl', '#9a7bff', '#ff4fa3']], N = P.length + 1, h = '';
  // --k is each face's distance from the middle; on hover the group sets --sp and the faces fan out with transforms only
  var face = '<svg viewBox="0 0 46 46"><circle cx="23" cy="18.5" r="7.5"/><path d="M8 46c1.2-9.5 7.4-15 15-15s13.8 5.5 15 15z"/></svg>';
  P.forEach(function (p, i) { h += '<button class="avs-a" style="--k:' + (i - (N - 1) / 2) + ';--z:' + (i + 1) + ';--g:linear-gradient(140deg,' + p[1] + ',' + p[2] + ')" aria-label="' + p[0] + '"><span class="avs-f">' + face + '</span><span class="avs-tip">' + p[0] + '</span></button>'; });
  h += '<button class="avs-a avs-more" style="--k:' + (N - 1) / 2 + ';--z:' + N + '" aria-label="3 more: Kai, Lea, Ola">+3<span class="avs-tip">Kai, Lea, Ola</span></button>';
  st.innerHTML = '<div class="avs"><div class="avs-g">' + h + '</div></div>';
};
CODE['avatar-stack'] = '/* HTML: <div class="stack"><img style="--k:-2"> ... <span class="more" style="--k:2">+3</span></div> */\n.stack { display: flex; padding: 24px 40px; } /* padding keeps hover alive over the spread */\n.stack > * { width: 42px; height: 42px; border-radius: 50%;\n  box-shadow: 0 0 0 3px var(--bg); /* ring in the page colour separates the faces */\n  transform: translate(calc(var(--sp, 0) * var(--k) * 1px), var(--ly, 0px));\n  transition: transform .45s cubic-bezier(.16, 1, .3, 1); }\n.stack > * + * { margin-left: -14px; } /* the overlap */\n.stack:hover, .stack:focus-within { --sp: 8; } /* fan out from the middle */\n.stack > :hover, .stack > :focus-visible { --ly: -6px; z-index: 2; } /* lift one */';

demos['skeleton-loader'] = function (st, x) {
  st.innerHTML = '<div class="skl"><div class="skl-c" aria-busy="true">' +
    '<div class="skl-l skl-sk" aria-hidden="true"><div class="skl-r"><i class="skl-av"></i><div class="skl-tx"><i style="width:58%"></i><i style="width:34%"></i></div></div><i class="skl-img"></i><div class="skl-p"><i style="width:92%"></i><i style="width:64%"></i></div></div>' +
    '<div class="skl-l skl-re"><div class="skl-r"><span class="skl-av">LN</span><div class="skl-tx"><b>Lina Noor</b><span>2 min ago</span></div></div><div class="skl-img"></div><p class="skl-p">New colour study is up. Tell me which palette wins.</p></div>' +
    '<button class="skl-btn" aria-label="Reload">' + mkIcon('M20 12a8 8 0 1 1-2.3-5.6M20 4v5h-5') + '</button></div></div>';
  var c = $('.skl-c', st), tm = 0, hover = false;
  // skeleton and content share one fixed box, so the swap never changes the card size
  function load() {
    clearTimeout(tm); c.classList.remove('done'); c.setAttribute('aria-busy', 'true');
    tm = setTimeout(function () { c.classList.add('done'); c.setAttribute('aria-busy', 'false'); }, 1600);
  }
  x.offs.push(function () { clearTimeout(tm); });
  x.on($('.skl-btn', st), 'click', load);
  x.on(st, 'pointerenter', function () { hover = true; });
  x.on(st, 'pointerleave', function () { hover = false; });
  load();
  if (!RM) x.timer(function () { if (!hover && x.vis) load(); }, 5200);
};
CODE['skeleton-loader'] = '/* grey shapes in the same layout as the real content */\n.skeleton .bar { height: 10px; border-radius: 6px; background:\n  linear-gradient(100deg, #24222e 38%, #3d3a4d 50%, #24222e 62%) 0 0 / 400px 100% #24222e;\n  animation: shimmer 1.8s linear infinite; }\n@keyframes shimmer { from { background-position: -200px 0; } to { background-position: 200px 0; } }\n\n/* stack skeleton and content in one box, then crossfade */\n.card { position: relative; height: 160px; }\n.card > * { position: absolute; inset: 14px; transition: opacity .4s; }\n.card .content { opacity: 0; }\n.card.done .skeleton { opacity: 0; }\n.card.done .content { opacity: 1; }\n\n// JS\ncard.setAttribute("aria-busy", "true");\nconst data = await fetch(url).then(r => r.json());\nrender(data); card.classList.add("done"); card.setAttribute("aria-busy", "false");';

demos['spinner'] = function (st, x) {
  var ring = '<svg class="spn-ring" viewBox="0 0 40 40"><circle class="spn-trk" cx="20" cy="20" r="16"/><circle class="spn-arc" cx="20" cy="20" r="16"/></svg>', spokes = '';
  for (var i = 0; i < 8; i++) spokes += '<i style="transform:rotate(' + i * 45 + 'deg);animation-delay:' + (i * .1 - .8).toFixed(1) + 's"></i>';
  st.innerHTML = '<div class="spn"><div class="spn-row" aria-hidden="true">' +
    '<div class="spn-k">' + ring + '<em>ring</em></div>' +
    '<div class="spn-k"><span class="spn-dots"><i></i><i></i><i></i></span><em>dots</em></div>' +
    '<div class="spn-k"><span class="spn-spk">' + spokes + '</span><em>spokes</em></div></div>' +
    '<button class="spn-btn" data-s="idle" aria-live="polite"><span class="spn-s0">Save</span><span class="spn-s1" aria-hidden="true">' + ring + '</span><span class="spn-s2">' + mkIcon('M5 12l5 5L20 7') + 'Saved</span></button></div>';
  var b = $('.spn-btn', st), tm = [];
  // the button keeps a fixed width; only the label layer changes, so nothing around it moves
  function set(s) { b.dataset.s = s; b.setAttribute('aria-busy', s === 'busy'); b.setAttribute('aria-label', s === 'busy' ? 'Saving' : s === 'done' ? 'Saved' : 'Save'); }
  x.on(b, 'click', function () {
    if (b.dataset.s !== 'idle') return;
    set('busy');
    tm.push(setTimeout(function () { set('done'); tm.push(setTimeout(function () { set('idle'); }, 1500)); }, 1700));
  });
  x.offs.push(function () { tm.forEach(clearTimeout); });
};
CODE['spinner'] = '<svg class="spinner" viewBox="0 0 40 40" role="status" aria-label="Loading">\n  <circle class="track" cx="20" cy="20" r="16"/><circle class="arc" cx="20" cy="20" r="16"/>\n</svg>\n\n.spinner { width: 34px; height: 34px; animation: spin 1.4s linear infinite; }\n.track, .arc { fill: none; stroke-width: 3.5; }\n.track { stroke: #ffffff14; }\n.arc { stroke: #c8ff2e; stroke-linecap: round; animation: dash 1.4s ease-in-out infinite; }\n@keyframes spin { to { transform: rotate(360deg); } }\n@keyframes dash { /* the arc grows, then its tail catches up */\n  0%   { stroke-dasharray: 1 160;  stroke-dashoffset: 0; }\n  50%  { stroke-dasharray: 71 160; stroke-dashoffset: -28; }\n  100% { stroke-dasharray: 71 160; stroke-dashoffset: -99; }\n}';

demos['progress-bar'] = function (st, x) {
  st.innerHTML = '<div class="pgb"><div class="pgb-box"><div class="pgb-top"><span class="pgb-n">Uploading</span><span class="pgb-v">0%</span></div>' +
    '<div class="pgb-t" role="progressbar" aria-label="Upload" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0"><i class="pgb-f"></i><i class="pgb-i"></i></div></div>' +
    '<div class="seg pgb-seg"><button aria-pressed="true">Determinate</button><button aria-pressed="false">Indeterminate</button></div></div>';
  var root = $('.pgb', st), fill = $('.pgb-f', st), trk = $('.pgb-t', st), lab = $('.pgb-v', st), nm = $('.pgb-n', st), segs = [].slice.call(st.querySelectorAll('.pgb-seg button'));
  var v = 0, tgt = 0, next = 400, phase = 'run', wait = 0, last = 0, ind = false, shown = -1;
  segs.forEach(function (b, i) {
    x.on(b, 'click', function () {
      ind = i === 1; root.classList.toggle('ind', ind);
      segs.forEach(function (o, j) { o.setAttribute('aria-pressed', j === i); });
      if (ind) { trk.removeAttribute('aria-valuenow'); nm.textContent = 'Preparing'; }
      else { trk.setAttribute('aria-valuenow', Math.round(v)); nm.textContent = phase === 'run' ? 'Uploading' : 'Complete'; }
    });
  });
  x.loop(function (t) {
    var dt = clamp(t - last, 0, 50); last = t;
    if (ind) return;
    if (phase === 'run') {
      next -= dt;
      if (next <= 0 && tgt < 100) { tgt = Math.min(100, tgt + 5 + Math.random() * 17); next = 260 + Math.random() * 520; }  // uneven chunks, like a real upload
      v = RM ? tgt : v + (tgt - v) * Math.min(1, dt / 140);
      if (tgt === 100 && v > 99.6) { v = 100; phase = 'done'; wait = 1600; root.classList.add('done'); nm.textContent = 'Complete'; }
    } else if ((wait -= dt) <= 0) {
      if (phase === 'done') { phase = 'fade'; wait = RM ? 0 : 380; root.classList.add('reset'); }   // fade out instead of rewinding the bar
      else { v = tgt = 0; next = 500; phase = 'run'; root.classList.remove('done', 'reset'); nm.textContent = 'Uploading'; }
    }
    fill.style.transform = 'translateX(' + (v - 100).toFixed(2) + '%)';
    var r = Math.round(v);
    if (r !== shown) { shown = r; lab.textContent = r + '%'; trk.setAttribute('aria-valuenow', r); }
  });
};
CODE['progress-bar'] = '<div class="track" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0">\n  <i class="fill"></i>\n</div>\n\n.track { position: relative; height: 8px; border-radius: 999px; background: #24222e; overflow: hidden; }\n.fill { position: absolute; inset: 0; border-radius: inherit; background: #c8ff2e;\n  transform: translateX(calc(var(--p, 0) * 1% - 100%)); /* slide in, keeps the rounded tip */\n  transition: transform .4s cubic-bezier(.16, 1, .3, 1); }\n/* indeterminate: no number, a short segment sweeps across */\n.track.indeterminate .fill { width: 38%; animation: sweep 1.35s ease-in-out infinite; }\n@keyframes sweep { from { transform: translateX(-100%); } to { transform: translateX(264%); } }\n\n// JS\nfunction setProgress(p) {\n  track.style.setProperty("--p", p);\n  track.setAttribute("aria-valuenow", Math.round(p));\n}';

/* ---------- essentials 5 ---------- */
/* ---------- essentials, batch 5 ---------- */
var ESS5_UID = 0, ESS5_EASE = 'cubic-bezier(.16, 1, .3, 1)';
function ess5Anim(node, kf, o) { if (RM || !node.animate) return null; return node.animate(kf, o); }
function ess5Hl(s, q) {
  var k = q ? s.toLowerCase().indexOf(q.toLowerCase()) : -1;
  return k < 0 ? esc(s) : esc(s.slice(0, k)) + '<mark>' + esc(s.slice(k, k + q.length)) + '</mark>' + esc(s.slice(k + q.length));
}

demos['stepper'] = function (st, x) {
  var steps = ['Cart', 'Address', 'Payment', 'Review'], panes = ['Your cart', 'Shipping address', 'Payment', 'Review order'], fw = [[78, 52], [100, 64], [100, 46], [84, 60]], CK = 'M5 12.5l4.5 4.5L19 7.5';
  var h = '<div class="stpr"><ol class="stpr-row">';
  steps.forEach(function (s, i) {
    if (i) h += '<li class="stpr-line" aria-hidden="true"><i></i></li>';
    h += '<li class="stpr-s"><button type="button" class="stpr-dot" aria-label="Step ' + (i + 1) + ': ' + s + '"><span class="stpr-n">' + (i + 1) + '</span>' + mkIcon(CK) + '</button><span class="stpr-l">' + s + '</span></li>';
  });
  h += '</ol><div class="stpr-panes">';
  panes.forEach(function (p, i) { h += '<div class="stpr-p"><b>' + p + '</b><i style="width:' + fw[i][0] + '%"></i><i style="width:' + fw[i][1] + '%"></i></div>'; });
  h += '<div class="stpr-p stpr-fin"><span class="stpr-ok">' + mkIcon(CK) + '</span><b>Order placed</b></div></div>';
  h += '<div class="stpr-nav"><button type="button" class="stpr-back">Back</button><button type="button" class="stpr-next">Next</button></div></div>';
  st.innerHTML = h;
  var ss = [].slice.call(st.querySelectorAll('.stpr-s')), ls = [].slice.call(st.querySelectorAll('.stpr-line')), ps = [].slice.call(st.querySelectorAll('.stpr-p'));
  var back = $('.stpr-back', st), next = $('.stpr-next', st), cur = 1, LAST = steps.length;
  function render() {
    ss.forEach(function (s, i) {
      var b = s.firstChild;
      s.classList.toggle('done', i < cur); s.classList.toggle('cur', i === cur);
      b.tabIndex = i < cur ? 0 : -1;
      if (i === cur) b.setAttribute('aria-current', 'step'); else b.removeAttribute('aria-current');
    });
    ls.forEach(function (l, i) { l.classList.toggle('on', i < cur); });
    ps.forEach(function (p, i) { p.classList.toggle('on', i === cur); p.classList.toggle('prev', i < cur); p.setAttribute('aria-hidden', i !== cur); });
    back.setAttribute('aria-disabled', cur === 0);
    next.textContent = cur === LAST - 1 ? 'Finish' : cur === LAST ? 'Restart' : 'Next';
  }
  function go(n) { cur = clamp(n, 0, LAST); render(); }
  x.on(next, 'click', function () { go(cur === LAST ? 0 : cur + 1); });
  x.on(back, 'click', function () { if (cur > 0) go(cur - 1); });
  ss.forEach(function (s, i) { x.on(s.firstChild, 'click', function () { if (i < cur) go(i); }); });
  render();
};
CODE['stepper'] = [
  '/* HTML: <ol class="steps"><li class="step">1</li><li class="line"></li><li class="step">2</li><li class="line"></li><li class="step">3</li></ol> */',
  '.steps { display: flex; align-items: center; list-style: none; padding: 0; }',
  '.step { width: 30px; height: 30px; border-radius: 50%; border: 1.5px solid #3a3746;',
  '  display: grid; place-items: center; transition: background .35s, border-color .35s; }',
  '.step.done { background: #c8ff2e; border-color: #c8ff2e; color: #0d0c12; }',
  '.step.cur { border-color: #c8ff2e; box-shadow: 0 0 0 5px #c8ff2e22; }',
  '.line { flex: 1; height: 2px; background: #2c2a37; overflow: hidden; }',
  '.line::after { content: ""; display: block; height: 100%; background: #c8ff2e;',
  '  transform: scaleX(0); transform-origin: left; transition: transform .5s cubic-bezier(.16, 1, .3, 1); }',
  '.line.on::after { transform: scaleX(1); }',
  '',
  '// JS: steps before the current one are done, and the lines before it fill',
  'const steps = [...document.querySelectorAll(".step")], lines = [...document.querySelectorAll(".line")];',
  'let cur = 0;',
  'function go(n) {',
  '  cur = Math.max(0, Math.min(steps.length - 1, n));',
  '  steps.forEach((s, i) => { s.classList.toggle("done", i < cur); s.classList.toggle("cur", i === cur); });',
  '  lines.forEach((l, i) => l.classList.toggle("on", i < cur));',
  '}',
  'nextBtn.onclick = () => go(cur + 1);',
  'backBtn.onclick = () => go(cur - 1);',
  'go(0);'
].join('\n');

demos['pagination'] = function (st, x) {
  var N = 12, PER = 3, p = 4, SLOTS = 7, tm = 0, swaps = 0;
  var W = ['Aurora', 'Basalt', 'Cobalt', 'Dune', 'Ember', 'Fjord', 'Glacier', 'Harbor', 'Iris', 'Juniper', 'Kelp', 'Lumen', 'Moss', 'Nova', 'Onyx', 'Pine', 'Quartz', 'Reef', 'Sable', 'Tide', 'Umber', 'Vale', 'Willow', 'Yarrow', 'Zinc', 'Amber', 'Birch', 'Cedar', 'Delta', 'Echo', 'Flint', 'Grove', 'Heath', 'Indigo', 'Jade', 'Kite'];
  var rows = '', nums = '';
  for (var j = 0; j < PER; j++) rows += '<li class="pgn-r"><i class="pgn-av"></i><span class="pgn-t"></span><i class="pgn-b"></i><span class="pgn-k"></span></li>';
  for (j = 0; j < SLOTS; j++) nums += '<button type="button" class="pgn-n"></button>';
  st.innerHTML = '<div class="pgn"><ul class="pgn-list" aria-live="polite">' + rows + '</ul><nav class="pgn-bar" aria-label="Pages">' +
    '<button type="button" class="pgn-arw pgn-prev" aria-label="Previous page">' + mkIcon('M15 5l-7 7 7 7') + '</button><div class="pgn-nums"><i class="pgn-pill"></i>' + nums + '</div>' +
    '<button type="button" class="pgn-arw pgn-next" aria-label="Next page">' + mkIcon('M9 5l7 7-7 7') + '</button></nav></div>';
  var lis = [].slice.call(st.querySelectorAll('.pgn-r')), btns = [].slice.call(st.querySelectorAll('.pgn-n')), pill = $('.pgn-pill', st), bar = $('.pgn-bar', st), prev = $('.pgn-prev', st), next = $('.pgn-next', st);
  x.offs.push(function () { clearTimeout(tm); });
  function seq(c) {
    if (c <= 4) return [1, 2, 3, 4, 5, 0, N];
    if (c >= N - 3) return [1, 0, N - 4, N - 3, N - 2, N - 1, N];
    return [1, 0, c - 1, c, c + 1, 0, N];
  }
  function fill() {
    lis.forEach(function (li, j) {
      var k = (p - 1) * PER + j;
      li.children[0].style.background = 'hsl(' + (k * 47 % 360) + ' 75% 64%)';
      li.children[1].textContent = W[k % W.length];
      li.children[2].style.width = (18 + (k * 37 % 46)) + 'px';
      li.children[3].textContent = '#' + (k + 1);
    });
  }
  function render(dir, first) {
    var s = seq(p), ki = 0;
    btns.forEach(function (b, i) {
      var v = s[i], lab = v ? String(v) : '…';
      if (b.textContent !== lab) {
        b.textContent = lab;
        if (!first) ess5Anim(b, [{ opacity: 0, transform: 'translateY(' + (dir * 6) + 'px)' }, { opacity: 1, transform: 'none' }], { duration: 300, easing: ESS5_EASE });
      }
      b.classList.toggle('gap', !v); b.dataset.v = v;
      if (v) { b.tabIndex = 0; b.removeAttribute('aria-hidden'); b.setAttribute('aria-label', 'Page ' + v); } else { b.tabIndex = -1; b.setAttribute('aria-hidden', 'true'); b.removeAttribute('aria-label'); }
      if (v === p) { ki = i; b.setAttribute('aria-current', 'page'); } else b.removeAttribute('aria-current');
    });
    pill.style.setProperty('--k', ki);
    prev.setAttribute('aria-disabled', p === 1); next.setAttribute('aria-disabled', p === N);
    if (first || RM) { fill(); return; }
    var my = ++swaps;
    lis.forEach(function (li) { var cs = getComputedStyle(li), o0 = cs.opacity, t0 = cs.transform; li.getAnimations().forEach(function (a) { a.cancel(); }); li.animate([{ opacity: o0, transform: t0 }, { opacity: 0, transform: 'translateX(' + (-dir * 14) + 'px)' }], { duration: 140, easing: 'ease-in', fill: 'forwards' }); });
    clearTimeout(tm);
    tm = setTimeout(function () {
      if (my !== swaps) return;
      fill();
      lis.forEach(function (li, j) { li.getAnimations().forEach(function (a) { a.cancel(); }); li.animate([{ opacity: 0, transform: 'translateX(' + (dir * 14) + 'px)' }, { opacity: 1, transform: 'none' }], { duration: 380, delay: j * 45, easing: ESS5_EASE, fill: 'backwards' }); });
    }, 140);
  }
  function go(n) {
    n = clamp(n, 1, N); if (n === p) return;
    var dir = n > p ? 1 : -1, wasNum = btns.indexOf(document.activeElement) >= 0;
    p = n; render(dir);
    if (wasNum) { var a = btns.filter(function (b) { return +b.dataset.v === p; })[0]; if (a) a.focus({ preventScroll: true }); }
  }
  btns.forEach(function (b) { x.on(b, 'click', function () { if (+b.dataset.v) go(+b.dataset.v); }); });
  x.on(prev, 'click', function () { go(p - 1); });
  x.on(next, 'click', function () { go(p + 1); });
  x.on(bar, 'keydown', function (e) {
    var k = e.key, d = k === 'ArrowLeft' ? -1 : k === 'ArrowRight' ? 1 : 0;
    if (d) { e.preventDefault(); e.stopPropagation(); go(p + d); }
    else if (k === 'Home' || k === 'End') { e.preventDefault(); e.stopPropagation(); go(k === 'Home' ? 1 : N); }
  });
  render(0, true);
};
CODE['pagination'] = [
  '/* HTML: <ul class="items"></ul> <nav class="pager"></nav> */',
  '.pager button { min-width: 30px; height: 30px; border: 0; border-radius: 9px; background: none; }',
  '.pager button[aria-current="page"] { background: #9a7bff; color: #0d0c12; }',
  '',
  '// JS: always 7 slots, so the bar never changes width. First, last, the current',
  '// page and its neighbours stay; the rest collapse into "…".',
  'const total = 12, perPage = 3;',
  'let page = 1;',
  'function pages(p, n) {',
  '  if (p <= 4) return [1, 2, 3, 4, 5, "…", n];',
  '  if (p >= n - 3) return [1, "…", n - 4, n - 3, n - 2, n - 1, n];',
  '  return [1, "…", p - 1, p, p + 1, "…", n];',
  '}',
  'function render() {',
  '  pager.innerHTML = pages(page, total).map(v => v === "…" ? "<span>…</span>"',
  '    : "<button" + (v === page ? " aria-current=page" : "") + ">" + v + "</button>").join("");',
  '  showItems((page - 1) * perPage, perPage); // your own list rendering',
  '}',
  'pager.addEventListener("click", e => {',
  '  if (e.target.tagName === "BUTTON") { page = +e.target.textContent; render(); }',
  '});',
  'render();'
].join('\n');

demos['carousel'] = function (st, x) {
  var data = [['01', 'Explore', 'linear-gradient(140deg, #c8ff2e, #3de0ff)'], ['02', 'Create', 'linear-gradient(140deg, #ff4fa3, #9a7bff)'], ['03', 'Share', 'linear-gradient(140deg, #ffd23a, #ff7a3d)']], s = '', d = '';
  data.forEach(function (v, i) {
    s += '<div class="crsl-s" role="group" aria-roledescription="slide" aria-label="' + (i + 1) + ' of ' + data.length + '" style="background:' + v[2] + '"><i class="crsl-o"></i><b>' + v[0] + '</b><span>' + v[1] + '</span></div>';
    d += '<button type="button" aria-label="Go to slide ' + (i + 1) + '"><i></i></button>';
  });
  st.innerHTML = '<div class="crsl"><div class="crsl-vp" tabindex="0" role="region" aria-roledescription="carousel" aria-label="Slides"><div class="crsl-tr">' + s + '</div></div>' +
    '<button type="button" class="crsl-a crsl-prev" aria-label="Previous slide">' + mkIcon('M15 5l-7 7 7 7') + '</button>' +
    '<button type="button" class="crsl-a crsl-next" aria-label="Next slide">' + mkIcon('M9 5l7 7-7 7') + '</button><div class="crsl-dots">' + d + '</div></div>';
  var root = $('.crsl', st), vp = $('.crsl-vp', st), tr = $('.crsl-tr', st), sl = [].slice.call(tr.children), dots = [].slice.call(st.querySelectorAll('.crsl-dots button'));
  var prev = $('.crsl-prev', st), next = $('.crsl-next', st), n = sl.length, i = 0, dx = 0, drag = null;
  function paint() { tr.style.transform = 'translateX(calc((-100% - 12px) * ' + i + ' + ' + dx.toFixed(1) + 'px))'; }
  function go(k) {
    i = clamp(k, 0, n - 1); dx = 0; paint();
    dots.forEach(function (b, j) { b.setAttribute('aria-current', j === i); });
    sl.forEach(function (el, j) { el.setAttribute('aria-hidden', j !== i); });
    prev.setAttribute('aria-disabled', i === 0); next.setAttribute('aria-disabled', i === n - 1);
  }
  x.on(prev, 'click', function () { go(i - 1); });
  x.on(next, 'click', function () { go(i + 1); });
  dots.forEach(function (b, j) { x.on(b, 'click', function () { go(j); }); });
  x.on(vp, 'pointerdown', function (e) {
    if (e.button !== 0) return;
    drag = { x: e.clientX, lx: e.clientX, lt: e.timeStamp, v: 0 };
    try { vp.setPointerCapture(e.pointerId); } catch (err) { /* pointer already gone */ }
    vp.classList.add('drag');
  });
  x.on(vp, 'pointermove', function (e) {
    if (!drag) return;
    var raw = e.clientX - drag.x, dt = e.timeStamp - drag.lt;
    if (dt > 0) drag.v = drag.v * .4 + (e.clientX - drag.lx) / dt * .6;
    drag.lx = e.clientX; drag.lt = e.timeStamp;
    if ((i === 0 && raw > 0) || (i === n - 1 && raw < 0)) raw *= .32;   // rubber band past the ends
    dx = raw; paint();
  });
  function end(e, cancel) {
    if (!drag) return;
    var w = vp.clientWidth || 1, v = e.timeStamp - drag.lt > 120 ? 0 : drag.v, k = i;
    if (!cancel) { if (dx < -w * .18 || v < -.45) k = i + 1; else if (dx > w * .18 || v > .45) k = i - 1; }
    drag = null; vp.classList.remove('drag'); go(k);
  }
  x.on(vp, 'pointerup', function (e) { end(e, false); });
  x.on(vp, 'pointercancel', function (e) { end(e, true); });
  x.on(root, 'keydown', function (e) {
    if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') { e.preventDefault(); e.stopPropagation(); go(i + (e.key === 'ArrowRight' ? 1 : -1)); }
  });
  go(0);
};
CODE['carousel'] = [
  '/* HTML: <div class="viewport"><div class="track"><div class="slide">1</div><div class="slide">2</div><div class="slide">3</div></div></div> */',
  '.viewport { overflow: hidden; touch-action: pan-y; } /* vertical page scroll still works */',
  '.track { display: flex; gap: 12px; transition: transform .55s cubic-bezier(.16, 1, .3, 1); }',
  '.track.drag { transition: none; } /* follow the finger 1:1 while dragging */',
  '.slide { flex: 0 0 100%; }',
  '',
  '// JS: one index; drag moves the track, release snaps to the nearest slide',
  'let i = 0, x0 = 0, dx = 0, down = false;',
  'function show() {',
  '  track.style.transform = "translateX(calc((-100% - 12px) * " + i + " + " + dx + "px))";',
  '  dots.forEach((d, k) => d.setAttribute("aria-current", k === i));',
  '}',
  'function go(n) { i = Math.max(0, Math.min(slides.length - 1, n)); dx = 0; show(); }',
  'vp.addEventListener("pointerdown", e => { down = true; x0 = e.clientX; track.classList.add("drag"); vp.setPointerCapture(e.pointerId); });',
  'vp.addEventListener("pointermove", e => { if (down) { dx = e.clientX - x0; show(); } });',
  'vp.addEventListener("pointerup", () => {',
  '  down = false; track.classList.remove("drag");',
  '  const w = vp.clientWidth;',
  '  go(dx < -w * 0.2 ? i + 1 : dx > w * 0.2 ? i - 1 : i);',
  '});',
  'prev.onclick = () => go(i - 1); next.onclick = () => go(i + 1);',
  'dots.forEach((d, k) => d.onclick = () => go(k));'
].join('\n');

demos['command-palette'] = function (st, x) {
  var uid = ++ESS5_UID, mac = /Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent || ''), modk = mac ? '⌘' : 'Ctrl';
  var CK = 'M5 12.5l4.5 4.5L19 7.5';
  var CM = [
    ['New file', 'M14 3H6v18h12V7zM14 3v4h4', 'N'],
    ['Toggle theme', 'M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z', 'T'],
    ['Go to inbox', 'M3 13l3-8h12l3 8v6H3zM3 13h5l1.5 3h5l1.5-3h5', 'G I'],
    ['Open settings', 'M12 9a3 3 0 1 0 0 6a3 3 0 1 0 0-6zM12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9L7 7M17 17l2.1 2.1M4.9 19.1L7 17M17 7l2.1-2.1', ','],
    ['Invite people', 'M9 11a4 4 0 1 0 0-8a4 4 0 0 0 0 8zM2 21c0-4 3-6 7-6s7 2 7 6M19 8v6M16 11h6', ''],
    ['Copy link', 'M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1', 'L'],
    ['Log out', 'M15 4h4v16h-4M10 8l-4 4 4 4M6 12h10', '']
  ];
  st.innerHTML = '<div class="cmdk open"><div class="cmdk-app"><div class="cmdk-top"><i class="cmdk-logo"></i>' +
    '<button type="button" class="cmdk-trig" aria-haspopup="dialog" aria-label="Search commands (' + modk + ' K)">' + mkIcon('M11 4a7 7 0 1 0 0 14a7 7 0 1 0 0-14zM20 20l-4-4') + '<span>Search</span><kbd>' + modk + ' K</kbd></button></div>' +
    '<div class="cmdk-body" aria-hidden="true"><i></i><i></i><i></i></div><div class="cmdk-toast" role="status"></div></div>' +
    '<div class="cmdk-layer"><div class="cmdk-scrim"></div><div class="cmdk-pan" role="dialog" aria-label="Command palette">' +
    '<div class="cmdk-in">' + mkIcon('M11 4a7 7 0 1 0 0 14a7 7 0 1 0 0-14zM20 20l-4-4') + '<input type="text" role="combobox" aria-expanded="true" aria-controls="cmdk' + uid + '" aria-label="Command" placeholder="Type a command" autocomplete="off" spellcheck="false"><kbd>esc</kbd></div>' +
    '<div class="cmdk-l" role="listbox" id="cmdk' + uid + '"></div></div></div></div>';
  var cm = $('.cmdk', st), trig = $('.cmdk-trig', st), inp = $('.cmdk-in input', st), list = $('.cmdk-l', st), pan = $('.cmdk-pan', st), toast = $('.cmdk-toast', st), scrim = $('.cmdk-scrim', st);
  var open = true, armed = false, sel = 0, shown = [], tm = 0;   // armed: opened by the user, so focus is trapped inside
  x.offs.push(function () { clearTimeout(tm); });
  function fade() { list.classList.toggle('end', list.scrollTop + list.clientHeight >= list.scrollHeight - 2); }
  function setSel(j, keep) {
    var rows = list.querySelectorAll('.cmdk-r');
    if (!rows.length) { inp.removeAttribute('aria-activedescendant'); return; }
    sel = (j + rows.length) % rows.length;
    for (var k = 0; k < rows.length; k++) { rows[k].classList.toggle('sel', k === sel); rows[k].setAttribute('aria-selected', k === sel); }
    inp.setAttribute('aria-activedescendant', rows[sel].id);
    if (keep) return;
    var r = rows[sel], top = r.offsetTop - 6, bot = r.offsetTop + r.offsetHeight + 6 - list.clientHeight;
    if (list.scrollTop > top) list.scrollTop = top; else if (list.scrollTop < bot) list.scrollTop = bot;
  }
  function render() {
    var q = inp.value.trim();
    shown = CM.filter(function (c) { return c[0].toLowerCase().indexOf(q.toLowerCase()) >= 0; });
    list.innerHTML = shown.length ? shown.map(function (c, j) {
      return '<div class="cmdk-r" role="option" id="cmdk' + uid + '-' + j + '" data-j="' + j + '">' + mkIcon(c[1]) + '<span>' + ess5Hl(c[0], q) + '</span>' + (c[2] ? '<kbd>' + c[2] + '</kbd>' : '') + '</div>';
    }).join('') : '<div class="cmdk-none">No results</div>';
    list.scrollTop = 0; setSel(0); fade();
  }
  function show() {
    if (open) return;
    open = true; armed = true; inp.value = ''; render();
    cm.classList.add('open');
    inp.focus({ preventScroll: true });
    if (document.activeElement !== inp) requestAnimationFrame(function () { if (open) inp.focus({ preventScroll: true }); });   // some engines need one frame after visibility flips
  }
  function hide() {
    if (!open) return;
    open = false; armed = false;
    if (pan.contains(document.activeElement)) trig.focus({ preventScroll: true });
    cm.classList.remove('open');
  }
  function run(j) {
    var c = shown[j]; if (!c) return;
    hide();
    if (c[0] === 'Toggle theme') cm.classList.toggle('light');
    toast.innerHTML = mkIcon(CK) + '<span>' + esc(c[0]) + '</span>';
    toast.classList.add('on'); clearTimeout(tm);
    tm = setTimeout(function () { toast.classList.remove('on'); }, 1600);
  }
  x.on(trig, 'click', show);
  x.on(scrim, 'click', hide);
  x.on(inp, 'input', render);
  x.on(list, 'scroll', fade);
  if (window.ResizeObserver) { var ro = new ResizeObserver(fade); ro.observe(list); x.offs.push(function () { ro.disconnect(); }); }   // the list has no size yet when the tile mounts, and density changes it
  x.on($('.cmdk-in', st), 'pointerdown', function (e) { if (e.target !== inp) { e.preventDefault(); if (open) inp.focus({ preventScroll: true }); } });   // the icon and the esc chip never take focus away
  x.on($('.cmdk-in kbd', st), 'click', hide);
  x.on(list, 'pointerdown', function (e) { e.preventDefault(); });     // keep focus in the input
  x.on(list, 'pointermove', function (e) { var r = e.target.closest('.cmdk-r'); if (r && +r.dataset.j !== sel) setSel(+r.dataset.j, true); });
  x.on(list, 'click', function (e) { var r = e.target.closest('.cmdk-r'); if (r) run(+r.dataset.j); });
  x.on(pan, 'focusout', function (e) { if (armed && e.relatedTarget && !pan.contains(e.relatedTarget)) hide(); });
  x.on(cm, 'keydown', function (e) {
    var k = e.key, isK = k === 'k' || k === 'K', inInput = e.target === inp;
    if (!open) {
      if (isK && !e.altKey) { e.preventDefault(); e.stopPropagation(); show(); }
      return;
    }
    if (isK && !inInput && !e.altKey && !e.ctrlKey && !e.metaKey) { e.preventDefault(); e.stopPropagation(); armed = true; inp.focus({ preventScroll: true }); return; }   // already open: K jumps into it
    if (armed) e.stopPropagation();   // while the user has it open, keys belong to the palette
    if (k === 'Escape' || (isK && (e.ctrlKey || e.metaKey))) { e.preventDefault(); e.stopPropagation(); hide(); }
    else if (k === 'ArrowDown' || k === 'ArrowUp') { e.preventDefault(); e.stopPropagation(); if (!inInput) inp.focus({ preventScroll: true }); setSel(sel + (k === 'ArrowDown' ? 1 : -1)); }
    else if (k === 'Enter' && inInput) { e.preventDefault(); e.stopPropagation(); run(sel); }
    else if (k === 'Tab' && inInput && armed) e.preventDefault();
  });
  render();
};
CODE['command-palette'] = [
  '/* HTML: <div class="palette"><input placeholder="Type a command"><ul class="results"></ul></div> */',
  '.palette { position: fixed; top: 15vh; left: 50%; translate: -50% 0; width: min(560px, 90vw);',
  '  opacity: 0; transform: scale(.96); visibility: hidden;',
  '  transition: opacity .16s, transform .2s, visibility 0s .2s; }',
  '.palette.open { opacity: 1; transform: none; visibility: visible;',
  '  transition: opacity .22s, transform .38s cubic-bezier(.16, 1, .3, 1); }',
  '.results li.sel { background: #9a7bff29; }',
  '',
  '// JS: Ctrl/Cmd+K opens it, typing filters, arrows move, Enter runs, Esc closes',
  'let sel = 0, shown = [];',
  'document.addEventListener("keydown", e => {',
  '  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") { e.preventDefault(); show(); }',
  '});',
  'function show() { pal.classList.add("open"); input.value = ""; render(); input.focus(); }',
  'function hide() { pal.classList.remove("open"); }',
  'function render() {',
  '  const q = input.value.toLowerCase();',
  '  shown = commands.filter(c => c.name.toLowerCase().includes(q)); sel = 0;',
  '  results.innerHTML = shown.map((c, i) => "<li" + (i === sel ? " class=sel" : "") + ">" + c.name + "</li>").join("");',
  '}',
  'input.addEventListener("input", render);',
  'input.addEventListener("keydown", e => {',
  '  if ((e.key === "ArrowDown" || e.key === "ArrowUp") && shown.length) {',
  '    e.preventDefault();',
  '    sel = (sel + (e.key === "ArrowDown" ? 1 : shown.length - 1)) % shown.length;',
  '    [...results.children].forEach((li, i) => li.classList.toggle("sel", i === sel));',
  '  }',
  '  if (e.key === "Enter" && shown[sel]) { shown[sel].run(); hide(); }',
  '  if (e.key === "Escape") hide();',
  '});'
].join('\n');

demos['autocomplete'] = function (st, x) {
  var uid = ++ESS5_UID;
  var F = [['Apple', '#ff5a5f'], ['Apricot', '#ffa45c'], ['Avocado', '#8bc34a'], ['Banana', '#ffd23a'], ['Blackberry', '#7a5cff'], ['Blueberry', '#5b8cff'], ['Cherry', '#ff3d6e'], ['Coconut', '#c9a27e'], ['Grape', '#9a7bff'], ['Grapefruit', '#ff8a6b'], ['Kiwi', '#9ccc3d'], ['Lemon', '#ffe14d'], ['Lime', '#c8ff2e'], ['Mango', '#ffb02e'], ['Melon', '#b8f28a'], ['Orange', '#ff7a3d'], ['Papaya', '#ff9f5a'], ['Peach', '#ffb38a'], ['Pear', '#d4e157'], ['Pineapple', '#ffd54f'], ['Plum', '#b05cff'], ['Raspberry', '#ff4f8a'], ['Strawberry', '#ff3b5c'], ['Watermelon', '#ff5f7a']];
  st.innerHTML = '<div class="acmp"><div class="acmp-bg" aria-hidden="true"><i></i><i></i><i></i><i></i></div><div class="acmp-f"><div class="acmp-box">' + mkIcon('M11 4a7 7 0 1 0 0 14a7 7 0 1 0 0-14zM20 20l-4-4') +
    '<input type="text" role="combobox" aria-autocomplete="list" aria-expanded="false" aria-controls="acmp' + uid + '" aria-label="Fruit" placeholder="Search fruit" autocomplete="off" spellcheck="false" value="ap">' +
    '<span class="acmp-ok" aria-hidden="true">' + mkIcon('M5 12.5l4.5 4.5L19 7.5') + '</span></div><div class="acmp-dd" role="listbox" id="acmp' + uid + '"></div></div></div>';
  var ac = $('.acmp', st), f = $('.acmp-f', st), inp = $('input', st), dd = $('.acmp-dd', st), hits = [], act = -1;
  function cap() { return Math.min(hits.length, parseInt(getComputedStyle(ac).getPropertyValue('--acmp-max'), 10) || 5); }
  function isOpen() { return ac.classList.contains('open'); }
  function setOpen(b) { ac.classList.toggle('open', b); inp.setAttribute('aria-expanded', b); if (!b) inp.removeAttribute('aria-activedescendant'); }
  function setAct(j) {
    var rows = dd.querySelectorAll('.acmp-r'); act = j;
    for (var k = 0; k < rows.length; k++) { rows[k].classList.toggle('act', k === j); rows[k].setAttribute('aria-selected', k === j); }
    if (j >= 0 && rows[j]) inp.setAttribute('aria-activedescendant', rows[j].id); else inp.removeAttribute('aria-activedescendant');
  }
  function render() {
    var q = inp.value.trim(), a = [], b = [];
    if (!q) { hits = []; setOpen(false); return; }
    F.forEach(function (fr) { var k = fr[0].toLowerCase().indexOf(q.toLowerCase()); if (k === 0) a.push(fr); else if (k > 0) b.push(fr); });
    hits = a.concat(b).slice(0, 5);
    dd.innerHTML = hits.length ? hits.map(function (h, j) {
      return '<div class="acmp-r" role="option" id="acmp' + uid + '-' + j + '" data-j="' + j + '"><i style="background:' + h[1] + '"></i><span>' + ess5Hl(h[0], q) + '</span></div>';
    }).join('') : '<div class="acmp-none">No matches</div>';
    dd.style.setProperty('--n', Math.max(1, hits.length));
    setAct(hits.length ? 0 : -1); setOpen(true);
  }
  function pick(j) { if (!hits[j]) return; inp.value = hits[j][0]; setOpen(false); ac.classList.add('ok'); }
  x.on(inp, 'input', function () { ac.classList.remove('ok'); render(); });
  x.on(inp, 'focus', function () { if (!ac.classList.contains('ok')) render(); });
  x.on(inp, 'blur', function () { setOpen(false); });
  x.on(inp, 'keydown', function (e) {
    var k = e.key;
    if (k === 'ArrowDown' || k === 'ArrowUp') {
      e.preventDefault(); e.stopPropagation();
      if (!isOpen()) { ac.classList.remove('ok'); render(); return; }
      var n = cap(); if (n) setAct((act + (k === 'ArrowDown' ? 1 : n - 1)) % n);
    } else if (k === 'Enter') {
      e.stopPropagation(); if (isOpen() && act >= 0) { e.preventDefault(); pick(act); }
    } else if (k === 'Escape') {
      e.preventDefault(); e.stopPropagation();
      if (isOpen()) setOpen(false); else { inp.value = ''; ac.classList.remove('ok'); }
    }
  });
  x.on(dd, 'pointerdown', function (e) { e.preventDefault(); });      // keep focus in the field
  x.on(dd, 'pointermove', function (e) { var r = e.target.closest('.acmp-r'); if (r && +r.dataset.j !== act) setAct(+r.dataset.j); });
  x.on(dd, 'click', function (e) { var r = e.target.closest('.acmp-r'); if (r) { pick(+r.dataset.j); inp.focus({ preventScroll: true }); } });
  x.on(ac, 'pointerdown', function (e) { if (!f.contains(e.target)) setOpen(false); });
  render();
};
CODE['autocomplete'] = [
  '/* HTML: <div class="ac"><input role="combobox" aria-expanded="false"><ul class="ac-list" role="listbox"></ul></div> */',
  '.ac { position: relative; }',
  '.ac-list { position: absolute; top: calc(100% + 6px); left: 0; right: 0; /* floats over the page */',
  '  opacity: 0; transform: translateY(-6px); visibility: hidden;',
  '  transition: opacity .15s, transform .2s, visibility 0s .2s; }',
  '.ac.open .ac-list { opacity: 1; transform: none; visibility: visible;',
  '  transition: opacity .2s, transform .3s cubic-bezier(.16, 1, .3, 1); }',
  '.ac-list li.act { background: #ffffff13; }',
  '.ac-list mark { background: none; color: #ff4fa3; font-weight: 700; }',
  '',
  '// JS: filter on every keystroke, bold the typed part, arrows move, Enter picks',
  'let act = 0, hits = [];',
  'input.addEventListener("input", () => {',
  '  const q = input.value.trim().toLowerCase();',
  '  hits = q ? fruits.filter(f => f.toLowerCase().includes(q)).slice(0, 5) : [];',
  '  list.innerHTML = hits.map((f, i) => {',
  '    const k = f.toLowerCase().indexOf(q);',
  '    return "<li" + (i === 0 ? " class=act" : "") + ">" + f.slice(0, k) +',
  '      "<mark>" + f.slice(k, k + q.length) + "</mark>" + f.slice(k + q.length) + "</li>";',
  '  }).join("");',
  '  act = 0; box.classList.toggle("open", hits.length > 0);',
  '});',
  'input.addEventListener("keydown", e => {',
  '  if (!hits.length) return;',
  '  if (e.key === "ArrowDown" || e.key === "ArrowUp") {',
  '    e.preventDefault();',
  '    act = (act + (e.key === "ArrowDown" ? 1 : hits.length - 1)) % hits.length;',
  '    [...list.children].forEach((li, i) => li.classList.toggle("act", i === act));',
  '  }',
  '  if (e.key === "Enter") { input.value = hits[act]; hits = []; box.classList.remove("open"); }',
  '  if (e.key === "Escape") box.classList.remove("open");',
  '});'
].join('\n');

demos['empty-state'] = function (st, x) {
  var pool = [['Design review', '#9a7bff'], ['Pay invoice', '#ffd23a'], ['Weekly sync', '#3de0ff'], ['Book flights', '#ff4fa3'], ['Ship update', '#c8ff2e']], nx = 0, MAX = 3, tms = [];
  var PLUS = 'M12 5v14M5 12h14', XX = 'M6 6l12 12M18 6L6 18';
  var art = '<svg viewBox="0 0 64 64" aria-hidden="true"><circle class="emst-halo" cx="32" cy="35" r="25"/>' +
    '<path class="emst-tray" d="M12 36l7-16h26l7 16v10a4 4 0 0 1-4 4H16a4 4 0 0 1-4-4z"/><path class="emst-tray" d="M12 36h12l3 5h10l3-5h12"/>' +
    '<path class="emst-sp" d="M51 6v7M47.5 9.5h7"/><path class="emst-sp s2" d="M12 9v5M9.5 11.5h5"/><circle class="emst-dot" cx="57" cy="23" r="1.7"/></svg>';
  st.innerHTML = '<div class="emst"><div class="emst-card"><div class="emst-h"><b>Inbox</b><span class="emst-c num"></span>' +
    '<button type="button" class="emst-add" aria-label="Add item">' + mkIcon(PLUS) + '</button><button type="button" class="emst-clr">Clear</button></div>' +
    '<div class="emst-b"><ul class="emst-l"></ul><div class="emst-e" aria-hidden="true"><div class="emst-art" style="--d:0">' + art + '</div>' +
    '<b style="--d:1">Nothing here yet</b><span style="--d:2">Add your first item</span>' +
    '<button type="button" class="emst-btn" style="--d:3" tabindex="-1">' + mkIcon(PLUS) + 'Add item</button></div></div></div></div>';
  var card = $('.emst-card', st), list = $('.emst-l', st), cnt = $('.emst-c', st), add = $('.emst-add', st), clr = $('.emst-clr', st), emp = $('.emst-e', st), ebtn = $('.emst-btn', st);
  x.offs.push(function () { tms.forEach(clearTimeout); });
  function live() { return [].slice.call(list.children).filter(function (li) { return !li.classList.contains('gone'); }); }
  function row(p) {
    var li = document.createElement('li'); li.className = 'emst-r';
    li.innerHTML = '<div class="emst-ri"><i style="background:' + p[1] + '"></i><span>' + esc(p[0]) + '</span><button type="button" class="emst-x" aria-label="Remove ' + esc(p[0]) + '">' + mkIcon(XX) + '</button></div>';
    return li;
  }
  function sync() { var n = live().length; cnt.textContent = n; clr.setAttribute('aria-disabled', n === 0); add.setAttribute('aria-disabled', n >= MAX); }
  function setEmpty(b) {
    card.classList.toggle('is-empty', b); emp.setAttribute('aria-hidden', !b); ebtn.tabIndex = b ? 0 : -1;
    if (b && document.activeElement === clr) ebtn.focus({ preventScroll: true });   // keyboard users land on the new button
  }
  function remove(li, delay) {
    li.classList.add('gone');
    var h = li.offsetHeight;
    var a = ess5Anim(li, [{ opacity: 1, transform: 'none', height: h + 'px' }, { opacity: 0, transform: 'translateX(28px)', height: h + 'px', offset: .45 }, { opacity: 0, transform: 'translateX(28px)', height: '0px' }], { duration: 520, delay: delay, easing: 'cubic-bezier(.4, 0, .2, 1)', fill: 'forwards' });
    function done() { if (li.parentNode) li.parentNode.removeChild(li); }
    if (a) a.onfinish = done; else done();
  }
  function afterRemove(wait) {
    sync();
    if (live().length) return;
    if (RM) setEmpty(true); else tms.push(setTimeout(function () { if (!live().length) setEmpty(true); }, wait));
  }
  function addOne() {
    if (live().length >= MAX) return;
    var wasEmpty = card.classList.contains('is-empty'), fromBtn = document.activeElement === ebtn;
    var li = row(pool[nx++ % pool.length]);
    list.insertBefore(li, list.firstChild);
    var h = li.offsetHeight;
    if (wasEmpty) setEmpty(false);
    ess5Anim(li, [{ opacity: 0, transform: 'translateY(-8px)', height: '0px' }, { opacity: 1, transform: 'none', height: h + 'px' }], { duration: 460, delay: wasEmpty ? 140 : 0, easing: ESS5_EASE, fill: 'backwards' });
    sync();
    if (fromBtn) add.focus({ preventScroll: true });
  }
  x.on(clr, 'click', function () {
    var ls = live(); if (!ls.length) return;
    ls.forEach(function (li, j) { remove(li, j * 70); });
    afterRemove(300 + (ls.length - 1) * 70);
  });
  x.on(add, 'click', addOne);
  x.on(ebtn, 'click', addOne);
  x.on(list, 'click', function (e) {
    var b = e.target.closest('.emst-x'); if (!b) return;
    var li = b.closest('.emst-r'); if (li.classList.contains('gone')) return;
    var ls = live(), j = ls.indexOf(li), nb = ls[j + 1] || ls[j - 1];
    if (document.activeElement === b) { if (nb) $('.emst-x', nb).focus({ preventScroll: true }); else clr.focus({ preventScroll: true }); }
    remove(li, 0); afterRemove(320);
  });
  sync(); setEmpty(true);
};
CODE['empty-state'] = [
  '/* HTML:',
  '<div class="body">',
  '  <ul class="list"></ul>',
  '  <div class="empty-state"><svg>...</svg><b>Nothing here yet</b><button class="add">Add item</button></div>',
  '</div> */',
  '.body { position: relative; } /* list and empty state share the same space */',
  '.empty-state { position: absolute; inset: 0; display: grid; place-content: center; justify-items: center;',
  '  opacity: 0; transform: translateY(8px); visibility: hidden;',
  '  transition: opacity .2s, transform .3s, visibility 0s .3s; }',
  '.body.is-empty .empty-state { opacity: 1; transform: none; visibility: visible;',
  '  transition: opacity .35s, transform .5s cubic-bezier(.16, 1, .3, 1); }',
  '',
  '// JS: show the empty state whenever the list has no items',
  'function sync() { body.classList.toggle("is-empty", list.children.length === 0); }',
  'clearBtn.onclick = () => { list.innerHTML = ""; sync(); };',
  'addBtn.onclick = () => { list.insertAdjacentHTML("afterbegin", "<li>New item</li>"); sync(); };',
  'sync();'
].join('\n');

/* ---------- essentials 6 ---------- */
/* ---------- essentials batch 6 ---------- */
demos['hero-section'] = function (st, x) {
  st.innerHTML = '<div class="herosec"><div class="herosec-pg">' +
    '<div class="herosec-nav herosec-a herosec-dn" data-l="Nav bar" tabindex="0"><i></i><span></span><span></span><span></span></div>' +
    '<div class="herosec-main herosec-a herosec-r" data-l="Hero section">' +
      '<h4 class="herosec-h herosec-a" data-l="Headline" tabindex="0">Build it <em>once.</em></h4>' +
      '<p class="herosec-s herosec-a" data-l="Subtext" tabindex="0">What it does, in one line.</p>' +
      '<div class="herosec-bt"><button class="herosec-cta herosec-a herosec-dn" data-l="Call to action">Get started</button><button class="herosec-sec">Learn more</button></div>' +
    '</div>' +
    '<div class="herosec-fold herosec-a herosec-r" data-l="The fold" tabindex="0"></div>' +
    '<div class="herosec-below"><i></i><i></i><i></i></div></div></div>';
  var pg = $('.herosec-pg', st), main = $('.herosec-main', st);
  var parts = [main, $('.herosec-h', st), $('.herosec-s', st), $('.herosec-cta', st), $('.herosec-nav', st), $('.herosec-fold', st)];
  var hover = false, hold = 0, idx = 0;
  function show(p) { parts.forEach(function (q) { q.classList.toggle('is-on', q === p); }); }
  show(main);
  x.on(pg, 'pointerenter', function (e) { if (e.pointerType === 'mouse') { hover = true; show(null); } });
  x.on(pg, 'pointerleave', function (e) { if (e.pointerType === 'mouse') { hover = false; hold = Date.now() + 900; } });
  x.on(pg, 'pointerdown', function (e) { // touch and pen have no hover, so a tap shows that part's label
    if (e.pointerType === 'mouse') return;
    var p = e.target.closest('.herosec-a'); hold = Date.now() + 4500; show(p || main);
  });
  x.on(pg, 'focusin', function (e) { if (e.target.matches(':focus-visible')) show(null); }); // a tap also focuses, so only keyboard focus clears the tap label
  x.timer(function () {
    if (hover || Date.now() < hold || pg.querySelector(':focus-visible')) return;
    if (RM) { show(main); return; }
    idx = (idx + 1) % parts.length; show(parts[idx]);
  }, 1500);
};
CODE['hero-section'] = [
  '<section class="hero">',
  '  <h1>Build it <em>once.</em></h1>',
  '  <p>What it does, in one line.</p>',
  '  <a class="btn primary" href="/start">Get started</a>',
  '  <a class="btn" href="/docs">Learn more</a>',
  '</section>',
  '',
  '.hero { min-height: 70vh; display: grid; place-content: center; justify-items: center;',
  '  gap: 16px; padding: 64px 24px; text-align: center; }',
  '.hero h1 { margin: 0; font-size: clamp(40px, 7vw, 88px); line-height: 1; letter-spacing: -.04em; }',
  '.hero p { margin: 0; max-width: 40ch; color: #a29fb2; }',
  '/* "above the fold" = what shows before any scroll. Keep the main button there. */'
].join('\n');

demos['call-to-action'] = function (st, x) {
  st.innerHTML = '<div class="ctabtn"><div class="ctabtn-row">' +
    '<div class="ctabtn-col"><button class="ctabtn-b ctabtn-p">Get started<span class="ctabtn-ic"><svg class="ctabtn-ar" viewBox="0 0 24 24"><path d="M5 12h13M13 6l6 6-6 6"/></svg><svg class="ctabtn-ok" viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7"/></svg></span></button><span class="ctabtn-cap">Primary</span></div>' +
    '<div class="ctabtn-col"><button class="ctabtn-b ctabtn-s">Learn more</button><span class="ctabtn-cap">Secondary</span></div>' +
    '</div><div class="ctabtn-st" aria-hidden="true"><span data-k="hover">Hover</span><span data-k="press">Pressed</span><span data-k="focus">Focus</span></div></div>';
  var bs = [].slice.call(st.querySelectorAll('.ctabtn-b')), chips = [].slice.call(st.querySelectorAll('.ctabtn-st span'));
  var S = bs.map(function () { return { hover: false, press: false, focus: false }; }), done = 0;
  function upd() {
    chips.forEach(function (c) { var k = c.getAttribute('data-k'); c.classList.toggle('is-on', S.some(function (s) { return s[k]; })); });
    bs.forEach(function (b, i) { b.classList.toggle('is-press', S[i].press); });
  }
  bs.forEach(function (b, i) {
    var s = S[i];
    x.on(b, 'pointerenter', function (e) { if (e.pointerType !== 'touch') { s.hover = true; upd(); } });
    x.on(b, 'pointerleave', function () { s.hover = false; s.press = false; upd(); });
    x.on(b, 'pointerdown', function (e) { if (e.button === 0) { s.press = true; upd(); } });
    x.on(b, 'pointerup', function () { s.press = false; upd(); });
    x.on(b, 'pointercancel', function () { s.press = false; upd(); });
    x.on(b, 'keydown', function (e) { if ((e.key === 'Enter' || e.key === ' ') && !e.repeat) { s.press = true; upd(); } });
    x.on(b, 'keyup', function (e) { if (e.key === 'Enter' || e.key === ' ') { s.press = false; upd(); } });
    x.on(b, 'focus', function () { s.focus = b.matches(':focus-visible'); upd(); });
    x.on(b, 'blur', function () { s.focus = false; s.press = false; upd(); });
  });
  x.on(bs[0], 'click', function () {
    bs[0].classList.add('is-done'); clearTimeout(done);
    done = setTimeout(function () { bs[0].classList.remove('is-done'); }, 1500);
  });
  x.offs.push(function () { clearTimeout(done); });
};
CODE['call-to-action'] = [
  '.btn { border: 0; border-radius: 999px; padding: 12px 20px; font-weight: 700;',
  '  transition: transform .2s, box-shadow .2s, background-color .2s; }',
  '.btn.primary { background: #c8ff2e; color: #0d0c12; box-shadow: 0 10px 26px -10px #c8ff2e99; }',
  '.btn.secondary { background: none; color: #f3f1ec; box-shadow: inset 0 0 0 1px #3a3746; }',
  '',
  '.btn:hover { transform: translateY(-2px); }                 /* hover */',
  '.btn:active { transform: translateY(1px) scale(.96); }      /* pressed */',
  '.btn:focus-visible { outline: 2px solid #f3f1ec; outline-offset: 3px; } /* keyboard focus */',
  '',
  '/* one primary button per view; every other action is secondary */'
].join('\n');

demos['focus-ring'] = function (st, x) {
  st.innerHTML = '<div class="focring"><button class="focring-key" tabindex="-1" aria-hidden="true">Tab<svg viewBox="0 0 24 24"><path d="M4 12h13M12 7l5 5-5 5M20 6v12"/></svg></button>' +
    '<div class="focring-box"><div class="focring-row"><button class="focring-i">Copy</button><button class="focring-i">Share</button><button class="focring-i">Save</button></div>' +
    '<input class="focring-i" type="email" placeholder="Email" aria-label="Email"></div></div>';
  var root = $('.focring', st), key = $('.focring-key', st), items = [].slice.call(st.querySelectorAll('.focring-i'));
  var sim = -1, hover = false, hold = 0, downT = 0;
  function setSim(i) { sim = i; items.forEach(function (it, j) { it.classList.toggle('is-ring', j === i); }); }
  function press() { key.classList.add('is-down'); clearTimeout(downT); downT = setTimeout(function () { key.classList.remove('is-down'); }, 160); }
  x.offs.push(function () { clearTimeout(downT); });
  // the on-screen Tab key, for mouse and touch: it moves a stand-in ring, just like pressing Tab would
  x.on(key, 'mousedown', function (e) { e.preventDefault(); });
  x.on(key, 'click', function () {
    hold = Date.now() + 4000;
    var a = items.indexOf(document.activeElement);
    if (a >= 0) { document.activeElement.blur(); sim = a; }
    setSim((sim + 1) % items.length); press();
  });
  items.forEach(function (it) {
    x.on(it, 'pointerdown', function () { hold = Date.now() + 4000; setSim(-1); }); // mouse click: no ring on buttons
    x.on(it, 'focus', function () { hold = Date.now() + 4000; if (it.matches(':focus-visible')) { setSim(-1); if (it.tagName === 'BUTTON') press(); } });
  });
  x.on(root, 'pointerenter', function (e) { if (e.pointerType === 'mouse') hover = true; });
  x.on(root, 'pointerleave', function (e) { if (e.pointerType === 'mouse') { hover = false; hold = Date.now() + 1500; } });
  x.timer(function () {
    if (hover || Date.now() < hold || root.contains(document.activeElement)) return;
    if (RM) { if (sim < 0) setSim(0); return; }
    setSim((sim + 1) % items.length); press();
  }, 1300);
};
CODE['focus-ring'] = [
  '/* style the ring, never just remove it */',
  'button, input { outline: 2px solid transparent; outline-offset: 8px;',
  '  transition: outline-color .2s, outline-offset .35s cubic-bezier(.16, 1, .3, 1); }',
  ':focus-visible { outline-color: #c8ff2e; outline-offset: 3px; }',
  '',
  '/* :focus-visible matches after Tab, but not after a mouse click on a button.',
  '   Text inputs match on click too, because you type there next. */',
  '',
  '/* bad: *:focus { outline: none; } with nothing in its place */'
].join('\n');

demos['ripple'] = function (st, x) {
  st.innerHTML = '<div class="ripple"><button class="ripple-x ripple-b"><span class="ripple-l">Press me</span></button>' +
    '<button class="ripple-x ripple-r" aria-pressed="false" aria-label="Like"><svg viewBox="0 0 24 24"><path d="M12 20s-7-4.5-7-10a4 4 0 0 1 7-2 4 4 0 0 1 7 2c0 5.5-7 10-7 10z"/></svg></button></div>';
  var root = $('.ripple', st), big = $('.ripple-b', st), heart = $('.ripple-r', st), hover = false, hold = 0;
  function spawn(btn, cx, cy) { // cx, cy in client px; null = from the centre (keyboard, icon button)
    var W = btn.offsetWidth, H = btn.offsetHeight, r = btn.getBoundingClientRect(), k = r.width / (W || 1);
    var centre = cx == null || btn === heart;
    var px = centre ? W / 2 : (cx - r.left) / k, py = centre ? H / 2 : (cy - r.top) / k;
    var R = Math.hypot(Math.max(px, W - px), Math.max(py, H - py)); // reach the farthest corner
    var s = document.createElement('span'); s.className = 'ripple-w';
    s.style.cssText = 'left:' + (px - R) + 'px;top:' + (py - R) + 'px;width:' + 2 * R + 'px;height:' + 2 * R + 'px';
    btn.insertBefore(s, btn.firstChild);
    if (!RM && s.animate) s.animate([{ transform: 'scale(0)' }, { transform: 'scale(1)' }], { duration: Math.min(700, 380 + R * 1.6), easing: 'cubic-bezier(.2, .7, .3, 1)', fill: 'forwards' });
    return { s: s, born: performance.now() };
  }
  function release(o) {
    if (!o || o.done) return; o.done = true;
    if (!o.s.animate) { o.s.remove(); return; }
    var wait = RM ? 80 : Math.max(0, 260 - (performance.now() - o.born)); // a quick tap still shows the wave grow
    o.s.animate([{ opacity: 1 }, { opacity: 0 }], { duration: RM ? 160 : 480, delay: wait, easing: 'ease-out', fill: 'forwards' }).onfinish = function () { o.s.remove(); };
  }
  [big, heart].forEach(function (b) {
    var pd = null, kd = null;
    x.on(b, 'pointerdown', function (e) { if (e.button !== 0) return; hold = Date.now() + 3000; release(pd); pd = spawn(b, e.clientX, e.clientY); });
    ['pointerup', 'pointerleave', 'pointercancel'].forEach(function (ev) { x.on(b, ev, function () { release(pd); pd = null; }); });
    x.on(b, 'keydown', function (e) { if ((e.key === 'Enter' || e.key === ' ') && !e.repeat) { hold = Date.now() + 3000; release(kd); kd = spawn(b, null, null); } });
    x.on(b, 'keyup', function () { release(kd); kd = null; });
    x.on(b, 'blur', function () { release(kd); kd = null; });
  });
  x.on(heart, 'click', function () { heart.setAttribute('aria-pressed', heart.getAttribute('aria-pressed') !== 'true'); });
  x.on(root, 'pointerenter', function (e) { if (e.pointerType === 'mouse') hover = true; });
  x.on(root, 'pointerleave', function () { hover = false; });
  var idleT = 0;
  x.offs.push(function () { clearTimeout(idleT); });
  x.timer(function () { // idle: an occasional press at a random spot, so the tile reads at a glance
    if (RM || hover || !x.vis || Date.now() < hold) return;
    var r = big.getBoundingClientRect(), o = spawn(big, r.left + r.width * (.15 + Math.random() * .7), r.top + r.height * (.2 + Math.random() * .6));
    clearTimeout(idleT); idleT = setTimeout(function () { release(o); }, 320);
  }, 2400);
};
CODE['ripple'] = [
  '.btn { position: relative; overflow: hidden; }',
  '.ripple { position: absolute; border-radius: 50%; background: #ffffff57; pointer-events: none;',
  '  transform: scale(0); animation: grow .55s cubic-bezier(.2, .7, .3, 1) forwards; }',
  '@keyframes grow { to { transform: scale(1); } }',
  '',
  '// JS: start at the press point, big enough to reach the farthest corner',
  'btn.addEventListener("pointerdown", e => {',
  '  const r = btn.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top;',
  '  const R = Math.hypot(Math.max(x, r.width - x), Math.max(y, r.height - y));',
  '  const s = document.createElement("span"); s.className = "ripple";',
  '  Object.assign(s.style, { left: x - R + "px", top: y - R + "px", width: 2 * R + "px", height: 2 * R + "px" });',
  '  btn.prepend(s);',
  '  const fade = () => { s.style.transition = "opacity .45s"; s.style.opacity = 0; setTimeout(() => s.remove(), 450); };',
  '  btn.addEventListener("pointerup", fade, { once: true });',
  '  btn.addEventListener("pointerleave", fade, { once: true });',
  '});'
].join('\n');

demos['floating-action-button'] = function (st, x) {
  var cols = ['#c8ff2e', '#ff4fa3', '#3de0ff', '#ffd23a', '#9a7bff', '#ff7a3d', '#4dffb0'], rows = '';
  for (var i = 0; i < 12; i++) rows += '<div class="fab-row" style="--c:' + cols[i % cols.length] + ';--w:' + (40 + (i * 23) % 40) + '%"><i></i><div><b></b><span></span></div></div>';
  var minis = [['Photo', '#3de0ff', 'M4 8h3l2-3h6l2 3h3v11H4zM12 16.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7z', 0, -72],
    ['Note', '#ffd23a', 'M4 20l4-1 11-11-3-3L5 16zM14 6l3 3', -51, -51],
    ['Link', '#ff4fa3', 'M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1', -72, 0]], mh = '';
  minis.forEach(function (m, i) { mh += '<button class="fab-m" style="--i:' + i + ';--c:' + m[1] + ';--tx:' + m[3] + 'px;--ty:' + m[4] + 'px" aria-label="New ' + m[0].toLowerCase() + '" title="' + m[0] + '"><svg viewBox="0 0 24 24"><path d="' + m[2] + '"/></svg></button>'; });
  st.innerHTML = '<div class="fab"><div class="fab-list"><div class="fab-hd">Notes</div>' + rows + '</div><div class="fab-scrim"></div>' +
    '<div class="fab-dial"><button class="fab-main" aria-expanded="false" aria-label="Add"><svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg></button>' + mh + '</div></div>';
  var root = $('.fab', st), fab = $('.fab-main', st), scrim = $('.fab-scrim', st), open = false;
  function set(o, refocus) {
    open = o; root.classList.toggle('is-open', o);
    fab.setAttribute('aria-expanded', o); fab.setAttribute('aria-label', o ? 'Close' : 'Add');
    if (!o && refocus && root.contains(document.activeElement) && document.activeElement !== fab) fab.focus({ preventScroll: true });
  }
  x.on(fab, 'click', function () { set(!open); });
  [].forEach.call(st.querySelectorAll('.fab-m'), function (m) { x.on(m, 'click', function () { set(false, true); }); });
  x.on(scrim, 'click', function () { set(false); });
  x.on(root, 'keydown', function (e) { if (e.key === 'Escape' && open) { e.preventDefault(); e.stopPropagation(); set(false, true); } });
  x.on(document, 'pointerdown', function (e) { if (open && !root.contains(e.target)) set(false); });
  x.on(root, 'focusout', function (e) { if (open && e.relatedTarget && !$('.fab-dial', st).contains(e.relatedTarget)) set(false); }); // Tab out of the dial closes it
};
CODE['floating-action-button'] = [
  '<div class="dial">',
  '  <button class="fab" aria-expanded="false" aria-label="Add"><span>+</span></button>',
  '  <button class="mini" style="--i:0; --x:0; --y:-72px" aria-label="New photo">...</button>',
  '  <button class="mini" style="--i:1; --x:-51px; --y:-51px" aria-label="New note">...</button>',
  '  <button class="mini" style="--i:2; --x:-72px; --y:0" aria-label="New link">...</button>',
  '</div>',
  '',
  '.dial { position: fixed; right: 24px; bottom: 24px; width: 56px; height: 56px; }',
  '.fab { position: absolute; inset: 0; z-index: 1; border-radius: 50%; box-shadow: 0 8px 20px #0006; }',
  '.fab span { display: block; transition: transform .5s cubic-bezier(.34, 1.56, .64, 1); }',
  '.open .fab span { transform: rotate(45deg); } /* the plus turns into a close x */',
  '.mini { position: absolute; inset: 9px; border-radius: 50%; opacity: 0; visibility: hidden;',
  '  transform: scale(.4); transition: transform .26s, opacity .16s, visibility 0s .26s; }',
  '.open .mini { opacity: 1; visibility: visible; transform: translate(var(--x), var(--y));',
  '  transition: transform .5s cubic-bezier(.34, 1.56, .64, 1), opacity .2s, visibility 0s;',
  '  transition-delay: calc(var(--i) * 50ms); }',
  '',
  'const dial = document.querySelector(".dial"), fab = dial.querySelector(".fab");',
  'fab.addEventListener("click", () => {',
  '  fab.setAttribute("aria-expanded", dial.classList.toggle("open"));',
  '});'
].join('\n');

demos['scroll-to-top-button'] = function (st, x) {
  function para(ws) { return ws.map(function (w) { return '<i class="stt-p" style="width:' + w + '%"></i>'; }).join(''); }
  var art = '<i class="stt-k"></i><h4 class="stt-h">A long read</h4>' + para([100, 94, 98, 62]) + '<div class="stt-img"></div>' +
    para([97, 100, 91, 99, 48]) + '<i class="stt-sub"></i>' + para([100, 96, 88, 70]) + '<div class="stt-img" style="background:linear-gradient(135deg,#5a1d3e,#3a2486 55%,#173a4a)"></div>' +
    para([99, 92, 100, 95, 56]) + '<i class="stt-sub"></i>' + para([94, 100, 97, 40]) + '<p class="stt-end">The end</p>';
  st.innerHTML = '<div class="stt"><div class="stt-s" tabindex="0" role="region" aria-label="Article">' + art + '</div>' +
    '<button class="stt-b" aria-label="Back to top"><svg viewBox="0 0 24 24"><path d="M12 19V6M6 11l6-6 6 6"/></svg></button></div>';
  var root = $('.stt', st), s = $('.stt-s', st), b = $('.stt-b', st), shown = false;
  function sync() { var v = s.scrollTop > 100; if (v !== shown) { shown = v; root.classList.toggle('is-show', v); } }
  function toTop() { s.scrollTo({ top: 0, behavior: RM ? 'auto' : 'smooth' }); }
  x.on(s, 'scroll', sync, { passive: true });
  x.on(b, 'click', function (e) {
    var kb = e.detail === 0 && document.activeElement === b; // keyboard press: the button is about to hide, so hand focus to the article
    toTop(); if (kb) s.focus({ preventScroll: true });
  });
  // idle autoplay, so the tile shows the pattern without input; any real input takes over
  var phase = 'rest', t0 = null, from = 0, user = -1e9, hover = false;
  function poke() { user = performance.now(); phase = 'off'; b.classList.remove('is-press'); }
  ['wheel', 'pointerdown', 'touchstart', 'keydown', 'focusin'].forEach(function (ev) { x.on(root, ev, poke, { passive: true }); });
  x.on(root, 'pointerenter', function (e) { if (e.pointerType === 'mouse') { hover = true; poke(); } });
  x.on(root, 'pointerleave', function (e) { if (e.pointerType === 'mouse') { hover = false; user = performance.now(); } });
  if (RM) { phase = 'off'; requestAnimationFrame(function () { s.scrollTop = 160; sync(); }); }
  x.loop(function (t) {
    if (RM) return;
    if (phase === 'off') {
      if (hover || t - user < 5000 || root.contains(document.activeElement)) return;
      phase = s.scrollTop > 100 ? 'show' : 'rest'; t0 = t;
    }
    if (t0 === null) t0 = t;
    var e = t - t0;
    if (phase === 'rest') { if (e > 1300) { phase = 'down'; t0 = t; from = s.scrollTop; } }
    else if (phase === 'down') {
      var p = Math.min(1, e / 2200), k = p < .5 ? 2 * p * p : 1 - Math.pow(2 - 2 * p, 2) / 2;
      s.scrollTop = from + (260 - from) * k; if (p >= 1) { phase = 'show'; t0 = t; }
    }
    else if (phase === 'show') { if (e > 1200) { phase = 'press'; t0 = t; b.classList.add('is-press'); } }
    else if (phase === 'press') { if (e > 170) { b.classList.remove('is-press'); toTop(); phase = 'up'; t0 = t; } }
    else if (phase === 'up') { if (e > 1500) { phase = 'rest'; t0 = t; } }
  });
};
CODE['scroll-to-top-button'] = [
  '<button class="to-top" aria-label="Back to top">&uarr;</button>',
  '',
  '.to-top { position: fixed; right: 20px; bottom: 20px; opacity: 0; visibility: hidden;',
  '  transform: translateY(14px) scale(.85);',
  '  transition: opacity .25s, transform .45s cubic-bezier(.16, 1, .3, 1), visibility 0s .45s; }',
  '.to-top.show { opacity: 1; visibility: visible; transform: none; transition-delay: 0s; }',
  '',
  'const btn = document.querySelector(".to-top");',
  'addEventListener("scroll", () => {',
  '  btn.classList.toggle("show", scrollY > 100);',
  '}, { passive: true });',
  'btn.addEventListener("click", () => {',
  '  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;',
  '  scrollTo({ top: 0, behavior: calm ? "auto" : "smooth" });',
  '});'
].join('\n');

/* ---------- essentials 7 ---------- */
var CK_SVG = '<svg class="ck-ic" viewBox="0 0 32 32" aria-hidden="true"><path class="d" d="M16 3a13 13 0 1 0 13 13a5 5 0 0 1-6.5-6.5a5 5 0 0 1-6.5-6.5z"/><circle class="h" cx="10.5" cy="12" r="1.7"/><circle class="h" cx="9.5" cy="20" r="1.9"/><circle class="h" cx="16.5" cy="22.5" r="1.6"/><circle class="h" cx="21.5" cy="18" r="1.4"/><circle class="h" cx="15" cy="15.5" r="1.2"/></svg>';
demos['cookie-banner'] = function (st, x) {
  var prefs = [['Necessary', 1, 'nec'], ['Analytics', 0, ''], ['Marketing', 0, '']], rows = '';
  prefs.forEach(function (p, i) { rows += '<div class="ck-row ' + p[2] + '" style="--i:' + i + '"><span>' + p[0] + '</span><button type="button" class="ck-sw" role="switch" aria-label="' + p[0] + ' cookies" aria-checked="' + !!p[1] + '"' + (p[1] ? ' disabled' : '') + '></button></div>'; });
  st.innerHTML = '<div class="ck"><div class="ck-page" aria-hidden="true"><div class="ck-nav"><b></b><i></i><i></i><i></i></div><div class="ck-hero"><i></i><i></i><i></i></div><div class="ck-img"></div></div>' +
    '<div class="ck-bar" role="dialog" aria-label="Cookie consent"><div class="ck-main">' + CK_SVG + '<p><b>We use cookies</b> to make this site work and improve it.</p></div>' +
    '<div class="ck-prefs"><div class="ck-in"><div class="ck-inner">' + rows + '</div></div></div>' +
    '<div class="ck-acts"><button type="button" class="ck-no">Reject</button><button type="button" class="ck-mg" aria-expanded="false">Manage</button><button type="button" class="ck-ok">Accept</button></div></div>' +
    '<button type="button" class="ck-fab" aria-label="Cookie settings">' + CK_SVG + '</button></div>';
  var root = st.firstChild, bar = $('.ck-bar', st), mg = $('.ck-mg', st), fab = $('.ck-fab', st), tms = [];
  function later(fn, ms) { tms.push(setTimeout(fn, ms)); }
  function clear() { tms.forEach(clearTimeout); tms.length = 0; }
  x.offs.push(clear);
  /* focus el once it is visible: retries, and never steals focus from outside the tile */
  function focusSoon(el, ms, n) {
    later(function () {
      var a = document.activeElement;
      if (a === el || (a && a !== document.body && !root.contains(a))) return;
      el.focus({ preventScroll: true });
      if (document.activeElement !== el && (n = n === undefined ? 12 : n) > 0) focusSoon(el, 50, n - 1);
    }, ms);
  }
  function manage(on) { root.classList.toggle('man', on); mg.textContent = on ? 'Save' : 'Manage'; mg.setAttribute('aria-expanded', on); }
  function hide() {
    var had = bar.contains(document.activeElement);
    clear(); root.classList.remove('open'); root.classList.add('gone');
    if (had) focusSoon(fab, RM ? 30 : 400);
  }
  function show(focus) {
    clear(); manage(false); void bar.offsetWidth; /* collapse the settings while still hidden */
    root.classList.remove('gone'); root.classList.add('open');
    if (focus) focusSoon($('.ck-ok', st), 30);
  }
  x.on($('.ck-ok', st), 'click', hide);
  x.on($('.ck-no', st), 'click', hide);
  x.on(mg, 'click', function () { if (root.classList.contains('man')) hide(); else manage(true); });
  x.on(fab, 'click', function () { show(fab === document.activeElement); });
  [].forEach.call(st.querySelectorAll('.ck-sw:not(:disabled)'), function (s) {
    x.on(s, 'click', function () { s.setAttribute('aria-checked', s.getAttribute('aria-checked') !== 'true'); });
  });
  if (RM) show(false); else later(function () { show(false); }, 450);
};
CODE['cookie-banner'] = '<div class="cookie" role="dialog" aria-label="Cookie consent">\n  <p>We use cookies to make this site work.</p>\n  <button data-c="reject">Reject</button>\n  <button data-c="manage">Manage</button>\n  <button data-c="accept">Accept</button>\n</div>\n\n/* CSS: parked below the edge; slides up in, drops out faster */\n.cookie { position: fixed; left: 16px; right: 16px; bottom: 16px;\n  transform: translateY(calc(100% + 24px)); opacity: 0; visibility: hidden;\n  transition: transform .45s cubic-bezier(.4, 0, 1, 1), opacity .2s linear .25s, visibility 0s .45s; }\n.cookie.open { transform: none; opacity: 1; visibility: visible;\n  transition: transform .65s cubic-bezier(.16, 1, .3, 1), opacity .3s, visibility 0s; }\n\n// JS: show once, then remember the choice\nconst bar = document.querySelector(".cookie");\nif (!localStorage.getItem("consent")) setTimeout(() => bar.classList.add("open"), 400);\nbar.addEventListener("click", e => {\n  const c = e.target.dataset.c;\n  if (!c) return;\n  if (c === "manage") return openSettings(); // your panel with one toggle per cookie type\n  localStorage.setItem("consent", c);\n  bar.classList.remove("open");\n});';

demos['keyboard-key-hint'] = function (st, x) {
  var mac = /Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent), M = mac ? '\u2318' : 'Ctrl';
  var items = [
    ['Search', 'k', 'M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM20 20l-4-4'],
    ['Save', 's', 'M5 4h11l3 3v13H5zM8 4v5h7V4M8 20v-6h8v6'],
    ['Undo', 'z', 'M9 14L4 9l5-5M4 9h10a6 6 0 0 1 0 12h-3'],
    ['Help', '?', 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM9.6 9.2a2.5 2.5 0 1 1 3.4 2.3c-.6.3-1 .9-1 1.6v.4M12 17h.01']
  ], h = '';
  items.forEach(function (it, i) {
    if (i === 3) h += '<i class="kb-sep"></i>';
    h += '<button type="button" class="kb-row" role="menuitem" data-i="' + i + '"><svg class="kb-ic" viewBox="0 0 24 24"><path d="' + it[2] + '"/></svg><span class="kb-l">' + it[0] + '</span><span class="kb-ks">' +
      (it[1] === '?' ? '' : '<kbd class="kb-k kb-mod">' + M + '</kbd>') + '<kbd class="kb-k">' + it[1].toUpperCase() + '</kbd></span></button>';
  });
  st.innerHTML = '<div class="kb" tabindex="-1"><div class="kb-menu" role="menu" aria-label="Actions">' + h + '</div></div>';
  var root = st.firstChild, btns = [].slice.call(root.querySelectorAll('.kb-row')), tms = [];
  function later(fn, ms) { tms.push(setTimeout(fn, ms)); }
  x.offs.push(function () { tms.forEach(clearTimeout); });
  function caps(i) { return [].slice.call(btns[i].querySelectorAll('.kb-k')); }
  function releaseAll() { root.classList.remove('held'); [].forEach.call(root.querySelectorAll('.kb-k.on'), function (k) { k.classList.remove('on'); }); }
  function flash(i) { var b = btns[i]; b.classList.remove('hit'); void b.offsetWidth; b.classList.add('hit'); later(function () { b.classList.remove('hit'); }, 720); }
  function press(i, real) {
    var c = caps(i), last = c[c.length - 1];
    flash(i);
    if (real) {
      [].forEach.call(root.querySelectorAll('.kb-k.on'), function (k) { if (c.indexOf(k) < 0) k.classList.remove('on'); });
      c.forEach(function (k) { k.classList.add('on'); });
      later(function () { c.forEach(function (k) { k.classList.remove('on'); }); }, 260); return;
    }
    c[0].classList.add('on');
    if (c.length > 1) later(function () { last.classList.add('on'); }, 90);
    later(function () { c.forEach(function (k) { k.classList.remove('on'); }); }, 360);
  }
  x.on(root, 'pointerdown', function (e) { if (!e.target.closest('.kb-row')) root.focus({ preventScroll: true }); });
  btns.forEach(function (b, i) { x.on(b, 'click', function (e) { press(i, false); if (e.detail) root.focus({ preventScroll: true }); }); });
  x.on(root, 'keydown', function (e) {
    var k = e.key, mod = e.ctrlKey || e.metaKey;
    if (k === 'Control' || k === 'Meta') { root.classList.add('held'); return; }
    if (k === 'ArrowDown' || k === 'ArrowUp') {
      e.preventDefault(); e.stopPropagation();
      var n = btns.indexOf(document.activeElement), d = k === 'ArrowDown' ? 1 : -1;
      btns[n < 0 ? (d > 0 ? 0 : btns.length - 1) : (n + d + btns.length) % btns.length].focus({ preventScroll: true });
      return;
    }
    for (var i = 0; i < items.length; i++) {
      var key = items[i][1], hit = key === '?' ? (k === '?' && !mod) : (mod && !e.altKey && (k.toLowerCase() === key || e.code === 'Key' + key.toUpperCase()));
      if (hit) { e.preventDefault(); e.stopPropagation(); if (!e.repeat) press(i, true); return; }
    }
  });
  x.on(root, 'keyup', function (e) {
    if (e.key === 'Control' || e.key === 'Meta') releaseAll();
  });
  x.on(root, 'focusout', function (e) { if (!root.contains(e.relatedTarget)) releaseAll(); });
  x.on(window, 'blur', releaseAll);
};
CODE['keyboard-key-hint'] = '<button>Search <kbd>Ctrl</kbd><kbd>K</kbd></button>\n\n/* CSS: a keycap with a 2px side that sinks when pressed */\nkbd { display: inline-grid; place-items: center; min-width: 22px; height: 22px; padding: 0 6px;\n  border-radius: 6px; font: 600 11px ui-monospace, monospace; color: #d9d6e4;\n  background: linear-gradient(#2b2936, #211f2a); border: 1px solid #3b3847;\n  box-shadow: 0 2px 0 #08070c, inset 0 1px 0 #ffffff12;\n  transition: transform .12s, box-shadow .12s, background .2s; }\nkbd.on { transform: translateY(2px); box-shadow: 0 0 0 #08070c; background: #c8ff2e; color: #0d0c12; }\n\n// JS: run the action and light its keys. On a Mac, show the Command sign instead of Ctrl.\nconst keys = document.querySelectorAll("button kbd");\naddEventListener("keydown", e => {\n  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {\n    e.preventDefault(); openSearch();\n    keys.forEach(k => k.classList.add("on"));\n    setTimeout(() => keys.forEach(k => k.classList.remove("on")), 260);\n  }\n});';
