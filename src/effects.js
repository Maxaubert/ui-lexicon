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
  { id: 'cursor', title: 'Cursor and hover', blurb: 'Effects that react to where the pointer is.', color: '#c8ff2e' },
  { id: 'scroll', title: 'Scroll', blurb: 'Effects driven by how far or how fast you scroll.', color: '#ff7a3d' },
  { id: 'text', title: 'Text', blurb: 'Ways to bring words on screen.', color: '#ff4fa3' },
  { id: 'surface', title: 'Backgrounds and surfaces', blurb: 'How a surface looks and feels, as if made of real stuff.', color: '#3de0ff' },
  { id: 'layout', title: 'Layout', blurb: 'How content is arranged and how you move between it.', color: '#9a7bff' },
  { id: 'motion', title: 'Transitions', blurb: 'Motion between states and screens.', color: '#ffd23a' },
  { id: 'depth', title: '3D and depth', blurb: 'Perspective, depth and spatial layouts.', color: '#4dffb0' },
  { id: 'micro', title: 'Micro-interactions', blurb: 'Small feedback animations: button states, progress, success bursts, nudges.', color: '#ff9ecf' },
  { id: 'essentials', title: 'Essentials', blurb: 'Common UI patterns everyone has seen. Know their names to describe a site precisely.', color: '#c3ccda' }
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
  ['essentials', 'Tree view', 'file tree, nested list, outline tree, folder tree', 'A nested list where each folder opens or closes to show what is inside, and the arrow keys walk through it.', 'new'],
  ['essentials', 'Accordion', 'collapsible, expandable section, FAQ list', 'A stack of headings where clicking one opens its content and often closes the others.', 'keep'],
  ['essentials', 'Tooltip', 'hint bubble, hover label', 'A small text bubble that appears near an element on hover or focus to explain it.', 'keep'],
  ['essentials', 'Popover', 'popup panel, flyout, floating card', 'A small floating panel with richer content that opens next to a button and closes when you click away.', 'keep'],
  ['essentials', 'Dropdown menu', 'select menu, overflow menu, kebab menu', 'A list of actions or options that drops down from a button when you click it.', 'keep'],
  ['essentials', 'Context menu', 'right-click menu, long-press menu, secondary menu', 'Right-clicking an item opens a small menu at the pointer with actions for that item, and it flips to stay on screen.', 'new'],
  ['essentials', 'Modal dialog', 'modal, popup, lightbox dialog', 'A box centred over the page that blocks everything behind it until you answer or close it.', 'keep'],
  ['essentials', 'Drawer', 'side sheet, slide-over, off-canvas panel, bottom sheet', 'A panel that slides in from an edge of the screen to show extra content or controls.', 'keep'],
  ['essentials', 'Bottom sheet', 'snap points, detents, draggable sheet, half sheet', 'A panel rises from the bottom and can be dragged to snap at peek, half and full height, or swiped away. A fast flick carries it further.', 'new'],
  ['essentials', 'Backdrop', 'scrim, overlay, dimmer', 'The dark layer behind a modal or drawer that dims the page and catches outside clicks.', 'keep'],
  ['essentials', 'Toast', 'snackbar, notification pop, flash message', 'A short message that pops up at a screen edge, then disappears by itself.', 'keep'],
  ['essentials', 'Badge', 'notification dot, counter bubble, status dot', 'A tiny dot or number on an icon that shows something new or a count.', 'keep'],
  ['essentials', 'Avatar stack', 'avatar group, face pile', 'A row of overlapping profile pictures, often ending with a +N count.', 'keep'],
  ['essentials', 'Skeleton loader', 'skeleton screen, placeholder shimmer, ghost loading', 'Grey placeholder shapes shaped like the content, with a shimmer, shown while data loads.', 'keep'],
  ['essentials', 'Spinner', 'loading circle, activity indicator, throbber', 'A small rotating ring or dots that tells you something is loading.', 'keep'],
  ['essentials', 'Typing indicator', 'three dots bubble, is typing, chat dots', 'Three dots in a chat bubble bounce in turn to show that someone, or an AI, is writing a reply.', 'new'],
  ['essentials', 'Progress bar', 'loading bar, progress indicator', 'A bar that fills from left to right to show how much of a task is done.', 'keep'],
  ['essentials', 'Stepper', 'wizard steps, multi-step form, step indicator', 'A row of numbered steps that shows where you are in a multi-step flow.', 'keep'],
  ['essentials', 'Pagination', 'page numbers, pager', 'Numbered links and arrows that split a long list into pages.', 'keep'],
  ['essentials', 'Carousel', 'slider, slideshow, image rotator', 'A row of slides you move through with arrows, dots, or swipe, one view at a time.', 'keep'],
  ['essentials', 'Command palette', 'command bar, Cmd+K menu, quick switcher', 'A search box that opens over the page with a key shortcut and lets you jump to any action.', 'keep'],
  ['essentials', 'Autocomplete', 'combobox, typeahead, search suggestions', 'A text field that shows matching suggestions under it as you type.', 'keep'],
  ['essentials', 'Range slider', 'slider, dual-thumb slider, range input, price filter', 'A track with one or two draggable thumbs for picking a value or a min-max range, with the part between them filled.', 'new'],
  ['essentials', 'Wheel picker', 'drum picker, iOS time picker, scroll picker', 'Spinning columns of values that snap to a highlighted centre row and curve away toward the edges, like a drum.', 'new'],
  ['essentials', 'OTP input', 'PIN input, verification code boxes, one-time code field', 'A row of single-digit boxes where focus jumps forward as you type, and a pasted code fills all the boxes at once.', 'new'],
  ['essentials', 'Floating label input', 'animated label, Material text field, float label', 'The label sits inside the empty field, then glides up and shrinks above the text when you focus it or type.', 'new'],
  ['essentials', 'Star rating', 'rating input, review stars, five-star rating', 'A row of stars that fills up to the one under the pointer and locks to the chosen value on click, with a small pop.', 'new'],
  ['essentials', 'Password strength meter', 'strength bar, password meter, show password toggle', 'A coloured bar under a password field fills and changes colour as the password gets stronger, with a checklist and an eye button that shows the text.', 'new'],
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
  ['essentials', 'Scroll reveal', 'reveal on scroll, fade-in on scroll, scroll-triggered animation', 'Items fade and rise into place as they scroll into view, and fade back out when they leave.', 'keep'],
  ['essentials', 'Drag handle', 'grip, grabber, six-dot handle, reorder handle', 'A small six-dot grip on a row. Only the grip starts a drag, so you can reorder rows without grabbing the text.', 'new'],
  ['essentials', 'Drag preview', 'drag ghost, drag image, lifted item', 'The item you pick up lifts off the page: it grows a little, tilts, casts a bigger shadow and trails the pointer, while a faded slot shows where it came from.', 'new'],
  ['essentials', 'Drop zone', 'drop box, drop target, dropzone, file drop area', 'A dashed area that lights up when you drag something over it and takes the item when you let go, as in file uploads.', 'new'],
  ['essentials', 'Drag indicator', 'drop indicator, insertion line, drop marker', 'A thin line with a dot at each end shows exactly where a dragged item will land, between two rows.', 'new'],
  ['essentials', 'Drag autoscroll', 'edge scroll, auto-scroll while dragging, scroll zones', 'While you drag an item near the top or bottom of a list, the list scrolls by itself, faster the closer you get to the edge.', 'new'],
  ['micro', 'Hold-to-confirm button', 'press-and-hold, long-press confirm, hold to delete', 'A button fills while you keep pressing and only fires its action when the fill completes. Letting go early cancels.', 'new'],
  ['micro', 'Confetti burst', 'checkbox explosion, celebrate burst, success confetti', 'A short spray of coloured particles shoots out from the spot you clicked, such as a checkmark.', 'new'],
  ['micro', 'Attention pulse', 'pulsating button, call-to-action pulse, heartbeat button', 'A button sends out a soft ring that grows and fades on a loop to say it needs a click.', 'new'],
  ['micro', 'Error shake', 'invalid-input shake, shakeX, wiggle', 'A field or button shakes left and right a few times to say this is wrong.', 'new'],
  ['micro', 'Stateful button', 'loading-to-success button, async submit button, progress button', 'One button moves through idle, loading and success states in place, changing its shape, label and icon.', 'new'],
  ['micro', 'Animated checkmark', 'success tick, SVG draw check, progress ring to check', 'A circle and a tick draw themselves on with a stroke animation to confirm something is done.', 'new'],
  ['micro', 'Circular progress ring', 'radial progress, progress donut, animated circular progress bar', 'A ring fills clockwise to a value with the number in the middle, animating between values.', 'new'],
  ['micro', 'Like heart burst', 'favorite pop, star toggle, bookmark pop', 'Tapping a heart fills it with a springy scale and a ring of tiny dots, and tapping again undoes it.', 'new'],
  ['micro', 'Copy to clipboard feedback', 'copied state, icon-to-check swap', 'After you click copy, the icon swaps to a tick and the label says Copied for about a second and a half, then returns.', 'new'],
  ['micro', 'Morphing icon', 'plus to close, play to pause, animated state icon', 'An icon animates its own shapes into another icon when its state changes, such as a plus turning into an X.', 'new'],
  ['micro', 'Press feedback', 'squish button, tactile push-down, 3D button, active scale', 'On mouse or finger down the button shrinks or sinks onto its shadow, then springs back on release.', 'new'],
  ['micro', 'Text roll', 'swap-on-hover label, slot-machine link text, double text hover', 'On hover each letter of a label rolls up and is replaced by a copy from below with a small stagger.', 'new'],
  ['micro', 'Swipe to confirm', 'slide to unlock, slide to pay, swipe button', 'A handle must be dragged across a track to complete an action and springs back if you let go early.', 'new'],
  ['micro', 'Swipe actions', 'swipe to reveal, swipeable row, swipe to delete', 'Dragging a list row sideways slides it away to show action buttons like Archive and Delete, and a long swipe deletes it at once.', 'new'],
  ['micro', 'Ping notification dot', 'live dot, pulsing badge, ripple indicator', 'A small dot sends a ring outward on a loop to show live status or something new.', 'new'],
  ['micro', 'Symbol bounce', 'SF Symbols bounce, icon hop', 'An icon scales up once in place and settles with one small undershoot to confirm a tap.', 'new'],
  ['micro', 'Symbol wiggle', 'icon wobble, attention nudge', 'An icon rocks side to side with a shrinking angle, once, to draw the eye without a loud alert. An arrow nudges along its direction instead.', 'new'],
  ['micro', 'Variable color fill', 'sequential layer highlight, signal bars', 'The layers of one icon, like Wi-Fi arcs or speaker waves, light up one after another to show searching or a level.', 'new'],
  ['micro', 'Jiggle mode', 'iOS edit-mode wiggle, home screen wobble', 'Icons in an edit state rock a degree or two, each out of phase, to show they can be moved or deleted. A small delete badge pops in on each corner, and you drag an icon to a new place.', 'new'],
  ['micro', 'Long-press lift', 'context lift, press-and-hold lift', 'Holding a card makes it sink a little, then rise, scale up slightly and gain a deeper shadow while the background dims and blurs, before the menu opens.', 'new'],
  ['micro', 'Pull-to-refresh spoke spinner', 'iOS refresh control, elastic pull', 'Pulling a list down reveals a 12-spoke spinner one spoke at a time. Past the threshold it spins, then shrinks away when loading ends and the new mail slides in.', 'new'],
  ['micro', 'Dock launch bounce', 'app launch hop', 'An app icon hops off the Dock at a steady height while the app loads, then lands and stays down once the app is open.', 'new'],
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
  ['cursor', 'Ripple distortion', 'water ripple warp, shockwave displacement', 'Clicks and movement send expanding rings that bend the image beneath like water.', 'new'],
  ['cursor', 'Inertia flick', 'momentum drag, fling, throw physics', 'Drag the block and let go. It keeps your release speed, slows smoothly, bounces off the edges and settles into the nearest slot when it slows down.', 'new'],
  ['cursor', 'Verlet rope', 'physics cable, hanging string, rope simulation', 'A rope hangs from a pin and sways in a breeze. Grab it, swing it and let go: it keeps your throw and settles with small wobbles.', 'new'],
  ['cursor', 'Custom cursor', 'cursor follower, cursor trail, ring cursor', 'A small dot replaces the pointer and a ring follows it with a slight lag, growing over links and buttons.', 'keep'],
  ['scroll', 'Parallax scrolling', 'counter-scroll columns, opposing parallax', 'Layers or columns move at different speeds, or in opposite directions, as you scroll, which adds depth.', 'new'],
  ['scroll', 'Sticky scroll reveal', 'scrollytelling, pinned scroll', 'A visual stays pinned while text sections scroll past, and the visual changes with each section.', 'new'],
  ['scroll', 'Tracing beam', 'scroll path trace, reading beam', 'A line draws along the page content as you scroll, following the real content path.', 'new'],
  ['scroll', 'Scroll velocity marquee', 'velocity ticker, speed-linked marquee', 'Scrolling text whose speed follows how fast you scroll. It speeds up and slows down with you.', 'new'],
  ['scroll', 'Scroll stack', 'sticky card stack, pinned card stack', 'Cards pin one after another as you scroll, and each new card slides over the last like a deck.', 'new'],
  ['scroll', 'Kinetic typography on scroll', 'scroll-driven type, scroll-choreographed text', 'Large type moves, scales or rotates in step with scroll for the whole page, not just once.', 'new'],
  ['scroll', 'Thread unravel', 'image strips, ribbon peel, loom effect', 'An image is cut into many horizontal bands that each slide out at their own speed and flutter, like threads pulled loose.', 'new'],
  ['scroll', 'Section hijack', 'observer paging, fullpage scroll, wheel and swipe snap', 'One wheel tick, swipe or arrow key moves exactly one full panel with a timed wipe. Extra input is ignored until the move ends.', 'new'],
  ['scroll', 'Rubber-band overscroll', 'elastic overscroll, iOS bounce, bounce scroll', 'Dragging past the end of a list stretches it with growing resistance, then it springs back.', 'new'],
  ['scroll', 'Scroll progress bar', 'reading progress indicator, page progress line', 'A thin bar at the top grows as you scroll down the page or container.', 'new'],
  ['text', 'Text scramble', 'decode effect, encrypted text, hyper text', 'Text starts as random characters and resolves letter by letter into the real words.', 'keep'],
  ['text', 'Split text animation', 'scroll float, letter stagger, kinetic reveal', 'Words or letters animate in one by one, in an order like start, centre-out or edges-in.', 'keep'],
  ['text', 'Dia text reveal', 'shine sweep text, light-band reveal', 'A bright colour band sweeps across the text, then the text settles into its normal colour.', 'new'],
  ['text', 'Split-flap board', 'Solari board, flip board, Vestaboard', 'Each character flips in its own cell into a new value, like a station departure board.', 'new'],
  ['text', 'Ghost trails', 'type echo, outline afterimage, trailing stroke', 'Solid letters leave hollow outline copies that lag behind and ripple as you scroll, so type looks motion-blurred in line art.', 'new'],
  ['text', 'Count-up number', 'number ticker, animated counter, stat counter', 'A number counts up from zero to its value with an easing curve when it comes into view.', 'keep'],
  ['text', 'Typewriter', 'typing effect, typed text', 'Words type out one letter at a time behind a blinking caret, then delete and make room for the next word.', 'keep'],
  ['text', 'Odometer number', 'rolling digits, sliding number, slot-machine counter', 'Each digit rolls up or down to its new value when a number changes.', 'new'],
  ['text', 'Text shimmer', 'thinking shimmer, working indicator, loading text sweep', 'A bright band sweeps across a line of text again and again to show that something is running.', 'new'],
  ['text', 'Glitch text', 'RGB split text, cyberpunk glitch, chromatic glitch', 'Text flickers with offset red and cyan copies and sliced jitter, like a broken signal.', 'new'],
  ['text', 'Neon text glow', 'neon sign text, flicker neon, glowing text', 'Letters glow like a neon tube with a bright core, a soft halo and one loose letter that flickers.', 'new'],
  ['surface', 'Glassmorphism', 'frosted glass, backdrop blur', 'A translucent panel that blurs what is behind it, with a thin light border.', 'keep'],
  ['surface', 'Neumorphism', 'soft UI', 'Soft shapes that look pressed out of or into the background, using a light and a dark shadow.', 'keep'],
  ['surface', 'Holographic card', 'foil card, iridescent card', 'A rainbow foil sheen that shifts as the card or the pointer moves.', 'keep'],
  ['surface', 'Liquid glass', 'refractive glass, lensed glass, Apple-style glass', 'Glass that bends the content behind it, with a curved rim and colour fringing at the edges.', 'new'],
  ['surface', 'Metallic paint', 'liquid metal shader, chrome shader', 'A shader gives an image or shape a moving liquid-metal sheen that reacts to the pointer.', 'new'],
  ['surface', 'Progressive blur', 'variable blur, graduated blur', 'Blur that ramps up toward an edge, so content fades out softly and not on a hard line.', 'new'],
  ['surface', 'Gooey filter', 'metaball, goo effect, SVG threshold blur', 'Shapes merge and separate like liquid when they touch. It is an SVG blur plus a threshold.', 'new'],
  ['surface', 'Datamosh', 'pixel bleed, feedback smear, I-frame drop', 'Each frame is built from blocks of the previous output pushed along motion vectors, and only a few blocks get the fresh image back, so pictures smear and tear like a broken video codec.', 'new'],
  ['surface', 'CRT scanlines', 'retro monitor effect, old TV screen, phosphor glow', 'Horizontal lines, a slight flicker and a curved glow make the screen look like an old tube monitor.', 'new'],
  ['surface', 'Shine sweep', 'sheen, glint, shimmer button', 'A diagonal band of light sweeps once across a button or card when you hover it.', 'keep'],
  ['surface', 'Border beam', 'traveling border light, running border, beam border', 'A short bright light runs around the edge of a card or button in a loop, with a soft glow trailing it.', 'new'],
  ['surface', 'Aurora background', 'northern lights gradient, aurora gradient, aurora hero', 'Soft coloured bands drift slowly across a dark background like the northern lights, often behind a hero title.', 'new'],
  ['surface', 'Retro grid', 'synthwave grid, outrun floor, neon horizon grid', 'A neon grid floor runs toward the viewer under a striped sunset sun, like a synthwave album cover.', 'new'],
  ['surface', 'Cloud shader', 'procedural clouds, noise sky, fBm clouds', 'Soft clouds drift across a sky that a shader draws from noise alone, lit on the sun side, in day, dusk or night colours.', 'new'],
  ['surface', 'Procedural flame', 'FBM fire, shader fire band, noise flame', 'A band of fire licks up from the bottom edge behind a heading, drawn from noise with no image, and burns higher when you stoke it.', 'new'],
  ['layout', 'Bento grid', 'modular tile grid', 'Tiles of different sizes packed into one tidy grid, like a bento box.', 'new'],
  ['layout', 'Layout grid', 'expand-in-place grid, FLIP expand', 'Click an item and it grows in place to a large view while the others move aside.', 'new'],
  ['layout', 'Card stack', 'deck carousel, card cycler', 'A pile of cards where the top card moves to the back on a timer, so each comes up in turn.', 'new'],
  ['layout', 'Swipeable card stack', 'Tinder swipe, swipe deck, swipe cards', 'Drag the top card left or right: it turns and flies off to like or dismiss, and the next card rises.', 'new'],
  ['layout', 'Staggered perspective grid', '3D grid scroll, tilted card wall, stagger from origin', 'Cards on a tilted 3D plane rise, turn and fade in with a delay set by their distance from an origin card, so a wave crosses the grid. Click any card to start the wave there.', 'new'],
  ['layout', 'Image comparison slider', 'before and after slider, split reveal, compare handle', 'A draggable handle splits two images so you can wipe between before and after.', 'new'],
  ['layout', 'Resizable split pane', 'splitter, resizable panels, split view, pane divider', 'A divider between two panels that you drag to share the space between them, and it lights up on hover and drag.', 'new'],
  ['motion', 'View transitions', 'shared element transition, page morph, parallel page transition', 'Old and new pages animate together, with shared elements carried across so it looks like one object moving.', 'new'],
  ['motion', 'Disintegrating gallery', 'pixel dissolve, shatter carousel', 'Images break into squares at the screen edges and rebuild as they move back in.', 'new'],
  ['motion', 'Physics particles', 'ballpit, cursor repel, gravity field', 'Many small bodies bounce and settle under physics, and push away from or pull toward the pointer.', 'new'],
  ['motion', 'Boids flocking', 'murmuration, swarm simulation, flocking', 'Many small arrows fly like a flock of birds: each one matches its neighbours, keeps a little space and turns away from the pointer.', 'new'],
  ['motion', 'Falling sand', 'sand hourglass, cellular automaton sand, powder toy', 'Grains pour through the neck of an hourglass and pile up in slopes. You can pour more, and the glass flips itself when the top runs empty.', 'new'],
  ['motion', 'Reaction-diffusion', 'Turing patterns, Gray-Scott, coral growth', 'Coral-like spots and stripes grow, branch and fill the surface from two simulated chemicals, and paths you cut through them grow back.', 'new'],
  ['motion', 'Clip-path polygon reveal', 'polygon wipe, iris, easeReverse menu', 'An element is uncovered by a clip-path polygon that grows out from the centre. Closing uses a different, faster curve and can be interrupted, so open and close are not mirror images.', 'new'],
  ['motion', 'Dynamic Island morph', 'pill-to-expanded island, live activity pill', 'A black pill grows and shrinks to show a status or an alert, animating its width and corner radius between compact and expanded states.', 'new'],
  ['motion', 'Marquee', 'ticker, logo cloud, infinite scroll strip', 'A row of logos or words slides past in an endless loop with faded edges, and eases to a stop when you hover it.', 'keep'],
  ['motion', 'Animated beam', 'connection beam, flow line, data flow lines', 'Glowing pulses travel along curved lines that link icons, to show data flowing from apps through a hub to the user.', 'new'],
  ['motion', 'Theme toggle reveal', 'circular dark-mode reveal, animated theme toggler', 'Clicking the sun or moon makes the new theme grow outward as a circle from the button.', 'new'],
  ['motion', 'Animated list', 'staggered list insert, notification feed, list enter animation', 'New items slide into a list one after another and push the others down smoothly, and removed items collapse away.', 'new'],
  ['depth', 'Tilt card', '3D tilt, perspective tilt, vanilla-tilt', 'A card tilts in every direction by where the cursor is on it, up to 25 degrees, with a moving glare, layered depth and a spring return.', 'keep'],
  ['depth', 'Orbital gallery', 'ring gallery, orbit carousel', 'Images sit on a ring around a centre and rotate as a set, with depth shown by scale and fade.', 'new'],
  ['depth', 'Magnet lines', 'interactive dot field, deforming line grid', 'A grid of lines or dots bends and lights up around the cursor.', 'new'],
  ['depth', 'WebGPU cloth carousel', 'infinite carousel, looping poster strip', 'An endless loop of posters that hang and sway like cloth. The original uses WebGPU; this demo builds the same idea with WebGL2, so it runs everywhere.', 'new'],
  ['depth', 'Sticker peel', 'peel-off corner, curled sticker, peel and stick', 'A sticker has a corner that curls up on hover or drag, showing a lighter back side and a soft shadow under the flap. Pull the corner more than halfway across and it comes off and floats away.', 'new'],
  ['depth', 'Card flip', 'flip card, 3D flip', 'A card turns over in 3D to show its back when you hover or click it.', 'keep'],
  ['depth', 'Raymarched SDF scene', 'ray marching, signed distance fields, sphere tracing', 'A fragment shader steps a ray per pixel through math-defined shapes and draws a small lit 3D scene with soft shadows, contact shadows and a mirror bounce, with no meshes.', 'new'],
  ['surface', 'Liquid mercury metaballs', '3D smooth-union blobs, chrome metaballs', 'Four or five chrome spheres drift and melt into each other like liquid mercury, and one follows the cursor.', 'new'],
  ['surface', 'Refractive glass sphere', 'glass orb, lens refraction, dispersion', 'A clear ball floats over a moving pattern and bends, flips and rainbow-fringes the pattern behind it.', 'new'],
  ['depth', 'Reflective floor', 'mirror floor, planar reflection, glossy stage', 'A slowly turning object and a title stand on a glossy floor that shows a fading, slightly blurred mirror image of them.', 'new'],
  ['depth', 'Paper cutout parallax', 'papercut depth, layered shadows, shadow-stacked parallax', 'Cut-paper landscape layers (hills, trees, sun) cast soft shadows on each other and shift by depth as the pointer moves.', 'new'],
  ['motion', 'Infinite tunnel', 'wormhole, perspective tunnel, infinite tubes', 'The viewer flies endlessly down a glowing ribbed tunnel that bends toward the pointer.', 'new'],
  ['motion', 'Starfield warp', 'hyperspace jump, warp speed, lightspeed', 'Stars streak out from the centre as if the ship jumps to lightspeed. Holding the pointer down engages the jump.', 'new'],
  ['scroll', 'Scroll fly-through', 'Z-space scroll, camera fly-through, depth scroll', 'Scrolling moves a camera forward through a corridor of cards and labels placed at different depths, which fade in from fog and pass by.', 'new'],
  ['motion', 'Point cloud morph', 'particle morph, GPGPU particles, particles forming text', 'About 20 000 glowing points flow between a sphere, a torus knot and a word, and scatter away from the cursor.', 'new'],
  ['depth', 'Isometric voxel wave', 'isometric cubes, voxel city', 'A 14 by 14 grid of isometric cubes rises and falls in a wave, and the wave ripples out from where the pointer is.', 'new'],
  ['depth', 'Dotted globe with arcs', 'GitHub globe, cobe-style globe', 'A sphere made of dots slowly turns while glowing arcs fly between cities, and you can drag it to spin.', 'new'],
  ['surface', 'God rays', 'crepuscular rays, light shafts, volumetric light scattering', 'Beams of light stream from a bright sun through a row of drifting shapes, and the beams swing when the pointer moves the sun.', 'new'],
  ['surface', 'Water caustics', 'pool light, light through water', 'Bright, shifting web-like light patterns play over a pool floor with tiles, as if sun shines through moving water.', 'new'],
  ['surface', 'Bloom glow', 'HDR glow, light bleed', 'Neon shapes and text spill soft light into the dark around them, and the glow swells when the pointer hovers a sign.', 'new']
];
var CUT = [
  ['Gradient text', 'Background-clip text; too common to need a guide entry.', 'gt'],
  ['Morphing blob', 'Border-radius blob; generic decoration. Gooey filter is the better, named version.', 'bl'],
  ['Grain overlay', 'Noise texture layer; just a PNG or SVG filter on top.', 'gr']
];
var MINI = {
  gt: '<b class="m-gt">Gradient</b>',
  bl: '<div class="m-bl"></div>',
  gr: '<div class="m-gr"></div>'
};

/* ---------- tile layout + hints ---------- */
var META = {
  'tilt-card': { c: 3, r: 3, bg: 'violet', hint: 'move across the card', act: 'Move' },
  'cursor-glow-border': { c: 3, r: 3, bg: 'ink', hint: 'hover the cards', act: 'Move', hc: 'tr' },
  'magnetic-button': { c: 2, r: 2, hint: 'come near', act: 'Move' },
  'spotlight-reveal': { c: 2, r: 2, hint: 'sweep the dark', act: 'Move' },
  'dock-magnification': { c: 2, r: 1, bg: 'ink', hint: 'slide across', act: 'Move' },
  'blob-cursor': { c: 2, r: 2, bg: 'ink', hint: 'move, then hover a button', act: 'Move' },
  'pixel-trail': { c: 2, r: 2, bg: 'ink', hint: 'draw with the cursor', act: 'Move' },
  'direction-aware-hover': { c: 2, r: 2, hint: 'enter from each side', act: 'Hover' },
  'focus-cards': { c: 4, r: 2, bg: 'ink', hint: 'hover a card', act: 'Hover' },
  'lens': { c: 2, r: 2, hint: 'hover to magnify', act: 'Move', hc: 'bl' },
  'canvas-reveal': { c: 2, r: 2, hint: 'hover the card', act: 'Hover' },
  'scroll-velocity-marquee': { c: 4, r: 1, bg: 'ink', hint: 'plays a scroll down and back up (the rail on the right): the text speeds up and leans, then rests', act: 'Watch' },
  'text-scramble': { c: 4, r: 1, bg: 'ink', hint: 'click to decode', act: 'Click' },
  'split-text-animation': { c: 4, r: 2, hint: 'pick an order', act: 'Click' },
  'dia-text-reveal': { c: 4, r: 1, bg: 'ink', hint: 'hover to replay', act: 'Hover' },
  'glassmorphism': { c: 4, r: 2, bg: 'ink', hint: 'drag the panel', act: 'Drag' },
  'neumorphism': { c: 2, r: 2, bg: 'light', hint: 'press everything', act: 'Click or drag' },
  'holographic-card': { c: 2, r: 2, bg: 'ink', hint: 'move over the foil', act: 'Move' },
  'progressive-blur': { c: 2, r: 2, hint: 'scroll the list', act: 'Scroll', hc: 'tr' },
  'gooey-filter': { c: 2, r: 2, bg: 'deep', hint: 'merge the blobs', act: 'Move' },
  'sliding-tab-indicator': { c: 2, r: 1, hint: 'click a tab', act: 'Click' },
  'card-stack': { c: 2, r: 2, bg: 'ink', hint: 'click to cycle', act: 'Click' },
  'physics-particles': { c: 4, r: 2, bg: 'ink', hint: 'shove them with the blob, click to add', act: 'Move or click' },
  'magnet-lines': { c: 4, r: 2, bg: 'ink', hint: 'move the cursor', act: 'Move' },
  'orbital-gallery': { c: 4, r: 2, hint: 'drag to spin', act: 'Drag' },
  'tab-underline-on-hover': { c: 2, r: 1, hint: 'hover a tab, click to keep it', act: 'Hover or click' },
  'chip': { c: 2, r: 1, hint: 'click to filter, x to remove', act: 'Click' },
  'toggle-switch': { c: 2, r: 1, hint: 'flip a switch', act: 'Click' },
  'checkbox': { c: 2, r: 2, hint: 'tick items, or select all', act: 'Click' },
  'radio-button': { c: 2, r: 1, hint: 'pick one', act: 'Click' },
  'segmented-control': { c: 2, r: 1, bg: 'ink', hint: 'pick a range', act: 'Click' },
  'sticky-header': { c: 2, r: 2, hint: 'scroll the page', act: 'Scroll', hc: 'bl' },
  'hamburger-menu': { c: 2, r: 2, hint: 'tap the menu icon', act: 'Click', hc: 'bl' },
  'mega-menu': { c: 4, r: 2, bg: 'ink', hint: 'hover or click Products', act: 'Hover or click', hc: 'bl' },
  'breadcrumb': { c: 2, r: 1, hint: 'go back up, then down again', act: 'Click' },
  'tree-view': { c: 2, r: 2, bg: 'ink', hint: 'click a folder to open it, or click a row and use the arrow keys', act: 'Click', hc: 'tr' },
  'accordion': { c: 2, r: 2, bg: 'ink', hint: 'open a question', act: 'Click', hc: 'bl' },
  'tooltip': { c: 2, r: 2, bg: 'ink', hint: 'hover, focus or tap a button', act: 'Hover' },
  'popover': { c: 2, r: 2, bg: 'ink', hint: 'click outside to close, click the name to open', act: 'Click' },
  'dropdown-menu': { c: 2, r: 2, bg: 'ink', hint: 'click the dots, or use the arrow keys', act: 'Click', hc: 'bl' },
  'context-menu': { c: 2, r: 2, bg: 'ink', hint: 'right-click a file (long-press on touch, Shift+F10 on the keyboard), then pick an action', act: 'Right-click' },
  'modal-dialog': { c: 2, r: 2, hint: 'click the backdrop, then press Esc', act: 'Click' },
  'drawer': { c: 2, r: 2, hint: 'switch edges, drag the header to close', act: 'Click or drag' },
  'backdrop': { c: 2, r: 2, hint: 'drag the sliders, click outside to close', act: 'Click or drag' },
  'toast': { c: 2, r: 2, bg: 'ink', hint: 'fire a few, hover the stack', act: 'Click' },
  'badge': { c: 2, r: 1, hint: 'click each icon', act: 'Click' },
  'avatar-stack': { c: 2, r: 1, hint: 'hover the faces', act: 'Hover' },
  'skeleton-loader': { c: 2, r: 2, bg: 'ink', hint: 'press reload', act: 'Click' },
  'spinner': { c: 2, r: 1, hint: 'three common loaders: ring, dots, spokes', act: 'Watch' },
  'progress-bar': { c: 2, r: 1, bg: 'ink', hint: 'switch the mode', act: 'Click' },
  'stepper': { c: 2, r: 2, hint: 'click Next and Back', act: 'Click', hc: 'bc' },
  'pagination': { c: 2, r: 2, hint: 'pick a page, or use the arrow keys', act: 'Click' },
  'carousel': { c: 2, r: 2, hint: 'swipe, drag or use the arrows', act: 'Drag or click' },
  'command-palette': { c: 2, r: 2, bg: 'ink', hint: 'type to filter, Esc closes, click Search to reopen', act: 'Type' },
  'autocomplete': { c: 2, r: 2, hint: 'type a fruit, pick with the arrow keys', act: 'Type', hc: 'bl' },
  'range-slider': { c: 2, r: 2, bg: 'ink', hint: 'drag a thumb or click the track, then use the arrow keys', act: 'Drag' },
  'otp-input': { c: 2, r: 2, bg: 'ink', hint: 'type the code from the line under the boxes (a wrong one shakes), Backspace goes back, or press Paste', act: 'Type' },
  'floating-label-input': { c: 2, r: 2, bg: 'ink', hint: 'click a field and type: the label glides up out of the way and stays there', act: 'Click or type' },
  'star-rating': { c: 2, r: 2, bg: 'ink', hint: 'hover the stars, click to rate, or use the arrow keys', act: 'Hover or click' },
  'empty-state': { c: 2, r: 2, hint: 'add an item, then clear the list', act: 'Click', hc: 'bl' },
  'drag-handle': { c: 2, r: 2, bg: 'ink', hint: 'drag a row by its six dots (the text does not move it), or focus the dots, press Space and use the arrow keys', act: 'Drag', hc: 'tl' },
  'drag-preview': { c: 2, r: 2, bg: 'ink', hint: 'pick up a card and move it to the other column: it lifts, tilts and lags behind, then springs into its slot', act: 'Drag', hc: 'tl' },
  'drop-zone': { c: 2, r: 2, bg: 'ink', hint: 'drag a file into the dashed box (a real file from your desktop works too), Reset brings them back', act: 'Drag', hc: 'tl' },
  'drag-indicator': { c: 2, r: 2, bg: 'ink', hint: 'drag a row by its six dots: the line shows where it will land, and the rows move only when you let go', act: 'Drag', hc: 'tl' },
  'drag-autoscroll': { c: 2, r: 2, bg: 'ink', hint: 'drag a row by its dots to the top or bottom edge: the list scrolls by itself, faster near the edge', act: 'Drag', hc: 'tl' },
  'hero-section': { c: 2, r: 2, bg: 'ink', hint: 'hover or tap each part', act: 'Hover' },
  'call-to-action': { c: 2, r: 2, bg: 'ink', hint: 'hover, press, then Tab', act: 'Hover or click' },
  'focus-ring': { c: 2, r: 2, bg: 'ink', hint: 'press Tab, then click a button', act: 'Tab or click' },
  'ripple': { c: 2, r: 2, bg: 'ink', hint: 'press anywhere on a button', act: 'Click' },
  'floating-action-button': { c: 2, r: 2, bg: 'ink', hint: 'click the plus', act: 'Click', hc: 'bl' },
  'scroll-to-top-button': { c: 2, r: 2, bg: 'ink', hint: 'scroll the box, then jump back', act: 'Scroll', hc: 'tr' },
  'cookie-banner': { c: 2, r: 2, bg: 'ink', hint: 'accept, reject or manage', act: 'Click' },
  'keyboard-key-hint': { c: 2, r: 2, bg: 'ink', hint: 'click, then press the shortcuts', act: 'Keys' },
  'fluid-cursor': { c: 4, r: 2, bg: 'ink', hint: 'stir it, click to splash', act: 'Move or click' },
  'gravity-trail': { c: 2, r: 2, bg: 'ink', hint: 'move fast, then stop', act: 'Move' },
  'parallax-scrolling': { c: 2, r: 3, bg: 'ink', hint: 'auto scrolls the gallery: the three columns move at different speeds, the middle one against the others', act: 'Watch' },
  'sticky-scroll-reveal': { c: 4, r: 2, bg: 'ink', hint: 'auto scrolls the steps: the pinned picture changes as each step passes the middle', act: 'Watch' },
  'tracing-beam': { c: 2, r: 3, bg: 'ink', hint: 'auto scrolls the changelog: the beam draws down to the reading line and lights each entry', act: 'Watch' },
  'scroll-stack': { c: 2, r: 3, bg: 'ink', hint: 'auto scrolls the deck: each card pins and slides over the last, which shrinks and dims', act: 'Watch', hc: 'tr' },
  'kinetic-typography-on-scroll': { c: 3, r: 3, bg: 'ink', hint: 'auto scrolls the story: the type grows, slides and rises in step with the scroll', act: 'Watch' },
  'split-flap-board': { c: 4, r: 2, bg: 'ink', hint: 'click, or type a message', act: 'Click or type' },
  'liquid-glass': { c: 3, r: 2, bg: 'ink', hint: 'drag the glass', act: 'Drag' },
  'metallic-paint': { c: 2, r: 2, bg: 'ink', hint: 'move over the metal', act: 'Move', hc: 'tr' },
  'bento-grid': { c: 4, r: 2, bg: 'ink', hint: 'hover a tile, flip the switch', act: 'Hover or click' },
  'layout-grid': { c: 3, r: 3, bg: 'ink', hint: 'click a photo', act: 'Click' },
  'view-transitions': { c: 4, r: 2, bg: 'ink', hint: 'click an album, then Back', act: 'Click' },
  'disintegrating-gallery': { c: 4, r: 2, bg: 'ink', hint: 'drag the strip', act: 'Drag' },
  'webgpu-cloth-carousel': { c: 4, r: 2, bg: 'ink', hint: 'drag it, hover a poster', act: 'Drag' },
  'ghost-trails': { c: 4, r: 2, bg: 'ink', hint: 'scroll the page, or drag inside', act: 'Drag' },
  'datamosh': { c: 3, r: 2, bg: 'ink', hint: 'drag to smear, click to reset', act: 'Drag or click', hc: 'tr' },
  'ripple-distortion': { c: 2, r: 2, bg: 'deep', hint: 'click or drag the water', act: 'Click or drag' },
  'thread-unravel': { c: 2, r: 2, bg: 'ink', hint: 'auto scrolls the poster: the bands slide out one by one, then weave back on the way up', act: 'Watch' },
  'inertia-flick': { c: 2, r: 2, bg: 'ink', hint: 'drag and throw, or use the arrow keys', act: 'Drag' },
  'section-hijack': { c: 2, r: 2, bg: 'ink', hint: 'pages by itself: each step wipes in one whole panel and locks until the move ends', act: 'Watch', hc: 'br' },
  'staggered-perspective-grid': { c: 4, r: 2, bg: 'ink', hint: 'click any card, or use the arrow keys and Enter', act: 'Click' },
  'sticker-peel': { c: 2, r: 2, bg: 'deep', hint: 'drag the corner all the way across to peel it off', act: 'Drag' },
  'clip-path-polygon-reveal': { c: 4, r: 2, bg: 'ink', hint: 'open, then click again mid-way', act: 'Click' },
  'scroll-reveal': { c: 2, r: 2, hint: 'scroll inside, then back up', act: 'Scroll' },
  'marquee': { c: 4, r: 1, bg: 'ink', hint: 'hover or hold to pause', act: 'Hover' },
  'count-up-number': { c: 2, r: 2, bg: 'ink', hint: 'scroll it into view, or replay', act: 'Click', hc: 'bl' },
  'typewriter': { c: 4, r: 1, bg: 'ink', hint: 'click to skip ahead', act: 'Click' },
  'custom-cursor': { c: 2, r: 2, bg: 'ink', hint: 'move over the links and the picture', act: 'Move' },
  'shine-sweep': { c: 2, r: 2, bg: 'ink', hint: 'hover the card or the button', act: 'Hover', hc: 'br' },
  'card-flip': { c: 2, r: 2, bg: 'ink', hint: 'hover, or click to flip', act: 'Hover or click' },
  'hold-to-confirm-button': { c: 2, r: 2, bg: 'ink', hint: 'press and hold, or let go early', act: 'Hold' },
  'confetti-burst': { c: 2, r: 2, bg: 'ink', hint: 'tick a task', act: 'Click' },
  'attention-pulse': { c: 2, r: 2, bg: 'ink', hint: 'hover or click the button', act: 'Hover or click' },
  'error-shake': { c: 2, r: 2, bg: 'ink', hint: 'press Join, then fix the email', act: 'Click or type' },
  'stateful-button': { c: 2, r: 2, bg: 'ink', hint: 'click Send', act: 'Click' },
  'animated-checkmark': { c: 2, r: 2, hint: 'press Replay, or the tick itself', act: 'Click' },
  'circular-progress-ring': { c: 2, r: 2, bg: 'ink', hint: 'pick a value', act: 'Click' },
  'like-heart-burst': { c: 2, r: 2, hint: 'tap the heart, tap again to undo', act: 'Click' },
  'copy-to-clipboard-feedback': { c: 2, r: 2, bg: 'ink', hint: 'click a copy button, then click again fast', act: 'Click' },
  'morphing-icon': { c: 2, r: 2, bg: 'ink', hint: 'click each icon', act: 'Click' },
  'press-feedback': { c: 2, r: 2, bg: 'ink', hint: 'press and hold each button', act: 'Hold' },
  'text-roll': { c: 2, r: 2, bg: 'ink', hint: 'hover or tab to a link', act: 'Hover' },
  'swipe-to-confirm': { c: 2, r: 2, bg: 'ink', hint: 'drag the handle all the way', act: 'Drag' },
  'ping-notification-dot': { c: 2, r: 1, hint: 'click the bell, then Live', act: 'Click' },
  'symbol-bounce': { c: 2, r: 2, bg: 'ink', hint: 'tap an icon: it fills and bounces once in place, tap again to undo', act: 'Click' },
  'symbol-wiggle': { c: 2, r: 2, bg: 'ink', hint: 'tap an icon: Mail rocks and counts up, the arrow nudges forward, the phone rocks', act: 'Click' },
  'variable-color-fill': { c: 2, r: 2, bg: 'ink', hint: 'tap Wi-Fi to connect or search again, switch Iterative and Cumulative, drag the volume', act: 'Click or drag', hc: 'bl' },
  'jiggle-mode': { c: 2, r: 2, bg: 'ink', hint: 'hold an icon until they all wiggle, then drag it to a new place; tap a minus to remove one, Done to stop. It plays by itself when idle', act: 'Hold', hc: 'tc' },
  'long-press-lift': { c: 2, r: 2, bg: 'ink', hint: 'press and hold a photo: it sinks, then lifts while the rest dims and the menu opens; let go early and it springs back. Right-click or Enter lifts at once', act: 'Hold', hc: 'bl' },
  'pull-to-refresh-spoke-spinner': { c: 2, r: 2, bg: 'ink', hint: 'a ghost finger plays it: drag the list down, the spokes appear one by one; let go past the line and it refreshes', act: 'Drag', hc: 'bl' },
  'dock-launch-bounce': { c: 2, r: 2, bg: 'ink', hint: 'click an app: it hops while it loads, then its window opens; click it again to quit (Terminal is the slow one)', act: 'Click' },
  'odometer-number': { c: 2, r: 2, bg: 'ink', hint: 'press plus, minus or shuffle', act: 'Click' },
  'text-shimmer': { c: 2, r: 2, bg: 'ink', hint: 'click a line to finish it', act: 'Click' },
  'scroll-progress-bar': { c: 2, r: 2, bg: 'ink', hint: 'auto scrolls the article: the bar under the header fills with it', act: 'Watch', hc: 'br' },
  'theme-toggle-reveal': { c: 2, r: 2, bg: 'ink', hint: 'click the sun or moon', act: 'Click', hc: 'bc' },
  'image-comparison-slider': { c: 2, r: 2, bg: 'ink', hint: 'drag the handle, or use the arrow keys', act: 'Drag', hc: 'bl' },
  'resizable-split-pane': { c: 2, r: 2, bg: 'ink', hint: 'drag the divider, use the arrow keys, double-click to reset', act: 'Drag', hc: 'bc' },
  'animated-list': { c: 2, r: 2, bg: 'ink', hint: 'add one, x to remove', act: 'Click', hc: 'bl' },
  'raymarched-sdf-scene': { c: 2, r: 2, bg: 'ink', hint: 'drag to orbit the camera, or use the arrow keys', act: 'Drag' },
  'liquid-mercury-metaballs': { c: 2, r: 2, bg: 'ink', hint: 'move to pull the fifth drop around', act: 'Move' },
  'refractive-glass-sphere': { c: 2, r: 2, bg: 'ink', hint: 'move to steer the glass ball over the pattern', act: 'Move' },
  'reflective-floor': { c: 2, r: 2, bg: 'ink', hint: 'move left and right to turn the object', act: 'Move' },
  'paper-cutout-parallax': { c: 2, r: 2, bg: 'ink', hint: 'move across the scene', act: 'Move' },
  'infinite-tunnel': { c: 2, r: 2, bg: 'ink', hint: 'move to bend the tunnel', act: 'Move' },
  'starfield-warp': { c: 2, r: 2, bg: 'ink', hint: 'press and hold to jump', act: 'Hold' },
  'scroll-fly-through': { c: 2, r: 2, bg: 'ink', hint: 'auto scrolls: the camera flies forward through cards at different depths, which come out of the fog and pass by', act: 'Watch' },
  'point-cloud-morph': { c: 2, r: 2, bg: 'ink', hint: 'move through the cloud to scatter it, click to morph now', act: 'Move or click' },
  'isometric-voxel-wave': { c: 2, r: 2, bg: 'ink', hint: 'move over the grid: the wave starts where you point, click for a splash', act: 'Move or click' },
  'dotted-globe-with-arcs': { c: 3, r: 2, bg: 'ink', hint: 'drag sideways to spin the globe, it coasts and then settles back to its slow turn', act: 'Drag', hc: 'bl' },
  'god-rays': { c: 3, r: 2, bg: 'ink', hint: 'move, or tap and drag sideways, to steer the sun: the beams swing through the gaps between the shapes', act: 'Move', hc: 'bl' },
  'water-caustics': { c: 3, r: 2, bg: 'ink', hint: 'click or tap the water to drop a ripple, or drag across it with the mouse', act: 'Click', hc: 'bl' },
  'bloom-glow': { c: 3, r: 2, bg: 'ink', hint: 'hover or tap a sign: its glow swells and lights the wall', act: 'Hover', hc: 'bl' },
  'bottom-sheet': { c: 2, r: 2, bg: 'ink', hint: 'drag the sheet up or down, or tap its handle: it snaps to peek, half or full, a fast flick goes further, and down past peek closes it', act: 'Drag' },
  'swipe-actions': { c: 2, r: 2, bg: 'ink', hint: 'drag a row left for Archive and Delete, right for Read (a quick flick works too); a long swipe left deletes it', act: 'Drag', hc: 'bl' },
  'typing-indicator': { c: 2, r: 2, bg: 'ink', hint: 'plays a chat: the three dots bounce while Hugo writes, then turn into his message', act: 'Watch', hc: 'bl' },
  'password-strength-meter': { c: 2, r: 2, bg: 'ink', hint: 'type a password: the bar fills and changes colour as it gets stronger, the eye shows the text', act: 'Type' },
  'border-beam': { c: 2, r: 2, bg: 'ink', hint: 'the light runs around the card edge and the button by itself', act: 'Watch' },
  'animated-beam': { c: 2, r: 2, bg: 'ink', hint: 'pulses flow from the three apps through the hub to you, on a loop', act: 'Watch' },
  'aurora-background': { c: 2, r: 2, bg: 'ink', hint: 'the coloured bands drift slowly behind the title', act: 'Watch' },
  'glitch-text': { c: 2, r: 2, bg: 'ink', hint: 'it glitches every few seconds by itself; hover or tap it for a full glitch', act: 'Hover or click' },
  'neon-text-glow': { c: 2, r: 2, bg: 'ink', hint: 'click the sign to switch the tube off and on: it stutters as it lights', act: 'Click' },
  'crt-scanlines': { c: 2, r: 2, bg: 'ink', hint: 'the screen types by itself; click it to change the phosphor colour', act: 'Click', hc: 'bl' },
  'dynamic-island-morph': { c: 2, r: 2, bg: 'ink', hint: 'plays by itself: the pill grows for music and a timer; click it to expand or collapse', act: 'Click' },
  'wheel-picker': { c: 2, r: 2, bg: 'ink', hint: 'spins by itself until you take over: drag or scroll a column, or use the arrow keys', act: 'Drag or scroll', hc: 'bl' },
  'rubber-band-overscroll': { c: 2, r: 2, bg: 'ink', hint: 'a ghost finger plays it: drag the list past either end and let go, it stretches and springs back', act: 'Drag', hc: 'bl' },
  'swipeable-card-stack': { c: 2, r: 2, bg: 'ink', hint: 'drag the top card left or right and let go, or use the buttons; it plays by itself when idle', act: 'Drag' },
  'retro-grid': { c: 3, r: 2, bg: 'ink', hint: 'the floor runs by itself; move the pointer sideways to steer toward the sun', act: 'Move' },
  'cloud-shader': { c: 3, r: 2, bg: 'ink', hint: 'the clouds drift by themselves; pick day, dusk or night, and tap Wind for a faster or slower sky', act: 'Click' },
  'procedural-flame': { c: 3, r: 2, bg: 'ink', hint: 'hover to stoke the fire, hold to make it roar; it leans toward the pointer', act: 'Hover or hold' },
  'verlet-rope': { c: 2, r: 2, bg: 'ink', hint: 'grab the ball or the rope, swing it and let go; the breeze keeps it moving', act: 'Drag' },
  'boids-flocking': { c: 3, r: 2, bg: 'ink', hint: 'the flock flies by itself; move the pointer into it and the birds scatter', act: 'Move' },
  'falling-sand': { c: 2, r: 2, bg: 'ink', hint: 'hold on the glass to pour coloured sand; the glass flips itself when the top is empty', act: 'Hold' },
  'reaction-diffusion': { c: 3, r: 2, bg: 'ink', hint: 'the coral grows by itself; drag to cut paths that grow back, or press Restart', act: 'Drag', hc: 'tl' }
};
/* ---------- subgroups ----------
   Related effects sit together inside their category, in this order (SUBS). Every effect has one subgroup (SUB). */
var SUBS = {
  essentials: ['Navigation', 'Menus and overlays', 'Buttons and actions', 'Form controls', 'Drag and drop', 'Feedback and loading', 'Content blocks', 'Page sections'],
  micro: ['Buttons', 'Success and celebration', 'Progress and attention', 'Icons and text', 'iOS interactions'],
  cursor: ['Cursor replacements', 'Trails and physics', 'Hover reactions'],
  scroll: ['Scroll-linked', 'Pinning and paging', 'Scroll physics'],
  text: ['Reveals and motion', 'Glow and glitch', 'Numbers and boards'],
  surface: ['Glass and materials', 'Filters', 'Animated backgrounds'],
  layout: ['Grids', 'Stacks and sliders'],
  motion: ['State and page transitions', 'Ambient motion'],
  depth: ['3D cards', 'Spatial scenes']
};
var SUB = {
  /* essentials: Navigation */
  'tab-underline-on-hover': 'Navigation',
  'sliding-tab-indicator': 'Navigation',
  'sticky-header': 'Navigation',
  'hamburger-menu': 'Navigation',
  'mega-menu': 'Navigation',
  'breadcrumb': 'Navigation',
  'tree-view': 'Navigation',
  'pagination': 'Navigation',
  'stepper': 'Navigation',
  'scroll-to-top-button': 'Navigation',
  /* essentials: Menus and overlays */
  'tooltip': 'Menus and overlays',
  'popover': 'Menus and overlays',
  'dropdown-menu': 'Menus and overlays',
  'context-menu': 'Menus and overlays',
  'modal-dialog': 'Menus and overlays',
  'drawer': 'Menus and overlays',
  'bottom-sheet': 'Menus and overlays',
  'backdrop': 'Menus and overlays',
  'command-palette': 'Menus and overlays',
  'cookie-banner': 'Menus and overlays',
  'toast': 'Menus and overlays',
  /* essentials: Buttons and actions */
  'call-to-action': 'Buttons and actions',
  'floating-action-button': 'Buttons and actions',
  'ripple': 'Buttons and actions',
  'focus-ring': 'Buttons and actions',
  'keyboard-key-hint': 'Buttons and actions',
  /* essentials: Form controls */
  'chip': 'Form controls',
  'toggle-switch': 'Form controls',
  'checkbox': 'Form controls',
  'radio-button': 'Form controls',
  'segmented-control': 'Form controls',
  'autocomplete': 'Form controls',
  'range-slider': 'Form controls',
  'wheel-picker': 'Form controls',
  'otp-input': 'Form controls',
  'floating-label-input': 'Form controls',
  'star-rating': 'Form controls',
  'password-strength-meter': 'Form controls',
  /* essentials: Drag and drop */
  'drag-handle': 'Drag and drop',
  'drag-preview': 'Drag and drop',
  'drop-zone': 'Drag and drop',
  'drag-indicator': 'Drag and drop',
  'drag-autoscroll': 'Drag and drop',
  /* essentials: Feedback and loading */
  'spinner': 'Feedback and loading',
  'typing-indicator': 'Feedback and loading',
  'skeleton-loader': 'Feedback and loading',
  'progress-bar': 'Feedback and loading',
  'badge': 'Feedback and loading',
  'empty-state': 'Feedback and loading',
  /* essentials: Content blocks */
  'avatar-stack': 'Content blocks',
  'accordion': 'Content blocks',
  'carousel': 'Content blocks',
  /* essentials: Page sections */
  'hero-section': 'Page sections',
  'scroll-reveal': 'Page sections',
  /* micro: Buttons */
  'press-feedback': 'Buttons',
  'stateful-button': 'Buttons',
  'hold-to-confirm-button': 'Buttons',
  'swipe-to-confirm': 'Buttons',
  'swipe-actions': 'Buttons',
  'copy-to-clipboard-feedback': 'Buttons',
  'error-shake': 'Buttons',
  /* micro: Success and celebration */
  'confetti-burst': 'Success and celebration',
  'animated-checkmark': 'Success and celebration',
  'like-heart-burst': 'Success and celebration',
  /* micro: Progress and attention */
  'circular-progress-ring': 'Progress and attention',
  'attention-pulse': 'Progress and attention',
  'ping-notification-dot': 'Progress and attention',
  /* micro: Icons and text */
  'morphing-icon': 'Icons and text',
  'symbol-bounce': 'Icons and text',
  'symbol-wiggle': 'Icons and text',
  'variable-color-fill': 'Icons and text',
  'text-roll': 'Icons and text',
  /* micro: iOS interactions */
  'jiggle-mode': 'iOS interactions',
  'long-press-lift': 'iOS interactions',
  'pull-to-refresh-spoke-spinner': 'iOS interactions',
  'dock-launch-bounce': 'iOS interactions',
  /* cursor: Cursor replacements */
  'custom-cursor': 'Cursor replacements',
  'blob-cursor': 'Cursor replacements',
  'lens': 'Cursor replacements',
  'spotlight-reveal': 'Cursor replacements',
  /* cursor: Trails and physics */
  'pixel-trail': 'Trails and physics',
  'gravity-trail': 'Trails and physics',
  'fluid-cursor': 'Trails and physics',
  'ripple-distortion': 'Trails and physics',
  'inertia-flick': 'Trails and physics',
  'verlet-rope': 'Trails and physics',
  /* cursor: Hover reactions */
  'cursor-glow-border': 'Hover reactions',
  'magnetic-button': 'Hover reactions',
  'dock-magnification': 'Hover reactions',
  'direction-aware-hover': 'Hover reactions',
  'focus-cards': 'Hover reactions',
  'canvas-reveal': 'Hover reactions',
  /* scroll: Scroll-linked */
  'parallax-scrolling': 'Scroll-linked',
  'tracing-beam': 'Scroll-linked',
  'kinetic-typography-on-scroll': 'Scroll-linked',
  'thread-unravel': 'Scroll-linked',
  'scroll-progress-bar': 'Scroll-linked',
  'scroll-velocity-marquee': 'Scroll-linked',
  /* scroll: Pinning and paging */
  'sticky-scroll-reveal': 'Pinning and paging',
  'scroll-stack': 'Pinning and paging',
  'section-hijack': 'Pinning and paging',
  /* scroll: Scroll physics */
  'rubber-band-overscroll': 'Scroll physics',
  /* text: Reveals and motion */
  'text-scramble': 'Reveals and motion',
  'split-text-animation': 'Reveals and motion',
  'dia-text-reveal': 'Reveals and motion',
  'typewriter': 'Reveals and motion',
  'text-shimmer': 'Reveals and motion',
  'ghost-trails': 'Reveals and motion',
  /* text: Numbers and boards */
  'count-up-number': 'Numbers and boards',
  'odometer-number': 'Numbers and boards',
  'split-flap-board': 'Numbers and boards',
  /* text: Glow and glitch */
  'glitch-text': 'Glow and glitch',
  'neon-text-glow': 'Glow and glitch',
  /* surface: Glass and materials */
  'glassmorphism': 'Glass and materials',
  'liquid-glass': 'Glass and materials',
  'neumorphism': 'Glass and materials',
  'holographic-card': 'Glass and materials',
  'metallic-paint': 'Glass and materials',
  'shine-sweep': 'Glass and materials',
  'border-beam': 'Glass and materials',
  /* surface: Filters */
  'progressive-blur': 'Filters',
  'gooey-filter': 'Filters',
  'datamosh': 'Filters',
  'crt-scanlines': 'Filters',
  /* surface: Animated backgrounds */
  'aurora-background': 'Animated backgrounds',
  'retro-grid': 'Animated backgrounds',
  'cloud-shader': 'Animated backgrounds',
  'procedural-flame': 'Animated backgrounds',
  /* layout: Grids */
  'bento-grid': 'Grids',
  'layout-grid': 'Grids',
  'staggered-perspective-grid': 'Grids',
  /* layout: Stacks and sliders */
  'card-stack': 'Stacks and sliders',
  'swipeable-card-stack': 'Stacks and sliders',
  'image-comparison-slider': 'Stacks and sliders',
  'resizable-split-pane': 'Stacks and sliders',
  /* motion: State and page transitions */
  'view-transitions': 'State and page transitions',
  'clip-path-polygon-reveal': 'State and page transitions',
  'dynamic-island-morph': 'State and page transitions',
  'theme-toggle-reveal': 'State and page transitions',
  'animated-list': 'State and page transitions',
  /* motion: Ambient motion */
  'marquee': 'Ambient motion',
  'animated-beam': 'Ambient motion',
  'physics-particles': 'Ambient motion',
  'boids-flocking': 'Ambient motion',
  'falling-sand': 'Ambient motion',
  'reaction-diffusion': 'Ambient motion',
  'disintegrating-gallery': 'Ambient motion',
  /* depth: 3D cards */
  'tilt-card': '3D cards',
  'card-flip': '3D cards',
  'sticker-peel': '3D cards',
  /* depth: Spatial scenes */
  'orbital-gallery': 'Spatial scenes',
  'webgpu-cloth-carousel': 'Spatial scenes',
  'magnet-lines': 'Spatial scenes',
  'raymarched-sdf-scene': 'Spatial scenes',
  'liquid-mercury-metaballs': 'Glass and materials',
  'refractive-glass-sphere': 'Glass and materials',
  'reflective-floor': 'Spatial scenes',
  'paper-cutout-parallax': 'Spatial scenes',
  'infinite-tunnel': 'Ambient motion',
  'starfield-warp': 'Ambient motion',
  'scroll-fly-through': 'Scroll-linked',
  'point-cloud-morph': 'Ambient motion',
  'isometric-voxel-wave': 'Spatial scenes',
  'dotted-globe-with-arcs': 'Spatial scenes',
  'god-rays': 'Filters',
  'water-caustics': 'Glass and materials',
  'bloom-glow': 'Filters'
};
var TILT_FIRST = 'tilt-card';

/* ---------- runtime helpers ---------- */
var loops = [];
(function tick(t) { for (var i = 0; i < loops.length; i++) { var l = loops[i]; if (l.cx.vis) l.fn(t); } requestAnimationFrame(tick); })(0);

function Ctx(stage) {
  var self = this; this.stage = stage; this.vis = true; this.offs = []; this.mine = [];
  if (!stage._sg) stage._sg = { on: false, via: '', enter: 0, subs: [], scanned: false };
  this.offs.push(function () { if (SG.on === stage) sgSet(stage, false); if (SG.hover === stage) SG.hover = null; });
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
/* ---------- scroll guard ----------
   A tile never traps page scrolling. Its inner scroll areas (x.scrollArea) stay overflow:hidden, so a wheel or a swipe
   over them scrolls the page natively, until the tile is engaged: the mouse rested on it for 350 ms with no page scroll
   in the last 500 ms, or it was clicked, tapped or reached with Tab. Wheel handlers that capture the wheel (x.wheel)
   only run while it is engaged. At the inner content's top or bottom edge the wheel goes back to the page, and leaving
   the tile (or tapping elsewhere) disengages it. One shared tracker serves every tile. */
var SG = { hover: null, on: null, last: -1e9, timer: 0, downT: -1e9, keyT: -1e9, mx: -1, my: -1, anim: null, moveT: -1e9, pageT: -1e9, ownT: -1e9 };
function sgAt(e) { // true for a real pointer move (Chrome sends pointerover with the same point after the page scrolls)
  if (Math.abs(e.clientX - SG.mx) < 1 && Math.abs(e.clientY - SG.my) < 1) return false;
  SG.mx = e.clientX; SG.my = e.clientY; SG.moveT = performance.now(); return true;
}
function sgStage(t) { var s = t && t.closest ? t.closest('.stage') : null; return s && s._sg ? s : null; }
function sgGuarded(st) { return !!st.querySelector('.sg-s, .sg-z, .sg-zx, .sg-t'); }
function sgScan(st) { // tag inner scroll areas a demo did not register itself (lists that appear later, for example)
  var R = st.getBoundingClientRect(), big = R.width * R.height * .15;
  [].forEach.call(st.querySelectorAll('*'), function (n) {
    if (n.classList.contains('sg-s') || n.classList.contains('sg-t')) return;
    var c = getComputedStyle(n), o = c.overflowY; if (o === 'auto' || o === 'scroll') { n.classList.add('sg-s'); return; }
    // a large area that takes every finger move (touch-action: none) would stop a swipe from scrolling the page
    if (c.touchAction === 'none' && big) { var r = n.getBoundingClientRect(); if (r.width * r.height > big) n.classList.add('sg-t'); }
  });
}
function sgSet(st, on, via) {
  var g = st && st._sg; if (!g || g.on === on) return;
  if (on) { sgScan(st); if (!sgGuarded(st)) return; if (SG.on && SG.on !== st) sgSet(SG.on, false); SG.on = st; g.via = via; }
  else if (SG.on === st) SG.on = null;
  g.on = on; st.classList.toggle('sg-on', on);
  g.subs.slice().forEach(function (f) { f(on, via); });
}
function sgDwell() {
  clearTimeout(SG.timer);
  var st = SG.hover; if (!st || !st._sg || st._sg.on) return;
  if (SG.moveT < SG.pageT) return; // the page scrolled under a still pointer: wait for a real move
  var wait = Math.max(st._sg.enter + 350, SG.last + 500) - performance.now();
  if (wait > 0) { SG.timer = setTimeout(sgDwell, wait + 10); return; }
  var under = SG.mx >= 0 ? document.elementFromPoint(SG.mx, SG.my) : null; // the page may have moved another tile under the pointer
  if (under && !st.contains(under)) { sgHover(sgStage(under)); return; }
  sgSet(st, true, 'dwell');
}
function sgHover(st) {
  if (st === SG.hover) return;
  var old = SG.hover; SG.hover = st;
  if (old && old._sg && old._sg.on && old._sg.via !== 'focus') sgSet(old, false);
  if (st) { if (!st._sg.scanned) { st._sg.scanned = true; sgScan(st); } st._sg.enter = performance.now(); }
  sgDwell();
}
function sgHand(st, dy) { // send this wheel step to the page (or the inspector body) with a short glide
  var box = null, p = st.parentElement;
  for (; p && p !== document.body; p = p.parentElement) { var o = getComputedStyle(p).overflowY; if ((o === 'auto' || o === 'scroll') && p.scrollHeight > p.clientHeight) { box = p; break; } }
  var A = SG.anim;
  if (!A || A.box !== box) { if (A) cancelAnimationFrame(A.raf); A = SG.anim = { box: box, left: 0, raf: 0 }; }
  function by(d) { SG.ownT = performance.now(); if (box) box.scrollTop += d; else window.scrollBy(0, d); }
  if (RM || Math.abs(dy) < 40) { by(dy); return; }
  A.left += dy;
  if (!A.raf) A.raf = requestAnimationFrame(function step() {
    var d = Math.abs(A.left) < 2 ? A.left : A.left * .28; A.left -= d; by(d);
    A.raf = A.left ? requestAnimationFrame(step) : 0;
  });
}
document.addEventListener('scroll', function (e) { // any scroll that is not a demo's own scroller counts as page scrolling
  if (e.target !== document && sgStage(e.target)) return;
  SG.last = performance.now(); if (SG.last - SG.ownT > 120) SG.pageT = SG.last; // the hand-back glide is not the user scrolling
  if (SG.hover) sgDwell();
}, { capture: true, passive: true });
window.addEventListener('wheel', function (e) {
  var st = sgStage(e.target); // no SG.mx here: rounded wheel coordinates would look like a pointer move
  if (!st || !st._sg.on) {
    SG.last = SG.pageT = performance.now(); // a wheel over the page, or passing over a tile, belongs to the page (even at the page end)
    if (st && e.target.closest('.sg-z')) e.stopPropagation(); // keep demo wheel handlers out of it: the page scrolls natively
    if (SG.hover) sgDwell();
    return;
  }
  var dy = e.deltaY * (e.deltaMode === 1 ? 40 : e.deltaMode === 2 ? innerHeight : 1);
  if (!dy || Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
  if (st._sg.via === 'focus' && (SG.hover !== st || SG.moveT < SG.pageT || performance.now() - Math.max(st._sg.enter, SG.last) < 350)) { // reached by Tab: the wheel stays the page's until a hover rest
    e.preventDefault(); e.stopPropagation(); sgHand(st, dy); SG.last = SG.pageT = performance.now(); return;
  }
  var sc = e.target.closest('.sg-s'); if (!sc || !st.contains(sc)) return; // a capturing demo decides for itself
  var max = sc.scrollHeight - sc.clientHeight;
  if (dy > 0 ? sc.scrollTop >= max - 1 : sc.scrollTop <= .5) { e.preventDefault(); sgSet(st, false); sgHand(st, dy); SG.last = SG.pageT = performance.now(); }
}, { capture: true, passive: false });
window.addEventListener('wheel', function (e) { // a capturing demo let a vertical wheel through (first or last panel): the page has it now
  var st = SG.on; if (!st || e.defaultPrevented || Math.abs(e.deltaX) >= Math.abs(e.deltaY) || !st.contains(e.target) || !e.target.closest('.sg-z')) return;
  sgSet(st, false); SG.last = SG.pageT = performance.now();
}, { passive: true });
document.addEventListener('pointerover', function (e) { if (e.pointerType !== 'touch') { var mv = sgAt(e), st = sgStage(e.target); if (st !== SG.hover) sgHover(st); else if (mv && st && !st._sg.on) sgDwell(); } }, true);
document.addEventListener('pointermove', function (e) { if (e.pointerType !== 'touch') { var mv = sgAt(e); if (!SG.hover) sgHover(sgStage(e.target)); else if (mv && !SG.hover._sg.on) sgDwell(); } }, { capture: true, passive: true });
document.addEventListener('pointerout', function (e) { if (e.pointerType !== 'touch' && !e.relatedTarget) { SG.mx = -1; sgHover(null); } }, true);
document.addEventListener('pointerdown', function (e) {
  SG.downT = performance.now(); SG.downType = e.pointerType; // Safari sends click as a plain MouseEvent, so remember the pointer type here
  var st = sgStage(e.target);
  if (SG.on && SG.on !== st) sgSet(SG.on, false); // a click or tap elsewhere hands scrolling back
  if (st && e.pointerType !== 'touch') sgSet(st, true, 'click'); // a finger waits for the tap: a swipe must still scroll the page
}, true);
document.addEventListener('click', function (e) { var st = sgStage(e.target); if (st && SG.downType === 'touch' && performance.now() - SG.downT < 1500) sgSet(st, true, 'tap'); }, true);
document.addEventListener('keydown', function (e) { if (e.key === 'Tab') SG.keyT = performance.now(); }, true);
document.addEventListener('focusin', function (e) { var st = sgStage(e.target); if (st && performance.now() - SG.keyT < 400) sgSet(st, true, 'focus'); }, true);
document.addEventListener('focusout', function (e) {
  var st = sgStage(e.target);
  if (st && st !== sgStage(e.relatedTarget) && st._sg.on && st._sg.via === 'focus') { if (SG.hover === st) st._sg.via = 'dwell'; else sgSet(st, false); } // still hovered: it stays engaged as a hover, so leaving ends it
}, true);
Ctx.prototype.scrollArea = function (node) { node.classList.add('sg-s'); return node; };
Ctx.prototype.dragArea = function (node) { node.classList.add('sg-t'); return node; }; // a large touch-action:none area: a finger drags it only after a tap
Ctx.prototype.wheel = function (node, fn, horizontal) { // a wheel handler that may preventDefault: it only runs while the tile is engaged
  var g = this.stage._sg; node.classList.add(horizontal ? 'sg-zx' : 'sg-z'); // sg-zx: only takes sideways wheels, so no scroll cue
  this.on(node, 'wheel', function (e) { if (g.on) fn(e); }, { passive: false });
};
Ctx.prototype.engaged = function () { return this.stage._sg.on; };
Ctx.prototype.onEngage = function (fn) { var subs = this.stage._sg.subs; subs.push(fn); this.offs.push(function () { var i = subs.indexOf(fn); if (i >= 0) subs.splice(i, 1); }); };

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
    leave: function () { if (hot) hot.classList.remove('hot'); hot = null; tw = th = 34; tx = bc.clientWidth / 2; ty = bc.clientHeight / 2; }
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
  var real = false, lastC = null;
  function light(px, py) {
    var cx = Math.floor(px / cell), cy = Math.floor(py / cell), c = cells[cy * cols + cx];
    if (!c || cx < 0 || cx >= cols || c === lastC) return; lastC = c;
    hue = (hue + 7) % 360;
    c.style.transition = 'none'; c.style.background = 'hsl(' + (hue) + ' 100% 66%)'; void c.offsetWidth;
    c.style.transition = 'background 2s cubic-bezier(.55, 0, .8, .4)'; c.style.background = 'transparent'; // stays bright for about half a second, then fades
  }
  x.on(st, 'pointermove', function (e) { var r = st.getBoundingClientRect(); real = true; light(e.clientX - r.left, e.clientY - r.top); });
  x.loop(function (t) { // idle figure of eight until the first real move
    if (real || RM || !cols || !x.vis) return;
    var w = st.clientWidth, h = st.clientHeight;
    light(w / 2 + Math.sin(t / 1100) * w * .3, h / 2 + Math.sin(t / 550) * h * .24);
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
  var open = null; // touch: the cell whose overlay is in
  function out(c, e) { var o = $('.dh-o', c), s = side(c, e); o.textContent = 'out ' + s; o.style.transition = 'transform .45s cubic-bezier(.16,1,.3,1)'; o.style.transform = T[s]; if (open === c) open = null; }
  [].slice.call(st.querySelectorAll('.dh-c')).forEach(function (c) {
    var o = $('.dh-o', c);
    x.on(c, 'pointerenter', function (e) {
      if (e.pointerType === 'touch') { if (open === c) { out(c, e); return; } if (open) out(open, e); open = c; } // a finger lifts at once: each tap moves the overlay
      var s = side(c, e); o.style.transition = 'none'; o.style.transform = T[s]; o.textContent = 'from ' + s; void o.offsetWidth; o.style.transition = 'transform .45s cubic-bezier(.16,1,.3,1)'; o.style.transform = 'none'; });
    x.on(c, 'pointerleave', function (e) { if (e.pointerType !== 'touch') out(c, e); });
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
  st.innerHTML = '<div class="cr"><div class="cr-l">' + (matchMedia('(hover: none)').matches ? 'Tap' : 'Hover') + ' to fill</div></div>';
  var box = $('.cr', st), cs = 10, cells = [], p = 0, tgt = 0, ox = .5, oy = .5, last = 0, cv, dirty = true;
  var pal = ['#c8ff2e', '#3de0ff', '#ff4fa3'];
  cv = x.canvas(box, function (o) {
    cells = []; var cols = Math.ceil(o.w / cs), rows = Math.ceil(o.h / cs);
    for (var j = 0; j < rows; j++) for (var i = 0; i < cols; i++) cells.push({ i: i, j: j, r: Math.random(), c: pal[(Math.random() * 3) | 0] });
    dirty = true;
  });
  cv.c.style.position = 'absolute'; cv.c.style.inset = '0';
  x.pointer(box, { enter: function (px, py, e, r) { if (e.pointerType === 'touch') return; ox = px / r.width; oy = py / r.height; tgt = 1; }, leave: function (e) { if (e.pointerType !== 'touch') tgt = 0; } });
  x.on(box, 'click', function (e) { if (SG.downType !== 'touch') return; var r = box.getBoundingClientRect(); ox = (e.clientX - r.left) / r.width; oy = (e.clientY - r.top) / r.height; tgt = tgt ? 0 : 1; }); // a finger leaves at once: a tap toggles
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
  st.innerHTML = '<div class="mq" aria-hidden="true"><div class="mq-row">' + a + a + a + '</div><div class="mq-row o">' + b + b + b + '</div><div class="mq-rail"><i></i></div></div>';
  // the demo scrolls a virtual page by itself (the rail shows it): calm, a run down, calm, a quick rewind up, forever
  var rows = [].slice.call(st.querySelectorAll('.mq-row')), thumb = $('.mq-rail i', st), pos = [0, 0], v = 0, lastY = 0, dir = 1, last = 0, LEN = 2200;
  var cyc = autoCycle(function () { return LEN; }, { speed: 1000, rest: 1100, hold: 1300 });
  x.loop(function (t) {
    var dt = last ? clamp(t - last, 1, 50) : 16.7; last = t;
    var p = RM ? 0 : cyc(t), y = p * LEN, dy = (y - lastY) * 16.7 / dt; lastY = y; v += (dy - v) * .12;
    if (Math.abs(v) < .01) v = 0;
    if (Math.abs(v) > .5) dir = v > 0 ? 1 : -1;
    var speed = (RM ? .35 : 1.1) + Math.min(Math.abs(v), 90) * .55; // reduced motion: a slow drift, no bursts
    thumb.style.transform = 'translateY(' + (p * 300).toFixed(1) + '%)';
    rows.forEach(function (r, i) {
      var seg = r.firstChild.offsetWidth || 1; pos[i] += speed * dir * (i ? -1 : 1) * dt / 16.7;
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
    if (RM) { q = []; out.textContent = nt; } // reduced motion: the new phrase is shown at once, no flicker and no autoplay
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
  var s = x.scrollArea($('.pb-s', st)), dir = 1, hold = 0;
  x.on(s, 'wheel', function () { hold = 120; }, { passive: true }); x.on(s, 'pointerdown', function () { hold = 200; }); x.on(s, 'touchmove', function () { hold = 200; }, { passive: true });
  x.loop(function () { if (RM || x.engaged()) return; /* engaged: the list is yours, the idle drift stops */ if (hold > 0) { hold--; return; } s.scrollTop += .5 * dir; if (s.scrollTop + s.clientHeight >= s.scrollHeight - 1) dir = -1; else if (s.scrollTop <= 0) dir = 1; });
};
CODE['progressive-blur'] = '/* stack layers; each blurs a bit more and is masked to its own band */\n.edge { position: absolute; left: 0; right: 0; bottom: 0; height: 110px; pointer-events: none; }\n.edge i { position: absolute; inset: 0; }\n.edge i:nth-child(1) { backdrop-filter: blur(.5px);\n  mask-image: linear-gradient(to bottom, transparent 0%,  #000 16.6%, #000 33%, transparent 50%); }\n.edge i:nth-child(2) { backdrop-filter: blur(1px);\n  mask-image: linear-gradient(to bottom, transparent 16%, #000 33%, #000 50%, transparent 66%); }\n.edge i:nth-child(3) { backdrop-filter: blur(2px);\n  mask-image: linear-gradient(to bottom, transparent 33%, #000 50%, #000 66%, transparent 83%); }\n.edge i:nth-child(4) { backdrop-filter: blur(4px);\n  mask-image: linear-gradient(to bottom, transparent 50%, #000 66%, #000 83%, transparent 100%); }\n.edge i:nth-child(5) { backdrop-filter: blur(8px);\n  mask-image: linear-gradient(to bottom, transparent 66%, #000 83%); }\n.edge i:nth-child(6) { backdrop-filter: blur(16px);\n  mask-image: linear-gradient(to bottom, transparent 83%, #000 100%); }';

demos['gooey-filter'] = function (st, x) {
  var bs = '', sizes = [64, 38, 30, 44, 26, 34, 52];
  sizes.forEach(function (s, i) { bs += '<i class="gy-b" style="width:' + s + 'px;height:' + s + 'px;background:' + (i === 0 ? '#c8ff2e' : ['#9a7bff', '#3de0ff', '#ff4fa3', '#9a7bff', '#3de0ff'][i % 5]) + '"></i>'; });
  st.innerHTML = '<div class="gy"><div class="gy-g">' + bs + '</div><div class="gy-lab">Lime blob follows you. Bring it near the others.</div></div>';
  var gy = $('.gy', st), blobs = [].slice.call(st.querySelectorAll('.gy-b')), mx = null, my = 0, cx = 0, cy = 0, init = false;
  x.pointer(gy, { move: function (px, py) { mx = px; my = py; }, leave: function () { mx = null; } });
  x.loop(function (t) {
    if (RM) t = 0; // reduced motion: no idle orbit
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
    if (RM) t = 0; // reduced motion: no idle orbit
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
  var sc = x.scrollArea($('.sth', st));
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
  x.dragArea($('.drw-hd', st)); // touch-action:none header: a swipe on it scrolls the page until the tile is tapped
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
  st.innerHTML = '<div class="spn" role="status" aria-label="Loading"><div class="spn-row" aria-hidden="true">' +
    '<div class="spn-k">' + ring + '<em>ring</em></div>' +
    '<div class="spn-k"><span class="spn-dots"><i></i><i></i><i></i></span><em>dots</em></div>' +
    '<div class="spn-k"><span class="spn-spk">' + spokes + '</span><em>spokes</em></div></div></div>';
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
  var cm = $('.cmdk', st), trig = $('.cmdk-trig', st), inp = $('.cmdk-in input', st), list = x.scrollArea($('.cmdk-l', st)), pan = $('.cmdk-pan', st), toast = $('.cmdk-toast', st), scrim = $('.cmdk-scrim', st);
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
  x.scrollArea($('.fab-list', st));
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
  var root = $('.stt', st), s = x.scrollArea($('.stt-s', st)), b = $('.stt-b', st), shown = false;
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

/* ===== port g1 ===== */
/* ---------- ported: fluid cursor, gravity trail, parallax scrolling ---------- */
demos['fluid-cursor'] = function (st, x) {
  st.innerHTML = '<div class="fld" tabindex="0" role="application" aria-label="Fluid. Move the pointer to stir it, click to splash. With the keyboard, arrow keys stir and Enter splashes."><div class="fld-word">Stir</div><canvas class="fld-c"></canvas><p class="fld-msg" hidden>This browser has no WebGL2 with float textures, so the fluid cannot run here.</p></div>';
  var box = st.firstChild, cv = $('.fld-c', st), msg = $('.fld-msg', st);
  function fail() { cv.hidden = true; msg.hidden = false; ['tabindex', 'role', 'aria-label'].forEach(function (a) { box.removeAttribute(a); }); } // nothing to control: not focusable
  var gl = null;
  try { gl = cv.getContext('webgl2', { alpha: true, premultipliedAlpha: true, antialias: false, depth: false, stencil: false }); } catch (err) { gl = null; }
  if (!gl || !(gl.getExtension('EXT_color_buffer_float') || gl.getExtension('EXT_color_buffer_half_float'))) return fail();
  var lose = gl.getExtension('WEBGL_lose_context');
  x.offs.push(function () { if (lose) lose.loseContext(); });

  var HEAD = '#version 300 es\nprecision highp float;precision highp sampler2D;in vec2 vUv,vL,vR,vT,vB;out vec4 o;';
  var VS_SRC = '#version 300 es\nin vec2 aP;uniform vec2 tx;out vec2 vUv,vL,vR,vT,vB;void main(){vUv=aP*.5+.5;vL=vUv-vec2(tx.x,0.);vR=vUv+vec2(tx.x,0.);vT=vUv+vec2(0.,tx.y);vB=vUv-vec2(0.,tx.y);gl_Position=vec4(aP,0.,1.);}';
  var FS = {
    splat: 'uniform sampler2D T;uniform float ar,rad;uniform vec3 col;uniform vec2 pt;void main(){vec2 p=vUv-pt;p.x*=ar;o=vec4(texture(T,vUv).xyz+exp(-dot(p,p)/rad)*col,1.);}',
    adv: 'uniform sampler2D V,S;uniform vec2 vt;uniform float dt,dis;void main(){vec2 c=vUv-dt*texture(V,vUv).xy*vt;o=texture(S,c)/(1.+dis*dt);}',
    div: 'uniform sampler2D V;void main(){float L=texture(V,vL).x,R=texture(V,vR).x,T=texture(V,vT).y,B=texture(V,vB).y;vec2 C=texture(V,vUv).xy;if(vL.x<0.)L=-C.x;if(vR.x>1.)R=-C.x;if(vT.y>1.)T=-C.y;if(vB.y<0.)B=-C.y;o=vec4(.5*(R-L+T-B),0.,0.,1.);}',
    curl: 'uniform sampler2D V;void main(){float L=texture(V,vL).y,R=texture(V,vR).y,T=texture(V,vT).x,B=texture(V,vB).x;o=vec4(.5*(R-L-T+B),0.,0.,1.);}',
    vort: 'uniform sampler2D V,C;uniform float cu,dt;void main(){float L=texture(C,vL).x,R=texture(C,vR).x,T=texture(C,vT).x,B=texture(C,vB).x,M=texture(C,vUv).x;vec2 f=.5*vec2(abs(T)-abs(B),abs(R)-abs(L));f/=length(f)+.0001;f*=cu*M;f.y*=-1.;vec2 v=texture(V,vUv).xy+f*dt;o=vec4(clamp(v,-1000.,1000.),0.,1.);}',
    prs: 'uniform sampler2D P,D;void main(){float L=texture(P,vL).x,R=texture(P,vR).x,T=texture(P,vT).x,B=texture(P,vB).x,d=texture(D,vUv).x;o=vec4((L+R+B+T-d)*.25,0.,0.,1.);}',
    grad: 'uniform sampler2D P,V;void main(){float L=texture(P,vL).x,R=texture(P,vR).x,T=texture(P,vT).x,B=texture(P,vB).x;o=vec4(texture(V,vUv).xy-vec2(R-L,T-B),0.,1.);}',
    clr: 'uniform sampler2D T;uniform float k;void main(){o=k*texture(T,vUv);}',
    show: 'uniform sampler2D T;void main(){vec3 c=texture(T,vUv).rgb;float l=length(texture(T,vL).rgb),r=length(texture(T,vR).rgb),t=length(texture(T,vT).rgb),b=length(texture(T,vB).rgb);vec3 n=normalize(vec3(l-r,b-t,length(vR-vL)*4.));c*=clamp(dot(n,normalize(vec3(.35,.55,1.)))+.45,.8,1.25);c=1.-exp(-1.35*c);o=vec4(c,max(c.r,max(c.g,c.b)));}'
  };
  var P = {};
  function compile(type, src) { var s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error('shader'); return s; }
  try {
    var vs = compile(gl.VERTEX_SHADER, VS_SRC);
    Object.keys(FS).forEach(function (k) {
      var p = gl.createProgram(); gl.attachShader(p, vs); gl.attachShader(p, compile(gl.FRAGMENT_SHADER, HEAD + FS[k])); gl.bindAttribLocation(p, 0, 'aP'); gl.linkProgram(p);
      if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error('link');
      var u = {}, n = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS);
      for (var i = 0; i < n; i++) { var nm = gl.getActiveUniform(p, i).name; u[nm] = gl.getUniformLocation(p, nm); }
      P[k] = { p: p, u: u };
    });
  } catch (err) { return fail(); }
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
  gl.disable(gl.BLEND);

  function fbo(w, h, lin) {
    var t = gl.createTexture(), f = gl.createFramebuffer(), fl = lin ? gl.LINEAR : gl.NEAREST;
    gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, t);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, fl); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, fl);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA16F, w, h, 0, gl.RGBA, gl.HALF_FLOAT, null);
    gl.bindFramebuffer(gl.FRAMEBUFFER, f); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, t, 0);
    if (gl.checkFramebufferStatus(gl.FRAMEBUFFER) !== gl.FRAMEBUFFER_COMPLETE) throw new Error('fbo');
    gl.viewport(0, 0, w, h); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT);
    return { t: t, f: f, w: w, h: h, tx: [1 / w, 1 / h] };
  }
  function dbl(w, h, lin) { var d = { r: fbo(w, h, lin), w: fbo(w, h, lin), tx: [1 / w, 1 / h] }; d.swap = function () { var s = d.r; d.r = d.w; d.w = s; }; return d; }
  function kill(f) { gl.deleteTexture(f.t); gl.deleteFramebuffer(f.f); }
  function bind(unit, f) { gl.activeTexture(gl.TEXTURE0 + unit); gl.bindTexture(gl.TEXTURE_2D, f.t); return unit; }
  function use(k, tx) { gl.useProgram(P[k].p); gl.uniform2fv(P[k].u.tx, tx); return P[k].u; }
  function blit(f) {
    if (f) { gl.bindFramebuffer(gl.FRAMEBUFFER, f.f); gl.viewport(0, 0, f.w, f.h); }
    else { gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.viewport(0, 0, cv.width, cv.height); }
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  }

  // RM: no idle stirring, and ink rests in place instead of swirling away
  var CFG = { F: 6000, RAD: .0028, VD: .3, DD: RM ? .45 : .8, CURL: RM ? 5 : 9, ITER: 20 };
  var W = 0, H = 0, vel = null, dye = null, prs = null, dv = null, cu = null, seeded = false;
  function res(r) { var a = cv.width / cv.height, lo = Math.round(r), hi = Math.round(r * (a < 1 ? 1 / a : a)); return a >= 1 ? [hi, lo] : [lo, hi]; }
  function size() {
    var dpr = Math.min(2, window.devicePixelRatio || 1), w = box.clientWidth, h = box.clientHeight;
    if (!w || !h || gl.isContextLost()) return;
    var cw = Math.round(w * dpr), ch = Math.round(h * dpr);
    W = w; H = h;
    if (vel && cw === cv.width && ch === cv.height) return;
    cv.width = cw; cv.height = ch;
    try {
      [vel, dye, prs].forEach(function (d) { if (d) { kill(d.r); kill(d.w); } }); [dv, cu].forEach(function (f) { if (f) kill(f); });
      var s = res(128), d = res(Math.min(512, Math.min(cw, ch)));
      vel = dbl(s[0], s[1], true); prs = dbl(s[0], s[1], false); dv = fbo(s[0], s[1], false); cu = fbo(s[0], s[1], false); dye = dbl(d[0], d[1], true);
    } catch (err) { vel = null; return fail(); }
    if (!seeded) { seeded = true; for (var i = 0; i < 5; i++) { var a = Math.random() * 6.2832, sp = RM ? 0 : 420; splat(.15 + Math.random() * .7, .2 + Math.random() * .6, Math.cos(a) * sp, Math.sin(a) * sp, scale(PAL[i % PAL.length], .9)); } }
  }
  var PAL = [[.78, 1, .18], [1, .31, .64], [.24, .88, 1], [.6, .48, 1], [1, .48, .24]];
  function scale(c, k) { return [c[0] * k, c[1] * k, c[2] * k]; }
  function color(t, k) { var f = t / 1600, i = Math.floor(f) % PAL.length, j = (i + 1) % PAL.length, m = f - Math.floor(f), a = PAL[i], b = PAL[j]; m = m * m * (3 - 2 * m); return [(a[0] + (b[0] - a[0]) * m) * k, (a[1] + (b[1] - a[1]) * m) * k, (a[2] + (b[2] - a[2]) * m) * k]; }
  function splat(u, v, vx, vy, c) {
    var ar = cv.width / cv.height, rad = CFG.RAD * (ar > 1 ? ar : 1), U = use('splat', vel.tx);
    gl.uniform1i(U.T, bind(0, vel.r)); gl.uniform1f(U.ar, ar); gl.uniform1f(U.rad, rad); gl.uniform2f(U.pt, u, v); gl.uniform3f(U.col, vx, vy, 0); blit(vel.w); vel.swap();
    U = use('splat', dye.tx); gl.uniform1i(U.T, bind(0, dye.r)); gl.uniform3f(U.col, c[0], c[1], c[2]); gl.uniform1f(U.ar, ar); gl.uniform1f(U.rad, rad); gl.uniform2f(U.pt, u, v); blit(dye.w); dye.swap();
  }
  // a pointer move in CSS px becomes a splat whose force follows the move
  function splatPx(px, py, dxp, dyp, c) {
    var ar = W / H, dx = dxp / W, dy = -dyp / H;
    if (ar < 1) dx *= ar; if (ar > 1) dy /= ar;
    splat(px / W, 1 - py / H, dx * CFG.F, dy * CFG.F, c);
  }
  function step(dt) {
    var U = use('curl', vel.tx); gl.uniform1i(U.V, bind(0, vel.r)); blit(cu);
    U = use('vort', vel.tx); gl.uniform1i(U.V, bind(0, vel.r)); gl.uniform1i(U.C, bind(1, cu)); gl.uniform1f(U.cu, CFG.CURL); gl.uniform1f(U.dt, dt); blit(vel.w); vel.swap();
    U = use('div', vel.tx); gl.uniform1i(U.V, bind(0, vel.r)); blit(dv);
    U = use('clr', vel.tx); gl.uniform1i(U.T, bind(0, prs.r)); gl.uniform1f(U.k, .8); blit(prs.w); prs.swap();
    U = use('prs', vel.tx); gl.uniform1i(U.D, bind(1, dv));
    for (var i = 0; i < CFG.ITER; i++) { gl.uniform1i(U.P, bind(0, prs.r)); blit(prs.w); prs.swap(); }
    U = use('grad', vel.tx); gl.uniform1i(U.P, bind(0, prs.r)); gl.uniform1i(U.V, bind(1, vel.r)); blit(vel.w); vel.swap();
    U = use('adv', vel.tx); gl.uniform2fv(U.vt, vel.tx); gl.uniform1f(U.dt, dt);
    gl.uniform1i(U.V, bind(0, vel.r)); gl.uniform1i(U.S, bind(0, vel.r)); gl.uniform1f(U.dis, CFG.VD); blit(vel.w); vel.swap();
    gl.uniform1i(U.V, bind(0, vel.r)); gl.uniform1i(U.S, bind(1, dye.r)); gl.uniform1f(U.dis, CFG.DD); blit(dye.w); dye.swap();
  }

  var p = { in: false, x: 0, y: 0, sx: 0, sy: 0, mv: false, at: -1e9, burst: null }, ghost = null, last = 0;
  x.pointer(box, {
    enter: function (px, py) { p.in = true; p.x = p.sx = px; p.y = p.sy = py; p.mv = false; p.at = performance.now(); },
    move: function (px, py) { if (!p.in) { p.in = true; p.sx = px; p.sy = py; } p.x = px; p.y = py; p.mv = true; p.at = performance.now(); },
    leave: function () { p.in = false; p.at = performance.now(); }
  });
  x.on(box, 'pointerdown', function (e) { var r = box.getBoundingClientRect(); p.burst = [e.clientX - r.left, e.clientY - r.top]; p.at = performance.now(); });
  // keyboard: the arrows drag an invisible point from the middle (Shift for longer strokes), Enter or Space splashes there
  var kp = null, KD = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] };
  x.on(box, 'keydown', function (e) {
    var d = KD[e.key];
    if ((!d && e.key !== 'Enter' && e.key !== ' ') || e.altKey || e.ctrlKey || e.metaKey || !W) return;
    e.preventDefault();
    if (!kp) kp = [W / 2, H / 2];
    if (d) {
      var s = e.shiftKey ? 64 : 32; p.sx = kp[0]; p.sy = kp[1];
      kp = [clamp(kp[0] + d[0] * s, 14, W - 14), clamp(kp[1] + d[1] * s, 14, H - 14)];
      p.x = kp[0]; p.y = kp[1]; p.mv = true;
    } else p.burst = kp.slice();
    p.at = performance.now();
  });
  x.on(box, 'blur', function () { kp = null; });
  if ('ResizeObserver' in window) { var ro = new ResizeObserver(size); ro.observe(box); x.offs.push(function () { ro.disconnect(); }); }
  size();

  x.loop(function (t) {
    if (!vel || gl.isContextLost()) return;
    var gap = t - last, dt = clamp(gap / 1000, 0, 1 / 60); last = t; if (!dt) return;
    if (gap > 100) ghost = null; // back from a pause: do not jump the idle pointer
    if (p.mv) {
      // split fast moves into a few splats along the path, so the trail stays continuous
      var ddx = p.x - p.sx, ddy = p.y - p.sy, n = clamp(Math.ceil(Math.hypot(ddx, ddy) / 22), 1, 6), k = n > 1 ? 2 / n : 1;
      var ink = .2 * k * clamp(Math.hypot(ddx, ddy) / 10, .3, 1);
      for (var i = 1; i <= n; i++) splatPx(p.sx + ddx * i / n, p.sy + ddy * i / n, ddx * k, ddy * k, color(t, ink));
      p.sx = p.x; p.sy = p.y; p.mv = false;
    }
    if (p.burst) {
      var bu = p.burst[0] / W, bv = 1 - p.burst[1] / H, ar = W / H, c = color(t + 800, 1);
      splat(bu, bv, 0, 0, scale(c, .8));
      for (var j = 0; j < 8; j++) { var a = j / 8 * 6.2832 + .3; splat(bu + Math.cos(a) * .012 / ar, bv + Math.sin(a) * .012, Math.cos(a) * 1100, Math.sin(a) * 1100, scale(c, .28)); }
      p.burst = null;
    }
    if (!RM && !p.in && performance.now() - p.at > 2500) {
      // idle: an invisible pointer drifts on a slow loop, so the tile is never still
      var gx = W * (.5 + .34 * Math.sin(t * .00071) + .07 * Math.sin(t * .0023)), gy = H * (.5 + .27 * Math.sin(t * .00113 + 1.3));
      if (ghost) splatPx(gx, gy, (gx - ghost[0]) * 1.8, (gy - ghost[1]) * 1.8, color(t, .1 * clamp(Math.hypot(gx - ghost[0], gy - ghost[1]) / 3, .15, 1)));
      ghost = [gx, gy];
    } else ghost = null;
    step(dt);
    var U = use('show', dye.tx); gl.uniform1i(U.T, bind(0, dye.r)); blit(null);
  });
};
CODE['fluid-cursor'] = [
  '// WebGL2 "stable fluids" on half-float textures (velocity, pressure, dye).',
  '// Every frame: curl, vorticity, divergence, 20 pressure passes,',
  '// subtract the pressure gradient, advect velocity, advect dye, draw dye.',
  '',
  '// splat: add a soft blob of velocity (along the pointer move) or of dye',
  'const SPLAT = `uniform sampler2D T; uniform float ar, rad; uniform vec3 col; uniform vec2 pt;',
  'void main() { vec2 p = vUv - pt; p.x *= ar;',
  '  o = vec4(texture(T, vUv).xyz + exp(-dot(p, p) / rad) * col, 1.); }`;',
  '',
  '// advect: look back along the velocity, and fade a little each second',
  'const ADVECT = `uniform sampler2D V, S; uniform vec2 vt; uniform float dt, dis;',
  'void main() { vec2 c = vUv - dt * texture(V, vUv).xy * vt;',
  '  o = texture(S, c) / (1. + dis * dt); }`;',
  '',
  'let lastX = 0, lastY = 0;',
  'canvas.addEventListener("pointerenter", e => { lastX = e.offsetX; lastY = e.offsetY; });',
  'canvas.addEventListener("pointermove", e => {',
  '  const dx = e.offsetX - lastX, dy = e.offsetY - lastY; lastX = e.offsetX; lastY = e.offsetY;',
  '  const u = e.offsetX / W, v = 1 - e.offsetY / H;',
  '  splat(velocity, u, v, [dx / W * 6000, -dy / H * 6000, 0]); // push the fluid',
  '  splat(dye, u, v, colorNow().map(c => c * 0.2));             // and tint it',
  '});'
].join('\n');

demos['gravity-trail'] = function (st, x) {
  st.innerHTML = '<div class="gtr" tabindex="0" role="application" aria-label="Gravity trail. Move the pointer fast to fling photos. With the keyboard, arrow keys throw photos that way and Enter drops one."><div class="gtr-lab">Fling<br>them</div></div>';
  var box = st.firstChild, CW = 54, CH = 66, PAD = 16, SW = CW + PAD * 2, SH = CH + PAD * 2;
  function rr(g, a, b, w, h, r) { g.beginPath(); g.moveTo(a + r, b); g.arcTo(a + w, b, a + w, b + h, r); g.arcTo(a + w, b + h, a, b + h, r); g.arcTo(a, b + h, a, b, r); g.arcTo(a, b, a + w, b, r); g.closePath(); }
  // six small "photos" (sky, sun, hills in a white frame), drawn once with their shadow
  var PH = [['#3de0ff', '#9a7bff', '#ffd23a', '#2a1d6b'], ['#ff7a3d', '#ff4fa3', '#ffe9a8', '#4a1430'], ['#c8ff2e', '#4dffb0', '#fff7c2', '#0f3a2a'], ['#ffd23a', '#ff7a3d', '#ffffff', '#6b2a12'], ['#9a7bff', '#ff4fa3', '#c8ff2e', '#1c1348'], ['#4dffb0', '#3de0ff', '#ffffff', '#0d2b40']];
  var SPR = PH.map(function (c) {
    var k = 2, s = document.createElement('canvas'), g = s.getContext('2d'), ix = PAD + 4, iy = PAD + 4, iw = CW - 8, ih = CH - 19;
    s.width = SW * k; s.height = SH * k; g.scale(k, k);
    g.save(); g.shadowColor = 'rgba(0,0,0,.55)'; g.shadowBlur = 12; g.shadowOffsetY = 6; g.fillStyle = '#f5f2ec'; rr(g, PAD, PAD, CW, CH, 6); g.fill(); g.restore();
    g.save(); rr(g, ix, iy, iw, ih, 3); g.clip();
    var gr = g.createLinearGradient(0, iy, 0, iy + ih); gr.addColorStop(0, c[0]); gr.addColorStop(1, c[1]); g.fillStyle = gr; g.fillRect(ix, iy, iw, ih);
    g.fillStyle = c[2]; g.beginPath(); g.arc(ix + iw * .66, iy + ih * .38, iw * .16, 0, 6.2832); g.fill();
    g.fillStyle = c[3]; g.beginPath(); g.moveTo(ix, iy + ih); g.lineTo(ix, iy + ih * .72); g.quadraticCurveTo(ix + iw * .3, iy + ih * .5, ix + iw * .55, iy + ih * .74); g.quadraticCurveTo(ix + iw * .8, iy + ih * .6, ix + iw, iy + ih * .7); g.lineTo(ix + iw, iy + ih); g.fill();
    g.restore(); return s;
  });
  var cv = x.canvas(box), Q = [], n = 0, last = 0, lastIn = -1e9, ghost = null, ptr = { in: false, x: 0, y: 0, vx: 0, vy: 0, t: 0, d: 0 };
  function drop(px, py, vx, vy) {
    if (Q.length > 44) return;
    var sp = Math.hypot(vx, vy), f = sp > 1600 ? 1600 / sp : 1; vx *= f; vy *= f;
    Q.push({ x: px, y: py, vx: vx * .55 + (Math.random() - .5) * 40, vy: vy * .55 - 210, a: 0, w: clamp(vx * .0035, -3.5, 3.5) + (Math.random() - .5) * .5, age: 0, k: n++ % SPR.length });
  }
  function track(px, py, e) {
    var now = e && e.timeStamp ? e.timeStamp : performance.now();
    lastIn = performance.now();
    if (!ptr.in) { ptr.in = true; ptr.x = px; ptr.y = py; ptr.t = now; ptr.vx = ptr.vy = 0; ptr.d = 30; return; }
    var dx = px - ptr.x, dy = py - ptr.y, dts = Math.max(8, now - ptr.t) / 1000;
    ptr.vx += (dx / dts - ptr.vx) * .5; ptr.vy += (dy / dts - ptr.vy) * .5;
    ptr.x = px; ptr.y = py; ptr.t = now; ptr.d += Math.hypot(dx, dy);
    if (ptr.d >= 46) { ptr.d = 0; drop(px, py, ptr.vx, ptr.vy); }
  }
  x.pointer(box, {
    enter: function (px, py, e) { ptr.in = false; track(px, py, e); },
    move: track,
    leave: function () { ptr.in = false; lastIn = performance.now(); }
  });
  x.on(box, 'pointerdown', function (e) { var r = box.getBoundingClientRect(), px = e.clientX - r.left, py = e.clientY - r.top; if (!ptr.in) track(px, py, e); drop(px, py, ptr.vx, ptr.vy); });
  // keyboard: an invisible point starts in the upper middle; each arrow moves it and throws a photo that way, Enter or Space drops one
  var kp = null, KD = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] };
  x.on(box, 'keydown', function (e) {
    var d = KD[e.key];
    if ((!d && e.key !== 'Enter' && e.key !== ' ') || e.altKey || e.ctrlKey || e.metaKey || !cv.w) return;
    e.preventDefault(); lastIn = performance.now();
    if (!kp) kp = [cv.w / 2, cv.h * .35];
    if (d) {
      kp = [clamp(kp[0] + d[0] * 46, CW / 2, cv.w - CW / 2), clamp(kp[1] + d[1] * 30, CH / 2, cv.h * .7)];
      drop(kp[0], kp[1], d[0] * (e.shiftKey ? 1500 : 900), d[1] * (e.shiftKey ? 900 : 500));
    } else drop(kp[0], kp[1], 0, 0);
  });
  x.on(box, 'blur', function () { kp = null; });
  function back(e) { var c1 = 1.4, c3 = c1 + 1; return 1 + c3 * Math.pow(e - 1, 3) + c1 * Math.pow(e - 1, 2); }
  x.loop(function (t) {
    var gap = t - last, dt = clamp(gap / 1000, 0, .033), W = cv.w, H = cv.h, g = cv.g, i, q; last = t;
    if (gap > 100) ghost = null; // back from a pause: do not fling a card from the old spot
    if (!W) return;
    ptr.vx *= Math.exp(-dt * 6); ptr.vy *= Math.exp(-dt * 6);
    if (!RM && !ptr.in && performance.now() - lastIn > 2400 && dt) {
      // idle: an invisible pointer sweeps across, so the tile shows the effect by itself
      var gx = W * (.5 + .36 * Math.sin(t * .0011)), gy = H * (.3 + .1 * Math.sin(t * .0022));
      if (ghost) { var gdx = gx - ghost.x, gdy = gy - ghost.y; ghost.d += Math.hypot(gdx, gdy); if (ghost.d > 64) { ghost.d = 0; drop(gx, gy, gdx / dt, gdy / dt); } ghost.x = gx; ghost.y = gy; }
      else ghost = { x: gx, y: gy, d: 0 };
    } else ghost = null;
    for (i = Q.length - 1; i >= 0; i--) {
      q = Q[i]; q.age += dt;
      if (RM) { if (q.age > 1.1) Q.splice(i, 1); continue; } // reduced motion: appear and fade in place
      q.vy += 1050 * dt; q.vx *= Math.exp(-dt * .8); q.w *= Math.exp(-dt * .6);
      q.x += q.vx * dt; q.y += q.vy * dt; q.a += q.w * dt;
      if (q.x < CW / 2) { q.x = CW / 2; q.vx = Math.abs(q.vx) * .45; } else if (q.x > W - CW / 2) { q.x = W - CW / 2; q.vx = -Math.abs(q.vx) * .45; }
      if (q.y - CH > H) Q.splice(i, 1);
    }
    g.clearRect(0, 0, W, H);
    for (i = 0; i < Q.length; i++) {
      q = Q[i];
      var s = .35 + .65 * back(Math.min(1, q.age / .34)), al = Math.min(1, q.age / .12);
      if (RM) { s = 1; al = q.age < .2 ? q.age / .2 : clamp((1.1 - q.age) / .5, 0, 1); }
      g.save(); g.globalAlpha = al; g.translate(q.x, q.y); g.rotate(q.a); g.scale(s, s); g.drawImage(SPR[q.k], -SW / 2, -SH / 2, SW, SH); g.restore();
    }
  });
};
CODE['gravity-trail'] = [
  'const items = []; let px = 0, py = 0, vx = 0, vy = 0, travel = 0, lastT = 0;',
  'box.addEventListener("pointerenter", e => { px = e.offsetX; py = e.offsetY; lastT = e.timeStamp; vx = vy = 0; });',
  'box.addEventListener("pointermove", e => {',
  '  const dt = Math.max(8, e.timeStamp - lastT) / 1000; lastT = e.timeStamp;',
  '  vx += ((e.offsetX - px) / dt - vx) * 0.5; vy += ((e.offsetY - py) / dt - vy) * 0.5; // smoothed speed',
  '  travel += Math.hypot(e.offsetX - px, e.offsetY - py); px = e.offsetX; py = e.offsetY;',
  '  if (travel > 46) { travel = 0;                                // drop one every 46px',
  '    items.push({ x: px, y: py, vx: vx * 0.55, vy: vy * 0.55 - 210, a: 0,',
  '                 spin: Math.max(-3.5, Math.min(3.5, vx * 0.0035)), age: 0 }); }',
  '});',
  'function step(dt) {',
  '  for (const it of items) {',
  '    it.vy += 1050 * dt;                                         // gravity',
  '    it.x += it.vx * dt; it.y += it.vy * dt; it.a += it.spin * dt; it.age += dt;',
  '  }',
  '  // remove items once they fall below the box; draw each one with',
  '  // translate(x, y), rotate(a), scale(pop-in from 0.35 to 1 over 0.34s)',
  '}'
].join('\n');

demos['parallax-scrolling'] = function (st, x) {
  var PC = ['#c8ff2e', '#ff4fa3', '#3de0ff', '#ffd23a', '#9a7bff', '#ff7a3d', '#4dffb0'], HS = [118, 152, 98, 136, 112, 160, 126], SHP = ['', 'sq', 'ring'];
  var NM = ['Dune', 'Kelp', 'Neon', 'Fjord', 'Ember', 'Moss', 'Pixel', 'Tide', 'Orbit', 'Glow', 'Haze', 'Lime', 'Coral', 'Ink', 'Bloom', 'Drift', 'Echo', 'Flux', 'Grain', 'Halo', 'Iris'], cols = '';
  for (var c = 0; c < 3; c++) {
    var h = '';
    for (var i = 0; i < 7; i++) { var k = c * 7 + i; h += '<div class="plx-card" style="--pc:' + PC[(k * 3 + c) % 7] + ';height:' + HS[(i + c * 2) % 7] + 'px"><i class="' + SHP[(k + c) % 3] + '"></i><span>No. ' + (k < 9 ? '0' : '') + (k + 1) + '</span><b>' + NM[k] + '</b></div>'; }
    cols += '<div class="plx-col">' + h + '</div>';
  }
  st.innerHTML = '<div class="plx"><div class="plx-view"><div class="plx-cols">' + cols + '</div></div>' +
    '<div class="plx-s" aria-hidden="true"><div class="plx-track"></div></div><div class="plx-bar"><i></i></div></div>';
  var s = $('.plx-s', st), track = $('.plx-track', st), thumb = $('.plx-bar i', st), C = [].slice.call(st.querySelectorAll('.plx-col')), R = [0, 0, 0];
  // speed per column: 1 = with the scroll, -1 = against it, .55 = slower (reduced motion: the same, as one still frame)
  var SPD = [1, -1, .55];
  function measure() { var H = s.clientHeight; if (!H) return; C.forEach(function (col, i) { R[i] = Math.max(0, col.offsetHeight - H + 24); }); track.style.height = Math.round(H + R[0]) + 'px'; /* column 1 moves 1:1 with the scroll */ }
  measure();
  if ('ResizeObserver' in window) { var ro = new ResizeObserver(measure); ro.observe(s); x.offs.push(function () { ro.disconnect(); }); }
  var p = 0, ps = 0, last = 0, auto = autoScroll(s, { speed: 34, still: .45 });
  x.loop(function (t) {
    var dt = clamp((t - last) / 1000, 0, .05), max = s.scrollHeight - s.clientHeight; last = t;
    if (max <= 0) return;
    auto(t); p = s.scrollTop / max;
    ps += (p - ps) * (RM ? 1 : 1 - Math.exp(-dt * 9));
    for (var i = 0; i < 3; i++) {
      var y = SPD[i] < 0 ? 12 - (1 - ps) * R[i] : 12 - ps * R[i] * SPD[i];
      C[i].style.transform = 'translate3d(0,' + y.toFixed(2) + 'px,0)';
    }
    thumb.style.transform = 'translateY(' + (ps * 284.6).toFixed(2) + '%)';
  });
};
CODE['parallax-scrolling'] = [
  '/* the scroller is empty and sits on top; the visible columns sit under it */',
  '.scroller { position: absolute; inset: 0; overflow-y: auto; scrollbar-width: none; }',
  '.view { position: absolute; inset: 0; pointer-events: none; }',
  '',
  'const speed = [1, -1, 0.55];      // with, against, and slower than the scroll',
  'const range = cols.map(c => c.offsetHeight - view.clientHeight + 24);',
  'track.style.height = view.clientHeight + range[0] + "px"; // column 1 moves 1:1 with the scroll',
  'let p = 0, smooth = 0, last = 0;',
  'scroller.addEventListener("scroll", () => {',
  '  p = scroller.scrollTop / (scroller.scrollHeight - scroller.clientHeight);',
  '});',
  '(function frame(t) {',
  '  const dt = Math.min(0.05, (t - last) / 1000); last = t;',
  '  smooth += (p - smooth) * (1 - Math.exp(-dt * 9)); // ease, so it glides',
  '  cols.forEach((col, i) => {',
  '    const y = speed[i] < 0 ? 12 - (1 - smooth) * range[i] : 12 - smooth * range[i] * speed[i];',
  '    col.style.transform = "translate3d(0," + y + "px,0)";',
  '  });',
  '  requestAnimationFrame(frame);',
  '})(0);'
].join('\n');

/* ---------- ported: sticky scroll reveal, tracing beam, scroll stack ---------- */
/* Autoplay for the Scroll tiles. These tiles take no input at all (no wheel, touch, keys or hover), so they can never
   hold page scrolling: their scrollers are overflow:hidden and only this driver moves them. One cycle: a short rest at
   the top, an eased run down at reading speed, a rest at the end, a smooth rewind, and again, forever. Time only moves
   while the tile is on screen (x.loop), so it resumes where it was. The scroll-linked visuals still read scrollTop. */
function easeRun(u, a) { // speed ramps in and out over a, constant in between
  var v = 1 / (1 - a);
  return u < a ? v * u * u / (2 * a) : u > 1 - a ? 1 - v * (1 - u) * (1 - u) / (2 * a) : v * (u - a / 2);
}
function autoCycle(len, o) { // 0..1 progress for a length of len() px; o: speed px/s, rest and hold ms
  var speed = o.speed || 40, rest = o.rest === undefined ? 900 : o.rest, hold = o.hold === undefined ? 1500 : o.hold;
  var ph = 0, e = 0, last = 0, p = 0;
  return function (t) {
    var dt = last ? clamp(t - last, 0, 50) : 16; last = t;
    var L = len(); if (!(L > 0)) return p;
    var run = clamp(L / speed * 1000, 2600, o.maxRun || 15000), back = clamp(run * .3, 1400, 2600);
    e += dt;
    if (ph === 0) { p = 0; if (e >= rest) { ph = 1; e = 0; } }
    else if (ph === 1) { var u = Math.min(1, e / run); p = easeRun(u, .2); if (u >= 1) { ph = 2; e = 0; } }
    else if (ph === 2) { p = 1; if (e >= hold) { ph = 3; e = 0; } }
    else { var k = Math.min(1, e / back); p = 1 - (k < .5 ? 4 * k * k * k : 1 - Math.pow(2 - 2 * k, 3) / 2); if (k >= 1) { ph = 0; e = 0; p = 0; } }
    return p;
  };
}
function autoScroll(s, o) { // drives an overflow:hidden scroller; reduced motion: one still frame at o.still
  o = o || {};
  var cyc = autoCycle(function () { return s.scrollHeight - s.clientHeight; }, o);
  return function (t) {
    var m = s.scrollHeight - s.clientHeight; if (m <= 0) return 0;
    var p = RM ? (o.still === undefined ? .5 : o.still) : cyc(t), y = p * m;
    if (Math.abs(s.scrollTop - y) > .3) s.scrollTop = y;
    return p;
  };
}

demos['sticky-scroll-reveal'] = function (st, x) {
  var S = [
    ['Collect', 'Pull every note, chart and number into one place before you design anything.', '#c8ff2e', 'linear-gradient(150deg, #e9ff9c, #c8ff2e 45%, #8ed100)', '#141a0c'],
    ['Sort', 'Group what belongs together. Once the pieces sit in a grid, the pattern shows.', '#ff4fa3', 'linear-gradient(150deg, #ffa8d2, #ff4fa3 50%, #d61b77)', '#1d0e17'],
    ['Focus', 'Pick one idea and keep circling it until it is simple enough to say aloud.', '#3de0ff', 'linear-gradient(150deg, #b0f3ff, #3de0ff 50%, #0aa3c7)', '#0b1a1f'],
    ['Ship', 'Check it once more, put it out, and start on the next one.', '#ffd23a', 'linear-gradient(150deg, #fff1a6, #ffd23a 50%, #eea200)', '#1d170a']
  ];
  var bars = '', grid = '', rings = '', H = [42, 70, 55, 92, 76], HI = [1, 6, 7, 10];
  H.forEach(function (h, i) { bars += '<i style="--h:' + h + '%;--dl:' + (i * .07) + 's"></i>'; });
  for (var g = 0; g < 12; g++) grid += '<i' + (HI.indexOf(g) > -1 ? ' class="h"' : '') + ' style="--dl:' + ((g % 4 + Math.floor(g / 4)) * .05) + 's"></i>';
  [0, 16, 32].forEach(function (n, i) { rings += '<i style="--in:' + n + '%;--dl:' + (i * .1) + 's"></i>'; });
  var art = [
    '<div class="ssr-bars">' + bars + '</div>',
    '<div class="ssr-grid">' + grid + '</div>',
    '<div class="ssr-rings">' + rings + '</div>',
    '<svg class="ssr-chk" viewBox="0 0 100 100"><circle cx="50" cy="50" r="40" pathLength="1" style="--dl:0s"/><path d="M32 52l12 12 25-27" pathLength="1" style="--dl:.25s"/></svg>'
  ];
  var steps = '', vis = '', pips = '';
  S.forEach(function (s, i) {
    steps += '<div class="ssr-step" style="--a:' + s[2] + '"><small>0' + (i + 1) + '</small><h4>' + s[0] + '</h4><p>' + s[1] + '</p></div>';
    vis += '<div class="ssr-v" style="--g:' + s[3] + '">' + art[i] + '</div>';
    pips += '<i></i>';
  });
  st.innerHTML = '<div class="ssr"><div class="scx" aria-hidden="true"><div class="ssr-in"><div class="ssr-txt">' + steps + '</div>' +
    '<div class="ssr-vis"><div class="ssr-card">' + vis + '<div class="ssr-pips">' + pips + '</div><span class="ssr-lab num">01 / 04</span></div></div></div></div></div>';
  var root = st.firstChild, sc = $('.scx', st), stepEls = st.querySelectorAll('.ssr-step'), visEls = st.querySelectorAll('.ssr-v'), pipEls = st.querySelectorAll('.ssr-pips i'), lab = $('.ssr-lab', st), cur = -1, auto = autoScroll(sc, { speed: 34, hold: 1800, still: .4 });
  function set(i) {
    if (i === cur) return; cur = i;
    for (var k = 0; k < S.length; k++) {
      stepEls[k].classList.toggle('on', k === i); pipEls[k].classList.toggle('on', k === i);
      visEls[k].classList.toggle('on', k === i); visEls[k].classList.toggle('up', k < i);
    }
    root.style.setProperty('--ssr-bg', S[i][4]); lab.textContent = '0' + (i + 1) + ' / 04';
  }
  set(0);
  x.loop(function (t) {
    auto(t);
    var line = sc.scrollTop + sc.clientHeight * .5, i = 0;
    for (var k = 0; k < stepEls.length; k++) if (stepEls[k].offsetTop <= line) i = k;
    set(i);
  });
};
CODE['sticky-scroll-reveal'] = '/* two columns: the visual sticks while the steps scroll past */\n.wrap { display: grid; grid-template-columns: 1fr 1fr; gap: 6vw; }\n.visual { position: sticky; top: 13vh; height: 74vh; align-self: start; }\n.slide { position: absolute; inset: 0; opacity: 0; transform: translateY(16px) scale(.97);\n  transition: opacity .55s, transform .75s cubic-bezier(.16, 1, .3, 1); }\n.slide.up { transform: translateY(-16px) scale(.97); } /* slides already passed leave upward */\n.slide.on { opacity: 1; transform: none; }\n.step { min-height: 52vh; opacity: .24; transition: opacity .55s; }\n.step.on { opacity: 1; }\n\n// the active step is the last one whose top has passed the middle of the view\nconst steps = [...document.querySelectorAll(".step")];\nconst slides = [...document.querySelectorAll(".slide")];\nfunction update() {\n  let i = 0;\n  steps.forEach((s, k) => { if (s.getBoundingClientRect().top <= innerHeight / 2) i = k; });\n  steps.forEach((s, k) => s.classList.toggle("on", k === i));\n  slides.forEach((s, k) => { s.classList.toggle("on", k === i); s.classList.toggle("up", k < i); });\n}\naddEventListener("scroll", update, { passive: true }); update();';

var tbmN = 0;
demos['tracing-beam'] = function (st, x) {
  var gid = 'tbmg' + (++tbmN), E2 = [
    [0, 'v3.0', 'Night mode ships', 'A full dark theme, tuned by hand for every screen and not just inverted.'],
    [1, '', 'Contrast pass', 'Every text colour checked against the background it sits on.'],
    [1, '', 'New icon set', 'Forty icons redrawn on a 24 pixel grid with one stroke width.'],
    [0, 'v2.6', 'Search while you type', 'Results show after the first letter. The index lives on the device.'],
    [1, '', 'Typo tolerant', 'Close spellings still find the right note.'],
    [0, 'v2.5', 'Shared boards', 'Invite people to a board and edit it together in real time.'],
    [1, '', 'Live cursors', 'See who is where, with names that fade when they go idle.'],
    [1, '', 'Comments', 'Pin a thread to any card and resolve it when it is done.'],
    [0, 'v2.0', 'A fresh start', 'New layout, new type and a grid that fits any screen.']
  ], h = '';
  E2.forEach(function (e) { h += '<article class="tbm-e' + (e[0] ? ' sub' : '') + '"><i class="tbm-dot"></i>' + (e[1] ? '<span class="tbm-tag">' + e[1] + '</span>' : '') + '<h4>' + e[2] + '</h4><p>' + e[3] + '</p></article>'; });
  st.innerHTML = '<div class="tbm"><div class="scx" aria-hidden="true"><div class="tbm-in">' +
    '<svg class="tbm-svg" aria-hidden="true"><defs><linearGradient id="' + gid + '" gradientUnits="userSpaceOnUse" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#9a7bff" stop-opacity=".55"/><stop offset=".6" stop-color="#3de0ff"/><stop offset="1" stop-color="#c8ff2e"/></linearGradient></defs>' +
    '<path class="tbm-track"/><path class="tbm-beam" stroke="url(#' + gid + ')"/><circle class="tbm-halo" r="8"/><circle class="tbm-head" r="3.5"/></svg>' + h + '</div></div></div>';
  var sc = $('.scx', st), inn = $('.tbm-in', st), svg = $('svg', st), track = $('.tbm-track', st), beam = $('.tbm-beam', st), grad = $('linearGradient', st), halo = $('.tbm-halo', st), head = $('.tbm-head', st);
  var es = [].slice.call(st.querySelectorAll('.tbm-e')), total = 0, tab = [], marks = [], L = 0, last = 0, auto = autoScroll(sc, { speed: 40, still: .55 });
  function lenAtY(y) {
    if (!tab.length) return 0; if (y <= tab[0][1]) return 0; if (y >= tab[tab.length - 1][1]) return total;
    var lo = 0, hi = tab.length - 1;
    while (hi - lo > 1) { var m = (lo + hi) >> 1; if (tab[m][1] < y) lo = m; else hi = m; }
    var a = tab[lo], b = tab[hi]; return a[0] + (b[0] - a[0]) * ((y - a[1]) / ((b[1] - a[1]) || 1));
  }
  function build() {
    var H = inn.offsetHeight; if (!H) return;
    var pts = es.map(function (e) { var d = e.firstChild; return [e.offsetLeft + d.offsetLeft + d.offsetWidth / 2, e.offsetTop + d.offsetTop + d.offsetHeight / 2]; });
    var d = 'M' + pts[0][0] + ' 8L' + pts[0][0] + ' ' + pts[0][1];
    for (var i = 1; i < pts.length; i++) {
      var a = pts[i - 1], b = pts[i], my = (a[1] + b[1]) / 2;
      d += a[0] === b[0] ? 'L' + b[0] + ' ' + b[1] : 'C' + a[0] + ' ' + my + ' ' + b[0] + ' ' + my + ' ' + b[0] + ' ' + b[1];
    }
    d += 'L' + pts[pts.length - 1][0] + ' ' + (H - 24);
    svg.setAttribute('width', 80); svg.setAttribute('height', H);
    track.setAttribute('d', d); beam.setAttribute('d', d);
    total = beam.getTotalLength(); beam.style.strokeDasharray = total + ' ' + (total + 10);
    tab = []; for (var l = 0; l < total; l += 3) tab.push([l, beam.getPointAtLength(l).y]); tab.push([total, beam.getPointAtLength(total).y]);
    marks = pts.map(function (p) { return lenAtY(p[1]); });
    L = Math.min(L, total);
  }
  if ('ResizeObserver' in window) { var ro = new ResizeObserver(build); ro.observe(inn); x.offs.push(function () { ro.disconnect(); }); }
  x.loop(function (t) {
    var dt = last ? Math.min(50, t - last) : 16; last = t;
    auto(t);
    if (!total) { build(); if (!total) return; }
    var max = sc.scrollHeight - sc.clientHeight, p = max > 0 ? sc.scrollTop / max : 1;
    var T = lenAtY(sc.scrollTop + sc.clientHeight * (.42 + .58 * p));
    L = RM ? T : L + (T - L) * (1 - Math.exp(-dt / 90));
    beam.style.strokeDashoffset = (total - L).toFixed(2);
    var pt = beam.getPointAtLength(L);
    halo.setAttribute('cx', pt.x); halo.setAttribute('cy', pt.y); head.setAttribute('cx', pt.x); head.setAttribute('cy', pt.y);
    grad.setAttribute('y1', pt.y - 220); grad.setAttribute('y2', pt.y + .01);
    for (var k = 0; k < es.length; k++) es[k].classList.toggle('on', L >= marks[k] - 2);
  });
};
CODE['tracing-beam'] = '/* an SVG in the left gutter of the article; the path runs through each heading dot */\n.beam { position: absolute; left: 0; top: 0; overflow: visible; pointer-events: none; }\n.beam path { fill: none; stroke: #c8ff2e; stroke-width: 2.5; stroke-linecap: round; }\n\n// 1. build the path from the real dot positions (S-curve where the indent changes)\nconst article = document.querySelector("article"), beam = document.querySelector(".beam path");\nconst dots = [...article.querySelectorAll(".dot")];\nconst a = article.getBoundingClientRect();\nconst pts = dots.map(d => { const r = d.getBoundingClientRect();\n  return [r.left - a.left + r.width / 2, r.top - a.top + r.height / 2]; });\nlet d = `M${pts[0][0]} 0`;\npts.forEach(([x, y], i) => {\n  const [px, py] = pts[i - 1] || [x, 0], my = (py + y) / 2;\n  d += px === x ? `L${x} ${y}` : `C${px} ${my} ${x} ${my} ${x} ${y}`;\n});\nbeam.setAttribute("d", d);\nconst total = beam.getTotalLength();\nbeam.style.strokeDasharray = total;\n\n// 2. draw it down to the reading line, eased so wheel steps never snap\nconst ys = []; for (let l = 0; l <= total; l += 4) ys.push(beam.getPointAtLength(l).y); // path y every 4px\nconst lenAtY = y => { let i = 0; while (i < ys.length - 1 && ys[i] < y) i++; return Math.min(total, i * 4); };\nlet shown = 0;\n(function frame() {\n  const r = article.getBoundingClientRect();\n  const p = Math.min(1, Math.max(0, -r.top / (r.height - innerHeight)));\n  const target = lenAtY(-r.top + innerHeight * (.42 + .58 * p)); // reaches the end at the bottom\n  shown += (target - shown) * .16;\n  beam.style.strokeDashoffset = total - shown;\n  requestAnimationFrame(frame);\n})();';

demos['scroll-stack'] = function (st, x) {
  var C = [
    ['Moodboard', 'Gather the feel', 'Images, colours and words that set the tone.', 'linear-gradient(150deg, #e9ff9c, #c8ff2e 55%, #9be000)'],
    ['Wireframe', 'Find the bones', 'Boxes and arrows until the flow makes sense.', 'linear-gradient(150deg, #ffa8d2, #ff4fa3 55%, #e0288a)'],
    ['Prototype', 'Make it move', 'Click through it before anyone writes code.', 'linear-gradient(150deg, #b0f3ff, #3de0ff 55%, #14b4d8)'],
    ['Polish', 'Sweat the details', 'Spacing, motion and every empty state.', 'linear-gradient(150deg, #fff1a6, #ffd23a 55%, #f2b200)'],
    ['Launch', 'Ship it', 'Put it out, then watch how people use it.', 'linear-gradient(150deg, #cdbfff, #9a7bff 55%, #7a55ff)']
  ], h = '';
  C.forEach(function (c, i) { h += '<section class="sst-c' + (i === C.length - 1 ? ' last' : '') + '" style="top:' + (12 + i * 9) + 'px;--g:' + c[3] + '"><div class="sst-top"><b class="num">0' + (i + 1) + '</b><span>' + c[0] + '</span></div><div><h5>' + c[1] + '</h5><p>' + c[2] + '</p></div></section>'; });
  st.innerHTML = '<div class="sst"><div class="scx" aria-hidden="true"><div class="sst-in"><div class="sst-head"><small>FIVE STEPS</small><h4>One card at a time</h4></div>' + h + '<div class="sst-end">That is the whole deck.</div></div></div></div>';
  var sc = $('.scx', st), cs = [].slice.call(st.querySelectorAll('.sst-c')), n = cs.length, y = [], auto = autoScroll(sc, { speed: 56, still: .5 });
  x.loop(function (t) {
    auto(t);
    var H = cs[0].offsetHeight; if (!H) return;
    var top = sc.getBoundingClientRect().top, i, j;
    for (i = 0; i < n; i++) y[i] = cs[i].getBoundingClientRect().top - top - (12 + i * 9);
    for (i = 0; i < n; i++) {
      var d = 0; for (j = i + 1; j < n; j++) d += clamp(1 - (y[j] - y[i]) / H, 0, 1);
      cs[i].style.transform = 'scale(' + (1 - d * .045).toFixed(4) + ')';
      cs[i].style.setProperty('--dk', Math.min(.45, d * .12).toFixed(3));
    }
  });
};
CODE['scroll-stack'] = '/* <section class="card" style="--i:0">...</section> one per card, inside one tall wrapper */\n.card { position: sticky; top: calc(12px + var(--i) * 9px); /* each card pins a bit lower */\n  height: 62vh; margin-bottom: 16vh; transform-origin: 50% 0; }\n.card::after { content: ""; position: absolute; inset: 0; border-radius: inherit;\n  background: #0d0c12; opacity: var(--dk, 0); pointer-events: none; }\n\n// shrink and dim each card by how much the cards after it already cover it\nconst cards = [...document.querySelectorAll(".card")];\nfunction update() {\n  const H = cards[0].offsetHeight;\n  const y = cards.map((c, i) => c.getBoundingClientRect().top - (12 + i * 9)); // 0 = pinned\n  cards.forEach((c, i) => {\n    let d = 0;\n    for (let j = i + 1; j < cards.length; j++) d += Math.max(0, Math.min(1, 1 - (y[j] - y[i]) / H));\n    c.style.transform = `scale(${1 - d * .045})`;\n    c.style.setProperty("--dk", Math.min(.45, d * .12));\n  });\n  requestAnimationFrame(update);\n}\nupdate();';

/* ---------- ported: kinetic typography on scroll ---------- */
demos['kinetic-typography-on-scroll'] = function (st, x) {
  function letters(s, cls) { return s.split('').map(function (c) { return '<span class="' + cls + '">' + esc(c) + '</span>'; }).join(''); }
  st.innerHTML = '<div class="kty"><div class="kty-s" aria-hidden="true"><div class="kty-track"><div class="kty-pin">' +
    '<div class="kty-a" aria-hidden="true"><div class="kty-wd">' + letters('SCROLL', 'kty-l') + '</div></div>' +
    '<div class="kty-b" aria-hidden="true"><div class="kty-r">TYPE THAT</div><div class="kty-r kty-o">MOVES WITH YOU</div></div>' +
    '<div class="kty-c" aria-hidden="true"><div class="kty-box"><div class="kty-line"><span class="kty-w">' + letters('EVERY', 'kty-m') + '</span><span class="kty-w kty-hot">' + letters('STEP', 'kty-m') + '</span></div><i class="kty-u"></i></div></div>' +
    '<div class="kty-n num">0%</div><div class="kty-rail"><i></i></div>' +
    '</div></div></div></div>';
  var sc = $('.kty-s', st), A = $('.kty-a', st), wd = $('.kty-wd', st), B = $('.kty-b', st), C = $('.kty-c', st);
  var U = $('.kty-u', st), N = $('.kty-n', st), bar = $('.kty-rail i', st);
  var rows = [].slice.call(st.querySelectorAll('.kty-r')), la = [].slice.call(st.querySelectorAll('.kty-l')), lc = [].slice.call(st.querySelectorAll('.kty-m'));
  var p = 0, v = 0, prev = 0, drawn = false, M = 1, num = -1, auto = autoScroll(sc, { speed: 110, hold: 1700, still: .42 }); // reduced motion: one still frame mid act 2
  function seg(a, b) { return clamp((p - a) / (b - a), 0, 1); }
  function eo(k) { return 1 - Math.pow(1 - k, 3); }
  function eio(k) { return k < .5 ? 4 * k * k * k : 1 - Math.pow(2 - 2 * k, 3) / 2; }
  x.loop(function (t) {
    var dt = clamp((t - prev) / 1000, 0, .05); prev = t;
    var max = sc.scrollHeight - sc.clientHeight;
    auto(t);
    var tg = max > 0 ? clamp(sc.scrollTop / max, 0, 1) : 0;
    var np = RM ? tg : p + (tg - p) * (1 - Math.exp(-dt * 8));
    if (Math.abs(tg - np) < 2e-4) np = tg;
    v += ((dt ? (np - p) / dt : 0) - v) * Math.min(1, dt * 8);
    if (Math.abs(v) < 1e-3) v = 0;
    if (drawn && np === p && v === 0) return;
    p = np; drawn = true;
    // act 1: one word spreads, waves and grows, then fades
    var k1 = eio(seg(0, .3));
    A.style.opacity = (1 - seg(.14, .24)).toFixed(3);
    wd.style.transform = 'scale(' + (1 + k1 * .6 * M).toFixed(4) + ')';
    la.forEach(function (l, i) {
      var c = i - (la.length - 1) / 2;
      l.style.transform = 'translate(' + (c * k1 * .2 * M).toFixed(4) + 'em,' + (Math.sin(i * 1.3 + k1 * 4) * k1 * .12 * M).toFixed(4) + 'em)';
    });
    // act 2: two lines slide past each other; scroll speed leans them
    var k2 = seg(.22, .7), sk = clamp(-v * 10, -10, 10) * M;
    B.style.opacity = (seg(.25, .33) * (1 - seg(.58, .66))).toFixed(3);
    rows[0].style.transform = 'translateX(' + ((.5 - k2) * 56 * M).toFixed(3) + '%) skewX(' + sk.toFixed(3) + 'deg)';
    rows[1].style.transform = 'translateX(' + ((k2 - .5) * 24 * M).toFixed(3) + '%) skewX(' + sk.toFixed(3) + 'deg)';
    // act 3: letters rise out of a mask one by one, then the line underlines itself
    C.style.opacity = seg(.64, .68).toFixed(3);
    lc.forEach(function (l, i) {
      var k = eo(seg(.66 + i * .022, .78 + i * .022));
      l.style.transform = 'translateY(' + ((1 - k) * 105 * M).toFixed(2) + '%)';
      l.style.opacity = M ? 1 : k.toFixed(3);
    });
    U.style.transform = 'scaleX(' + eo(seg(.9, 1)).toFixed(4) + ')';
    bar.style.transform = 'scaleY(' + p.toFixed(4) + ')';
    var n = Math.round(p * 100); if (n !== num) { num = n; N.textContent = n + '%'; }
  });
};
CODE['kinetic-typography-on-scroll'] = '/* a tall track scrolls; a sticky stage inside it holds the type */\n.scroller { overflow-y: auto; height: 100%; }\n.track { height: 500%; }\n.pin { position: sticky; top: 0; height: 20%; overflow: hidden; } /* 20% of 500% = one screen */\n\n// JS: scroll becomes 0..1, eased, and every line is a function of it\nlet p = 0;\nconst seg = (a, b) => Math.min(1, Math.max(0, (p - a) / (b - a))); // local 0..1 for one act\n(function frame() {\n  const max = scroller.scrollHeight - scroller.clientHeight;\n  p += (scroller.scrollTop / max - p) * 0.12; // ease toward the real scroll position\n  word.style.transform = "scale(" + (1 + seg(0, .3) * .6) + ")";\n  word.parentNode.style.opacity = 1 - seg(.14, .24);\n  rowA.style.transform = "translateX(" + (.5 - seg(.22, .7)) * 56 + "%)";\n  rowB.style.transform = "translateX(" + (seg(.22, .7) - .5) * 24 + "%)";\n  letters.forEach((l, i) => {                 // letters rise from a mask, one after another\n    const k = seg(.66 + i * .022, .78 + i * .022);\n    l.style.transform = "translateY(" + (1 - k) * 105 + "%)";\n  });\n  requestAnimationFrame(frame);\n})();\n/* scrolling back runs it all in reverse: nothing is played only once */';

/* ---------- ported: split-flap board ---------- */
demos['split-flap-board'] = function (st, x) {
  var COLS = 16, ROWS = 3, CH = ' ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789:.-!?';
  var COL = { l: 'var(--lime)', o: 'var(--orange)', p: 'var(--pink)', c: 'var(--cyan)', y: 'var(--yellow)' };
  function rep(s, n) { var o = ''; while (n-- > 0) o += s; return o; }
  function line(name, val, col) { var gap = COLS - val.length; return { t: (name + rep(' ', COLS)).slice(0, gap) + val, c: rep(' ', gap) + rep(col, val.length) }; }
  function mid(s, col) { var l = Math.floor((COLS - s.length) / 2); return { t: (rep(' ', l) + s + rep(' ', COLS)).slice(0, COLS), c: col ? rep(' ', l) + rep(col, s.length) : '' }; }
  var MSG = [
    [line('OSLO S', '09:15', 'l'), line('BERGEN', '09:40', 'l'), line('TRONDHEIM', 'DELAY', 'o')],
    [mid('EVERY LETTER'), mid('FLIPS INTO'), mid('ITS PLACE', 'p')],
    [line('STOCKHOLM', '10:05', 'l'), line('COPENHAGEN', 'BOARD', 'y'), line('HELSINKI', 'GATE 7', 'c')],
    [mid('TYPE BELOW'), mid('TO SEND YOUR'), mid('OWN MESSAGE', 'l')]
  ];
  st.innerHTML = '<div class="sfb"><div class="sfb-b" tabindex="0" role="button"></div><input class="sfb-in" type="text" maxlength="48" placeholder="Type your own message" aria-label="Message for the board" spellcheck="false" autocomplete="off"></div>';
  var root = $('.sfb', st), board = $('.sfb-b', st), inp = $('.sfb-in', st), cells = [];
  for (var r = 0; r < ROWS; r++) for (var c = 0; c < COLS; c++) {
    var d = document.createElement('div'); d.className = 'sfb-c';
    d.innerHTML = '<div class="sfb-h sfb-top"><span></span></div><div class="sfb-h sfb-bot"><span></span></div><div class="sfb-h sfb-top sfb-f1"><span></span><i></i></div><div class="sfb-h sfb-bot sfb-f2"><span></span><i></i></div>';
    var sp = d.querySelectorAll('span'), sh = d.querySelectorAll('i'), fl = d.querySelectorAll('.sfb-h');
    cells.push({ el: d, s: [sp[0], sp[1], sp[2], sp[3]], F1: fl[2], F2: fl[3], S1: sh[0], S2: sh[1], cur: ' ', nxt: ' ', tgt: ' ', tcol: '', k: -1, dur: .1, fd: .1, last: false, wait: 0, r: r, c: c });
    board.appendChild(d);
  }
  function idx(ch) { var i = CH.indexOf(ch); return i < 0 ? 0 : i; }
  function txt(cl, a, b, f1, f2) { cl.s[0].textContent = a; cl.s[1].textContent = b; cl.s[2].textContent = f1; cl.s[3].textContent = f2; }
  function rest(cl) { txt(cl, cl.cur, cl.cur, cl.cur, cl.cur); cl.s[0].style.color = cl.s[3].style.color = ''; cl.el.style.color = cl.cur === cl.tgt ? cl.tcol : ''; cl.F1.style.transform = 'rotateX(0deg)'; cl.F2.style.transform = 'rotateX(90deg)'; cl.S1.style.opacity = 0; cl.S2.style.opacity = 0; }
  function show(m) {
    board.setAttribute('aria-label', 'Split-flap board: ' + m.map(function (q) { return q.t.trim(); }).filter(Boolean).join(', ') + '. Press for the next message.');
    cells.forEach(function (cl) {
      var ch = m[cl.r].t.charAt(cl.c) || ' ', co = m[cl.r].c.charAt(cl.c);
      if (CH.indexOf(ch) < 0) ch = ' ';
      cl.tcol = COL[co] || '';
      if (cl.tgt === ch && cl.cur === ch && cl.k < 0) { cl.el.style.color = cl.tcol; return; }
      cl.tgt = ch;
      if (RM) { cl.cur = ch; cl.k = -1; rest(cl); return; }
      var from = cl.k < 0 ? cl.cur : cl.nxt, steps = (idx(ch) - idx(from) + CH.length) % CH.length;
      cl.dur = clamp(1.3 / Math.max(1, steps), .05, .13);
      if (cl.k < 0) cl.wait = cl.c * .028 + cl.r * .06 + Math.random() * .08;
    });
  }
  function wrapText(s) {
    var words = s.toUpperCase().replace(/[^A-Z0-9:.\-!? ]/g, ' ').split(/\s+/).filter(Boolean), out = [], cur = '';
    words.forEach(function (w) {
      w = w.slice(0, COLS);
      if (!cur) cur = w; else if ((cur + ' ' + w).length <= COLS) cur += ' ' + w; else { out.push(cur); cur = w; }
    });
    if (cur) out.push(cur);
    out = out.slice(0, ROWS);
    var top = Math.floor((ROWS - out.length) / 2), m = [];
    for (var i = 0; i < ROWS; i++) m.push(mid(out[i - top] || '', i - top === out.length - 1 ? 'p' : ''));
    return m;
  }
  function back(k) { var c1 = 1.70158, c3 = c1 + 1; return 1 + c3 * Math.pow(k - 1, 3) + c1 * Math.pow(k - 1, 2); }
  var mi = 0, typed = false, idle = 0, prev = 0;
  cells.forEach(rest);
  show(MSG[0]);
  function next() { if (typed) return; mi = (mi + 1) % MSG.length; show(MSG[mi]); idle = 0; }
  x.on(board, 'click', next);
  x.on(board, 'keydown', function (e) { if ((e.key === 'Enter' || e.key === ' ') && !e.repeat) { e.preventDefault(); next(); } });
  x.on(inp, 'input', function () { var v = inp.value.trim(); typed = !!v; show(typed ? wrapText(v) : MSG[mi]); idle = 0; });
  x.loop(function (t) {
    var dt = clamp((t - prev) / 1000, 0, .05); prev = t;
    var busy = false;
    cells.forEach(function (cl) {
      if (cl.k < 0) {
        if (cl.cur === cl.tgt) return;
        busy = true;
        if (cl.wait > 0) { cl.wait -= dt; return; }
        cl.nxt = CH[(idx(cl.cur) + 1) % CH.length];
        txt(cl, cl.nxt, cl.cur, cl.cur, cl.nxt);
        cl.k = 0; cl.last = cl.nxt === cl.tgt; cl.fd = cl.last ? Math.max(cl.dur * 1.8, .2) : cl.dur;
        cl.s[0].style.color = cl.s[3].style.color = cl.last ? (cl.tcol || 'var(--fg)') : 'var(--fg)'; // the incoming letter brings its own colour
      }
      busy = true;
      cl.k = Math.min(1, cl.k + dt / cl.fd);
      var u = Math.min(1, cl.k * 2), w = Math.max(0, cl.k * 2 - 1), last = cl.last;
      cl.F1.style.transform = 'rotateX(' + (-90 * u * u).toFixed(2) + 'deg)';
      cl.F2.style.transform = 'rotateX(' + (90 * (1 - (last ? back(w) : w))).toFixed(2) + 'deg)';
      cl.S1.style.opacity = (u * .55).toFixed(3);
      cl.S2.style.opacity = ((1 - w) * .5).toFixed(3);
      if (cl.k >= 1) { cl.cur = cl.nxt; cl.k = -1; rest(cl); }
    });
    if (busy) idle = 0;
    else if (!typed && document.activeElement !== inp) { idle += dt; if (idle > 3.4) { idle = 0; mi = (mi + 1) % MSG.length; show(MSG[mi]); } }
  });
  function fit() {
    var W = root.clientWidth, H = root.clientHeight; if (!W || !H) return;
    var rs = getComputedStyle(root), bs = getComputedStyle(board);
    var aw = W - parseFloat(rs.paddingLeft) - parseFloat(rs.paddingRight) - parseFloat(bs.paddingLeft) * 2, ah = H - parseFloat(rs.paddingTop) * 2 - 46 - parseFloat(bs.paddingTop) * 2;
    var g = Math.max(2, Math.round(Math.min(aw / COLS, ah / ROWS) * .07));
    var cw = Math.max(10, Math.floor(Math.min((aw - g * (COLS - 1)) / COLS, (ah - g * (ROWS - 1)) / ROWS * .74)));
    board.style.setProperty('--cw', cw + 'px'); board.style.setProperty('--ch', Math.round(cw / .74) + 'px'); board.style.setProperty('--g', g + 'px');
  }
  if ('ResizeObserver' in window) { var ro = new ResizeObserver(fit); ro.observe(root); x.offs.push(function () { ro.disconnect(); }); }
  fit();
};
CODE['split-flap-board'] = '/* one cell = two still halves + two flaps that turn on the middle hinge */\n.cell { position: relative; perspective: 200px; }\n.half { position: absolute; left: 0; right: 0; height: 50%; overflow: hidden; backface-visibility: hidden; }\n.half span { position: absolute; left: 0; right: 0; top: 0; height: 200%; text-align: center; }\n.top { top: 0; transform-origin: 50% 100%; }\n.bot { bottom: 0; transform-origin: 50% 0; }\n.bot span { top: -100%; }      /* shows the lower half of the letter */\n.flapB { transform: rotateX(90deg); }\n\n// JS: every frame, step each cell one character toward its target\nconst CH = " ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789:.-!?";\nfunction tick(cell, dt) {\n  if (cell.k < 0) {\n    if (cell.cur === cell.tgt) return;\n    cell.next = CH[(CH.indexOf(cell.cur) + 1) % CH.length];\n    set(cell, { top: cell.next, bot: cell.cur, flapA: cell.cur, flapB: cell.next });\n    cell.k = 0;\n  }\n  cell.k = Math.min(1, cell.k + dt / 0.08);              // 80 ms per flip\n  const u = Math.min(1, cell.k * 2), w = Math.max(0, cell.k * 2 - 1);\n  cell.flapA.style.transform = "rotateX(" + -90 * u * u + "deg)"; // top flap falls\n  cell.flapB.style.transform = "rotateX(" + 90 * (1 - w) + "deg)";  // and lands below\n  if (cell.k === 1) { cell.cur = cell.next; cell.k = -1; reset(cell); }\n}\n// start each cell a little later than its left neighbour for the wave';

/* ---------- ported: liquid glass ---------- */
demos['liquid-glass'] = function (st, x) {
  st.innerHTML = '<div class="lqg" tabindex="0" role="application" aria-label="Liquid glass. Drag the glass, or move it with the arrow keys."><canvas class="lqg-c" aria-hidden="true"></canvas><div class="lqg-grip"></div><div class="lqg-fb" hidden><div class="lqg-fbp">WebGL2 is off here, so this is a flat stand-in.</div></div></div>';
  var root = $('.lqg', st), cv = $('.lqg-c', st), grip = x.dragArea($('.lqg-grip', st)), gl = null, alive = true;
  function fallback() { cv.hidden = true; grip.hidden = true; $('.lqg-fb', st).hidden = false; alive = false; ['tabindex', 'role', 'aria-label'].forEach(function (a) { root.removeAttribute(a); }); }
  try { gl = cv.getContext('webgl2', { antialias: false, alpha: false, premultipliedAlpha: false }); } catch (e) { gl = null; }
  if (!gl) { fallback(); return; }
  var VS = '#version 300 es\nin vec2 a;\nvoid main() { gl_Position = vec4(a, 0., 1.); }';
  var FS = [
    '#version 300 es',
    'precision highp float;',
    'uniform vec2 uRes, uC, uB; uniform float uDpr, uT, uLift; uniform sampler2D uTex;',
    'out vec4 o;',
    'float sdPill(vec2 q, vec2 b) { float r = min(b.x, b.y); q = abs(q) - b + r; return length(max(q, 0.)) + min(max(q.x, q.y), 0.) - r; }',
    'vec3 blob(vec2 p, vec2 c, float r, vec3 col) { vec2 d = (p - c) / r; return col * exp(-dot(d, d)); }',
    'vec3 bg(vec2 p) {',
    '  vec2 R = uRes; float m = min(R.x, R.y);',
    '  vec3 c = vec3(.035, .032, .055);',
    '  c += blob(p, R * vec2(.2 + .08 * sin(uT * .31), .3 + .14 * cos(uT * .27)), m * .55, vec3(.6, .48, 1.) * .55);',
    '  c += blob(p, R * vec2(.8 + .07 * cos(uT * .23), .72 + .12 * sin(uT * .35)), m * .6, vec3(1., .31, .64) * .5);',
    '  c += blob(p, R * vec2(.55 + .12 * sin(uT * .19 + 2.), .12 + .1 * sin(uT * .41)), m * .42, vec3(.24, .88, 1.) * .45);',
    '  c += blob(p, R * vec2(.95 + .04 * sin(uT * .29), .25 + .12 * cos(uT * .33)), m * .38, vec3(.78, 1., .18) * .28);',
    '  vec4 t = texture(uTex, clamp(p / R, 0., 1.));',
    '  return mix(c, t.rgb, t.a);',
    '}',
    'void main() {',
    '  vec2 p = vec2(gl_FragCoord.x, uRes.y * uDpr - gl_FragCoord.y) / uDpr;',
    '  vec3 col = bg(p);',
    '  vec2 q = p - uC;',
    '  float d = sdPill(q, uB);',
    '  float ds = sdPill(q - vec2(0., 9. + 7. * uLift), uB);',
    '  col *= 1. - (.42 + .1 * uLift) * (1. - smoothstep(-18., 26. + 12. * uLift, ds)) * smoothstep(-1., 1., d);',
    '  if (d < 1.5) {',
    '    float r = min(uB.x, uB.y), rim = r * .92;',
    '    vec2 e = vec2(.5, 0.);',
    '    vec2 n = normalize(vec2(sdPill(q + e.xy, uB) - sdPill(q - e.xy, uB), sdPill(q + e.yx, uB) - sdPill(q - e.yx, uB)) + 1e-6);',
    '    float s = clamp(-d / rim, 0., 1.);',
    '    float bend = pow(1. - s, 3.);',
    '    vec2 sp = uC + q * .94 - n * bend * rim * .3;',
    '    vec2 ca = -n * bend * 4.;',
    '    vec3 g = vec3(bg(sp + ca).r, bg(sp).g, bg(sp - ca).b);',
    '    g = mix(g, vec3(1.), .05) * 1.07;',
    '    float lit = dot(n, normalize(vec2(-.55, -.85)));',
    '    g += pow(1. - s, 7.) * (.16 + .6 * max(lit, 0.) + .22 * max(-lit, 0.));',
    '    g += (1. - smoothstep(0., 1.6, abs(d + .9))) * (.2 + .35 * max(lit, 0.));',
    '    col = mix(col, g, clamp(.5 - d, 0., 1.));',
    '  }',
    '  o = vec4(col, 1.);',
    '}'
  ].join('\n');
  function sh(type, src) { var s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); return gl.getShaderParameter(s, gl.COMPILE_STATUS) ? s : null; }
  var vs = sh(gl.VERTEX_SHADER, VS), fs = sh(gl.FRAGMENT_SHADER, FS), prog = gl.createProgram();
  if (!vs || !fs) { fallback(); return; }
  gl.attachShader(prog, vs); gl.attachShader(prog, fs); gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) { fallback(); return; }
  gl.useProgram(prog);
  var buf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
  var aLoc = gl.getAttribLocation(prog, 'a'); gl.enableVertexAttribArray(aLoc); gl.vertexAttribPointer(aLoc, 2, gl.FLOAT, false, 0, 0);
  var U = {}; ['uRes', 'uC', 'uB', 'uDpr', 'uT', 'uLift', 'uTex'].forEach(function (n) { U[n] = gl.getUniformLocation(prog, n); });
  var tex = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, tex);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  gl.uniform1i(U.uTex, 0);
  var off = document.createElement('canvas'), cs = getComputedStyle(document.body);
  var FONT = cs.getPropertyValue('--display').trim() || 'system-ui, sans-serif', MONO = cs.getPropertyValue('--mono').trim() || 'monospace';
  var W = 0, H = 0, dpr = 1, base = 50, T = 0, prev = 0, dirty = true;
  var P = { x: { p: 0, v: 0, t: 0 }, y: { p: 0, v: 0, t: 0 } }, SX = { p: 1, v: 0, t: 1 }, SY = { p: 1, v: 0, t: 1 }, LIFT = { p: 0, v: 0, t: 0 };
  var drag = false, hover = false, touched = false, gx = 0, gy = 0;
  function sp(s, dt, k, c) { s.v += (-k * (s.p - s.t) - c * s.v) * dt; s.p += s.v * dt; }
  function paintTex() {
    off.width = cv.width; off.height = cv.height;
    var g = off.getContext('2d'); g.setTransform(dpr, 0, 0, dpr, 0, 0); g.clearRect(0, 0, W, H);
    g.strokeStyle = 'rgba(255,255,255,.07)'; g.lineWidth = 1; g.beginPath();
    for (var i = .5; i < W; i += 24) { g.moveTo(i, 0); g.lineTo(i, H); }
    for (var j = .5; j < H; j += 24) { g.moveTo(0, j); g.lineTo(W, j); }
    g.stroke();
    var fs = Math.min(H * .26, W * .115), top = (H - (fs * 1.68 + 24)) / 2, lx = Math.round(W * .065);
    if ('letterSpacing' in g) g.letterSpacing = '1.5px';
    var cap = 'REFRACTION / RIM LIGHT / DISPERSION';
    g.font = '600 11px ' + MONO; if (g.measureText(cap).width > W - lx * 2) cap = 'REFRACTION / RIM LIGHT'; // small cards: a shorter caption, never cut off
    g.fillStyle = 'rgba(245,242,236,.55)'; g.fillText(cap, lx, top + 11);
    if ('letterSpacing' in g) g.letterSpacing = (-fs * .04).toFixed(1) + 'px';
    g.font = '800 ' + fs.toFixed(1) + 'px ' + FONT;
    g.fillStyle = '#f5f2ec'; g.fillText('Light bends', lx, top + 24 + fs * .76);
    g.fillStyle = '#c8ff2e'; g.fillText('at the rim.', lx, top + 24 + fs * 1.68);
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, off);
  }
  function room() { return [Math.max(0, W / 2 - base * 2.02 - 10), Math.max(0, H / 2 - base * 1.06 - 10)]; } // how far the centre may go: the glass stays whole
  function aim(tx, ty) { var r = room(); P.x.t = clamp(tx, W / 2 - r[0], W / 2 + r[0]); P.y.t = clamp(ty, H / 2 - r[1], H / 2 + r[1]); }
  function fit() {
    var w = root.clientWidth, h = root.clientHeight; if (!w || !h || !alive) return;
    dpr = Math.min(2, window.devicePixelRatio || 1);
    cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr);
    var first = !W; W = w; H = h; base = clamp(Math.min(W, H) * .2, 30, 62);
    if (first) { P.x.p = P.x.t = W / 2 + Math.min(W * .3, room()[0]) * .4; P.y.p = P.y.t = H / 2; } else aim(P.x.t, P.y.t);
    paintTex(); dirty = true;
  }
  function inLens(px, py) {
    var hx = base * 1.9 * SX.p, hy = base * SY.p, r = Math.min(hx, hy), qx = Math.abs(px - P.x.p) - hx + r, qy = Math.abs(py - P.y.p) - hy + r;
    return Math.hypot(Math.max(qx, 0), Math.max(qy, 0)) + Math.min(Math.max(qx, qy), 0) - r < 6;
  }
  function loc(e) { var r = root.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; }
  var tap = null;
  x.on(root, 'pointerdown', function (e) {
    var a = loc(e);
    // touch outside the glass: let the page scroll; a plain tap (no scroll) sends the glass there on pointerup
    if (e.pointerType !== 'mouse' && !inLens(a[0], a[1])) { tap = a; return; }
    touched = true; drag = true;
    if (inLens(a[0], a[1])) { gx = P.x.p - a[0]; gy = P.y.p - a[1]; } else { gx = 0; gy = 0; }
    aim(a[0] + gx, a[1] + gy); LIFT.t = 1; root.classList.add('lqg-drag');
    try { root.setPointerCapture(e.pointerId); } catch (err) {}
  });
  x.on(root, 'pointermove', function (e) {
    var a = loc(e);
    if (drag) { aim(a[0] + gx, a[1] + gy); return; }
    var h = inLens(a[0], a[1]); if (h !== hover) { hover = h; root.classList.toggle('lqg-hov', h); LIFT.t = h ? .35 : 0; }
  });
  function up(e) {
    if (tap) { if (e.type === 'pointerup') { touched = true; aim(tap[0], tap[1]); } tap = null; }
    if (!drag) return; drag = false; root.classList.remove('lqg-drag');
    var a = loc(e); hover = e.type === 'pointerup' && e.pointerType === 'mouse' && inLens(a[0], a[1]); // still on the glass: stay half lifted
    root.classList.toggle('lqg-hov', hover); LIFT.t = hover ? .35 : 0;
  }
  x.on(root, 'pointerup', up); x.on(root, 'pointercancel', up);
  x.on(root, 'pointerleave', function () { if (drag) return; hover = false; root.classList.remove('lqg-hov'); LIFT.t = 0; });
  // keyboard: arrows move the glass (Shift for bigger steps); it lifts while a key is held
  var KD = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] };
  x.on(root, 'keydown', function (e) {
    var d = KD[e.key]; if (!d || e.altKey || e.ctrlKey || e.metaKey || !W) return;
    e.preventDefault(); touched = true;
    var s = e.shiftKey ? 72 : 28; aim(P.x.t + d[0] * s, P.y.t + d[1] * s); LIFT.t = .7;
  });
  x.on(root, 'keyup', function (e) { if (KD[e.key] && !drag) LIFT.t = hover ? .35 : 0; });
  x.on(root, 'blur', function () { if (!drag) LIFT.t = hover ? .35 : 0; });
  x.on(cv, 'webglcontextlost', function (e) { e.preventDefault(); fallback(); });
  if ('ResizeObserver' in window) { var ro = new ResizeObserver(fit); ro.observe(root); x.offs.push(function () { ro.disconnect(); }); }
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { if (alive && W) { paintTex(); dirty = true; } });
  x.offs.push(function () { alive = false; var ext = gl.getExtension('WEBGL_lose_context'); if (ext) ext.loseContext(); });
  fit();
  x.loop(function (t) {
    var dt = clamp((t - prev) / 1000, 0, .033); prev = t;
    if (!alive || !W) return;
    if (!touched && !RM) { var rm = room(); aim(W / 2 + Math.min(W * .3, rm[0]) * Math.sin(T * .42 + .4115), H / 2 + Math.min(H * .22, rm[1]) * Math.sin(T * .71)); } // own clock: starts at the first position, no jump after a pause
    var ox = P.x.p, oy = P.y.p, osx = SX.p, osy = SY.p, ol = LIFT.p;
    sp(P.x, dt, 420, 32); sp(P.y, dt, 420, 32);
    var kx = RM ? 0 : Math.min(.24, Math.abs(P.x.v) / 2600), ky = RM ? 0 : Math.min(.24, Math.abs(P.y.v) / 2600);
    SX.t = 1 + kx - ky * .55; SY.t = 1 + ky - kx * .55;
    sp(SX, dt, 260, 16); sp(SY, dt, 260, 16); sp(LIFT, dt, 260, 22);
    var moved = Math.abs(P.x.p - ox) + Math.abs(P.y.p - oy) > .01 || Math.abs(SX.p - osx) + Math.abs(SY.p - osy) + Math.abs(LIFT.p - ol) > 1e-4;
    if (!RM) { T += dt; dirty = true; }
    if (!dirty && !moved) return;
    dirty = false;
    var s = 1 + LIFT.p * .06;
    gl.viewport(0, 0, cv.width, cv.height);
    gl.uniform2f(U.uRes, W, H); gl.uniform1f(U.uDpr, cv.width / W); gl.uniform1f(U.uT, T);
    gl.uniform2f(U.uC, P.x.p, P.y.p); gl.uniform2f(U.uB, base * 1.9 * SX.p * s, base * SY.p * s); gl.uniform1f(U.uLift, LIFT.p);
    gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    // the grip follows the glass, so a finger that lands on it drags instead of scrolling the page
    var gw = base * 1.9 * SX.p * s, gh = base * SY.p * s, gs = grip.style;
    gs.width = (gw * 2).toFixed(1) + 'px'; gs.height = (gh * 2).toFixed(1) + 'px';
    gs.transform = 'translate(' + (P.x.p - gw).toFixed(1) + 'px,' + (P.y.p - gh).toFixed(1) + 'px)';
  });
};
CODE['liquid-glass'] = '// WebGL2. The scene behind the glass is drawn in the same shader (bg),\n// because a web page cannot read the pixels of live DOM behind an element.\nfloat sdPill(vec2 q, vec2 b) { float r = min(b.x, b.y); q = abs(q) - b + r;\n  return length(max(q, 0.)) + min(max(q.x, q.y), 0.) - r; }\n\nvoid main() {\n  vec2 p = pixelPos(), q = p - uCenter;\n  vec3 col = bg(p);\n  float d = sdPill(q, uHalf);                          // < 0 inside the glass\n  if (d < 1.5) {\n    vec2 e = vec2(.5, 0.);                             // outward normal of the edge\n    vec2 n = normalize(vec2(sdPill(q + e.xy, uHalf) - sdPill(q - e.xy, uHalf),\n                            sdPill(q + e.yx, uHalf) - sdPill(q - e.yx, uHalf)));\n    float rim = min(uHalf.x, uHalf.y) * .92;\n    float bend = pow(1. - clamp(-d / rim, 0., 1.), 3.);  // 1 at the edge, 0 in the middle\n    vec2 sp = uCenter + q * .94 - n * bend * rim * .3;  // magnify, then bend at the rim\n    vec2 ca = -n * bend * 4.;                          // colour fringe: R and B split\n    vec3 g = vec3(bg(sp + ca).r, bg(sp).g, bg(sp - ca).b);\n    float lit = max(dot(n, normalize(vec2(-.55, -.85))), 0.);\n    g += pow(1. - clamp(-d / rim, 0., 1.), 7.) * (.16 + .6 * lit); // rim light, top left\n    col = mix(col, g, clamp(.5 - d, 0., 1.));         // 1 px soft edge\n  }\n  out_color = vec4(col, 1.);\n}\n// JS: spring the centre toward the pointer, and stretch uHalf by the spring speed';

/* ===== port g2 ===== */
/* metallic paint: WebGL2 fragment shader, SDF shape, bevel normals, banded chrome reflection */
demos['metallic-paint'] = function (st, x) {
  st.innerHTML = '<div class="mp" tabindex="0" role="img" aria-label="Liquid metal star. Move the pointer over it, or use the arrow keys."><canvas></canvas><span class="mp-tag">WebGL2 shader</span></div>';
  var box = st.firstChild, cv = box.firstChild;
  var gl = cv.getContext('webgl2', { premultipliedAlpha: true, antialias: false });
  function fallback() { box.innerHTML = '<div class="mp-fb">Metal</div>'; }
  if (!gl) { fallback(); return; }
  var VS = '#version 300 es\nvoid main() { vec2 p = vec2(float((gl_VertexID << 1) & 2), float(gl_VertexID & 2)); gl_Position = vec4(p * 2. - 1., 0., 1.); }';
  var FS = [
    '#version 300 es',
    'precision highp float;',
    'uniform vec2 R; uniform float T; uniform vec2 M; uniform float H;',
    'out vec4 o;',
    'float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }',
    'float noise(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f);',
    '  return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y); }',
    'float star(vec2 p, float r, float m) {', // 4-point star SDF (after Inigo Quilez)
    '  float an = .785398, en = 3.141593 / m; vec2 acs = vec2(cos(an), sin(an)), ecs = vec2(cos(en), sin(en));',
    '  float bn = mod(atan(p.x, p.y), 2. * an) - an; p = length(p) * vec2(cos(bn), abs(sin(bn)));',
    '  p -= r * acs; p += ecs * clamp(-dot(p, ecs), 0., r * acs.y / ecs.y); return length(p) * sign(p.x); }',
    'float sdf(vec2 p) { return min(star(p - vec2(-.07, -.03), .385, 2.6) - .024, star(p - vec2(.33, .27), .13, 2.6) - .012); }',
    'float hgt(vec2 p) { float t = clamp(-sdf(p) / .13, 0., 1.); return .13 * sqrt(1. - (1. - t) * (1. - t)); }',
    'void main() {',
    '  float s = min(R.x, R.y), px = 1.2 / s;',
    '  vec2 p = (gl_FragCoord.xy - .5 * R) / s;',
    '  float d = sdf(p);',
    '  vec2 e = vec2(px * 2.5, 0.);',
    '  vec3 n = normalize(vec3(-vec2(hgt(p + e.xy) - hgt(p - e.xy), hgt(p + e.yx) - hgt(p - e.yx)) / (2. * e.x), 1.));',
    '  float tt = T * .35;',
    '  n.xy += (vec2(noise(p * 3.2 + vec2(tt, -tt * .7)), noise(p * 3.2 + vec2(5.2 - tt * .8, 1.3 + tt))) - .5) * .4;', // liquid flow
    '  vec2 dm = p - M; float dl = length(dm);',
    '  n.xy += dm / (dl + 1e-4) * sin(dl * 34. - T * 6.) * exp(-dl * 7.) * .2 * H;', // ripple under the pointer
    '  n = normalize(n);',
    '  vec3 r = reflect(vec3(0., 0., -1.), n);',
    '  float u = r.y * .9 + r.x * .25 + p.y * .35 + .12 * sin(p.x * 3.5 + T * .5) + (M.x + M.y) * .18;',
    '  vec3 band = smoothstep(.15, .95, .5 + .5 * cos(6.2832 * ((vec3(u) + vec3(-.022, 0., .022)) * 2.4 + T * .06)));', // RGB offset = colour fringe
    '  vec3 col = mix(vec3(.05, .06, .09), vec3(.94, .97, 1.), band) * vec3(.88, .97, 1.03);',
    '  vec3 L = normalize(vec3(M * 1.3, .9));',
    '  col += pow(max(dot(reflect(-L, n), vec3(0., 0., 1.)), 0.), 60.) * .9;',
    '  col *= .72 + .28 * n.z;',
    '  float a = smoothstep(px, -px, d);',
    '  float sh = exp(-max(sdf(p + vec2(-.02, .05)), 0.) * 16.) * .55 * (1. - a);',
    '  o = vec4(col * a, a + sh);',
    '}'
  ].join('\n');
  function sh(type, src) { var o = gl.createShader(type); gl.shaderSource(o, src); gl.compileShader(o); return o; }
  var pr = gl.createProgram();
  gl.attachShader(pr, sh(gl.VERTEX_SHADER, VS)); gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, FS)); gl.linkProgram(pr);
  if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) { fallback(); return; }
  gl.useProgram(pr);
  var U = {}; ['R', 'T', 'M', 'H'].forEach(function (k) { U[k] = gl.getUniformLocation(pr, k); });
  var W = 0, Hh = 0, lost = false;
  function fit() {
    var dpr = Math.min(2, window.devicePixelRatio || 1), w = box.clientWidth, h = box.clientHeight; if (!w || !h) return;
    W = Math.round(w * dpr); Hh = Math.round(h * dpr); cv.width = W; cv.height = Hh; gl.viewport(0, 0, W, Hh);
  }
  if ('ResizeObserver' in window) { var ro = new ResizeObserver(fit); ro.observe(box); x.offs.push(function () { ro.disconnect(); }); }
  fit();
  x.on(cv, 'webglcontextlost', function (e) { e.preventDefault(); lost = true; });
  x.offs.push(function () { var ext = gl.getExtension('WEBGL_lose_context'); if (ext) ext.loseContext(); });
  // pointer in shader space: origin at centre, y up, 1 unit = the short side
  var tgt = null, M = [-.3, .35], Hv = 0, T = 2, last = 0;
  function toS(e) { var r = box.getBoundingClientRect(), s = Math.min(r.width, r.height); tgt = [(e.clientX - r.left - r.width / 2) / s, -(e.clientY - r.top - r.height / 2) / s]; }
  x.on(box, 'pointermove', toS); x.on(box, 'pointerdown', toS);
  function off() { tgt = null; }
  x.on(box, 'pointerleave', off); x.on(box, 'pointercancel', off);
  x.on(box, 'pointerup', function (e) { if (e.pointerType !== 'mouse') off(); });
  // keyboard: the arrow keys move the light the same way the pointer does
  var kb = null;
  x.on(box, 'focus', function () { if (box.matches(':focus-visible')) { kb = M.slice(); tgt = kb; } });
  x.on(box, 'blur', function () { if (kb && tgt === kb) tgt = null; kb = null; });
  x.on(box, 'keydown', function (e) {
    var d = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, 1], ArrowDown: [0, -1] }[e.key]; if (!d) return;
    e.preventDefault(); e.stopPropagation();
    if (!kb) kb = M.slice();
    kb[0] = clamp(kb[0] + d[0] * .09, -.62, .62); kb[1] = clamp(kb[1] + d[1] * .09, -.48, .48); tgt = kb;
  });
  x.loop(function (t) {
    var dt = clamp((t - last) / 1000, 0, .05); last = t;
    if (lost || !W) return;
    if (!RM) T += dt;
    var idle = RM ? [-.3, .35] : [Math.cos(T * .45) * .42, Math.sin(T * .6) * .3 + .08], m = tgt || idle;
    var k = 1 - Math.exp(-dt * 7), kh = 1 - Math.exp(-dt * 4);
    M[0] += (m[0] - M[0]) * k; M[1] += (m[1] - M[1]) * k;
    Hv += ((tgt && !RM ? 1 : 0) - Hv) * kh;
    gl.uniform2f(U.R, W, Hh); gl.uniform1f(U.T, T); gl.uniform2f(U.M, M[0], M[1]); gl.uniform1f(U.H, Hv);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  });
};
CODE['metallic-paint'] = [
  '// Fragment shader (WebGL2): shape SDF -> rounded bevel -> normal -> banded chrome',
  'float hgt(vec2 p) { float t = clamp(-sdf(p) / .13, 0., 1.);',
  '  return .13 * sqrt(1. - (1. - t) * (1. - t)); }          // round the edge',
  'void main() {',
  '  vec2 p = (gl_FragCoord.xy - .5 * R) / min(R.x, R.y);',
  '  float px = 1.2 / min(R.x, R.y); vec2 e = vec2(px * 2.5, 0.); // wide step = smooth normals',
  '  vec3 n = normalize(vec3(-vec2(hgt(p + e.xy) - hgt(p - e.xy),',
  '                                hgt(p + e.yx) - hgt(p - e.yx)) / (2. * e.x), 1.));',
  '  float tt = T * .35;                                          // slow liquid flow',
  '  n.xy += (vec2(noise(p * 3.2 + vec2(tt, -tt * .7)), noise(p * 3.2 + vec2(5.2 - tt * .8, 1.3 + tt))) - .5) * .4;',
  '  float dl = length(p - M);',
  '  n.xy += (p - M) / dl * sin(dl * 34. - T * 6.) * exp(-dl * 7.) * .2 * H;      // ripple at pointer',
  '  vec3 r = reflect(vec3(0, 0, -1), normalize(n));',
  '  float u = r.y * .9 + r.x * .25 + p.y * .35 + (M.x + M.y) * .18;',
  '  vec3 band = smoothstep(.15, .95, .5 + .5 * cos(6.2832 * ((u + vec3(-.022, 0, .022)) * 2.4 + T * .06)));',
  '  vec3 col = mix(vec3(.05, .06, .09), vec3(.94, .97, 1.), band);  // dark and light bands = chrome',
  '  float a = smoothstep(px, -px, sdf(p));',
  '  o = vec4(col * a, a);',
  '}',
  '',
  '// JS: ease the pointer (M) and the ripple strength (H), never jump',
  'M[0] += (target[0] - M[0]) * (1 - Math.exp(-dt * 7));',
  'M[1] += (target[1] - M[1]) * (1 - Math.exp(-dt * 7));',
  'H += ((hovering ? 1 : 0) - H) * (1 - Math.exp(-dt * 4));',
  'gl.uniform2f(uM, M[0], M[1]); gl.uniform1f(uH, H); gl.uniform1f(uT, time);',
  'gl.drawArrays(gl.TRIANGLES, 0, 3); // one full-screen triangle'
].join('\n');

/* bento grid: named grid areas; hovering a tile eases its tracks wider (fr values interpolate) */
demos['bento-grid'] = function (st, x) {
  var bars = [[.42, .7], [.6, .48], [.35, .82], [.72, .58], [.55, .95], [.82, .66], [.48, .78]], bh = '';
  bars.forEach(function (b, i) { bh += '<i' + (i === 4 ? ' class="hi"' : '') + ' style="--i:' + i + ';--v1:' + b[0] + ';--v2:' + b[1] + '"></i>'; });
  var avs = ['#c8ff2e', '#ff4fa3', '#3de0ff', '#ffd23a'], ah = '';
  avs.forEach(function (c) { ah += '<i style="--c:' + c + '"></i>'; });
  st.innerHTML = '<div class="bn"><div class="bn-g">' +
    '<div class="bn-c bn-hero" data-a="hero"><span class="bn-k">Release 4.2</span><b class="bn-h">Ship it<br>faster.</b><span class="bn-s">Deploys in 38 s</span><i class="bn-orb"></i></div>' +
    '<div class="bn-c bn-stat" data-a="stat"><span class="bn-k">Uptime <em>30 days</em></span><b class="bn-n num">99.98%<small>+0.4</small></b>' +
    '<svg class="bn-sp" viewBox="0 0 200 40" preserveAspectRatio="none" aria-hidden="true"><path class="ar" d="M0 30 L20 26 L40 28 L60 18 L80 22 L100 14 L120 17 L140 9 L160 13 L180 6 L200 8 V40 H0Z"/><path class="ln" d="M0 30 L20 26 L40 28 L60 18 L80 22 L100 14 L120 17 L140 9 L160 13 L180 6 L200 8"/></svg></div>' +
    '<div class="bn-c bn-chart" data-a="chart"><span class="bn-k">Visits <em>+24%</em></span><b class="bn-n num">18.4k</b><div class="bn-bars">' + bh + '</div></div>' +
    '<div class="bn-c bn-team" data-a="team"><span class="bn-k">Team <em>12 online</em></span><div class="bn-av">' + ah + '<b>+8</b></div></div>' +
    '<div class="bn-c bn-mode" data-a="mode"><span class="bn-k">Theme</span><div class="bn-row"><span>Dark</span><button class="bn-sw" aria-pressed="true" aria-label="Dark mode"><i></i></button></div></div>' +
    '</div></div>';
  var bn = st.firstChild, g = bn.firstChild, cells = [].slice.call(g.children), sw = $('.bn-sw', st), cur = null, kind = 'mouse';
  // the CSS picks the layout (grid-template-areas, by container width); JS reads it back and grows one tile's tracks
  var BASE = { 4: [1.3, 1, 1, 1.1], 3: [1.5, 1, 1], 2: [1.1, 1] }, GROW = { 4: [1.55, 1.3, .82], 3: [1.35, 1.25, .9], 2: [1.2, 1.2, .85] };
  function apply(cell) {
    var A = (getComputedStyle(g).gridTemplateAreas.match(/"[^"]*"/g) || []).map(function (r) { return r.slice(1, -1).trim().split(/\s+/); });
    if (!A.length) return;
    var nc = A[0].length, nr = A.length, c = (BASE[nc] || A[0].map(function () { return 1; })).slice(), r = A.map(function () { return 1; }), i, j;
    var a = cell && cell.dataset.a, c0 = 99, c1 = -1, r0 = 99, r1 = -1, wide = nc > 2;
    A.forEach(function (row, y) { row.forEach(function (n, k) { if (n === a) { c0 = Math.min(c0, k); c1 = Math.max(c1, k); r0 = Math.min(r0, y); r1 = Math.max(r1, y); } }); });
    if (c1 < 0) cell = null; // this tile is hidden in this layout
    if (cell) {
      var cs = c1 - c0 + 1, rs = r1 - r0 + 1;
      var G = GROW[nc] || GROW[2];
      if (cs < nc) for (i = 0; i < nc; i++) c[i] *= (i >= c0 && i <= c1) ? (cs > 1 ? G[1] : G[0]) : G[2];
      if (rs < nr) for (j = 0; j < nr; j++) r[j] *= (j >= r0 && j <= r1) ? (wide ? 1.22 : 1.16) : (wide ? .84 : .87);
    }
    g.style.gridTemplateColumns = c.map(function (v) { return v.toFixed(3) + 'fr'; }).join(' ');
    g.style.gridTemplateRows = r.map(function (v) { return v.toFixed(3) + 'fr'; }).join(' ');
    cells.forEach(function (n) { n.classList.toggle('on', n === cell); });
  }
  if ('ResizeObserver' in window) { var ro = new ResizeObserver(function () { apply(cur); }); ro.observe(bn); x.offs.push(function () { ro.disconnect(); }); }
  apply(null);
  x.on(g, 'pointerdown', function (e) { kind = e.pointerType; });
  x.on(g, 'pointerover', function (e) { if (e.pointerType === 'touch') return; var c = e.target.closest('.bn-c'); if (c && c !== cur) { cur = c; apply(c); } }); // gaps keep the current tile
  x.on(g, 'pointerleave', function (e) { if (e.pointerType === 'touch') return; cur = null; apply(null); });
  x.on(g, 'click', function (e) { if (kind !== 'touch' || e.target.closest('.bn-sw')) return; var c = e.target.closest('.bn-c'); cur = c === cur ? null : c; apply(cur); }); // tap toggles on touch
  // keyboard: the focused switch grows its tile, like hover does
  x.on(g, 'focusin', function (e) { if (e.target.matches(':focus-visible')) { cur = e.target.closest('.bn-c'); apply(cur); } });
  x.on(g, 'focusout', function (e) { if (!g.contains(e.relatedTarget) && !g.matches(':hover')) { cur = null; apply(null); } });
  x.on(sw, 'click', function () { var dark = sw.getAttribute('aria-pressed') !== 'true'; sw.setAttribute('aria-pressed', dark); bn.classList.toggle('light', !dark); });
};
CODE['bento-grid'] = [
  '.bento { display: grid; gap: 10px;',
  '  grid-template-areas: "hero stat stat chart"',
  '                       "hero team mode chart";',
  '  grid-template-columns: 1.3fr 1fr 1fr 1.1fr; grid-template-rows: 1fr 1fr;',
  '  transition: grid-template-columns .6s cubic-bezier(.16, 1, .3, 1),',
  '              grid-template-rows .6s cubic-bezier(.16, 1, .3, 1); } /* fr values animate */',
  '.hero { grid-area: hero; } .stat { grid-area: stat; } .chart { grid-area: chart; }',
  '.team { grid-area: team; } .mode { grid-area: mode; }',
  '.bento > * { min-width: 0; min-height: 0; overflow: hidden; border-radius: 18px; }',
  '@container (max-width: 560px) { .bento { grid-template-areas: "hero stat stat" "hero team mode";',
  '  grid-template-columns: 1.5fr 1fr 1fr; } .chart { display: none; } } /* JS reads the areas back */',
  '',
  '// JS: widen the hovered tile\'s tracks, shrink the rest a little',
  '// each tile has data-c (first column), data-cs (column span), data-r, data-rs',
  'const BC = [1.3, 1, 1, 1.1], BR = [1, 1];',
  'function focus(tile) {',
  '  const c = BC.slice(), r = BR.slice();',
  '  if (tile) {',
  '    const { c: c0, cs, r: r0, rs } = Object.fromEntries(Object.entries(tile.dataset).map(([k, v]) => [k, +v]));',
  '    c.forEach((v, i) => c[i] = v * (i >= c0 && i < c0 + cs ? (cs > 1 ? 1.3 : 1.55) : .82));',
  '    if (rs < 2) r.forEach((v, j) => r[j] = v * (j === r0 ? 1.22 : .84));',
  '  }',
  '  bento.style.gridTemplateColumns = c.map(v => v + "fr").join(" ");',
  '  bento.style.gridTemplateRows = r.map(v => v + "fr").join(" ");',
  '}',
  'bento.addEventListener("pointerover", e => { const t = e.target.closest(".bento > *"); if (t) focus(t); });',
  'bento.addEventListener("pointerleave", () => focus(null));'
].join('\n');

/* layout grid: click a photo, it springs to a large view and the others move aside into a column */
var LYG_X = '<svg viewBox="0 0 16 16"><path d="M4 4l8 8M12 4l-8 8"/></svg>';
var LYG = [
  ['Dunes', 'Erg Chebbi, Morocco', 'Wind keeps reshaping the ridges, so no two mornings look the same. Best light is the hour after sunrise.', 'linear-gradient(180deg, #ffc27a 0%, #ff7a5c 55%, #8a2f4e 100%)',
    '<circle cx="285" cy="112" r="44" fill="#ffe7ad"/><path d="M0 205 Q100 150 205 196 T400 186 V300 H0Z" fill="#e0703f"/><path d="M0 238 Q120 195 245 236 T400 226 V300 H0Z" fill="#b0423f"/><path d="M0 270 Q150 238 300 266 T400 260 V300 H0Z" fill="#62213d"/>'],
  ['Fjord', 'Geirangerfjord, Norway', 'Steep walls drop straight into deep water. Waterfalls run down both sides in early summer.', 'linear-gradient(180deg, #a9dcff 0%, #4f8ae0 58%, #1b3566 100%)',
    '<path d="M0 205 L72 108 L128 168 L192 78 L262 182 L322 118 L400 200 V300 H0Z" fill="#2a4d8c"/><path d="M178 96 L192 78 L206 98 L198 94 L192 100 L185 94Z" fill="#eaf4ff"/><path d="M0 236 L92 162 L172 224 L252 150 L334 218 L400 182 V300 H0Z" fill="#1b3364"/><rect y="250" width="400" height="50" fill="#102349"/><path d="M60 266 h34 M200 278 h40 M300 262 h28" stroke="#9fc7ff" stroke-opacity=".22" stroke-width="2" stroke-linecap="round"/>'],
  ['Night sky', 'Atacama, Chile', 'One of the driest and darkest places on Earth. The Milky Way casts a faint shadow here.', 'linear-gradient(180deg, #0f0a33 0%, #33207a 62%, #8146c2 100%)',
    '<circle cx="305" cy="78" r="26" fill="#f6f1ff"/><circle cx="292" cy="72" r="24" fill="#2a1a66"/><g fill="#fff"><circle cx="40" cy="40" r="1.6"/><circle cx="90" cy="88" r="1.2"/><circle cx="150" cy="30" r="1.8"/><circle cx="210" cy="70" r="1.1"/><circle cx="250" cy="24" r="1.4"/><circle cx="360" cy="140" r="1.2"/><circle cx="120" cy="140" r="1"/><circle cx="20" cy="120" r="1.3"/><circle cx="380" cy="40" r="1.5"/></g><path d="M0 232 Q100 188 205 224 T400 212 V300 H0Z" fill="#22134d"/><path d="M0 262 Q140 232 270 258 T400 250 V300 H0Z" fill="#140b30"/>'],
  ['Forest', 'Nordmarka, Oslo', 'Spruce and pine a short tram ride from the city. Quiet trails, lakes and cabins.', 'linear-gradient(180deg, #eaffb8 0%, #8fd66f 55%, #23603e 100%)',
    '<path d="M0 220 Q100 190 200 214 T400 204 V300 H0Z" fill="#3c8a4a"/><g fill="#1f5233"><path d="M40 250 L62 170 L84 250Z"/><path d="M95 255 L122 150 L149 255Z"/><path d="M170 250 L190 182 L210 250Z"/><path d="M250 258 L280 140 L310 258Z"/><path d="M330 252 L352 175 L374 252Z"/></g><rect y="250" width="400" height="50" fill="#163d27"/>'],
  ['Coast', 'Lofoten, Norway', 'Sharp peaks rise out of a cold green sea. Fishing villages sit on every flat bit of shore.', 'linear-gradient(180deg, #fff3c2 0%, #ffd98a 38%, #7fe3f5 39%, #1d8fb0 100%)',
    '<path d="M210 117 L262 52 L300 96 L330 70 L400 118 Z" fill="#2c3b5a"/><path d="M0 117 L60 92 L110 117Z" fill="#3e5175"/><path d="M30 150 q20 -6 40 0 t40 0 M180 180 q20 -6 40 0 t40 0 M90 225 q20 -6 40 0 t40 0 M270 245 q20 -6 40 0 t40 0" stroke="#ffffff" stroke-opacity=".55" stroke-width="2.4" fill="none" stroke-linecap="round"/>']
];
demos['layout-grid'] = function (st, x) {
  var h = '';
  LYG.forEach(function (c) {
    h += '<button class="lyg-c" aria-expanded="false" style="background:' + c[3] + '"><svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true">' + c[4] + '</svg>' +
      '<span class="lyg-t"><b>' + c[0] + '</b><small>' + c[1] + '</small><span class="lyg-d"><span><span>' + c[2] + '</span></span></span></span><span class="lyg-x" aria-hidden="true">' + LYG_X + '</span></button>';
  });
  st.innerHTML = '<div class="lyg">' + h + '</div>';
  var box = st.firstChild, cards = [].slice.call(box.children), open = -1, top = -1, dirty = true, last = 0;
  function mk() { return { p: 0, v: 0, t: 0 }; }
  var S = cards.map(function () { return { x: mk(), y: mk(), w: mk(), h: mk() }; });
  function layout(snap) {
    var W = box.clientWidth, H = box.clientHeight, pad = 12, gap = 10, w = W - pad * 2, hh = H - pad * 2, R = [], narrow = W < 440;
    if (!W || !H) return;
    if (open < 0) { // 3-column grid, the first photo spans two columns
      var cw = (w - gap * 2) / 3, rh = (hh - gap) / 2;
      R = [[0, 0, cw * 2 + gap, rh], [(cw + gap) * 2, 0, cw, rh], [0, rh + gap, cw, rh], [cw + gap, rh + gap, cw, rh], [(cw + gap) * 2, rh + gap, cw, rh]];
    } else { // the open one gets the big area, the rest stack beside it (or below it when narrow)
      var rest = cards.map(function (c, i) { return i; }).filter(function (i) { return i !== open; }), n = rest.length;
      if (!narrow) {
        var bw = Math.round(w * .72), sw = w - bw - gap, sh = (hh - gap * (n - 1)) / n;
        R[open] = [0, 0, bw, hh]; rest.forEach(function (k, j) { R[k] = [bw + gap, j * (sh + gap), sw, sh]; });
      } else {
        var bh = Math.round(hh * .74), th = hh - bh - gap, tw = (w - gap * (n - 1)) / n;
        R[open] = [0, 0, w, bh]; rest.forEach(function (k, j) { R[k] = [j * (tw + gap), bh + gap, tw, th]; });
      }
    }
    R.forEach(function (r, i) {
      var s = S[i]; s.x.t = pad + r[0]; s.y.t = pad + r[1]; s.w.t = r[2]; s.h.t = r[3];
      if (snap || RM) for (var k in s) { s[k].p = s[k].t; s[k].v = 0; }
    });
    cards.forEach(function (c, i) {
      c.classList.toggle('lyg-on', i === open); c.classList.toggle('lyg-side', open >= 0 && i !== open); c.classList.toggle('lyg-tiny', narrow);
      c.setAttribute('aria-expanded', i === open); c.style.zIndex = i === top ? 2 : 1;
    });
    dirty = true;
  }
  cards.forEach(function (c, i) {
    x.on(c, 'click', function () { open = open === i ? -1 : i; if (open >= 0) top = i; layout(false); });
  });
  x.on(box, 'keydown', function (e) { if (e.key === 'Escape' && open >= 0) { e.preventDefault(); e.stopPropagation(); open = -1; layout(false); } });
  if ('ResizeObserver' in window) { var ro = new ResizeObserver(function () { layout(true); }); ro.observe(box); x.offs.push(function () { ro.disconnect(); }); }
  layout(true);
  x.loop(function (t) {
    var dt = clamp((t - last) / 1000, 0, .033), moving = false; last = t;
    S.forEach(function (s) {
      for (var k in s) {
        var q = s[k];
        if (Math.abs(q.p - q.t) > .05 || Math.abs(q.v) > .05) { q.v += (-190 * (q.p - q.t) - 26 * q.v) * dt; q.p += q.v * dt; moving = true; } // near-critical spring: no overshoot in size
        else { q.p = q.t; q.v = 0; }
      }
    });
    if (!moving && !dirty) return;
    dirty = moving;
    cards.forEach(function (c, i) { var s = S[i]; c.style.transform = 'translate(' + s.x.p.toFixed(2) + 'px,' + s.y.p.toFixed(2) + 'px)'; c.style.width = s.w.p.toFixed(2) + 'px'; c.style.height = s.h.p.toFixed(2) + 'px'; });
  });
};
CODE['layout-grid'] = [
  '.grid { position: relative; }',
  '.item { position: absolute; left: 0; top: 0; overflow: hidden; border-radius: 16px; }',
  '.item svg, .item img { width: 100%; height: 100%; object-fit: cover; } /* scales, never stretches */',
  '',
  '// JS: every item has a target rect; a spring eases x, y, width and height toward it',
  'let open = -1;',
  'function targets(W, H, gap = 10) {',
  '  if (open < 0) { /* normal 3-column grid, the first item spans two */',
  '    const cw = (W - gap * 2) / 3, rh = (H - gap) / 2;',
  '    return [[0, 0, cw * 2 + gap, rh], [(cw + gap) * 2, 0, cw, rh],',
  '            [0, rh + gap, cw, rh], [cw + gap, rh + gap, cw, rh], [(cw + gap) * 2, rh + gap, cw, rh]];',
  '  }',
  '  const bw = W * .72, rest = items.map((_, i) => i).filter(i => i !== open);',
  '  const sh = (H - gap * (rest.length - 1)) / rest.length, R = [];',
  '  R[open] = [0, 0, bw, H];                                    // big view',
  '  rest.forEach((k, j) => R[k] = [bw + gap, j * (sh + gap), W - bw - gap, sh]); // others move aside',
  '  return R;',
  '}',
  'items.forEach((el, i) => el.onclick = () => { open = open === i ? -1 : i; });',
  '',
  'const S = items.map(() => [0, 0, 0, 0].map(() => ({ p: 0, v: 0 })));',
  'let last = performance.now();',
  '(function frame(now) {',
  '  const dt = Math.min(.033, (now - last) / 1000); last = now;',
  '  const R = targets(grid.clientWidth, grid.clientHeight);',
  '  items.forEach((el, i) => {',
  '    S[i].forEach((q, k) => { q.v += (-190 * (q.p - R[i][k]) - 26 * q.v) * dt; q.p += q.v * dt; });',
  '    const [x, y, w, h] = S[i].map(q => q.p);',
  '    el.style.transform = "translate(" + x + "px," + y + "px)";',
  '    el.style.width = w + "px"; el.style.height = h + "px";',
  '  });',
  '  requestAnimationFrame(frame);',
  '})(last);'
].join('\n');

var vtxSeq = 0, vtxActive = 0;
demos['view-transitions'] = function (st, x) {
  var id = ++vtxSeq, NM = 'vtx' + id + '-';
  var AL = [
    ['Night Swim', 'Lumen', 'radial-gradient(circle at 68% 32%, #e9fbff 0 13%, transparent 13.5%), radial-gradient(120% 80% at 50% 110%, #3de0ff, transparent 60%), linear-gradient(160deg, #2a1d6b, #0b1d3a)', ['Shallows', 'Night Swim', 'Blue Hour', 'Undertow'], '2026'],
    ['Soft Static', 'Paper Moons', 'repeating-linear-gradient(0deg, rgba(13,12,18,.18) 0 3%, transparent 3% 9%), linear-gradient(150deg, #ff4fa3, #ff7a3d 70%, #ffd23a)', ['Hum', 'Soft Static', 'Low Signal', 'Fade Out'], '2025'],
    ['Lime Hours', 'Okra', 'radial-gradient(circle at 30% 70%, #0d0c12 0 22%, transparent 22.5%), radial-gradient(circle at 30% 70%, transparent 0 30%, rgba(13,12,18,.35) 30.5% 33%, transparent 33.5%), linear-gradient(200deg, #f2ffc0, #c8ff2e 55%, #6aa800)', ['Green Room', 'Lime Hours', 'Sprout', 'Overgrown'], '2026']
  ];
  var DUR = ['3:12', '4:05', '2:48', '5:21'];
  var h = '';
  AL.forEach(function (a, i) { h += '<button class="vtx-card" data-i="' + i + '" aria-label="Open ' + a[0] + '"><span class="vtx-art" style="--g:' + a[2] + '"></span><span class="vtx-ti">' + a[0] + '</span><span class="vtx-by">' + a[1] + '</span></button>'; });
  st.innerHTML = '<div class="vtx"><div class="vtx-list">' + h + '</div><div class="vtx-det" hidden><span class="vtx-art vtx-hero"></span><div class="vtx-info"><button class="vtx-back">&larr; Back</button><span class="vtx-ti vtx-hti"></span><span class="vtx-by"></span><ol class="vtx-tr"></ol></div></div></div>';
  var root = $('.vtx', st), list = $('.vtx-list', st), det = $('.vtx-det', st), hero = $('.vtx-hero', st), hti = $('.vtx-hti', st), hby = $('.vtx-info .vtx-by', st), tr = $('.vtx-tr', st), back = $('.vtx-back', st), cur = null, seq = 0, named = [];
  function unname() { named.forEach(function (n) { n.style.viewTransitionName = ''; }); named = []; }
  function pair(els) { unname(); els[0].style.viewTransitionName = NM + 'art'; els[1].style.viewTransitionName = NM + 'ti'; named = els; }
  // the snapshots paint above the whole page, so clip them to the part of the stage you can see
  function clip() {
    var r = st.getBoundingClientRect(), t = r.top, l = r.left, b = r.bottom, rt = r.right, n = st.parentNode, fixed = false, c, q;
    for (; n && n.nodeType === 1 && n !== document.documentElement; n = n.parentNode) {
      c = getComputedStyle(n); if (c.position === 'fixed') fixed = true;
      if (c.overflowX !== 'visible' || c.overflowY !== 'visible') { q = n.getBoundingClientRect(); t = Math.max(t, q.top); l = Math.max(l, q.left); b = Math.min(b, q.bottom); rt = Math.min(rt, q.right); }
    }
    var bar = !fixed && $('.bar'); if (bar) t = Math.max(t, bar.getBoundingClientRect().bottom);
    var ds = document.documentElement.style, W = document.documentElement.clientWidth, H = window.innerHeight;
    ds.setProperty('--vtx-t', Math.max(0, t) + 'px'); ds.setProperty('--vtx-l', Math.max(0, l) + 'px'); ds.setProperty('--vtx-b', Math.max(0, H - b) + 'px'); ds.setProperty('--vtx-r', Math.max(0, W - rt) + 'px');
  }
  function swap(card) {
    if (card) {
      var a = AL[+card.dataset.i];
      hero.style.setProperty('--g', a[2]); hti.textContent = a[0]; hby.textContent = a[1] + ' · ' + a[4];
      tr.innerHTML = a[3].map(function (t, i) { return '<li style="--i:' + i + '"><b>0' + (i + 1) + '</b>' + t + '<em>' + DUR[i] + '</em></li>'; }).join('');
      list.hidden = true; det.hidden = false; det.classList.add('on'); cur = card;
    } else { det.hidden = true; det.classList.remove('on'); list.hidden = false; }
  }
  function go(card) {
    var back2 = !card, home = card || cur; if (!home) return;
    var from = back2 ? [hero, $('.vtx-hti', st)] : [$('.vtx-art', card), $('.vtx-ti', card)];
    var to = back2 ? [$('.vtx-art', home), $('.vtx-ti', home)] : [hero, hti];
    function focus() { (back2 ? home : back).focus({ preventScroll: true }); }
    if (RM || !document.startViewTransition) {
      swap(card); focus();
      if (!RM && root.animate) root.animate([{ opacity: .35 }, { opacity: 1 }], { duration: 280, easing: 'ease-out' });
      return;
    }
    var de = document.documentElement, my = ++seq;
    if (vtxActive++ === 0) de.style.viewTransitionName = 'none'; // keep the rest of the page live; only this demo morphs
    root.style.viewTransitionName = NM + 'root';
    clip(); pair(from);
    var t = document.startViewTransition(function () { swap(card); pair(to); });
    t.finished.catch(function () {}).then(function () {
      if (--vtxActive === 0) { de.style.viewTransitionName = ''; ['t', 'r', 'b', 'l'].forEach(function (k) { de.style.removeProperty('--vtx-' + k); }); }
      if (my !== seq) return; // a newer click took over: it owns the names and the focus now
      unname(); root.style.viewTransitionName = '';
      focus();
    });
  }
  x.on(list, 'click', function (e) { var c = e.target.closest('.vtx-card'); if (c) go(c); });
  x.on(back, 'click', function () { go(null); });
};
CODE['view-transitions'] = '/* CSS: a slow, soft morph for the shared parts */\n.art, .title { view-transition-class: morph; }\n::view-transition-group(*.morph) {\n  animation-duration: .62s;\n  animation-timing-function: cubic-bezier(.16, 1, .3, 1);\n}\n\n// JS: name the clicked art and title, swap the DOM, give the same names to the new ones\nconst name = (art, title, on) => {\n  art.style.viewTransitionName = on ? "art" : "";\n  title.style.viewTransitionName = on ? "title" : "";\n};\nfunction open(card) {\n  const art = card.querySelector(".art"), title = card.querySelector(".title");\n  if (!document.startViewTransition) return showDetail(card);\n  name(art, title, true);                 // old state\n  const t = document.startViewTransition(() => {\n    name(art, title, false);\n    showDetail(card);                     // hide the grid, fill and show the detail view\n    name(hero, heroTitle, true);          // new state: same names, so they morph\n  });\n  t.finished.then(() => name(hero, heroTitle, false));\n}';

function dsgHash(a, b) { var s = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return s - Math.floor(s); }
function dsgPaint(g, w, h, i) {
  var P = [
    ['#ffc38a', '#ff4fa3', '#9b3a86', '#5a1f63', '#220f33', 'Dusk'],
    ['#e6fbff', '#3de0ff', '#3a8fb8', '#1d5a86', '#0b2445', 'Glacier'],
    ['#f6ffc4', '#c8ff2e', '#6db52f', '#33722a', '#12321a', 'Meadow'],
    ['#ffe48a', '#ff7a3d', '#c4482a', '#7a2219', '#2e0e0c', 'Ember'],
    ['#ded2ff', '#9a7bff', '#6247d6', '#37268f', '#150e3c', 'Nebula'],
    ['#d0fff0', '#4dffb0', '#22a982', '#0f6e58', '#06352b', 'Lagoon']
  ][i % 6], r = w * .08, k, xx;
  g.save(); g.beginPath(); g.roundRect ? g.roundRect(0, 0, w, h, r) : g.rect(0, 0, w, h); g.clip();
  var sky = g.createLinearGradient(0, 0, 0, h); sky.addColorStop(0, P[0]); sky.addColorStop(.7, P[1]); g.fillStyle = sky; g.fillRect(0, 0, w, h);
  g.fillStyle = 'rgba(255,250,230,.92)'; g.beginPath(); g.arc(w * (.3 + (i % 3) * .2), h * .4, w * .15, 0, 6.2832); g.fill();
  for (k = 0; k < 3; k++) {
    g.fillStyle = P[2 + k]; g.beginPath(); g.moveTo(0, h);
    for (xx = 0; xx <= w; xx += 4) g.lineTo(xx, h * (.56 + k * .13) + Math.sin(xx / w * Math.PI * (1.3 + k * .6) + i * 1.7 + k * 2.1) * h * .05);
    g.lineTo(w, h); g.closePath(); g.fill();
  }
  g.fillStyle = '#fff'; g.font = '800 ' + Math.round(w * .13) + 'px "Bricolage Grotesque", "Segoe UI", system-ui, sans-serif'; g.textBaseline = 'alphabetic';
  g.fillText(P[5], w * .09, h - w * .1);
  g.font = '600 ' + Math.round(w * .06) + 'px "JetBrains Mono", Consolas, monospace'; g.fillStyle = 'rgba(255,255,255,.85)';
  g.fillText('0' + (i % 6 + 1), w * .09, w * .14);
  g.restore();
}
demos['disintegrating-gallery'] = function (st, x) {
  st.innerHTML = '<div class="dsg" tabindex="0" role="img" aria-label="Image strip. Drag it, or use the left and right arrow keys."></div>';
  var box = st.firstChild, CELL = 9, CW = 0, CH = 0, GAP = 0, cols = 0, rows = 0, imgs = [], R = [], dpr = 1;
  var off = 0, vel = 0, drag = false, lx = 0, last = 0, auto = RM ? 0 : 32, n = 8;
  var cv = x.canvas(box, function (o) {
    dpr = Math.min(2, window.devicePixelRatio || 1);
    var ch = Math.round(Math.min(o.h * .76, 260));
    if (ch !== CH) { CH = ch; CW = Math.round(CH * .74); GAP = Math.round(CH * .09); paint(); }
    n = Math.max(8, Math.ceil((o.w + 2 * (CW + GAP)) / (CW + GAP)) + 1);
  });
  function paint() {
    cols = Math.ceil(CW / CELL); rows = Math.ceil(CH / CELL); imgs = []; R = [];
    for (var i = 0; i < 6; i++) {
      var c = document.createElement('canvas'); c.width = cols * CELL * dpr; c.height = rows * CELL * dpr;
      var g = c.getContext('2d'); g.scale(dpr, dpr); dsgPaint(g, CW, CH, i); imgs.push(c);
    }
    for (var j = 0; j < cols * rows; j++) R.push([dsgHash(j, 1), dsgHash(j, 2), dsgHash(j, 3)]);
  }
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { if (CW) paint(); });
  x.on(box, 'pointerdown', function (e) { drag = true; lx = e.clientX; box.classList.add('drag'); box.setPointerCapture(e.pointerId); });
  x.on(box, 'pointermove', function (e) { if (!drag) return; off -= e.clientX - lx; lx = e.clientX; });
  function up() { drag = false; box.classList.remove('drag'); }
  x.on(box, 'pointerup', up); x.on(box, 'pointercancel', up);
  x.wheel(box, function (e) { if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) { e.preventDefault(); off += e.deltaX; } }, true);
  x.on(box, 'keydown', function (e) { var d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0; if (!d) return; e.preventDefault(); e.stopPropagation(); vel += d * 260; });
  var prev = 0, mv = 0;
  x.loop(function (t) {
    var dt = clamp((t - last) / 1000, 0, .033); last = t;
    var W = cv.w, H = cv.h, g = cv.g; if (!W || !CW) return;
    if (drag) { vel = mv; } else { vel += (auto - vel) * (1 - Math.exp(-dt * 1.4)); off += vel * dt; }
    if (dt > 0) mv += ((off - prev) / dt - mv) * .25; prev = off;
    g.clearRect(0, 0, W, H);
    var pitch = CW + GAP, total = n * pitch, zone = Math.min(W * .26, 230), y0 = Math.round((H - CH) / 2), sc = CELL * dpr;
    for (var i = 0; i < n; i++) {
      var px = ((i * pitch - off) % total + total) % total - pitch; px = Math.round(px * dpr) / dpr;
      if (px > W || px + CW < 0) continue;
      var img = imgs[i % 6];
      if (px >= zone && px + CW <= W - zone) { g.drawImage(img, px, y0, cols * CELL, rows * CELL); continue; }
      // columns fully inside the safe middle are drawn as one strip; the rest cell by cell
      var c0 = -1, c1 = -1, c, rr;
      for (c = 0; c < cols; c++) { var mx = px + c * CELL + CELL / 2; if (Math.min(mx, W - mx) >= zone) { if (c0 < 0) c0 = c; c1 = c; } }
      if (c0 >= 0) g.drawImage(img, c0 * sc, 0, (c1 - c0 + 1) * sc, rows * sc, px + c0 * CELL, y0, (c1 - c0 + 1) * CELL, rows * CELL);
      for (c = 0; c < cols; c++) {
        if (c >= c0 && c <= c1 && c0 >= 0) continue;
        var cx = px + c * CELL + CELL / 2, edge = Math.min(cx, W - cx), z = 1 - clamp(edge / zone, 0, 1), dir = cx < W / 2 ? -1 : 1;
        z = z * z * (3 - 2 * z);
        if (z >= 1) continue;
        for (rr = 0; rr < rows; rr++) {
          var q = R[rr * cols + c], p = clamp((z * 1.7 - q[0] * .7) * 1.5, 0, 1); // short per-cell ramp: a cell is either whole or clearly breaking
          if (p >= .995) continue;
          // whole cells sit exactly on the grid; a cell first shrinks in place (an even gap all round), then flies
          if (p <= 0) { g.globalAlpha = 1; g.drawImage(img, c * sc, rr * sc, sc, sc, px + c * CELL, y0 + rr * CELL, CELL, CELL); continue; }
          var f = clamp((p - .1) / .9, 0, 1), d = f * f * (46 + q[1] * 84), s = CELL * (1 - .24 * Math.min(1, p / .1) - .46 * f);
          var dx = cx + dir * d * (.55 + q[2] * .45), dy = y0 + rr * CELL + CELL / 2 + (q[1] - .5) * d * 1.3 - f * f * 22;
          g.globalAlpha = 1 - f * f;
          if (f > .08 && q[2] > .9) { g.fillStyle = '#ffd23a'; g.fillRect(dx - s / 2, dy - s / 2, s, s); }
          else g.drawImage(img, c * sc, rr * sc, sc, sc, dx - s / 2, dy - s / 2, s, s);
        }
        g.globalAlpha = 1;
      }
    }
  });
};
CODE['disintegrating-gallery'] = '// each image is cut into cells; a cell breaks apart as it nears an edge\n// q = three random numbers per cell, fixed at start\nconst CELL = 9, zone = Math.min(W * 0.26, 230);\nfor (const card of cards) for (let c = 0; c < cols; c++) {\n  const cx = card.x + c * CELL + CELL / 2;\n  let z = 1 - Math.min(1, Math.min(cx, W - cx) / zone); // 0 safe, 1 at the edge\n  z = z * z * (3 - 2 * z);\n  for (let r = 0; r < rows; r++) {\n    const q = card.rand[r * cols + c];\n    const p = Math.max(0, Math.min(1, (z * 1.7 - q[0] * 0.7) * 1.5)); // low q[0] breaks first: ragged edge\n    if (p >= 1) continue;\n    const f = Math.max(0, (p - 0.1) / 0.9);                     // shrink in place first, then fly\n    const d = f * f * (46 + q[1] * 84), s = CELL * (1 - 0.24 * Math.min(1, p / 0.1) - 0.46 * f);\n    const dir = cx < W / 2 ? -1 : 1;                           // fly out the near side\n    ctx.globalAlpha = 1 - f * f;\n    ctx.drawImage(card.img, c * CELL, r * CELL, CELL, CELL,\n      cx + dir * d - s / 2, card.y + r * CELL + (q[1] - 0.5) * d * 1.3 - s / 2, s, s);\n  }\n}\n// it depends only on position, so cards rebuild by themselves as they move back in';

function clcPaint(g, w, h, i) {
  var P = [['#c8ff2e', '#0d0c12', 'Drift'], ['#ff4fa3', '#0d0c12', 'Fold'], ['#3de0ff', '#0d0c12', 'Loop'], ['#9a7bff', '#f5f2ec', 'Silk'], ['#ffd23a', '#0d0c12', 'Knot'], ['#ff7a3d', '#0d0c12', 'Hush']][i], ink = P[1], k;
  g.save(); g.beginPath(); g.roundRect ? g.roundRect(0, 0, w, h, w * .045) : g.rect(0, 0, w, h); g.clip();
  g.fillStyle = P[0]; g.fillRect(0, 0, w, h);
  g.globalAlpha = .16; g.fillStyle = ink; g.strokeStyle = ink;
  if (i % 3 === 0) { g.beginPath(); g.arc(w * .7, h * .32, w * .34, 0, 6.2832); g.fill(); }
  else if (i % 3 === 1) { for (k = 0; k < 9; k++) g.fillRect(0, h * (.08 + k * .07), w, h * .025); }
  else { g.lineWidth = w * .05; for (k = 1; k < 4; k++) { g.beginPath(); g.arc(w * .5, h * .36, w * .1 * k, 0, 6.2832); g.stroke(); } }
  g.globalAlpha = 1; g.fillStyle = ink;
  g.font = '600 ' + Math.round(w * .05) + 'px "JetBrains Mono", Consolas, monospace'; g.textBaseline = 'top';
  g.fillText('0' + (i + 1) + ' / 06', w * .08, w * .08);
  g.textAlign = 'right'; g.fillText('SS27', w * .92, w * .08); g.textAlign = 'left';
  g.textBaseline = 'alphabetic'; g.font = '800 ' + Math.round(w * .3) + 'px "Bricolage Grotesque", "Segoe UI", system-ui, sans-serif';
  g.fillText(P[2], w * .065, h - w * .14);
  g.font = '500 ' + Math.round(w * .045) + 'px "Bricolage Grotesque", "Segoe UI", system-ui, sans-serif'; g.globalAlpha = .7;
  g.fillText('Cloth series, printed on silk', w * .08, h - w * .07);
  g.restore();
}
demos['webgpu-cloth-carousel'] = function (st, x) {
  st.innerHTML = '<div class="clc" tabindex="0" role="img" aria-label="Cloth poster strip. Drag it, or use the left and right arrow keys."><canvas></canvas><span class="clc-tag">WebGL2</span></div>';
  var box = st.firstChild, cvs = $('canvas', box), gl = cvs.getContext('webgl2', { antialias: true, premultipliedAlpha: true, alpha: true });
  if (!gl) { box.innerHTML = '<div class="clc-no">WebGL2 is not available in this browser.</div>'; return; }
  var VS = '#version 300 es\nin vec2 aP;uniform mat4 uPV;uniform float uT,uOff,uSway,uAmp,uCurve,uHh,uUS;uniform vec3 uPtr;out vec2 vUV;out vec3 vN;\n' +
    'vec3 disp(vec2 p){float hang=(uHh-p.y)/(2.0*uHh),h2=hang*hang;float z=uCurve*p.x*p.x;' +
    'z+=(uAmp+abs(uSway)*0.07)*hang*sin(p.x*2.3-uT*1.6+p.y*1.2);z+=uAmp*0.45*hang*sin(p.x*5.3+uT*1.1-p.y*2.2);' +
    'vec2 d=p-uPtr.xy;z+=uPtr.z*0.2*exp(-dot(d,d)/0.11);' +
    'return vec3(p.x+uSway*h2*0.24,p.y,z);}\n' +
    'void main(){vec3 P=disp(aP);vec3 dx=disp(aP+vec2(0.01,0.0))-P;vec3 dy=disp(aP+vec2(0.0,0.01))-P;vN=normalize(cross(dx,dy));' +
    'vUV=vec2((aP.x+uOff)*uUS,(uHh-aP.y)/(2.0*uHh));gl_Position=uPV*vec4(P,1.0);}';
  var FS = '#version 300 es\nprecision highp float;in vec2 vUV;in vec3 vN;uniform sampler2D uTex;uniform vec2 uRes;out vec4 o;\n' +
    'void main(){vec4 c=texture(uTex,vUV);vec3 n=normalize(vN);if(!gl_FrontFacing)n=-n;vec3 L=normalize(vec3(-0.45,0.55,1.0));' +
    'float dif=clamp(dot(n,L),0.0,1.0);float sp=pow(clamp(dot(n,normalize(L+vec3(0.0,0.0,1.0))),0.0,1.0),48.0)*0.3;' +
    'vec3 col=c.rgb*(0.42+0.68*dif)+sp*c.a;float sx=gl_FragCoord.x/uRes.x;float f=smoothstep(0.0,0.09,sx)*smoothstep(1.0,0.91,sx);o=vec4(col,c.a)*f;}';
  function sh(type, src) { var s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); return s; }
  var pr = gl.createProgram(); gl.attachShader(pr, sh(gl.VERTEX_SHADER, VS)); gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, FS)); gl.linkProgram(pr);
  if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) { box.innerHTML = '<div class="clc-no">Could not start the WebGL2 shader here.</div>'; return; }
  gl.useProgram(pr);
  var U = {}; ['uPV', 'uT', 'uOff', 'uSway', 'uAmp', 'uCurve', 'uHh', 'uUS', 'uPtr', 'uTex', 'uRes'].forEach(function (k) { U[k] = gl.getUniformLocation(pr, k); });
  // mesh: a long strip, 8 units wide, hanging from its top edge
  var Hh = .78, SX = 200, SY = 22, X0 = -4, X1 = 4, v = [], idx = [], i, j;
  for (j = 0; j <= SY; j++) for (i = 0; i <= SX; i++) v.push(X0 + (X1 - X0) * i / SX, Hh - 2 * Hh * j / SY);
  for (j = 0; j < SY; j++) for (i = 0; i < SX; i++) { var a = j * (SX + 1) + i, b = a + SX + 1; idx.push(a, b, a + 1, a + 1, b, b + 1); }
  var vb = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, vb); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(v), gl.STATIC_DRAW);
  var loc = gl.getAttribLocation(pr, 'aP'); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
  var ib = gl.createBuffer(); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, ib); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(idx), gl.STATIC_DRAW);
  // poster atlas: 6 posters with transparent gaps, repeated forever by the REPEAT wrap
  var PW = 540, PH = 720, GP = 84, PAD = 8, CWp = PW + GP, atlas = document.createElement('canvas'); atlas.width = CWp * 6; atlas.height = PH + PAD * 2;
  var tex = gl.createTexture();
  function upload() {
    var g = atlas.getContext('2d'); g.clearRect(0, 0, atlas.width, atlas.height);
    for (var k = 0; k < 6; k++) { g.save(); g.translate(k * CWp + GP / 2, PAD); clcPaint(g, PW, PH, k); g.restore(); }
    gl.bindTexture(gl.TEXTURE_2D, tex); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, atlas); gl.generateMipmap(gl.TEXTURE_2D);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.REPEAT); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    var an = gl.getExtension('EXT_texture_filter_anisotropic'); if (an) gl.texParameterf(gl.TEXTURE_2D, an.TEXTURE_MAX_ANISOTROPY_EXT, 4);
  }
  upload(); if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { if (!gl.isContextLost()) upload(); });
  var cellW = 2 * Hh * CWp / atlas.height; // world width of one poster cell (atlas height = 2*Hh)
  gl.uniform1f(U.uUS, 1 / (cellW * 6)); gl.uniform1f(U.uHh, Hh); gl.uniform1i(U.uTex, 0);
  gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
  var W = 1, H = 1, dead = false;
  function fit() { var d = Math.min(2, window.devicePixelRatio || 1); W = box.clientWidth; H = box.clientHeight; if (!W || !H) return; cvs.width = Math.round(W * d); cvs.height = Math.round(H * d); gl.viewport(0, 0, cvs.width, cvs.height); gl.uniform2f(U.uRes, cvs.width, cvs.height); }
  if ('ResizeObserver' in window) { var ro = new ResizeObserver(fit); ro.observe(box); x.offs.push(function () { ro.disconnect(); }); }
  fit();
  x.on(cvs, 'webglcontextlost', function (e) { e.preventDefault(); dead = true; });
  x.offs.push(function () { var e = gl.getExtension('WEBGL_lose_context'); if (e) e.loseContext(); });
  function mul(a, b) { var o = new Array(16), r, c, k, s; for (c = 0; c < 4; c++) for (r = 0; r < 4; r++) { s = 0; for (k = 0; k < 4; k++) s += a[k * 4 + r] * b[c * 4 + k]; o[c * 4 + r] = s; } return o; }
  var D = 3.4, TAN = Math.tan(18 * Math.PI / 180), CURVE = .05;
  // state: eased values only, so nothing snaps
  var off = 0, vel = 0, auto = RM ? 0 : .16, drag = false, lx = 0, prev = 0, fv = 0, last = 0, T = 0;
  var sway = { p: 0, v: 0, t: 0 }, inside = false, ptr = { x: 0, y: 0, s: 0, tx: 0, ty: 0 }, tilt = { x: 0, y: 0, tx: 0, ty: 0 };
  function toWorld(px, py) {
    var asp = W / H, sx = (px / W * 2 - 1) * TAN * asp, sy = (1 - py / H * 2) * TAN, wx = sx * D;
    for (var k = 0; k < 4; k++) wx = sx * (D - CURVE * wx * wx);
    return [wx, sy * (D - CURVE * wx * wx)];
  }
  x.pointer(box, {
    enter: function (px, py) { var w = toWorld(px, py); ptr.tx = w[0]; ptr.ty = w[1]; if (ptr.s < .02) { ptr.x = w[0]; ptr.y = w[1]; } inside = true; }, // jump only while the bulge is flat
    move: function (px, py) { var w = toWorld(px, py); ptr.tx = w[0]; ptr.ty = w[1]; inside = true; tilt.ty = (px / W - .5) * 7; tilt.tx = (py / H - .5) * 5; },
    leave: function () { inside = false; tilt.tx = tilt.ty = 0; }
  });
  function wpp() { return 2 * D * TAN * (W / H) / W; }
  x.on(box, 'pointerdown', function (e) { drag = true; lx = e.clientX; box.classList.add('drag'); box.setPointerCapture(e.pointerId); });
  x.on(box, 'pointermove', function (e) { if (!drag) return; off -= (e.clientX - lx) * wpp(); lx = e.clientX; });
  function up(e) { drag = false; box.classList.remove('drag'); if (e.pointerType !== 'mouse') { inside = false; tilt.tx = tilt.ty = 0; } }
  x.on(box, 'pointerup', up); x.on(box, 'pointercancel', up);
  x.wheel(box, function (e) { if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) { e.preventDefault(); off += e.deltaX * wpp(); } }, true);
  x.on(box, 'keydown', function (e) { var d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0; if (!d) return; e.preventDefault(); e.stopPropagation(); vel += d * 1.1; });
  x.loop(function (t) {
    if (dead || !W) return;
    var dt = clamp((t - last) / 1000, 0, .033); last = t; if (!RM) T += dt;
    if (drag) vel = fv; else { vel += (auto - vel) * (1 - Math.exp(-dt * 1.3)); off += vel * dt; }
    if (dt > 0) fv += ((off - prev) / dt - fv) * .2; prev = off;
    sway.t = clamp(fv * .9, -1.4, 1.4) * (RM ? .4 : 1);
    sway.v += (-38 * (sway.p - sway.t) - 5.5 * sway.v) * dt; sway.p += sway.v * dt; // underdamped: the cloth swings and settles
    var e6 = 1 - Math.exp(-dt * 6), e10 = 1 - Math.exp(-dt * 10);
    ptr.s += ((inside ? 1 : 0) - ptr.s) * e6; ptr.x += (ptr.tx - ptr.x) * e10; ptr.y += (ptr.ty - ptr.y) * e10;
    tilt.x += (tilt.tx - tilt.x) * e6; tilt.y += (tilt.ty - tilt.y) * e6;
    var asp = W / H, f = 1 / TAN, n = .1, fr = 20, rx = tilt.x * Math.PI / 180, ry = tilt.y * Math.PI / 180;
    var Pm = [f / asp, 0, 0, 0, 0, f, 0, 0, 0, 0, (fr + n) / (n - fr), -1, 0, 0, 2 * fr * n / (n - fr), 0];
    var Tm = [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, -D, 1];
    var Rx = [1, 0, 0, 0, 0, Math.cos(rx), Math.sin(rx), 0, 0, -Math.sin(rx), Math.cos(rx), 0, 0, 0, 0, 1];
    var Ry = [Math.cos(ry), 0, -Math.sin(ry), 0, 0, 1, 0, 0, Math.sin(ry), 0, Math.cos(ry), 0, 0, 0, 0, 1];
    gl.uniformMatrix4fv(U.uPV, false, mul(Pm, mul(Tm, mul(Rx, Ry))));
    gl.uniform1f(U.uT, T); gl.uniform1f(U.uOff, off % (cellW * 6)); gl.uniform1f(U.uSway, sway.p);
    gl.uniform1f(U.uAmp, RM ? 0 : .035); gl.uniform1f(U.uCurve, CURVE); gl.uniform3f(U.uPtr, ptr.x, ptr.y, ptr.s);
    gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT);
    gl.drawElements(gl.TRIANGLES, idx.length, gl.UNSIGNED_SHORT, 0);
  });
};
CODE['webgpu-cloth-carousel'] = '// WebGL2 version. A long strip mesh hangs from its top edge; posters repeat via REPEAT wrap.\n// Vertex shader: hang = 0 at the top edge, 1 at the free bottom edge\nvec3 disp(vec2 p) {\n  float hang = (uHh - p.y) / (2.0 * uHh);\n  float z = uCurve * p.x * p.x;                                  // gentle curved screen\n  z += (uAmp + abs(uSway) * 0.07) * hang * sin(p.x * 2.3 - uT * 1.6 + p.y * 1.2); // ripples\n  z += uAmp * 0.45 * hang * sin(p.x * 5.3 + uT * 1.1 - p.y * 2.2);                // finer ripples\n  vec2 d = p - uPtr.xy; z += uPtr.z * 0.2 * exp(-dot(d, d) / 0.11);  // hover bulge\n  return vec3(p.x + uSway * hang * hang * 0.24, p.y, z);        // bottom trails the motion\n}\n// normal from two nearby samples, for lighting the folds\nvec3 P = disp(aP), n = normalize(cross(disp(aP + vec2(.01, 0)) - P, disp(aP + vec2(0, .01)) - P));\nvUV = vec2((aP.x + uOff) * uUS, (uHh - aP.y) / (2.0 * uHh));    // uOff scrolls forever\n\n// JS: sway is a spring that chases the scroll speed, so the cloth swings and settles\nsway.t = clamp(speed * 0.9, -1.4, 1.4);\nsway.v += (-38 * (sway.p - sway.t) - 5.5 * sway.v) * dt; sway.p += sway.v * dt;';

/* ghost trails: page scroll (the tile moving on screen), a passive wheel kick, mouse drag or arrow keys drive the words.
   Nothing inside scrolls, so the tile never holds on to the page scroll. */
demos['ghost-trails'] = function (st, x) {
  var WORDS = ['ECHO', 'GHOST', 'TRAIL', 'AFTER', 'IMAGE'], N = 7, SL = 4;
  st.innerHTML = '<div class="ghx" tabindex="0" role="img" aria-label="Ghost trails. Scroll the page, drag inside, or use the up and down arrow keys."><div class="ghx-c"></div></div>';
  var box = st.firstChild, fill = document.createElement('canvas'), line = document.createElement('canvas');
  var fs = 60, lh = 62, stripH = 310, dpr = 1, W = 0, CH = 0, pos = 0, v = 0, quiet = 90, idle = 0, drag = false, ly = 0, lt = 0, fl = 0, dd = 0, kick = 0, rt = null;
  var FONT = '"Bricolage Grotesque", "Segoe UI", system-ui, sans-serif';
  function build() {
    if (!W) return;
    dpr = Math.min(2, window.devicePixelRatio || 1);
    fs = Math.round(clamp(CH * .34, 40, 140));
    var m = fill.getContext('2d'), mw = 0; m.font = '800 ' + fs + 'px ' + FONT;
    WORDS.forEach(function (w) { mw = Math.max(mw, m.measureText(w).width); });
    if (mw > W * .86) fs = Math.floor(fs * W * .86 / mw); // the longest word always fits the width
    lh = Math.round(fs * 1.04); stripH = lh * WORDS.length;
    [fill, line].forEach(function (c, k) {
      c.width = Math.ceil(W * dpr); c.height = Math.ceil(stripH * dpr);
      var g = c.getContext('2d'); g.setTransform(dpr, 0, 0, dpr, 0, 0); g.clearRect(0, 0, W, stripH);
      g.font = '800 ' + fs + 'px ' + FONT;
      if ('letterSpacing' in g) g.letterSpacing = Math.round(-fs * .03) + 'px';
      g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round';
      WORDS.forEach(function (w, i) {
        var y = i * lh + lh / 2 + fs * .04;
        if (k) { g.lineWidth = 1.6; g.strokeStyle = '#ff4fa3'; g.strokeText(w, W / 2, y); }
        else { g.fillStyle = '#f5f2ec'; g.fillText(w, W / 2, y); }
      });
    });
  }
  var cv = x.canvas($('.ghx-c', st), function (o) { W = o.w; CH = o.h; build(); });
  if (document.fonts && document.fonts.load) document.fonts.load('800 100px "Bricolage Grotesque"').then(build, function () {});
  // mouse drag (touch keeps scrolling the page, and that page scroll drives the words)
  x.on(box, 'pointerdown', function (e) { if (e.pointerType !== 'mouse' || e.button) return; drag = true; fl = 0; ly = e.clientY; box.classList.add('on'); box.setPointerCapture(e.pointerId); });
  x.on(box, 'pointermove', function (e) { if (!drag) return; var dy = ly - e.clientY; dd += dy; fl += (dy - fl) * .5; ly = e.clientY; });
  function up() { drag = false; box.classList.remove('on'); }
  x.on(box, 'pointerup', up); x.on(box, 'pointercancel', up);
  // passive: the page still scrolls; the kick only counts when the page could not move (top, bottom, short panel)
  x.on(box, 'wheel', function (e) { kick += e.deltaY * (e.deltaMode === 1 ? 16 : 1); fl = 0; }, { passive: true });
  x.on(box, 'keydown', function (e) {
    var d = { ArrowDown: 1, ArrowUp: -1, PageDown: 2, PageUp: -2 }[e.key]; if (!d) return;
    e.preventDefault(); e.stopPropagation(); fl = clamp(fl + d * 14, -40, 40);
  });
  function strip(src, y0, dx, sy, h) {
    for (var k = -2; k <= 2; k++) {
      var y = Math.round((y0 + sy + k * stripH) * dpr) / dpr;
      if (y > cv.h || y + h < 0) continue;
      cv.g.drawImage(src, 0, sy * dpr, W * dpr, h * dpr, dx, y, W, h);
    }
  }
  x.loop(function (t) {
    if (!W || !cv.h) return;
    var f = clamp((t - lt) / 16.67, .25, 3); lt = t;
    // how far the tile moved on screen since the last frame = page (or inspector) scroll; big one-frame jumps are layout, not scroll
    var top = st.getBoundingClientRect().top, rd = rt === null ? 0 : rt - top; rt = top;
    if (Math.abs(rd) > 240) rd = 0;
    var d = rd + dd; dd = 0;
    if (rd) kick = 0; else if (kick) { var k = Math.abs(kick) < 2 ? kick : kick * .2; kick -= k; d += k * .6; }
    if (drag) fl *= Math.pow(.8, f);
    else if (Math.abs(fl) > .5) { if (RM) { d += fl * 4; fl = 0; } else { d += fl * f; fl *= Math.pow(.93, f); } }
    else fl = 0;
    quiet = d ? 0 : quiet + 1;
    idle += ((!RM && quiet > 90 ? 1 : 0) - idle) * .02;
    var iv = idle * Math.sin(t / 1400) * 4;
    pos += d + iv * f; v += (d / f + iv - v) * (1 - Math.pow(.9, f));
    var vv = RM ? 2.5 : clamp(v, -40, 40), av = Math.abs(vv), g = cv.g, H = cv.h;
    var y0 = H / 2 - lh / 2 - (((pos % stripH) + stripH) % stripH);
    g.clearRect(0, 0, W, H);
    for (var i = N; i >= 1; i--) {
      var a = Math.pow(1 - i / (N + 1), 1.4) * clamp(av / 8, 0, 1) * .85;
      if (a < .01) continue;
      g.globalAlpha = a;
      var oy = clamp(vv * 2.2, -26, 26) * i, amp = Math.min(10, av * .5) * i / N;
      for (var sy = 0; sy < stripH; sy += SL) strip(line, y0 + oy, Math.sin(sy * .05 + (RM ? 0 : t / 220) + i * .8) * amp, sy, Math.min(SL, stripH - sy));
    }
    g.globalAlpha = 1;
    strip(fill, y0, 0, 0, stripH);
  });
};
CODE['ghost-trails'] = '// the words are drawn once to two offscreen canvases: fill (solid) and line (strokeText only)\n// speed = how far the box moved on screen this frame, so plain page scrolling drives it (nothing inside scrolls)\nlet v = 0, pos = 0, lastTop = box.getBoundingClientRect().top;\n(function frame(t) {\n  const top = box.getBoundingClientRect().top, d = lastTop - top; lastTop = top;\n  pos += d; v += (d - v) * 0.1;                 // eased scroll velocity\n  ctx.clearRect(0, 0, W, H);\n  for (let i = 7; i >= 1; i--) {                 // far copies first\n    ctx.globalAlpha = Math.pow(1 - i / 8, 1.4) * Math.min(1, Math.abs(v) / 8) * 0.85;\n    const oy = Math.max(-26, Math.min(26, v * 2.2)) * i;  // lag behind the motion\n    const amp = Math.min(10, Math.abs(v) * 0.5) * i / 7;\n    for (let sy = 0; sy < wordsH; sy += 4) {     // 4 px slices, each nudged by a sine\n      const dx = Math.sin(sy * 0.05 + t / 220 + i * 0.8) * amp;\n      ctx.drawImage(line, 0, sy * dpr, W * dpr, 4 * dpr, dx, y - pos + oy + sy, W, 4);\n    }\n  }\n  ctx.globalAlpha = 1;\n  ctx.drawImage(fill, 0, y - pos, W, wordsH);    // solid fill last, on top (the demo wraps pos to loop the words)\n  requestAnimationFrame(frame);\n})(0);';

demos['datamosh'] = function (st, x) {
  var BS = 16, GAIN = [0, 1, 1, 2];
  st.innerHTML = '<div class="dmo" tabindex="0" role="img" aria-label="Datamosh. Drag to smear, click to reset. Arrow keys smear, Enter resets."><div class="dmo-c"></div><span class="dmo-tag">I-frame</span></div>';
  var box = $('.dmo', st), tag = $('.dmo-tag', st);
  var src = document.createElement('canvas'), A = document.createElement('canvas'), B = document.createElement('canvas');
  var sg = src.getContext('2d'), ag = A.getContext('2d'), bg = B.getContext('2d');
  var W = 0, H = 0, cols = 0, rows = 0, T = 1.2, last = 0, acc = 0, tick = 0, frames = 0, hold = 40, seed = 1, calm = 0, burst = 0, bvx = 0, bvy = 0, act = 0;
  var inside = false, bx = 0, by = 0, lx = 0, ly = 0, pvx = 0, pvy = 0, mvx = 0, mvy = 0, down = null, dcx = 0, dcy = 0, dr = 0, plx = 0;
  function scene(t) {
    var g = sg, w = W, h = H, gr = g.createLinearGradient(0, 0, w, h);
    gr.addColorStop(0, '#2a1d6b'); gr.addColorStop(.55, '#15102e'); gr.addColorStop(1, '#0a090e');
    g.fillStyle = gr; g.fillRect(0, 0, w, h);
    for (var i = 0; i < 6; i++) { g.fillStyle = i % 2 ? '#3de0ff' : '#1f8fb0'; g.fillRect(w * .36 + i * w * .115, 0, Math.max(3, w / 70), h); }
    dcx = w * .34 + Math.cos(t * .8) * w * .14; dcy = h * .48 + Math.sin(t * 1.1) * h * .18; dr = h * .24;
    g.fillStyle = '#c8ff2e'; g.beginPath(); g.arc(dcx, dcy, dr, 0, Math.PI * 2); g.fill();
    g.fillStyle = '#ff4fa3'; plx = w * .62 + Math.sin(t * .6) * w * .18; var pw = w * .26, ph = h * .16, py = h * .2;
    g.beginPath(); if (g.roundRect) g.roundRect(plx - pw / 2, py, pw, ph, ph / 2); else g.rect(plx - pw / 2, py, pw, ph); g.fill();
    g.fillStyle = '#f5f2ec'; g.font = '800 ' + Math.round(h * .3) + 'px "Bricolage Grotesque", "Segoe UI", sans-serif';
    g.textBaseline = 'alphabetic'; g.fillText('MOSH', w * .06, h * .92);
  }
  function iframe() { scene(T); ag.drawImage(src, 0, 0); bg.drawImage(src, 0, 0); frames = 0; hold = 40; burst = 0; calm = 0; pvx = pvy = mvx = mvy = 0; tag.textContent = 'I-frame'; }
  var cv = x.canvas($('.dmo-c', st), function (o) {
    cols = Math.max(1, Math.ceil(o.w / BS)); rows = Math.max(1, Math.ceil(o.h / BS)); W = cols * BS; H = rows * BS;
    [src, A, B].forEach(function (c) { c.width = W; c.height = H; }); iframe();
  });
  if (document.fonts && document.fonts.load) document.fonts.load('800 60px "Bricolage Grotesque"').then(function () { if (W) iframe(); }, function () {});
  x.pointer(box, {
    enter: function (px, py) { inside = true; lx = px; ly = py; bx = px; by = py; },
    move: function (px, py, e) {
      var rx = px - lx, ry = py - ly; lx = px; ly = py; bx = px; by = py;
      if (e.pointerType !== 'mouse' && !down) return;
      inside = true; pvx += (rx - pvx) * .5; pvy += (ry - pvy) * .5;
    },
    leave: function () { inside = false; }
  });
  x.on(box, 'pointerdown', function (e) { down = { x: e.clientX, y: e.clientY }; inside = true; var r = box.getBoundingClientRect(); lx = bx = e.clientX - r.left; ly = by = e.clientY - r.top; box.setPointerCapture(e.pointerId); });
  x.on(box, 'pointerup', function (e) { if (down && Math.hypot(e.clientX - down.x, e.clientY - down.y) < 6) iframe(); down = null; if (e.pointerType !== 'mouse') inside = false; });
  x.on(box, 'pointercancel', function () { down = null; inside = false; });
  var kbIn = false;
  x.on(box, 'keydown', function (e) {
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); e.stopPropagation(); if (!e.repeat) iframe(); return; }
    var d = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key]; if (!d) return;
    e.preventDefault(); e.stopPropagation();
    if (!inside) { kbIn = true; inside = true; bx = W / 2; by = H / 2; }
    pvx = clamp(pvx + d[0] * 7, -16, 16); pvy = clamp(pvy + d[1] * 7, -16, 16);
  });
  x.on(box, 'blur', function () { if (kbIn) { kbIn = false; inside = false; } });
  function step() {
    tick++;
    var ox = dcx, oy = dcy, op = plx;
    if (!RM) T += 1 / 60;
    scene(T);
    if (hold > 0) { hold--; ag.drawImage(src, 0, 0); pvx = pvy = 0; return; }
    var ddx = dcx - ox, ddy = dcy - oy, dpx = plx - op, moving = inside && Math.abs(pvx) + Math.abs(pvy) > .5;
    act += ((moving ? 1 : 0) - act) * .08; calm = moving ? 0 : calm + 1;
    if (moving && tick % 40 === 0) seed++;
    if (!RM && calm > 150 && burst <= 0 && Math.random() < .008) { burst = 14 + (Math.random() * 14 | 0); var an = Math.random() * 6.283; bvx = Math.cos(an) * 2.2; bvy = Math.sin(an) * 2.2; seed++; }
    var tvx = clamp(pvx * .3, -4, 4), tvy = clamp(pvy * .3, -4, 4);
    if (burst > 0) { burst--; tvx += bvx; tvy += bvy; }
    mvx += (tvx - mvx) * .2; mvy += (tvy - mvy) * .2;
    var ph = (tick * .618) % 1, R = 76, py0 = H * .2, py1 = H * .36, pw = W * .13;
    for (var j = 0; j < rows; j++) for (var i = 0; i < cols; i++) {
      var X = i * BS, Y = j * BS, cx = X + BS / 2, cy = Y + BS / 2;
      var gn = GAIN[(Math.imul(i >> 1, 73856093) ^ Math.imul(j >> 1, 19349663) ^ Math.imul(seed, 83492791)) >>> 9 & 3];
      var vx = mvx * gn, vy = mvy * gn;
      if (inside) { var d = Math.hypot(cx - bx, cy - by); if (d < R) { vx += pvx * (1 - d / R); vy += pvy * (1 - d / R); } }
      if (Math.hypot(cx - dcx, cy - dcy) < dr) { vx += ddx; vy += ddy; }
      else if (cy > py0 && cy < py1 && Math.abs(cx - plx) < pw) vx += dpx;
      var ix = Math.floor(clamp(vx, -14, 14) + ph), iy = Math.floor(clamp(vy, -14, 14) + ph);
      bg.drawImage(A, clamp(X - ix, 0, W - BS), clamp(Y - iy, 0, H - BS), BS, BS, X, Y, BS, BS);
    }
    if (!RM && Math.random() < .06) {
      var gx = (Math.random() * cols | 0) * BS, gy = (Math.random() * rows | 0) * BS, gw = BS * (1 + (Math.random() * 3 | 0));
      bg.drawImage(A, clamp(gx + (Math.random() * 5 - 2 | 0) * BS, 0, W - gw), clamp(gy + (Math.random() * 3 - 1 | 0) * BS, 0, H - BS), gw, BS, gx, gy, gw, BS);
    }
    for (var k = 0, n = Math.round(9 - 8 * Math.max(act, burst > 0 ? 1 : 0)); k < n; k++) {
      var hx = (Math.random() * cols | 0) * BS, hy = (Math.random() * rows | 0) * BS, hw = BS * (1 + (Math.random() * 4 | 0));
      bg.drawImage(src, hx, hy, hw, BS, hx, hy, hw, BS);
    }
    pvx *= .86; pvy *= .86;
    var c = A; A = B; B = c; c = ag; ag = bg; bg = c;
    if (!RM || act > .02) { frames++; if (frames % 6 === 1) tag.textContent = 'P-frame ' + String(frames).padStart(4, '0'); }
  }
  x.loop(function (t) {
    if (!W) return;
    acc = Math.min(acc + clamp((t - last) / 1000, 0, .05), 2 / 60); last = t;
    var ran = false;
    while (acc >= 1 / 60 - .001) { step(); acc -= 1 / 60; ran = true; }
    if (ran) { cv.g.imageSmoothingEnabled = (window.devicePixelRatio || 1) % 1 > 0; cv.g.drawImage(A, 0, 0); }
  });
};
CODE['datamosh'] = '// A, B: two canvases the size of the box (rounded up to whole 16 px blocks). src: the live scene.\nfunction tick() {                              // fixed 60 per second\n  drawScene(src);\n  for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) {\n    // 1. every block has its own whole-pixel motion vector, so neighbours tear apart\n    const g = [0, 1, 1, 2][hash(i >> 1, j >> 1, seed) & 3];\n    const vx = Math.round(mvx * g), vy = Math.round(mvy * g);   // mv: eased pointer velocity\n    // (the demo also adds a pull near the pointer, idle bursts, and moving shapes that carry their blocks)\n    // 2. it copies that piece of the LAST output, never the fresh picture\n    b.drawImage(A, i * 16 - vx, j * 16 - vy, 16, 16, i * 16, j * 16, 16, 16);\n  }\n  // 3. heal: a few runs of blocks get the fresh picture back, hard edged, no fading\n  for (let k = 0; k < 9; k++) {\n    const x = (Math.random() * cols | 0) * 16, y = (Math.random() * rows | 0) * 16;\n    const w = 16 * (1 + (Math.random() * 4 | 0));\n    b.drawImage(src, x, y, w, 16, x, y, w, 16);\n  }\n  [A, B] = [B, A]; [a, b] = [b, a];\n  out.drawImage(A, 0, 0);\n}\n// a click is the I-frame: the whole clean picture at once\nbox.addEventListener("click", () => a.drawImage(src, 0, 0));';

/* ===== port g3 ===== */
demos['ripple-distortion'] = function (st, x) {
  st.innerHTML = '<div class="rpd" tabindex="0" role="button" aria-label="Water ripple. Click, drag or press Enter to send a ripple."><span class="rpd-hint">click or drag the water</span></div>';
  var box = st.firstChild, off = document.createElement('canvas'), og = off.getContext('2d', { willReadFrequently: true });
  var W = 0, H = 0, cw = 0, ch = 0, src = null, img = null, out = null, R = [], hover = false, idle = performance.now(), lastSpawn = -1e4, sx0 = -1e4, sy0 = -1e4, active = false, dirty = true;
  var SPEED = 190, WAVE = 34, WIDTH = 16, AMP = 5.5, LIFE = 2.8;
  function paint() {
    var w = cw, h = ch, fs = Math.min(w * .24, h * .36), gx;
    og.setTransform(W / w, 0, 0, H / h, 0, 0);
    var gr = og.createLinearGradient(0, 0, w, h); gr.addColorStop(0, '#13224d'); gr.addColorStop(1, '#2a1d6b');
    og.fillStyle = gr; og.fillRect(0, 0, w, h);
    og.strokeStyle = 'rgba(255,255,255,.14)'; og.lineWidth = w / W; og.beginPath();
    for (gx = 12; gx < w; gx += 24) { og.moveTo(gx, 0); og.lineTo(gx, h); }
    for (gx = 12; gx < h; gx += 24) { og.moveTo(0, gx); og.lineTo(w, gx); }
    og.stroke();
    og.fillStyle = '#c8ff2e'; og.beginPath(); og.arc(w * .8, h * .26, h * .15, 0, 6.2832); og.fill();
    og.fillStyle = '#ff4fa3'; og.beginPath(); og.arc(w * .14, h * .84, h * .2, 0, 6.2832); og.fill();
    og.fillStyle = '#3de0ff'; for (gx = 0; gx < 6; gx++) og.fillRect(w * .07 + gx * 9, h * .1, 4, h * .2);
    og.fillStyle = '#f5f2ec'; og.font = '800 ' + fs + 'px "Bricolage Grotesque", "Segoe UI", system-ui, sans-serif';
    og.textAlign = 'center'; og.textBaseline = 'middle'; og.fillText('Ripple', w / 2, h * .54);
    src = new Uint32Array(og.getImageData(0, 0, W, H).data.buffer); dirty = true;
  }
  var cv = x.canvas(box, function (o) {
    var s = Math.max(1 / Math.min(2, window.devicePixelRatio || 1), Math.sqrt(o.w * o.h / 200000)); // device pixels, capped at 200k
    cw = o.w; ch = o.h; W = Math.max(8, Math.round(o.w / s)); H = Math.max(8, Math.round(o.h / s));
    o.c.width = off.width = W; o.c.height = off.height = H;
    img = o.g.createImageData(W, H); out = new Uint32Array(img.data.buffer); paint();
  });
  if (document.fonts && document.fonts.load) document.fonts.load('800 40px "Bricolage Grotesque"').then(function () { if (W) paint(); }, function () {});
  function spawn(px, py, a, now) {
    var live = R.filter(function (r) { return !r.k; });
    if (live.length >= 6) live[0].k = now; // fade the oldest out over .2s, never drop it in one frame
    R.push({ x: px, y: py, b: now, a: a, k: 0 });
  }
  x.pointer(box, {
    move: function (px, py) {
      hover = true; if (RM) return;
      var now = performance.now();
      if (Math.hypot(px - sx0, py - sy0) > 44 && now - lastSpawn > 110) { spawn(px, py, .42, now); sx0 = px; sy0 = py; lastSpawn = now; }
    },
    leave: function () { hover = false; sx0 = sy0 = -1e4; idle = performance.now(); }
  });
  x.on(box, 'pointerdown', function (e) { var r = box.getBoundingClientRect(); box.classList.add('rpd-used'); spawn(e.clientX - r.left, e.clientY - r.top, RM ? .6 : 1, performance.now()); });
  x.on(box, 'keydown', function (e) { // keyboard: a ripple near the middle, a little off each time
    if (e.key !== 'Enter' && e.key !== ' ') return;
    e.preventDefault(); box.classList.add('rpd-used'); spawn(cw * (.35 + Math.random() * .3), ch * (.35 + Math.random() * .3), RM ? .6 : 1, performance.now());
  });
  if (!RM && cw) spawn(cw / 2, ch / 2, .9, performance.now());
  x.loop(function (t) {
    if (!out || !src) return;
    if (!hover && !RM && t - idle > 1900) { idle = t; spawn(cw * (.15 + Math.random() * .7), ch * (.15 + Math.random() * .7), .75, t); }
    var fx = W / cw, fy = H / ch, sc = (fx + fy) / 2, P = [], i;
    for (i = R.length - 1; i >= 0; i--) {
      var r = R[i], age = Math.max(0, (t - r.b) / 1000), kill = r.k ? 1 - (t - r.k) / 200 : 1;
      if (age >= LIFE || kill <= 0) { R.splice(i, 1); continue; }
      var fin = Math.min(1, age / .15), fout = 1 - age / LIFE, f = SPEED * age * sc, wd = WIDTH * sc, lim = wd * 3;
      var A = AMP * sc * r.a * fin * fin * (3 - 2 * fin) * fout * fout * kill / (1 + SPEED * age / 260);
      // the wave packet only depends on the distance to the ring, so tabulate it once per ripple (4 steps per pixel)
      var k = 6.2832 / (WAVE * sc), iw = 1 / (2 * wd * wd), tn = Math.ceil(lim * 8) + 2;
      if (!r.tw || r.tw.length !== tn) { r.tw = new Float32Array(tn); r.th = new Float32Array(tn); }
      for (var n = 0; n < tn; n++) { var u = n / 4 - lim, am = A * Math.exp(-u * u * iw); r.tw[n] = am * Math.sin(u * k); r.th[n] = am * k * Math.cos(u * k); }
      P.push({ x: r.x * fx, y: r.y * fy, f: f, lim: lim, tw: r.tw, th: r.th, o2: (f + lim) * (f + lim), i2: f > lim ? (f - lim) * (f - lim) : 0, top: r.y * fy - f - lim, bot: r.y * fy + f + lim });
    }
    if (!P.length) {
      if (active || dirty) { out.set(src); cv.g.putImageData(img, 0, 0); active = false; dirty = false; }
      return;
    }
    active = true; dirty = false;
    var np = P.length, Wm = W - 1, Hm = H - 1;
    for (var y = 0; y < H; y++) {
      var rowP = [];
      for (i = 0; i < np; i++) if (y >= P[i].top && y <= P[i].bot) rowP.push(P[i]);
      var o = y * W, nr = rowP.length;
      if (!nr) { for (var xx0 = 0; xx0 < W; xx0++) out[o + xx0] = src[o + xx0]; continue; }
      for (var xx = 0; xx < W; xx++) {
        var ox = 0, oy = 0, hl = 0, hit = false;
        for (i = 0; i < nr; i++) {
          var p = rowP[i], ex = xx - p.x, ey = y - p.y, d2 = ex * ex + ey * ey;
          if (d2 > p.o2 || d2 < p.i2) continue;
          hit = true;
          var d = Math.sqrt(d2) + .001, ti = ((d - p.f + p.lim) * 4 + .5) | 0, wv = p.tw[ti] / d;
          ox += ex * wv; oy += ey * wv; hl += p.th[ti];
        }
        if (!hit) { out[o + xx] = src[o + xx]; continue; }
        // bilinear lookup: blend the 4 nearest picture pixels so bent edges stay smooth
        var sx = xx + ox, sy = y + oy;
        sx = sx < 0 ? 0 : sx > Wm ? Wm : sx; sy = sy < 0 ? 0 : sy > Hm ? Hm : sy;
        var x0 = sx | 0, y0 = sy | 0, wx = ((sx - x0) * 256) | 0, wy = ((sy - y0) * 256) | 0, i0 = y0 * W + x0, i1 = y0 < Hm ? i0 + W : i0, dx1 = x0 < Wm ? 1 : 0;
        var w11 = (wx * wy) >> 8, w10 = wx - w11, w01 = wy - w11, w00 = 256 - wx - wy + w11;
        var c0 = src[i0], c1 = src[i0 + dx1], c2 = src[i1], c3 = src[i1 + dx1];
        var c = (255 << 24) | ((((c0 & 0xff00ff) * w00 + (c1 & 0xff00ff) * w10 + (c2 & 0xff00ff) * w01 + (c3 & 0xff00ff) * w11) >>> 8) & 0xff00ff) |
          (((((c0 >>> 8) & 255) * w00 + ((c1 >>> 8) & 255) * w10 + ((c2 >>> 8) & 255) * w01 + ((c3 >>> 8) & 255) * w11) >>> 8) << 8);
        if (hl > .04 || hl < -.04) {
          var m = hl > 0 ? hl * 60 : hl * 35, cr = (c & 255) + m, cg = ((c >> 8) & 255) + m, cb = ((c >> 16) & 255) + m;
          cr = cr < 0 ? 0 : cr > 255 ? 255 : cr; cg = cg < 0 ? 0 : cg > 255 ? 255 : cg; cb = cb < 0 ? 0 : cb > 255 ? 255 : cb;
          c = (255 << 24) | (cb << 16) | (cg << 8) | cr;
        }
        out[o + xx] = c;
      }
    }
    cv.g.putImageData(img, 0, 0);
  });
};
CODE['ripple-distortion'] = [
  '// src = Uint32Array of the picture (ImageData), out = same size',
  '// keep AMP * 2 * PI / WAVE near 1 or below, or the picture tears',
  'const SPEED = 190, WAVE = 34, WIDTH = 16, AMP = 5.5, LIFE = 2.8;',
  'let ripples = [];',
  'stage.addEventListener("pointerdown", e => {',
  '  ripples.push({ x: e.offsetX, y: e.offsetY, born: performance.now() });',
  '  if (ripples.length > 6) ripples.shift(); // the demo fades the oldest out over .2s instead',
  '});',
  'function frame(now) {',
  '  ripples = ripples.filter(r => now - r.born < LIFE * 1000);',
  '  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {',
  '    let ox = 0, oy = 0, light = 0;',
  '    for (const r of ripples) {',
  '      const age = (now - r.born) / 1000, dx = x - r.x, dy = y - r.y, d = Math.hypot(dx, dy) || 1;',
  '      const u = d - SPEED * age;                                  // distance to the moving ring',
  '      const a = AMP * Math.exp(-u * u / (2 * WIDTH * WIDTH)) * (1 - age / LIFE) ** 2;',
  '      const k = 2 * Math.PI / WAVE, w = a * Math.sin(u * k);',
  '      ox += dx / d * w; oy += dy / d * w;                         // push the lookup along the radius',
  '      light += a * k * Math.cos(u * k);                           // steep slope = highlight',
  '    }',
  '    // nearest pixel; the demo blends the 4 nearest (bilinear) so bent edges stay smooth',
  '    const sx = Math.min(W - 1, Math.max(0, Math.round(x + ox)));',
  '    const sy = Math.min(H - 1, Math.max(0, Math.round(y + oy)));',
  '    out[y * W + x] = addLight(src[sy * W + sx], light * 60);    // add to r, g and b, clamp to 255',
  '  }',
  '  ctx.putImageData(outImage, 0, 0);',
  '  requestAnimationFrame(frame);',
  '}'
].join('\n');

demos['thread-unravel'] = function (st, x) {
  st.innerHTML = '<div class="thu"><div class="thu-s" aria-hidden="true"><div class="thu-pin"><div class="thu-under"><b>Pulled loose</b><span>and it weaves back</span></div><div class="thu-cv"></div></div><div class="thu-sp"></div></div><div class="thu-rail"><i></i></div></div>';
  var sc = $('.thu-s', st), host = $('.thu-cv', st), bar = $('.thu-rail i', st);
  var src = document.createElement('canvas'), sg = src.getContext('2d'), T = [], N = 0, p = 0, last = 0, auto = autoScroll(sc, { speed: 70, hold: 1700, still: .42 }), ow = 0, oh = 0, cnv = null;
  function poster() {
    var w = ow, h = oh, i;
    src.width = cnv.width; src.height = cnv.height; sg.setTransform(src.width / w, 0, 0, src.height / h, 0, 0);
    var gr = sg.createLinearGradient(0, 0, w, h); gr.addColorStop(0, '#ffb03d'); gr.addColorStop(.5, '#ff7a3d'); gr.addColorStop(1, '#ff4fa3');
    sg.fillStyle = gr; sg.fillRect(0, 0, w, h);
    sg.fillStyle = '#0d0c12'; sg.beginPath(); sg.arc(w * .76, h * .3, h * .19, 0, 6.2832); sg.fill();
    sg.fillStyle = '#c8ff2e'; sg.beginPath(); sg.arc(w * .76, h * .3, h * .08, 0, 6.2832); sg.fill();
    sg.fillStyle = 'rgba(13,12,18,.85)'; for (i = 0; i * 13 < w; i++) sg.fillRect(i * 13, h * .8, 6, h * .2);
    sg.font = '600 11px "JetBrains Mono", Consolas, monospace'; sg.textBaseline = 'top'; sg.fillText('THREAD 01', w * .07, h * .09);
    sg.font = '800 100px "Bricolage Grotesque", "Segoe UI", system-ui, sans-serif';
    var fs = Math.min(100 * w * .86 / sg.measureText('UNRAVEL').width, h * .3);
    sg.font = '800 ' + fs + 'px "Bricolage Grotesque", "Segoe UI", system-ui, sans-serif'; sg.textBaseline = 'alphabetic';
    sg.fillText('UNRAVEL', w * .07, h * .7);
  }
  var cv = x.canvas(host, function (o) {
    ow = o.w; oh = o.h; cnv = o.c;
    var n = clamp(Math.round(o.h / 9), 24, 40);
    if (n !== N) {
      N = n; T = [];
      for (var i = 0; i < N; i++) { var dur = .3 + Math.random() * .3; T.push({ dur: dur, d: (.95 - dur) * (.6 * Math.random() + .4 * i / N), ph: Math.random() * 6.2832, f: 2 + Math.random() * 2 }); }
    }
    poster();
  });
  if (document.fonts && document.fonts.load) Promise.all([document.fonts.load('800 40px "Bricolage Grotesque"'), document.fonts.load('600 11px "JetBrains Mono"')]).then(function () { if (ow) poster(); }, function () {});
  x.loop(function (t) {
    if (!N || !ow) return;
    var dt = clamp((t - last) / 1000, 0, .05); last = t;
    auto(t);
    var max = sc.scrollHeight - sc.clientHeight, sp = max > 0 ? clamp(sc.scrollTop / max, 0, 1) : 0;
    p = RM ? sp : p + (sp - p) * (1 - Math.exp(-dt * 9));
    bar.style.transform = 'scaleY(' + p.toFixed(4) + ')';
    // draw in device pixels so every band edge sits on a whole pixel row (no seams at 125% or 150%)
    var g = cv.g, W = cv.c.width, Hd = cv.c.height, dpr = W / ow;
    g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, W, Hd);
    for (var i = 0; i < N; i++) {
      var th = T[i], lp = clamp((p - th.d) / th.dur, 0, 1);
      if (lp >= 1) continue;
      var y0 = Math.round(i * Hd / N), sh = Math.round((i + 1) * Hd / N) - y0;
      var e = lp < .5 ? 4 * lp * lp * lp : 1 - Math.pow(2 - 2 * lp, 3) / 2, fd = clamp((e - .7) / .3, 0, 1), al = 1 - fd * fd * (3 - 2 * fd);
      var env = Math.sin(Math.PI * e), ox = Math.round(e * (W + 20 * dpr)), fy = RM ? 0 : env * Math.sin(t / 1000 * th.f + th.ph) * sh * .8; // flutter grows with the slide, so a resting band stays flush
      if (lp > 0) { g.globalAlpha = .35 * env * al; g.fillStyle = '#000'; g.fillRect(ox + 3 * dpr, y0 + fy + 3 * dpr, W, sh); }
      g.globalAlpha = al; g.drawImage(src, 0, y0, W, sh, ox, y0 + fy, W, sh);
    }
    g.globalAlpha = 1;
  });
};
CODE['thread-unravel'] = [
  '/* HTML: <div class="scroller"><div class="pin"><canvas></canvas></div><div style="height:240%"></div></div> */',
  '.scroller { overflow-y: auto; } .pin { position: sticky; top: 0; height: 100%; }',
  '',
  '// each band: d = start delay, dur = its share of the scroll, ph and f = flutter',
  'const threads = Array.from({ length: N }, (_, i) => { const dur = .3 + Math.random() * .3; // top bands go a little earlier',
  '  return { dur, d: (.95 - dur) * (.6 * Math.random() + .4 * i / N), ph: Math.random() * 6.28, f: 2 + Math.random() * 2 }; });',
  'let p = 0;',
  'function frame(t) {',
  '  const max = scroller.scrollHeight - scroller.clientHeight;',
  '  p += (scroller.scrollTop / max - p) * 0.15;                  // eased scroll progress',
  '  ctx.clearRect(0, 0, W, H);',
  '  threads.forEach((th, i) => {',
  '    const y = Math.round(i * H / N), h = Math.round((i + 1) * H / N) - y;',
  '    const lp = Math.min(1, Math.max(0, (p - th.d) / th.dur));',
  '    if (lp >= 1) return;',
  '    const e = lp < .5 ? 4 * lp ** 3 : 1 - (2 - 2 * lp) ** 3 / 2; // ease in-out',
  '    const flutter = Math.sin(Math.PI * e) * Math.sin(t / 1000 * th.f + th.ph) * h * .8; // grows with the slide',
  '    const f = Math.min(1, Math.max(0, (e - .7) / .3));',
  '    ctx.globalAlpha = 1 - f * f * (3 - 2 * f);                  // fade near the edge',
  '    ctx.drawImage(img, 0, y, W, h, e * (W + 20), y + flutter, W, h);',
  '  });',
  '  ctx.globalAlpha = 1;',
  '  requestAnimationFrame(frame);',
  '}'
].join('\n');

demos['inertia-flick'] = function (st, x) {
  st.innerHTML = '<div class="ifk"><div class="ifk-cv"></div><i class="ifk-slot"></i><i class="ifk-slot"></i><i class="ifk-slot"></i><div class="ifk-puck" tabindex="0" role="button" aria-label="Block. Drag and throw it, or use the arrow keys."><i></i></div><div class="ifk-read num">0 px/s</div></div>';
  var root = $('.ifk', st), puck = $('.ifk-puck', st), read = $('.ifk-read', st), slotEls = [].slice.call(st.querySelectorAll('.ifk-slot'));
  var FR = [[.2, .32], [.5, .68], [.8, .32]], S = [], P = 54, PAD = 8, W = 0, H = 0;
  var p = { x: 0, y: 0 }, v = { x: 0, y: 0 }, drag = null, hist = [], snap = 0, trail = [], touched = false, sc = 1, scT = 1, last = 0, nextAuto = -1, placed = false, readTxt = '';
  function mnx() { return PAD + P / 2; } function mxx() { return W - PAD - P / 2; }
  function mny() { return PAD + P / 2; } function mxy() { return H - PAD - P / 2; }
  function layout() {
    S = FR.map(function (f) { return { x: clamp(f[0] * W, mnx(), mxx()), y: clamp(f[1] * H, mny(), mxy()) }; });
    slotEls.forEach(function (s, i) { s.style.transform = 'translate(' + S[i].x + 'px,' + S[i].y + 'px)'; });
    if (!placed || (snap >= 0 && !drag && Math.hypot(v.x, v.y) < 3)) { p.x = S[snap < 0 ? 0 : snap].x; p.y = S[snap < 0 ? 0 : snap].y; placed = true; }
    p.x = clamp(p.x, mnx(), mxx()); p.y = clamp(p.y, mny(), mxy());
  }
  var cv = x.canvas($('.ifk-cv', st), function (o) { W = o.w; H = o.h; layout(); });
  function nearest(maxD) { var b = -1, bd = maxD; S.forEach(function (s, i) { var d = Math.hypot(s.x - p.x, s.y - p.y); if (d < bd) { bd = d; b = i; } }); return b; }
  x.on(puck, 'pointerdown', function (e) {
    if (e.button > 0) return;
    var r = root.getBoundingClientRect(); touched = true;
    drag = { ox: e.clientX - r.left - p.x, oy: e.clientY - r.top - p.y }; // keep the grab offset, so the block never jumps
    v.x = v.y = 0; snap = -1; hist = [{ t: e.timeStamp, x: p.x, y: p.y }]; scT = 1.08;
    root.classList.add('ifk-held'); puck.setPointerCapture(e.pointerId);
  });
  x.on(puck, 'pointermove', function (e) {
    if (!drag) return;
    var r = root.getBoundingClientRect();
    p.x = clamp(e.clientX - r.left - drag.ox, mnx(), mxx()); p.y = clamp(e.clientY - r.top - drag.oy, mny(), mxy());
    hist.push({ t: e.timeStamp, x: p.x, y: p.y });
    while (hist.length > 2 && e.timeStamp - hist[0].t > 80) hist.shift(); // only the last 80 ms count
  });
  function release(e) {
    if (!drag) return;
    drag = null; scT = 1; root.classList.remove('ifk-held');
    var a = hist[0], b = hist[hist.length - 1];
    if (!RM && a && b && b.t - a.t > 4 && e.timeStamp - b.t < 50) { // held still before letting go = no throw
      var k = 1000 / (b.t - a.t); v.x = (b.x - a.x) * k; v.y = (b.y - a.y) * k;
      var sp = Math.hypot(v.x, v.y); if (sp > 3600) { v.x *= 3600 / sp; v.y *= 3600 / sp; }
    }
    if (RM) { snap = nearest(1e9); if (snap >= 0) { p.x = S[snap].x; p.y = S[snap].y; } }
  }
  x.on(puck, 'keydown', function (e) { // keyboard: an arrow key throws the block that way (reduced motion: the next slot that way)
    if (e.key === ' ' || e.key === 'Enter') e.preventDefault(); // Space must not scroll the page
    var m = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key];
    if (!m || drag) return;
    e.preventDefault(); touched = true;
    if (RM) {
      var best = -1, bd = 1e9;
      S.forEach(function (s, i) { var dx = s.x - p.x, dy = s.y - p.y, along = dx * m[0] + dy * m[1], dd = Math.hypot(dx, dy); if (along > 8 && dd < bd) { bd = dd; best = i; } });
      if (best >= 0) { snap = best; p.x = S[best].x; p.y = S[best].y; }
      return;
    }
    snap = -1; v.x = v.x * .3 + m[0] * 1400; v.y = v.y * .3 + m[1] * 1400;
  });
  x.on(puck, 'pointerup', release); x.on(puck, 'pointercancel', release); x.on(puck, 'lostpointercapture', release);
  x.loop(function (t) {
    var dt = clamp((t - last) / 1000, 0, .033); last = t;
    if (!W) return;
    if (!touched && !RM && !drag) { // one throw every few seconds until someone grabs it
      if (nextAuto < 0) nextAuto = t + 1100;
      if (t > nextAuto) { var to = S[(Math.max(snap, 0) + 1 + (Math.random() * 2 | 0)) % 3], ang = Math.atan2(to.y - p.y, to.x - p.x) + (Math.random() - .5) * 1.6, spd = 1500 + Math.random() * 900; v.x = Math.cos(ang) * spd; v.y = Math.sin(ang) * spd; snap = -1; nextAuto = t + 4200; }
    }
    var sp = Math.hypot(v.x, v.y);
    if (!drag && !RM) {
      if (snap < 0 && sp < 240) snap = nearest(95); // slow and close: pick a slot
      if (snap >= 0) { var s = S[snap]; v.x += (120 * (s.x - p.x) - 16 * v.x) * dt; v.y += (120 * (s.y - p.y) - 16 * v.y) * dt; }
      else { var f = Math.pow(.95, dt * 60); v.x *= f; v.y *= f; } // 0.95 per 60 fps frame, frame-rate independent
      p.x += v.x * dt; p.y += v.y * dt;
      if (p.x < mnx()) { p.x = mnx(); v.x = Math.abs(v.x) * .7; } else if (p.x > mxx()) { p.x = mxx(); v.x = -Math.abs(v.x) * .7; }
      if (p.y < mny()) { p.y = mny(); v.y = Math.abs(v.y) * .7; } else if (p.y > mxy()) { p.y = mxy(); v.y = -Math.abs(v.y) * .7; }
      sp = Math.hypot(v.x, v.y);
      if (sp < 3) { if (snap < 0) { snap = nearest(1e9); } else if (Math.hypot(S[snap].x - p.x, S[snap].y - p.y) < .4) { p.x = S[snap].x; p.y = S[snap].y; v.x = v.y = 0; } }
    }
    sc += (scT - sc) * Math.min(1, dt * 14);
    puck.style.transform = 'translate3d(' + (p.x - P / 2).toFixed(2) + 'px,' + (p.y - P / 2).toFixed(2) + 'px,0) scale(' + sc.toFixed(3) + ')';
    slotEls.forEach(function (el, i) { el.classList.toggle('on', i === snap); });
    // faint trail of recent positions, wider when faster
    var g = cv.g; g.clearRect(0, 0, cv.w, cv.h);
    if (!RM) {
      if (drag || sp > 12) trail.push({ x: p.x, y: p.y, t: t });
      while (trail.length && t - trail[0].t > 380) trail.shift();
      g.lineCap = 'round';
      for (var i = 1; i < trail.length; i++) {
        var q = trail[i - 1], n = trail[i], age = 1 - (t - n.t) / 380, seg = Math.hypot(n.x - q.x, n.y - q.y);
        if (seg < .3) continue;
        g.strokeStyle = 'rgba(200,255,46,' + (age * .42).toFixed(3) + ')'; g.lineWidth = 2 + Math.min(16, seg * .9) * age;
        g.beginPath(); g.moveTo(q.x, q.y); g.lineTo(n.x, n.y); g.stroke();
      }
    }
    var txt = drag ? 'holding' : (snap >= 0 && sp < 3 ? (touched ? 'in slot ' + (snap + 1) : 'drag and throw it') : '<b>' + Math.round(sp) + '</b> px/s');
    if (txt !== readTxt) { read.innerHTML = txt; readTxt = txt; }
  });
};
CODE['inertia-flick'] = [
  'let p = { x: 0, y: 0 }, v = { x: 0, y: 0 }, drag = null, hist = [], snap = null;',
  'const nearestSlot = (p, r) => { let best = null; for (const s of slots) { const d = Math.hypot(s.x - p.x, s.y - p.y); if (d < r) { r = d; best = s; } } return best; }; // slots: [{ x, y }]',
  'block.addEventListener("pointerdown", e => {',
  '  drag = { ox: e.clientX - p.x, oy: e.clientY - p.y }; // keep the grab offset',
  '  v = { x: 0, y: 0 }; snap = null; hist = []; block.setPointerCapture(e.pointerId);',
  '});',
  'block.addEventListener("pointermove", e => {',
  '  if (!drag) return;',
  '  p = { x: e.clientX - drag.ox, y: e.clientY - drag.oy };',
  '  hist.push({ t: e.timeStamp, x: p.x, y: p.y });',
  '  while (hist.length > 2 && e.timeStamp - hist[0].t > 80) hist.shift(); // last 80 ms only',
  '});',
  'block.addEventListener("pointerup", e => {',
  '  drag = null; const a = hist[0], b = hist.at(-1);',
  '  if (a && b && b.t > a.t && e.timeStamp - b.t < 50) // held still = no throw',
  '    v = { x: (b.x - a.x) / (b.t - a.t) * 1000, y: (b.y - a.y) / (b.t - a.t) * 1000 };',
  '});',
  '',
  'let last = performance.now();',
  '(function frame(t) {',
  '  const dt = Math.min(0.033, (t - last) / 1000); last = t;',
  '  if (!drag) {',
  '    if (!snap && Math.hypot(v.x, v.y) < 240) snap = nearestSlot(p, 95); // slow and close',
  '    if (snap) { v.x += (120 * (snap.x - p.x) - 16 * v.x) * dt; v.y += (120 * (snap.y - p.y) - 16 * v.y) * dt; }',
  '    else { const f = Math.pow(0.95, dt * 60); v.x *= f; v.y *= f; } // 0.95 per 60 fps frame',
  '    p.x += v.x * dt; p.y += v.y * dt;',
  '    if (p.x < 0 || p.x > W) { p.x = Math.max(0, Math.min(W, p.x)); v.x *= -0.7; } // bounce, lose 30%',
  '    if (p.y < 0 || p.y > H) { p.y = Math.max(0, Math.min(H, p.y)); v.y *= -0.7; }',
  '    if (!snap && Math.hypot(v.x, v.y) < 3) snap = nearestSlot(p, Infinity); // stopped between slots: glide to the nearest one',
  '  }',
  '  block.style.transform = "translate(" + p.x + "px," + p.y + "px)";',
  '  requestAnimationFrame(frame);',
  '})(last);',
  '',
  '/* CSS */',
  '.block { touch-action: none; cursor: grab; } /* touch drags the block, not the page */'
].join('\n');

demos['section-hijack'] = function (st, x) {
  var D = [['Wheel', 'One tick moves one whole panel, never half of one.', '#c8ff2e'], ['Swipe', 'A flick on touch does the same, once per gesture.', '#ff4fa3'], ['Keys', 'Arrow keys and Page Down step through it too.', '#3de0ff'], ['Locked', 'Input during the move is ignored, so you cannot skip ahead.', '#ffd23a']];
  var N = D.length, LOCK = RM ? 350 : 900, h = '', dots = '';
  D.forEach(function (d, i) {
    var num = '0' + (i + 1);
    h += '<section class="shj-p" data-s="next" style="--pc:' + d[2] + ';z-index:' + (i + 1) + '"><span class="shj-big shj-k" style="--k:0">' + num + '</span><span class="shj-n shj-k" style="--k:0">' + num + ' / 0' + N + '</span><b class="shj-k" style="--k:1">' + d[0] + '</b><p class="shj-k" style="--k:2">' + d[1] + '</p></section>';
    dots += '<i></i>';
  });
  st.innerHTML = '<div class="shj' + (RM ? ' shj-rm' : '') + '" aria-hidden="true">' + h + '<div class="shj-dots">' + dots + '</div><div class="shj-lock"><svg viewBox="0 0 24 24"><path d="M7 11V8a5 5 0 0 1 10 0v3M5 11h14v9H5z"/></svg><span>ready</span></div></div>';
  var root = $('.shj', st), panels = [].slice.call(st.querySelectorAll('.shj-p')), dotEls = [].slice.call(st.querySelectorAll('.shj-dots i')), lockTxt = $('.shj-lock span', st);
  var cur = 0, lockUntil = 0, locked = false, started = false, wait = 0, autoDir = 1, last = 0, STEP = RM ? 3400 : 2400;
  function apply(from) {
    var fwd = cur > from;
    panels.forEach(function (p, k) {
      p.classList.remove('shj-late', 'shj-now');
      if (k > Math.min(from, cur) && k < Math.max(from, cur)) p.classList.add(fwd ? 'shj-late' : 'shj-now');
      p.dataset.s = k < cur ? 'prev' : k === cur ? 'cur' : 'next';
    });
    dotEls.forEach(function (d, k) { d.classList.toggle('on', k === cur); });
  }
  function setLock(on) { locked = on; root.classList.toggle('shj-locked', on); lockTxt.textContent = on ? 'locked' : 'ready'; }
  function go(n) { var from = cur; cur = n; apply(from); lockUntil = performance.now() + LOCK; setLock(true); }
  // the demo pages by itself, one whole panel per step, down to the last and back up, forever (time only runs on screen)
  x.loop(function (t) {
    var dt = last ? clamp(t - last, 0, 50) : 16; last = t;
    if (!started) { started = true; void root.offsetWidth; apply(0); lockUntil = performance.now() + LOCK; setLock(true); } // first panel wipes in when the tile is first seen
    if (locked && performance.now() >= lockUntil) setLock(false);
    wait += dt;
    if (wait >= STEP) { wait = 0; var n = cur + autoDir; if (n < 0 || n >= N) { autoDir = -autoDir; n = cur + autoDir; } go(n); }
  });
};
CODE['section-hijack'] = [
  'const N = panels.length, LOCK = 900;',
  'let i = 0, lockUntil = 0, lastWheel = 0, acc = 0, spent = false;',
  'function go(n) {',
  '  const now = performance.now();',
  '  if (n < 0 || n >= N || now < lockUntil) return; // ignore input while a move plays',
  '  i = n; lockUntil = now + LOCK;',
  '  panels.forEach((p, k) => p.dataset.s = k < i ? "prev" : k === i ? "cur" : "next");',
  '}',
  'box.addEventListener("wheel", e => {',
  '  const dir = Math.sign(e.deltaY), now = performance.now();',
  '  if (now - lastWheel > 160) { acc = 0; spent = false; } // quiet gap = new gesture',
  '  lastWheel = now;',
  '  if ((i + dir < 0 || i + dir >= N) && now >= lockUntil) return; // ends: let the page scroll',
  '  e.preventDefault();',
  '  if (spent || now < lockUntil) return; // trackpad momentum or locked',
  '  acc += e.deltaY;',
  '  if (Math.abs(acc) >= 30) { spent = true; go(i + dir); }',
  '}, { passive: false });',
  'let y0 = 0, fired = false;',
  'box.addEventListener("touchstart", e => { y0 = e.touches[0].clientY; fired = false; }, { passive: true });',
  'box.addEventListener("touchmove", e => {',
  '  const dy = y0 - e.touches[0].clientY, dir = Math.sign(dy);',
  '  if (!dy || (!fired && (i + dir < 0 || i + dir >= N))) return;',
  '  e.preventDefault();',
  '  if (!fired && Math.abs(dy) > 36) { fired = true; go(i + dir); } // one swipe, one panel',
  '}, { passive: false });',
  'box.addEventListener("keydown", e => {',
  '  if (e.key === "ArrowDown") go(i + 1); if (e.key === "ArrowUp") go(i - 1);',
  '});',
  '',
  '/* CSS: the next panel wipes up over the current one */',
  '.panel { position: absolute; inset: 0;',
  '  transition: clip-path .85s cubic-bezier(.77, 0, .18, 1), transform .85s cubic-bezier(.77, 0, .18, 1); }',
  '.panel[data-s="next"] { clip-path: inset(100% 0 0 0); transform: translateY(14%); }',
  '.panel[data-s="prev"] { transform: translateY(-16%) scale(.9); }',
  '.panel .k { opacity: 0; transform: translateY(24px); }',
  '.panel[data-s="cur"] .k { opacity: 1; transform: none;',
  '  transition: all .8s cubic-bezier(.16, 1, .3, 1) calc(.3s + var(--k) * 80ms); } /* content stagger */'
].join('\n');

demos['staggered-perspective-grid'] = function (st, x) {
  var C = 16, R = 10, pal = ['#c8ff2e', '#ff4fa3', '#3de0ff', '#ffd23a', '#9a7bff', '#ff7a3d', '#4dffb0'], h = '';
  for (var r = 0; r < R; r++) for (var c = 0; c < C; c++) h += '<button class="spg-c" tabindex="-1" style="--k:' + pal[(c * 3 + r * 2) % pal.length] + '" aria-label="Start the wave at column ' + (c + 1) + ', row ' + (r + 1) + '"><i class="spg-i"></i></button>';
  st.innerHTML = '<div class="spg"><div class="spg-sc"><div class="spg-plane spg-wait" style="--cols:' + C + '">' + h + '</div></div><div class="spg-lab num">origin <b></b>, delay = distance x 60 ms</div></div>';
  var root = st.firstChild, plane = $('.spg-plane', st), lab = $('.spg-lab b', st), cards = [].slice.call(plane.children), oc = 6, orr = 4, flip = false, shown = false, touched = false, nextAuto = -1, rov = null;
  function setRov(i) { if (rov) rov.tabIndex = -1; rov = cards[i]; rov.tabIndex = 0; } // one tab stop for the whole grid, arrow keys move inside it
  setRov(orr * C + oc);
  function size() { var w = st.clientWidth, h = st.clientHeight; if (w) plane.parentNode.style.setProperty('--k', Math.max(w / 520, h / 390).toFixed(4)); }
  size();
  if ('ResizeObserver' in window) { var ro = new ResizeObserver(size); ro.observe(st); x.offs.push(function () { ro.disconnect(); }); }
  function noScroll() { if (root.scrollTop || root.scrollLeft) { root.scrollTop = 0; root.scrollLeft = 0; } if (st.scrollTop || st.scrollLeft) { st.scrollTop = 0; st.scrollLeft = 0; } }
  x.on(root, 'scroll', noScroll); x.on(st, 'scroll', noScroll); // focus must never shift the clipped plane
  function setOrigin(c, r) {
    oc = c; orr = r; lab.textContent = 'col ' + (c + 1) + ', row ' + (r + 1);
    cards.forEach(function (el, i) {
      var d = Math.hypot(i % C - c, Math.floor(i / C) - r);
      el.style.setProperty('--d', RM ? 0 : d.toFixed(2));
      el.firstChild.textContent = Math.round(d * 60) + 'ms';
      el.classList.toggle('spg-o', d === 0);
    });
  }
  function play(kind) {
    if (kind === 'enter') cards.forEach(function (el) { el.style.setProperty('--de', el.style.getPropertyValue('--d')); });
    flip = !flip; plane.className = 'spg-plane ' + (kind === 'enter' ? 'spg-enter' : flip ? 'spg-a' : 'spg-b'); }
  setOrigin(oc, orr);
  x.on(plane, 'click', function (e) {
    var b = e.target.closest('.spg-c'); if (!b) return;
    var i = cards.indexOf(b); touched = true; setRov(i); setOrigin(i % C, Math.floor(i / C)); play('wave');
  });
  x.on(plane, 'keydown', function (e) {
    var m = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key], i = cards.indexOf(e.target);
    if (!m || i < 0) return;
    e.preventDefault();
    var c = clamp(i % C + m[0], 0, C - 1), r = clamp(Math.floor(i / C) + m[1], 0, R - 1), n = r * C + c;
    var b = cards[n].getBoundingClientRect(), s = st.getBoundingClientRect(), bx = b.left + b.width / 2, by = b.top + b.height / 2;
    if (bx < s.left || bx > s.right || by < s.top || by > s.bottom) return; // never move focus to a card outside the tile
    setRov(n); cards[n].focus({ preventScroll: true }); noScroll();
  });
  function pick(rnd) { // a card well inside the visible area: random, or the one nearest the centre
    var s = st.getBoundingClientRect(), best = -1, bd = 1e9, ok = [];
    cards.forEach(function (el, i) {
      var b = el.getBoundingClientRect(), cx = (b.left + b.width / 2 - s.left) / s.width, cy = (b.top + b.height / 2 - s.top) / s.height, d = Math.hypot(cx - .5, cy - .45);
      if (cx > .25 && cx < .85 && cy > .15 && cy < .7) ok.push(i);
      if (d < bd) { bd = d; best = i; }
    });
    var i = rnd && ok.length ? ok[(Math.random() * ok.length) | 0] : best;
    if (i >= 0) { setOrigin(i % C, Math.floor(i / C)); if (!touched && !plane.contains(document.activeElement)) setRov(i); }
  }
  function seen(v) {
    if (v && !shown) { shown = true; if (!touched) pick(false); play('enter'); nextAuto = performance.now() + 2600; }
    else if (!v && shown) { shown = false; plane.className = 'spg-plane spg-wait'; } // replays when it scrolls back in
  }
  if ('IntersectionObserver' in window) { var io = new IntersectionObserver(function (en) { var q = en[0].intersectionRatio; if (q >= .35) seen(true); else if (!en[0].isIntersecting) seen(false); }, { threshold: [0, .35] }); /* play at 35 % visible, hide only once fully out of view */ io.observe(st); x.offs.push(function () { io.disconnect(); }); }
  else seen(true);
  x.loop(function (t) {
    if (touched || RM || !shown || nextAuto < 0 || t < nextAuto) return;
    nextAuto = t + 3400; pick(true); play('wave');
  });
};
CODE['staggered-perspective-grid'] = [
  '.scene { perspective: 1000px; overflow: hidden; }',
  '.plane { display: grid; grid-template-columns: repeat(12, 54px); gap: 10px;',
  '  transform: rotateX(52deg) rotateZ(-32deg); transform-style: preserve-3d; }',
  '.plane:not(.in) .card { opacity: 0; }',
  '.plane.in .card { animation: rise .9s cubic-bezier(.16, 1, .3, 1) calc(var(--d) * 60ms) both; }',
  '@keyframes rise { from { opacity: 0; transform: translateZ(-170px) rotateX(80deg); } }',
  '/* a wave: two identical keyframes, swap names to replay */',
  '.plane.wa .card { animation: lift 1s calc(var(--d) * 60ms) both; }',
  '.plane.wb .card { animation: lift2 1s calc(var(--d) * 60ms) both; }',
  '@keyframes lift  { 32% { transform: translateZ(54px) rotateX(-18deg); } }',
  '@keyframes lift2 { 32% { transform: translateZ(54px) rotateX(-18deg); } }',
  '/* colour flash on a ::before layer (opacity only, cheap): same delay, names swap too */',
  '.card::before { content: ""; position: absolute; inset: 0; border-radius: inherit; background: var(--k); opacity: 0; }',
  '.plane.wa .card::before { animation: glow 1s calc(var(--d) * 60ms) both; }',
  '.plane.wb .card::before { animation: glow2 1s calc(var(--d) * 60ms) both; }',
  '@keyframes glow { 32% { opacity: 1; } } @keyframes glow2 { 32% { opacity: 1; } }',
  '',
  '// JS: delay = distance from the origin card, in cells',
  'let flip = false;',
  'function waveFrom(oc, or) {',
  '  cards.forEach((card, i) => {',
  '    const d = Math.hypot(i % COLS - oc, Math.floor(i / COLS) - or);',
  '    card.style.setProperty("--d", d);',
  '  });',
  '  flip = !flip; plane.className = "plane in " + (flip ? "wa" : "wb");',
  '}',
  'plane.addEventListener("click", e => {',
  '  const i = cards.indexOf(e.target.closest(".card"));',
  '  if (i >= 0) waveFrom(i % COLS, Math.floor(i / COLS));',
  '});',
  'new IntersectionObserver(([e]) => plane.classList.toggle("in", e.isIntersecting)).observe(plane);'
].join('\n');

demos['sticker-peel'] = function (st, x) {
  st.innerHTML = '<div class="stk"><div class="stk-fit"><div class="stk-ghost"></div><div class="stk-fly">' +
    '<div class="stk-st" tabindex="0" role="button" aria-label="Sticker. Drag the lower right corner all the way across, or press Enter, to peel it off.">' +
    '<div class="stk-front"><div class="stk-art"><svg viewBox="0 0 24 24"><path d="M13 2 4 14h7l-1 8 9-12h-7z"/></svg><b>Peel</b></div></div>' +
    '<div class="stk-sh"><i></i></div><div class="stk-back"></div><div class="stk-grab"></div></div></div></div>' +
    '<button class="stk-re" type="button" tabindex="-1"><svg viewBox="0 0 24 24"><path d="M4 12a8 8 0 1 0 2.4-5.7M4 4v4h4"/></svg>Stick it back</button>' +
    '<span class="stk-hint">pull the corner off</span></div>';
  var box = st.firstChild, ghost = $('.stk-ghost', st), fit = $('.stk-fit', st), fly = $('.stk-fly', st), stk = $('.stk-st', st), front = $('.stk-front', st);
  var shw = $('.stk-sh', st), sh = $('.stk-sh i', st), back = $('.stk-back', st), re = $('.stk-re', st);
  var S = 168, REST = 24, d = REST, v = 0, tgt = REST, drag = false, near = 0, touched = false, last = 0, drawn = -1;
  var mode = 'on', t0 = 0, d0 = 0, kbd = false, refocus = false; // mode: on (stuck), off (lifting away), gone, back (pressing down)
  function size() { var w = box.clientWidth, h = box.clientHeight; if (w) fit.style.transform = 'scale(' + clamp(Math.min(w * .56, h * .56) / S, .45, 1).toFixed(4) + ')'; }
  size();
  if ('ResizeObserver' in window) { var ro = new ResizeObserver(size); ro.observe(box); x.offs.push(function () { ro.disconnect(); }); }
  function local(e) { var r = ghost.getBoundingClientRect(), k = r.width / S || 1; return [(e.clientX - r.left) / k, (e.clientY - r.top) / k]; }
  // pointer to peel depth. The stuck part never moves: the fold line keeps walking to the far corner.
  // Past halfway the loose part lifts toward you instead of lying flat (see lean), so the corner
  // stays under the pointer while the hand only goes a little past the far corner: q = LEAN * (S - d).
  var LEAN = .35;
  function dragTarget(p) { var q = (p[0] + p[1]) / 2; return clamp(q >= 0 ? S - q : S - q / LEAN, REST, S * 2); }
  // how flat the flap lies: 1 = flat on the sticker (mirror), lower = lifted toward the viewer (foreshortened)
  function lean(dd) { if (dd <= S) return 1; var k = 2 * S - dd, q = LEAN * (S - dd); return clamp((q - k / 2) / (k / 2 - S), LEAN, 1); }
  function hoverTarget(lx, ly) {
    var dist = Math.hypot(S - lx, S - ly), p = clamp(1 - dist / (S * .95), 0, 1);
    near = p * p * (3 - 2 * p); // smoothstep, so the peel starts soft
  }
  function draw(dd) {
    dd = clamp(dd, 0, S * 2);
    if (Math.abs(dd - drawn) < .02) return; drawn = dd;
    var k = 2 * S - dd, a = k - S, fr, flap; // fold line: x + y = k
    if (k >= S) { fr = '0 0,' + S + 'px 0,' + S + 'px ' + a + 'px,' + a + 'px ' + S + 'px,0 ' + S + 'px'; flap = a + 'px ' + S + 'px,' + S + 'px ' + a + 'px,' + S + 'px ' + S + 'px'; }
    else { fr = '0 0,' + k + 'px 0,0 ' + k + 'px'; flap = k + 'px 0,' + S + 'px 0,' + S + 'px ' + S + 'px,0 ' + S + 'px,0 ' + k + 'px'; }
    front.style.clipPath = 'polygon(' + fr + ')';
    // mirror across the fold line, then squash toward it by lean (the flap rises off the surface)
    var g = (lean(dd) - 1) / 2, e = (k * (1 + g)).toFixed(2), m = 'matrix(' + (-g).toFixed(4) + ',' + (-1 - g).toFixed(4) + ',' + (-1 - g).toFixed(4) + ',' + (-g).toFixed(4) + ',' + e + ',' + e + ')';
    back.style.transform = m; back.style.clipPath = 'polygon(' + flap + ')';
    sh.style.transform = m; sh.style.clipPath = 'polygon(' + flap + ')';
    var o = 2 + Math.min(dd, S) * .07 + Math.max(0, dd - S) * .05; shw.style.transform = 'translate(' + (-o) + 'px,' + (-o) + 'px)'; shw.style.opacity = (Math.min(1, dd / 36) * (1 - .45 * clamp((dd - 96) / 56, 0, 1))).toFixed(3); // lighter at a full peel, so the rim stays white
    var f = 100 - dd / S * 50, f1 = f + (100 - f) * .35, f2 = f + (100 - f) * .75;
    back.style.background = 'linear-gradient(135deg,#9a9eae ' + f.toFixed(2) + '%,#dfe2ea ' + f1.toFixed(2) + '%,#f8f9fb ' + f2.toFixed(2) + '%,#fff)';
  }
  // lift: 0 = on the surface, 1 = high above it (bigger, softer, lighter shadow)
  function pose(tx, ty, sc, op, lift) {
    fly.style.transform = tx || ty || sc !== 1 ? 'translate(' + tx.toFixed(2) + 'px,' + ty.toFixed(2) + 'px) scale(' + sc.toFixed(4) + ')' : '';
    fly.style.opacity = op >= 1 ? '' : op.toFixed(3);
    stk.style.filter = lift ? 'drop-shadow(0 ' + (10 + 26 * lift).toFixed(1) + 'px ' + (14 + 20 * lift).toFixed(1) + 'px rgba(0,0,0,' + (.38 - .16 * lift).toFixed(3) + ')) drop-shadow(0 ' + (2 + 4 * lift).toFixed(1) + 'px ' + (3 + 6 * lift).toFixed(1) + 'px rgba(0,0,0,' + (.3 - .22 * lift).toFixed(3) + '))' : '';
  }
  function peelOff(byKey) {
    if (mode !== 'on') return;
    mode = 'off'; t0 = performance.now(); d0 = d; kbd = byKey; touched = true; near = 0;
    if (drag) { drag = false; stk.classList.remove('drag'); }
    box.classList.add('used');
  }
  function gone() {
    mode = 'gone'; box.classList.add('gone'); re.tabIndex = 0; fly.style.visibility = 'hidden';
    if (kbd || stk === document.activeElement) focusIn(re);
  }
  function stickBack() {
    if (mode !== 'gone') return;
    var hadFocus = re === document.activeElement;
    mode = 'back'; t0 = performance.now(); box.classList.remove('gone'); re.tabIndex = -1;
    d = 0; v = 0; tgt = 0; drawn = -1; draw(0); fly.style.visibility = '';
    refocus = hadFocus; if (hadFocus) focusIn(stk);
  }
  x.on(re, 'click', stickBack);
  x.on(stk, 'keydown', function (e) { if ((e.key === 'Enter' || e.key === ' ') && mode === 'on') { e.preventDefault(); peelOff(true); } });
  x.on(stk, 'pointerdown', function (e) {
    if (mode !== 'on' || e.button > 0) return;
    var p = local(e); if (p[0] + p[1] < S * .9) return; // only the lower-right half grabs the corner
    if (e.pointerType === 'touch' && !e.target.classList.contains('stk-grab')) return; // elsewhere a finger scrolls the page
    drag = true; touched = true; stk.classList.add('drag'); v = 0;
    try { stk.setPointerCapture(e.pointerId); } catch (err) {}
    tgt = dragTarget(p);
  });
  x.on(box, 'pointermove', function (e) { // on the whole stage, so the peel starts as you approach the corner
    if (mode !== 'on') return;
    var p = local(e);
    if (drag) tgt = dragTarget(p);
    else if (e.pointerType !== 'touch') { touched = true; hoverTarget(p[0], p[1]); }
  });
  function up(e) {
    if (!drag) return; drag = false; stk.classList.remove('drag');
    if (d > S * 1.7) { peelOff(false); return; } // let go when nearly off: it finishes the peel
    if (e && e.pointerType === 'touch') near = 0; else if (e) { var p = local(e); hoverTarget(p[0], p[1]); }
  }
  x.on(stk, 'pointerup', up); x.on(stk, 'lostpointercapture', up);
  x.on(stk, 'pointercancel', function () { drag = false; stk.classList.remove('drag'); near = 0; });
  x.pointer(box, { leave: function () { if (!drag) near = 0; } });
  x.loop(function (t) {
    var dt = clamp((t - last) / 1000, 0, .033); last = t;
    if (mode === 'off') {
      if (RM) { pose(0, 0, 1, clamp(1 - (t - t0) / 220, 0, 1), 0); if (t - t0 >= 220) gone(); return; }
      // 1) the curl relaxes a little as it lets go, while the sticker rises (bigger, softer shadow)
      // 2) then it drifts up and away and fades out
      // 1) the rest of the peel finishes, so it ends fully off, back side up; 2) it lifts, drifts away and fades
      var pd = 260 + 260 * (1 - d0 / (S * 2)), u = clamp((t - t0) / pd, 0, 1), eu = 1 - Math.pow(1 - u, 3), w = clamp((t - t0 - pd + 80) / 650, 0, 1), ew = w * w * (3 - 2 * w);
      d = d0 + (S * 2 - d0) * eu; draw(d);
      pose(S * .06 * ew, -S * (.03 * eu + .1 * ew), 1 + .07 * eu + .05 * ew, 1 - ew, eu); // drifts up and a little back toward the middle, so it fades inside the tile
      if (w >= 1) gone();
      return;
    }
    if (mode === 'gone') return;
    if (mode === 'back') {
      var b = clamp((t - t0) / (RM ? 200 : 560), 0, 1);
      if (RM) pose(0, 0, 1, b, 0);
      else if (b < .6) { var e1 = 1 - Math.pow(1 - b / .6, 3); pose(0, -S * .14 * (1 - e1), 1.1 - .135 * e1, Math.min(1, b / .6 * 1.8), 1 - e1); } // drops in from above
      else { var e2 = (b - .6) / .4; e2 = e2 * e2 * (3 - 2 * e2); pose(0, 0, .965 + .035 * e2, 1, 0); } // pressed flat, then eases back to full size
      if (b >= 1) {
        pose(0, 0, 1, 1, 0); mode = 'on'; d = 0; v = 0;
        var ae = document.activeElement; if (refocus && (ae === re || ae === document.body || !ae)) stk.focus({ preventScroll: true }); // keep the keyboard user on the sticker
        refocus = false;
      }
      draw(d);
      return;
    }
    if (!drag) {
      var rest = REST;
      if (!touched && !RM) rest = REST + 24 * Math.pow(Math.max(0, Math.sin(t / 950)), 4); // idle tease until first touch
      tgt = rest + near * S * .42;
      if (RM) { d += (tgt - d) * (1 - Math.exp(-dt * 14)); v = 0; }
      else { v += ((tgt - d) * 260 - v * 26) * dt; d += v * dt; } // soft spring, a little settle on release
    } else {
      d += (tgt - d) * (1 - Math.exp(-dt * (tgt > d ? 16 : 26))); v = 0; // the glue holds back a little as it peels
      if (d >= S * 1.96) { peelOff(false); return; } // peeled all the way: it comes off
    }
    draw(d);
  });
  draw(d);
};
CODE['sticker-peel'] = '/* one box, three layers: front, flap shadow, flap back */\n' +
  '.sticker { position: relative; width: 168px; height: 168px;\n  filter: drop-shadow(0 10px 14px #0006); }\n' +
  '.sticker > * { position: absolute; inset: 0; border-radius: 26px; }\n' +
  '.back, .shadow > i { position: absolute; inset: 0; border-radius: 26px; transform-origin: 0 0; }\n' +
  '.shadow { filter: blur(6px); } .shadow > i { background: #08061888; }\n' +
  '.grab { left: auto; top: auto; width: 46%; height: 46%; touch-action: none; } /* only the corner takes a finger */\n\n' +
  '// d = how far the fold line has moved in from the corner, 0 to 2 * S\n' +
  'function draw(d) {\n  const S = 168, k = 2 * S - d, a = k - S; // fold line: x + y = k\n' +
  '  const [front, flap] = k >= S\n' +
  '    ? [`0 0,${S}px 0,${S}px ${a}px,${a}px ${S}px,0 ${S}px`, `${a}px ${S}px,${S}px ${a}px,${S}px ${S}px`]\n' +
  '    : [`0 0,${k}px 0,0 ${k}px`, `${k}px 0,${S}px 0,${S}px ${S}px,0 ${S}px,0 ${k}px`]; // past the middle\n' +
  '  frontEl.style.clipPath = `polygon(${front})`;\n' +
  '  for (const el of [back, shadowLayer]) { // mirror the corner across the fold\n' +
  '    el.style.transform = `matrix(0,-1,-1,0,${k},${k})`; el.style.clipPath = `polygon(${flap})`;\n  }\n' +
  '  const f = 100 - d / S * 50; // where the fold sits on a 135deg gradient\n' +
  '  back.style.background = `linear-gradient(135deg,#9a9eae ${f}%,#dfe2ea ${f + (100 - f) * .35}%,#fff)`;\n}\n\n' +
  '// hover near the corner raises target; dragging sets target = S - (x + y) / 2, up to 2 * S (fully peeled)\n' +
  'let d = 24, v = 0, target = 24, last = 0, off = false; // 24 px = small resting curl\n' +
  '(function frame(t) {\n  const dt = Math.min(.033, (t - last) / 1000); last = t;\n' +
  '  if (dragging && d > S * 1.96) { off = true; dragging = false; // peeled all the way: it lets go\n' +
  '    wrap.animate([{}, { transform: "translate(-20px,-50px) scale(1.12)", opacity: 0,\n' +
  '      filter: "drop-shadow(0 36px 34px #0004)" }], { duration: 900, easing: "ease-in-out", fill: "forwards" })\n' +
  '      .finished.then(() => stickBackButton.hidden = false);\n  }\n' +
  '  if (!off) { v += ((target - d) * 260 - v * 26) * dt; d += v * dt; draw(Math.max(0, d)); } // spring\n' +
  '  requestAnimationFrame(frame);\n})(0);\n\n' +
  '// Stick it back: drop in from above, squash a little, settle\n' +
  'stickBackButton.onclick = () => { off = false; d = 0; draw(0); stickBackButton.hidden = true;\n' +
  '  wrap.animate([{ transform: "translateY(-24px) scale(1.1)", opacity: 0 },\n' +
  '    { transform: "scale(.965)", opacity: 1, offset: .6 }, { transform: "none" }], { duration: 560, easing: "ease-out" }); };';

demos['clip-path-polygon-reveal'] = function (st, x) {
  function graph(id, label) {
    return '<figure class="cpv-g" data-k="' + id + '"><svg viewBox="0 0 120 66" aria-hidden="true">' +
      '<line x1="4" y1="58" x2="116" y2="58" stroke="#2c2a37" stroke-width="1"/><line x1="4" y1="16" x2="116" y2="16" stroke="#2c2a37" stroke-width="1" stroke-dasharray="3 3"/>' +
      '<path fill="none" stroke="#ffd23a" stroke-width="2" stroke-linecap="round"/><circle r="3.6" fill="#f5f2ec" opacity="0"/></svg>' +
      '<figcaption>' + label + '</figcaption></figure>';
  }
  st.innerHTML = '<div class="cpv"><div class="cpv-fit"><div class="cpv-main"><div class="cpv-panel" aria-hidden="true"><h4>Menu</h4>' +
    '<span>Projects<kbd>P</kbd></span><span>Notes<kbd>N</kbd></span><span>Archive<kbd>A</kbd></span><span>Settings<kbd>S</kbd></span></div>' +
    '<button class="cpv-btn" aria-expanded="false">Open menu</button><div class="cpv-note"></div></div>' +
    '<div class="cpv-gs">' + graph('open', 'open <b>out-back</b> 620 ms') + graph('close', 'close <b>in-cubic</b> 300 ms') + '</div></div></div>';
  var box = st.firstChild, fitEl = $('.cpv-fit', st), panel = $('.cpv-panel', st), btn = $('.cpv-btn', st), note = $('.cpv-note', st), gs = [].slice.call(st.querySelectorAll('.cpv-g'));
  var outBack = function (k) { var u = k - 1; return 1 + 2.70158 * u * u * u + 1.70158 * u * u; };
  var inCubic = function (k) { return k * k * k; };
  var CURVE = { open: { f: outBack, ms: 620 }, close: { f: inCubic, ms: 300 } };
  gs.forEach(function (gEl) {
    var f = CURVE[gEl.dataset.k].f, dd = '';
    for (var i = 0; i <= 48; i++) { var k = i / 48; dd += (i ? 'L' : 'M') + (4 + k * 112).toFixed(1) + ' ' + (58 - f(k) * 42).toFixed(1); }
    $('path', gEl).setAttribute('d', dd);
  });
  var open = false, p = 0, anim = null, auto = !RM, pts = [], cx = 0, cy = 0, noteT = 0, lastShape = '';
  function build() {
    var w = panel.offsetWidth, h = panel.offsetHeight, m = 10, c = 20, L = m, T = m, R = w - m, B = h - m;
    cx = w / 2; cy = h / 2;
    pts = [[L + c, T], [cx - 16, T], [cx, T + 13], [cx + 16, T], [R - c, T], [R, T + c], [R, B - c], [R - c, B], [cx, B], [L + c, B], [L, B - c], [L, T + c]];
    lastShape = ''; render();
  }
  function render() {
    var s = '';
    for (var i = 0; i < pts.length; i++) {
      var sc = p * (i % 2 ? 1 - .55 * (1 - p) : 1); // odd points lag: a small star that grows into the notch shape
      s += (i ? ',' : '') + (cx + (pts[i][0] - cx) * sc).toFixed(2) + 'px ' + (cy + (pts[i][1] - cy) * sc).toFixed(2) + 'px';
    }
    s = 'polygon(' + s + ')';
    if (s !== lastShape) { panel.style.clipPath = s; lastShape = s; }
    panel.style.visibility = p > .001 ? '' : 'hidden';
  }
  function toggle(user) {
    if (user) auto = false;
    var was = anim; open = !open;
    btn.setAttribute('aria-expanded', open); btn.textContent = open ? 'Close menu' : 'Open menu';
    panel.setAttribute('aria-hidden', !open);
    if (RM) { p = open ? 1 : 0; anim = null; render(); return; }
    var to = open ? 1 : 0, dist = Math.min(1, Math.abs(to - p)), cu = CURVE[open ? 'open' : 'close'];
    anim = { from: p, to: to, t0: performance.now(), dur: cu.ms * Math.max(.3, dist), f: cu.f, key: open ? 'open' : 'close' };
    if (was && user && p > .03 && p < .97) { note.textContent = 'interrupted at ' + Math.round(clamp(p, 0, 1) * 100) + '%, ' + anim.key + ' takes over'; note.classList.add('on'); noteT = performance.now(); }
    gs.forEach(function (gEl) { gEl.classList.toggle('on', gEl.dataset.k === anim.key); });
  }
  function size() { // a fixed layout scaled to the stage; small stages drop the two curve graphs
    var w = box.clientWidth, h = box.clientHeight; if (!w) return;
    var sm = w < 380; box.classList.toggle('cpv-sm', sm);
    fitEl.style.setProperty('--k', Math.min(w / (sm ? 340 : 452), h / (sm ? 255 : 339)).toFixed(4));
  }
  size();
  if ('ResizeObserver' in window) { var ro2 = new ResizeObserver(size); ro2.observe(box); x.offs.push(function () { ro2.disconnect(); }); }
  x.on(box, 'keydown', function (e) { if (e.key === 'Escape' && open) { e.preventDefault(); toggle(true); btn.focus({ preventScroll: true }); } });
  x.on(btn, 'click', function () { toggle(true); });
  x.on(panel, 'click', function () { if (open) toggle(true); });
  if ('ResizeObserver' in window) { var ro = new ResizeObserver(build); ro.observe(panel); x.offs.push(function () { ro.disconnect(); }); }
  build();
  var phase = 0;
  if (auto) x.timer(function () { if (!auto) return; phase++; if (phase % 3 !== 2) toggle(false); }, 900);
  x.loop(function (now) {
    if (noteT && now - noteT > 1800) { note.classList.remove('on'); noteT = 0; }
    if (!anim) return;
    var k = clamp((now - anim.t0) / anim.dur, 0, 1);
    p = anim.from + (anim.to - anim.from) * anim.f(k);
    render();
    gs.forEach(function (gEl) {
      var dot = $('circle', gEl), on = gEl.dataset.k === anim.key;
      dot.setAttribute('opacity', on ? 1 : 0);
      if (on) { dot.setAttribute('cx', (4 + k * 112).toFixed(1)); dot.setAttribute('cy', (58 - anim.f(k) * 42).toFixed(1)); }
    });
    if (k >= 1) { p = anim.to; render(); anim = null; }
  });
};
CODE['clip-path-polygon-reveal'] = '// same 12 points open and closed; closed = every point at the centre\n' +
  'const outBack = t => 1 + 2.70158 * (t - 1) ** 3 + 1.70158 * (t - 1) ** 2; // open: overshoots\n' +
  'const inCubic = t => t * t * t;                                          // close: quick, no bounce\n' +
  'let p = 0, open = false, anim = null;\n\n' +
  'function toggle() {\n  open = !open;\n  const to = open ? 1 : 0, dist = Math.min(1, Math.abs(to - p));\n' +
  '  // interruptible: start from wherever p is now, on the new curve, for the distance left\n' +
  '  anim = { from: p, to, t0: performance.now(), ease: open ? outBack : inCubic,\n' +
  '           dur: (open ? 620 : 300) * Math.max(.3, dist) };\n}\n\n' +
  'function shape(p) { // pts: the open notch shape in px, [cx, cy]: its centre\n' +
  '  return "polygon(" + pts.map(([x, y], i) => {\n' +
  '    const s = p * (i % 2 ? 1 - .55 * (1 - p) : 1); // odd points lag, so it starts as a star\n' +
  '    return (cx + (x - cx) * s) + "px " + (cy + (y - cy) * s) + "px";\n  }).join(",") + ")";\n}\n\n' +
  '(function frame(now) {\n  if (anim) {\n' +
  '    const k = Math.min(1, (now - anim.t0) / anim.dur);\n' +
  '    p = anim.from + (anim.to - anim.from) * anim.ease(k);\n' +
  '    panel.style.clipPath = shape(p);\n    if (k === 1) anim = null;\n  }\n' +
  '  requestAnimationFrame(frame);\n})();';

/* ===== restore 1 ===== */
demos['scroll-reveal'] = function (st, x) {
  var L = [
    ['m', 'linear-gradient(135deg, #ff7a3d, #ff4fa3)', 'Sunrise'],
    ['r', '#c8ff2e', 'Morning run', '5.2 km'],
    ['r', '#3de0ff', 'Design review', '10:30'],
    ['m', 'linear-gradient(135deg, #9a7bff, #3de0ff)', 'Blue hour'],
    ['r', '#ffd23a', 'Lunch with Ada', '12:15'],
    ['r', '#ff4fa3', 'Ship v2.4', 'done'],
    ['m', 'linear-gradient(135deg, #4dffb0, #c8ff2e)', 'Field notes'],
    ['r', '#9a7bff', 'Read 30 pages', 'habit'],
    ['r', '#ff7a3d', 'Pay rent', '16:00'],
    ['m', 'linear-gradient(135deg, #ffd23a, #ff7a3d)', 'Golden hour'],
    ['r', '#3de0ff', 'Evening swim', '1.2 km'],
    ['r', '#c8ff2e', 'Plan tomorrow', '21:00']
  ], h = '';
  L.forEach(function (d) {
    h += '<div class="srv-w">' + (d[0] === 'm' ? '<div class="srv-i srv-m" style="--g:' + d[1] + '"><b>' + d[2] + '</b></div>' :
      '<div class="srv-i srv-r"><i style="--c:' + d[1] + '"></i><b>' + d[2] + '</b><span>' + d[3] + '</span></div>') + '</div>';
  });
  st.innerHTML = '<div class="srv"><div class="srv-s" tabindex="0" role="region" aria-label="Feed, scroll to reveal items">' + h + '</div><i class="srv-fade t"></i><i class="srv-fade b"></i><span class="srv-cue" aria-hidden="true">' + mkIcon('M6 9l6 6 6-6') + '</span></div>';
  var sc = x.scrollArea($('.srv-s', st)), cue = $('.srv-cue', st), ws = [].slice.call(st.querySelectorAll('.srv-w'));
  x.on(sc, 'scroll', function () { cue.classList.toggle('off', sc.scrollTop > 8); }, { passive: true });
  if (!('IntersectionObserver' in window)) { ws.forEach(function (w) { w.classList.add('in'); }); return; }
  /* watch the still wrapper, animate the item inside it, so the offset never re-triggers the observer */
  var io = new IntersectionObserver(function (es) {
    var ins = [];
    es.forEach(function (e) {
      var w = e.target, on = e.intersectionRatio >= .3;
      if (on === w.classList.contains('in')) return;
      var above = e.rootBounds ? e.boundingClientRect.top < e.rootBounds.top : false;
      w.style.setProperty('--dy', above ? '-26px' : '26px'); /* leave and come back on the same side */
      if (on) ins.push({ w: w, k: above ? -e.boundingClientRect.top : e.boundingClientRect.top });
      else { w.style.setProperty('--dl', '0ms'); w.classList.remove('in'); }
    });
    ins.sort(function (a, b) { return a.k - b.k; });
    ins.forEach(function (o, i) { o.w.style.setProperty('--dl', (RM ? 0 : Math.min(i, 5) * 70) + 'ms'); o.w.classList.add('in'); });
  }, { root: sc, rootMargin: '-10% 0px -10% 0px', threshold: [0, .3] });
  /* start watching only once the tile itself is on screen, so the first items animate in front of you */
  var gate = new IntersectionObserver(function (es) {
    if (!es[es.length - 1].isIntersecting) return;
    gate.disconnect(); ws.forEach(function (w) { io.observe(w); });
  }, { threshold: .25 });
  gate.observe(st);
  x.offs.push(function () { gate.disconnect(); io.disconnect(); });
};
CODE['scroll-reveal'] = [
  '.item { opacity: 0; filter: blur(6px);',
  '  transform: translateY(var(--dy, 26px)) scale(.96);',
  '  transition: opacity .5s, transform .85s cubic-bezier(.16, 1, .3, 1), filter .6s;',
  '  transition-delay: var(--dl, 0ms); }',
  '.in > .item { opacity: 1; transform: none; filter: none; }',
  '',
  '// JS: watch a still wrapper and animate the item inside it',
  'const io = new IntersectionObserver(entries => {',
  '  let n = 0;',
  '  for (const e of entries) {',
  '    const w = e.target, on = e.intersectionRatio >= 0.3;',
  '    if (on === w.classList.contains("in")) continue;',
  '    const above = e.boundingClientRect.top < e.rootBounds.top;',
  '    w.style.setProperty("--dy", above ? "-26px" : "26px"); // leave and return on the same side',
  '    w.style.setProperty("--dl", on ? n++ * 70 + "ms" : "0ms"); // stagger only on the way in',
  '    w.classList.toggle("in", on); // removing it plays the same transition back out',
  '  }',
  '}, { root: scroller, rootMargin: "-10% 0px", threshold: [0, 0.3] });',
  'scroller.querySelectorAll(".wrap").forEach(w => io.observe(w));'
].join('\n');

var MQE_LOGOS = [
  ['Lumen', 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8z'],
  ['Halcyon', 'M3 12c3-5 6-5 9 0s6 5 9 0'],
  ['Kitefin', 'M12 3l9 9-9 9-9-9z'],
  ['Parallel', 'M6 4v16M12 4v16M18 4v16'],
  ['Monolith', 'M12 2.5l8.2 4.75v9.5L12 21.5l-8.2-4.75v-9.5z'],
  ['Tidewell', 'M12 3l9 16H3z'],
  ['Quanta', 'M12 3v18M3 12h18M5.6 5.6l12.8 12.8M18.4 5.6L5.6 18.4'],
  ['Fernway', 'M5 19C5 10 10 5 19 5c0 9-5 14-14 14zM5 19l7-7']
];
demos['marquee'] = function (st, x) {
  var cols = ['#c8ff2e', '#ff4fa3', '#3de0ff', '#ffd23a', '#9a7bff', '#ff7a3d', '#4dffb0', '#ff4fa3'];
  function grp(order) {
    var s = '';
    order.forEach(function (i) { s += '<span class="mqe-l" style="--c:' + cols[i] + '"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="' + MQE_LOGOS[i][1] + '"/></svg><b>' + MQE_LOGOS[i][0] + '</b></span>'; });
    return '<div class="mqe-g">' + s + '</div>';
  }
  st.innerHTML = '<div class="mqe" tabindex="0" role="region" aria-label="Logo strip. Hover, hold or focus to pause.">' +
    '<p class="mqe-cap">Trusted by teams at</p>' +
    '<div class="mqe-row"><div class="mqe-tr">' + grp([0, 1, 2, 3, 4, 5, 6, 7]) + '</div></div>' +
    '<div class="mqe-row b"><div class="mqe-tr">' + grp([4, 7, 1, 5, 0, 6, 3, 2]) + '</div></div>' +
    '<button class="mqe-btn" type="button" aria-label="Pause" aria-pressed="false"><svg class="pa" viewBox="0 0 24 24"><path d="M6 4h4v16H6zM14 4h4v16h-4z"/></svg><svg class="pl" viewBox="0 0 24 24"><path d="M7 4l13 8-13 8z"/></svg></button></div>';
  var root = $('.mqe', st), btn = $('.mqe-btn', st);
  var rows = [].slice.call(st.querySelectorAll('.mqe-tr')).map(function (tr, i) { return { tr: tr, g: tr.firstChild, pos: 0, dir: i ? 1 : -1, sp: i ? 26 : 38, gw: 0 }; });
  /* clone the group until the row is covered twice over; capped, and skipped while hidden */
  function fill(r) {
    var gw = r.g.offsetWidth, W = r.tr.parentNode.clientWidth; r.gw = gw;
    if (!gw || !W) return;
    var need = Math.min(8, Math.ceil(W / gw) + 1);
    while (r.tr.children.length < need) { var c = r.g.cloneNode(true); c.setAttribute('aria-hidden', 'true'); r.tr.appendChild(c); }
  }
  var paused = RM, hov = false, foc = false, prs = false, v = RM ? 0 : 1, last = 0;
  function setPaused(p) { paused = p; btn.setAttribute('aria-pressed', p); btn.setAttribute('aria-label', p ? 'Play' : 'Pause'); }
  setPaused(paused);
  x.on(btn, 'click', function () { setPaused(!paused); });
  x.on(root, 'pointerenter', function (e) { if (e.pointerType !== 'touch') hov = true; });
  x.on(root, 'pointerleave', function () { hov = false; prs = false; });
  var tapT = 0;
  x.on(root, 'pointerdown', function (e) { if (e.pointerType === 'touch' && !btn.contains(e.target)) { prs = true; tapT = performance.now(); } });
  x.on(root, 'pointerup', function (e) { if (e.pointerType === 'touch' && prs && performance.now() - tapT < 250) setPaused(!paused); prs = false; }); // a short tap toggles, holding pauses
  x.on(root, 'pointercancel', function () { prs = false; });
  x.on(root, 'focus', function () { foc = root.matches(':focus-visible'); }); /* keyboard focus pauses, a click does not */
  x.on(root, 'blur', function () { foc = false; });
  x.loop(function (t) {
    var dt = last ? clamp((t - last) / 1000, 0, .05) : 0; last = t;
    var tg = paused || hov || foc || prs ? 0 : 1;
    v += (tg - v) * (1 - Math.exp(-dt * 6)); if (Math.abs(tg - v) < .002) v = tg;
    rows.forEach(function (r) {
      if (r.g.offsetWidth !== r.gw) fill(r);
      if (!r.gw) return;
      r.pos = (r.pos + r.sp * v * dt) % r.gw;
      r.tr.style.transform = 'translate3d(' + (r.dir < 0 ? -r.pos : r.pos - r.gw).toFixed(2) + 'px, 0, 0)';
    });
  });
};
CODE['marquee'] = [
  '/* the track holds the same group twice; a mask fades both edges */',
  '.row { overflow: hidden;',
  '  mask-image: linear-gradient(90deg, transparent, #000 16%, #000 84%, transparent); }',
  '.track { display: flex; width: max-content; }',
  '',
  '// JS: ease the speed to 0 on hover instead of snapping to a stop',
  'let pos = 0, v = 1, hover = false, last = performance.now();',
  'row.addEventListener("pointerenter", () => hover = true);',
  'row.addEventListener("pointerleave", () => hover = false);',
  '(function frame(now) {',
  '  const dt = Math.min(0.05, (now - last) / 1000); last = now;',
  '  v += ((hover ? 0 : 1) - v) * (1 - Math.exp(-dt * 6));',
  '  const w = group.offsetWidth;            // width of one copy',
  '  pos = (pos + 38 * v * dt) % w;          // 38 px per second',
  '  track.style.transform = `translate3d(${-pos}px, 0, 0)`;',
  '  requestAnimationFrame(frame);',
  '})(last);'
].join('\n');

demos['count-up-number'] = function (st, x) {
  /* value, decimals, suffix, label, scale for the bar */
  var S = [[12480, 0, '', 'Active users', 15000, 'var(--lime)'], [98.6, 1, '%', 'Uptime', 100, 'var(--pink)'], [3.2, 1, '&times;', 'Faster builds', 4, 'var(--cyan)']], h = '';
  var fmt = S.map(function (s) { return new Intl.NumberFormat('en-US', { minimumFractionDigits: s[1], maximumFractionDigits: s[1] }); });
  S.forEach(function (s, i) {
    var sfx = s[2] ? '<em>' + s[2] + '</em>' : '';
    h += '<div class="cup-s' + (i ? '' : ' hero') + '" style="--c:' + s[5] + '"><div class="cup-v"><span class="cup-box"><span class="cup-gh">' + fmt[i].format(s[0]) + sfx + '</span><span><span class="cup-n">' + fmt[i].format(0) + '</span>' + sfx + '</span></span></div><span class="cup-l">' + s[3] + '</span><i class="cup-bar"><i></i></i></div>';
  });
  st.innerHTML = '<div class="cup"><p class="cup-vh">12,480 active users, 98.6% uptime, 3.2 times faster builds</p><div class="cup-g" aria-hidden="true">' + h + '</div>' +
    '<button class="cup-btn" type="button" aria-label="Replay the count" title="Replay">' + mkIcon('M4 12a8 8 0 1 0 2.4-5.7M4 4v4.6h4.6') + '</button></div>';
  var ns = [].slice.call(st.querySelectorAll('.cup-n')), bars = [].slice.call(st.querySelectorAll('.cup-bar i'));
  var D = 2000, GAP = 160, DOWN = 380, t0 = -1, run = false, armed = true, cur = [0, 0, 0], from = null;
  function ease(k) { return (1 - Math.pow(2, -10 * k)) / (1 - Math.pow(2, -10)); } /* expo out, lands exactly on 1 */
  function set(kf) {
    S.forEach(function (s, i) {
      var k = cur[i] = kf(i);
      ns[i].textContent = fmt[i].format(k >= 1 ? s[0] : s[0] * k);
      bars[i].style.setProperty('--k', (s[0] / s[4] * k).toFixed(4));
    });
  }
  /* replay first winds the numbers back down quickly, then counts up again */
  function play() {
    if (RM) { run = false; set(function () { return 1; }); var g = $('.cup-g', st); if (g && g.animate) g.animate({ opacity: [.35, 1] }, { duration: 300, easing: 'ease-out' }); return; } // reduced motion: a short fade, no count
    from = cur.some(function (k) { return k > 0; }) ? cur.slice() : null; t0 = -1; run = true;
  }
  x.loop(function (t) {
    if (!run) return;
    if (t0 < 0) t0 = t;
    var el = t - t0;
    if (from) {
      var d = clamp(el / DOWN, 0, 1), e = d * d * (3 - 2 * d);
      set(function (i) { return from[i] * (1 - e); });
      if (d >= 1) { from = null; t0 = t; }
      return;
    }
    set(function (i) { return ease(clamp((el - i * GAP) / D, 0, 1)); });
    if (el >= D + GAP * 2) run = false;
  });
  x.on($('.cup-btn', st), 'click', function () { armed = false; play(); });
  if ('IntersectionObserver' in window) {
    /* play when most of the tile is on screen; reset once it has fully left, so it plays again next time */
    var io = new IntersectionObserver(function (es) {
      var r = es[es.length - 1].intersectionRatio;
      if (r >= .6 && armed) { armed = false; play(); }
      else if (r === 0 && !armed) { armed = true; run = false; set(function () { return 0; }); }
    }, { threshold: [0, .6] });
    io.observe(st); x.offs.push(function () { io.disconnect(); });
  } else play();
};
CODE['count-up-number'] = [
  '/* a hidden copy of the final value holds the width, so nothing around it moves */',
  '.box { display: grid; font-variant-numeric: tabular-nums; }',
  '.box > span { grid-area: 1 / 1; justify-self: start; }',
  '.ghost { visibility: hidden; } /* contains "12,480" */',
  '',
  'const fmt = new Intl.NumberFormat("en-US", { maximumFractionDigits: 0 });',
  'const ease = k => (1 - 2 ** (-10 * k)) / (1 - 2 ** -10); // expo out, ends exactly at 1',
  'function countUp(el, to, ms = 2000) {',
  '  const t0 = performance.now();',
  '  (function frame(now) {',
  '    const k = Math.min(1, (now - t0) / ms);',
  '    el.textContent = fmt.format(k < 1 ? to * ease(k) : to);',
  '    if (k < 1) requestAnimationFrame(frame);',
  '  })(t0);',
  '}',
  'new IntersectionObserver(([e]) => {',
  '  if (e.intersectionRatio >= 0.6) countUp(num, 12480);',
  '}, { threshold: 0.6 }).observe(num);'
].join('\n');

demos['typewriter'] = function (st, x) {
  var W = ['feel fast.', 'yours.', 'unforgettable.', 'simple.'], C = ['var(--lime)', 'var(--pink)', 'var(--cyan)', 'var(--yellow)'];
  var longest = W.reduce(function (a, b) { return b.length > a.length ? b : a; });
  st.innerHTML = '<div class="twr" tabindex="0" role="button" aria-label="Make it ' + W.join(' ').replace(/\.(?=\s)/g, ',') + ' Press to skip to the next word.">' +
    '<i class="twr-glow"></i><div class="twr-t" aria-hidden="true"><span class="twr-pre">Make it</span><span class="twr-slot"><span class="twr-gh">' + longest + '</span>' +
    '<span class="twr-live"><span class="twr-txt"></span><i class="twr-c"></i></span></span></div></div>';
  var root = $('.twr', st), txt = $('.twr-txt', st), wi = 0, cur = '', q = [], next = 0, busy = false;
  var ROWS = ['qwertyuiop', 'asdfghjkl', 'zxcvbnm'];
  function near(ch) {
    for (var r = 0; r < 3; r++) { var j = ROWS[r].indexOf(ch); if (j >= 0) return ROWS[r][j + (j > 0 && (j === ROWS[r].length - 1 || Math.random() < .5) ? -1 : 1)]; }
    return null;
  }
  function color(i) { root.style.setProperty('--twc', C[i]); }
  /* one word = a list of steps: [kind, value, ms to wait after] */
  function cycle() {
    var w = W[wi], ops = [['c', wi, 0]], typo = w.length > 6 && Math.random() < .3 ? 2 + Math.floor(Math.random() * (w.length - 4)) : -1;
    for (var i = 0; i < w.length; i++) {
      var wrong = i === typo ? near(w[i]) : null;
      if (wrong) { ops.push(['a', wrong, 120 + Math.random() * 60]); ops.push(['w', 0, 260]); ops.push(['d', 0, 110]); }
      ops.push(['a', w[i], 55 + Math.random() * 75 + (w[i] === ' ' ? 90 : 0)]);
    }
    ops.push(['w', 0, 1900]);
    for (var n = 0; n < w.length; n++) ops.push(['d', 0, Math.max(26, 70 - n * 7)]);
    ops.push(['w', 0, 420]);
    wi = (wi + 1) % W.length;
    return ops;
  }
  function setBusy(b) { if (b !== busy) { busy = b; root.classList.toggle('busy', b); } }
  function skip() {
    if (RM) { swap(); return; }
    q = []; for (var n = 0; n < cur.length; n++) q.push(['d', 0, 18]);
    q.push(['w', 0, 160]); next = 0;
  }
  /* reduced motion: whole words cross-fade, no typing and no blink */
  var swapT = 0, swapping = false;
  function swap() { if (swapping) return; swapping = true; root.classList.add('swap'); swapT = performance.now(); }
  if (RM) { color(0); txt.textContent = W[0]; wi = 1; } else q = [['w', 0, 500]];
  x.loop(function (t) {
    if (RM) {
      if (!swapping && !swapT) swapT = t;
      if (!swapping && t - swapT > 2600) swap();
      if (swapping && t - swapT > 380) { color(wi); txt.textContent = W[wi]; wi = (wi + 1) % W.length; root.classList.remove('swap'); swapping = false; swapT = t; }
      return;
    }
    if (t > next + 250) next = t; /* coming back on screen: resume, do not burst */
    if (t < next) return;
    if (!q.length) q = cycle();
    var op = q.shift();
    if (op[0] === 'a') cur += op[1];
    else if (op[0] === 'd') cur = cur.slice(0, -1);
    else if (op[0] === 'c') color(op[1]);
    if (op[0] !== 'c') setBusy(op[0] !== 'w' || op[2] < 300);
    txt.textContent = cur;
    next = t + op[2];
  });
  x.on(root, 'click', skip);
  x.on(root, 'keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); skip(); } });
};
CODE['typewriter'] = [
  '.caret { display: inline-block; width: .075em; height: .82em;',
  '  background: currentColor; animation: blink 1.06s ease-in-out infinite; }',
  '.busy .caret { animation: none; } /* solid while typing, blinks at rest */',
  '@keyframes blink { 0%, 40% { opacity: 1; } 55%, 90% { opacity: 0; } }',
  '',
  'const words = ["feel fast.", "yours.", "unforgettable.", "simple."];',
  'const wait = ms => new Promise(r => setTimeout(r, ms));',
  'async function run() {',
  '  for (let i = 0; ; i = (i + 1) % words.length) {',
  '    box.classList.add("busy");',
  '    for (const ch of words[i]) {             // uneven gaps feel human',
  '      out.textContent += ch;',
  '      await wait(55 + Math.random() * 75 + (ch === " " ? 90 : 0));',
  '    }',
  '    box.classList.remove("busy"); await wait(1900);',
  '    box.classList.add("busy");',
  '    while (out.textContent) {                // delete faster than you type',
  '      out.textContent = out.textContent.slice(0, -1); await wait(34);',
  '    }',
  '    box.classList.remove("busy"); await wait(420);',
  '  }',
  '}',
  'run();'
].join('\n');

/* ===== restore 2 ===== */
demos['custom-cursor'] = function (st, x) {
  st.innerHTML = '<div class="ccur"><div class="ccur-row"><a class="ccur-art" href="#" draggable="false" data-cc="view" aria-label="Open the project"></a><div class="ccur-col"><a class="ccur-link" href="#" draggable="false" data-cc="link">Read more</a><button class="ccur-btn" data-cc="link">Subscribe</button></div></div><div class="ccur-ring"><span>View</span></div><div class="ccur-dot"></div></div>';
  var cc = $('.ccur', st), ring = $('.ccur-ring', st), dot = $('.ccur-dot', st), tg = [].slice.call(st.querySelectorAll('[data-cc]'));
  var SIZE = { '': 34, link: 58, view: 80 }, tx = 0, ty = 0, rx = null, ry = 0, s = 34, mode = '', hot = null;
  var real = false, inside = false, pressed = false, kb = null, last = 0, cx = 0, cy = 0, hideT = 0;
  function setHot(t) {
    if (t === hot) return;
    if (hot) hot.classList.remove('hot');
    hot = t; if (t) t.classList.add('hot');
    mode = t ? t.getAttribute('data-cc') : '';
    ring.className = 'ccur-ring' + (mode ? ' ' + mode : ''); dot.classList.toggle('hide', !!mode);
  }
  function show(on, px, py) {
    if (on && !cc.classList.contains('on')) { rx = px; ry = py; }   // appear where the pointer is, never slide in from an old spot
    cc.classList.toggle('on', on);
  }
  function gone() { clearTimeout(hideT); inside = pressed = false; setHot(null); show(false); }
  x.pointer(cc, {
    enter: function (px, py, e) {
      clearTimeout(hideT);
      if (!real) { rx = px; ry = py; }   // take over from the idle ghost without a slide
      real = inside = true; kb = null; cc.classList.remove('kbf'); cx = e.clientX; cy = e.clientY; tx = px; ty = py; show(true, px, py);
    },
    move: function (px, py, e) {
      real = inside = true; cx = e.clientX; cy = e.clientY; tx = px; ty = py; show(true, px, py);
      var t = e.pointerType === 'touch' ? document.elementFromPoint(e.clientX, e.clientY) : e.target; // a finger keeps the first target (implicit capture)
      setHot(t && t.closest ? t.closest('[data-cc]') : null);
    },
    leave: function (e) {
      if (e.pointerType !== 'touch') return gone();
      pressed = false; clearTimeout(hideT); hideT = setTimeout(gone, 650);   // touch: the ring stays a moment at the tap, then fades
    }
  });
  x.on(cc, 'pointerdown', function (e) { pressed = true; if (e.pointerType === 'touch') { clearTimeout(hideT); setHot(e.target.closest('[data-cc]')); } });
  x.on(cc, 'pointerup', function () { pressed = false; });
  x.on(cc, 'pointercancel', gone);
  x.offs.push(function () { clearTimeout(hideT); });
  x.on(cc, 'click', function (e) { if (e.target.closest('a')) e.preventDefault(); });
  // keyboard: the ring moves to the focused link or button
  x.on(cc, 'focusin', function (e) {
    var t = e.target.closest('[data-cc]'), vis = true;
    try { vis = t.matches(':focus-visible'); } catch (err) {}
    if (!t || inside || !vis) return;
    real = true; kb = t; track(); show(true, tx, ty); setHot(t); cc.classList.add('kbf');
  });
  x.on(cc, 'focusout', function (e) { if (e.relatedTarget && cc.contains(e.relatedTarget)) return; kb = null; cc.classList.remove('kbf'); if (!inside) { setHot(null); show(false); } });
  function track() { var a = cc.getBoundingClientRect(), b = kb.getBoundingClientRect(); tx = b.left - a.left + b.width / 2; ty = b.top - a.top + b.height / 2; }
  x.loop(function (t) {
    var dt = clamp((t - last) / 1000, 0, .05); last = t;
    var W = cc.clientWidth, H = cc.clientHeight;
    if (rx === null) { rx = tx = W / 2; ry = ty = H / 2; }
    if (!real && !RM) {   // idle demo until the first real pointer or focus
      tx = W / 2 + Math.cos(t / 1900) * W * .36; ty = H / 2 + Math.sin(t / 1250) * H * .3;
      cc.classList.add('on');
      var a = cc.getBoundingClientRect(), hit = null;
      tg.forEach(function (g) { var b = g.getBoundingClientRect(); if (tx > b.left - a.left && tx < b.right - a.left && ty > b.top - a.top && ty < b.bottom - a.top) hit = g; });
      setHot(hit);
    }
    if (kb && !inside) track();   // stay on the focused item if the layout changes
    else if (inside) { var q = cc.getBoundingClientRect(); tx = cx - q.left; ty = cy - q.top; }   // stay under the pointer while the page scrolls
    var k = RM ? 1 : 1 - Math.pow(.82, dt * 60), ks = RM ? 1 : 1 - Math.pow(.8, dt * 60);
    rx += (tx - rx) * k; ry += (ty - ry) * k;
    s += (SIZE[mode] * (pressed ? .82 : 1) - s) * ks;
    ring.style.width = ring.style.height = s.toFixed(2) + 'px';
    ring.style.transform = 'translate(' + (rx - s / 2).toFixed(2) + 'px,' + (ry - s / 2).toFixed(2) + 'px)';
    dot.style.translate = tx.toFixed(2) + 'px ' + ty.toFixed(2) + 'px'; // the translate property, so the hide scale shrinks the dot in place
  });
};
CODE['custom-cursor'] = '/* HTML: <div class="area"> ...links... <div class="ring"></div><div class="dot"></div></div> */\n.area, .area * { cursor: none; } /* hide the system cursor only here */\n.dot, .ring { position: absolute; left: 0; top: 0; border-radius: 50%; pointer-events: none; }\n.dot { width: 6px; height: 6px; margin: -3px; background: #c8ff2e; }\n.ring { border: 1.5px solid #f3f1ec99; transition: background-color .35s, border-color .35s; }\n.ring.link { border-color: #c8ff2e; background-color: #c8ff2e1a; }\n\n// JS: the dot sits on the pointer, the ring eases after it and grows over links\nlet tx = 0, ty = 0, x = 0, y = 0, size = 34, target = 34;\narea.addEventListener("pointermove", e => {\n  const r = area.getBoundingClientRect();\n  tx = e.clientX - r.left; ty = e.clientY - r.top;\n  const onLink = !!e.target.closest("a, button");\n  target = onLink ? 58 : 34; ring.classList.toggle("link", onLink);\n  dot.style.transform = "translate(" + tx + "px," + ty + "px)";\n});\n(function frame() {\n  x += (tx - x) * 0.18; y += (ty - y) * 0.18; size += (target - size) * 0.2;\n  ring.style.width = ring.style.height = size + "px";\n  ring.style.transform = "translate(" + (x - size / 2) + "px," + (y - size / 2) + "px)";\n  requestAnimationFrame(frame);\n})();';

demos['shine-sweep'] = function (st, x) {
  st.innerHTML = '<div class="shsw"><div class="shsw-card" tabindex="0" role="img" aria-label="Pro card"><span class="shsw-chip"></span><b>Pro</b><i class="shsw-band"></i></div><button class="shsw-btn">Upgrade<i class="shsw-band"></i></button></div>';
  var hosts = [].slice.call(st.querySelectorAll('.shsw-card, .shsw-btn')), busy = [false, false], again = [false, false], used = false, n = 0;
  function sweep(i) {
    var band = $('.shsw-band', hosts[i]);
    if (busy[i] || !band.animate) return;   // once per hover: a running sweep is never restarted
    busy[i] = true;
    var still = 'translateX(70%) skewX(-20deg)';
    var a = RM ? band.animate([{ transform: still, opacity: 0 }, { transform: still, opacity: 1, offset: .4 }, { transform: still, opacity: 0 }], { duration: 600, easing: 'ease-out' }) // reduced motion: the band fades in place
      : band.animate([{ transform: 'translateX(-140%) skewX(-20deg)' }, { transform: 'translateX(280%) skewX(-20deg)' }], { duration: 850, easing: 'cubic-bezier(.4, .1, .4, .9)' });
    a.onfinish = a.oncancel = function () { busy[i] = false; if (again[i] && hosts[i].matches(':hover')) sweep(i); again[i] = false; };
  }
  hosts.forEach(function (h, i) {
    x.on(h, 'pointerenter', function () { used = true; again[i] = busy[i]; sweep(i); });
    x.on(h, 'focus', function () { var vis = true; try { vis = h.matches(':focus-visible'); } catch (err) {} if (vis) { used = true; sweep(i); } });
  });
  x.timer(function () { if (!used && !RM && x.vis) sweep(n++ % 2); }, 2200);   // idle demo until the first hover (not in reduced motion)
};
CODE['shine-sweep'] = '.btn { position: relative; overflow: hidden; isolation: isolate; }\n.band { position: absolute; top: -10%; bottom: -10%; left: 0; width: 42%; pointer-events: none;\n  background: linear-gradient(90deg, #fff0, #ffffffb3, #fff0);\n  transform: translateX(-140%) skewX(-20deg); }\n\n// JS: one full sweep per hover; it finishes even if the pointer leaves early\nlet running = false;\nfunction sweep() {\n  if (running || matchMedia("(prefers-reduced-motion: reduce)").matches) return;\n  running = true;\n  band.animate([\n    { transform: "translateX(-140%) skewX(-20deg)" },\n    { transform: "translateX(280%) skewX(-20deg)" }\n  ], { duration: 850, easing: "cubic-bezier(.4, .1, .4, .9)" }).onfinish = () => running = false;\n}\nbtn.addEventListener("pointerenter", sweep);\nbtn.addEventListener("focus", () => btn.matches(":focus-visible") && sweep());';

demos['card-flip'] = function (st, x) {
  st.innerHTML = '<div class="cflip"><div class="cflip-w"><div class="cflip-sh"></div><div class="cflip-card"><div class="cflip-face cflip-front"><i class="cflip-emb"></i><em>Front</em></div><div class="cflip-face cflip-back"><b>Hello</b><em>Back</em></div></div><button class="cflip-hit" aria-label="Flip the card" aria-pressed="false"></button></div></div>';
  var card = $('.cflip-card', st), hit = $('.cflip-hit', st), sh = $('.cflip-sh', st), A = { p: 0, v: 0, t: 0 }, used = false, last = 0;
  function set(f) { A.t = f ? 180 : 0; hit.setAttribute('aria-pressed', f); }
  // hover lives on a still button above the card, so the turning card never loses the pointer mid-flip
  var hov = false, pin = false; // the back shows while hovered or pinned by a click
  function upd() { set(hov || pin); }
  x.on(hit, 'pointerenter', function (e) { if (e.pointerType === 'mouse') { hov = true; used = true; upd(); } });
  x.on(hit, 'pointerleave', function (e) { if (e.pointerType === 'mouse') { hov = false; upd(); } });
  x.on(hit, 'click', function () { used = true; pin = hov ? !pin : A.t === 0; upd(); });   // click, tap, Enter and Space: hovered, it pins or releases the back; otherwise it flips what is shown
  x.timer(function () { if (!used && !RM && x.vis) set(A.t === 0); }, 2400);   // idle demo until the first touch (leaves hov and pin alone)
  x.loop(function (t) {
    var dt = clamp((t - last) / 1000, 0, .033); last = t;
    if (RM) { A.p = A.t; A.v = 0; }
    else { A.v += (-120 * (A.p - A.t) - 22 * A.v) * dt; A.p += A.v * dt; }   // critically damped: no overshoot past 0 or 180
    var r = A.p * Math.PI / 180, lift = Math.abs(Math.sin(r));
    card.style.transform = 'translateY(' + (-10 * lift).toFixed(2) + 'px) rotateY(' + A.p.toFixed(2) + 'deg) scale(' + (1 + .05 * lift).toFixed(4) + ')';
    card.style.setProperty('--gl', lift.toFixed(3));
    sh.style.transform = 'scale(' + Math.max(.1, Math.abs(Math.cos(r))).toFixed(3) + ',' + (1 + .15 * lift).toFixed(3) + ')';
    sh.style.opacity = (.55 - .3 * lift).toFixed(3);
  });
};
CODE['card-flip'] = '/* HTML: <div class="scene"><div class="card"><div class="face">Front</div><div class="face back">Back</div></div><button class="hit"></button></div> */\n.scene { position: relative; perspective: 900px; }\n.card { position: absolute; inset: 0; transform-style: preserve-3d;\n  transition: transform .8s cubic-bezier(.16, 1, .3, 1); }\n.face { position: absolute; inset: 0; -webkit-backface-visibility: hidden; backface-visibility: hidden; }\n.back { transform: rotateY(180deg); }\n.card.flipped { transform: rotateY(180deg); }\n.hit { position: absolute; inset: 0; background: none; border: 0; } /* still hover target */\n\n// JS: hover flips it with a mouse; click, tap, Enter and Space toggle it\nlet flipped = false;\nconst set = f => { flipped = f; card.classList.toggle("flipped", f); hit.setAttribute("aria-pressed", f); };\nhit.addEventListener("pointerenter", e => e.pointerType === "mouse" && set(true));\nhit.addEventListener("pointerleave", e => e.pointerType === "mouse" && set(false));\nhit.addEventListener("click", () => set(!flipped));';

/* ===== explore 1 ===== */
/* ---------- micro-interactions ---------- */
demos['hold-to-confirm-button'] = function (st, x) {
  var label = mkIcon('M4 7h16M10 11v6M14 11v6M6 7l1 12a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2l1-12M9 7V4h6v3') + '<span>Hold to delete</span>';
  st.innerHTML = '<div class="hc"><button type="button" class="hc-b"><span class="hc-fill"></span>' +
    '<span class="hc-face hc-base">' + label + '</span><span class="hc-face hc-ink" aria-hidden="true">' + label + '</span>' +
    '<span class="hc-face hc-ok" aria-hidden="true">' + mkIcon('M5 12.5l4.5 4.5L19 7') + '<span>Deleted</span></span></button>' +
    '<p class="hc-cap">Let go early to cancel</p><span class="hc-sr" role="status"></span></div>';
  var b = $('.hc-b', st), sr = $('.hc-sr', st), HOLD = 1000;
  var p = 0, shown = -1, holding = false, done = false, drain = false, last = 0, resetT = 0;
  function start() { holding = true; b.classList.add('is-hold'); }
  function end() { holding = false; b.classList.remove('is-hold'); }
  function finish() {
    done = true; end(); p = 1; b.classList.add('is-done'); sr.textContent = 'Deleted';
    if (!RM && b.animate) b.animate([{ transform: 'scale(1)' }, { transform: 'scale(1.06)' }, { transform: 'scale(1)' }], { duration: 420, easing: 'cubic-bezier(.34, 1.56, .64, 1)' });
    clearTimeout(resetT);
    resetT = setTimeout(function () { done = false; drain = true; b.classList.remove('is-done'); sr.textContent = ''; }, 1800); // the fill drains back on its own
  }
  x.offs.push(function () { clearTimeout(resetT); });
  x.loop(function (t) {
    var dt = clamp((t - last) / 1000, 0, .05); last = t;
    if (holding && !done && !drain) { p = Math.min(1, p + dt * 1000 / HOLD); if (p >= 1) finish(); }
    else if (!done && p > 0) p = Math.max(0, p - dt * (.8 + 3.2 * p)); // let go: drain fast, ease into empty
    if (p === 0) drain = false; // after "Deleted" the bar empties first, then a new press may fill it
    if (p !== shown) { shown = p; b.style.setProperty('--p', p.toFixed(4)); }
  });
  x.on(b, 'pointerdown', function (e) { if (e.button === 0) start(); });
  ['pointerup', 'pointerleave', 'pointercancel', 'blur'].forEach(function (ev) { x.on(b, ev, end); });
  x.on(b, 'keydown', function (e) { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); if (!e.repeat) start(); } });
  x.on(b, 'keyup', function (e) { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); end(); } });
  x.on(b, 'contextmenu', function (e) { e.preventDefault(); }); // long-press on touch must not open a menu
};
CODE['hold-to-confirm-button'] = [
  '.btn { position: relative; overflow: hidden; isolation: isolate; --p: 0; }',
  '.btn::before { content: ""; position: absolute; inset: 0; z-index: -1; background: #ff5468;',
  '  transform-origin: left; transform: scaleX(var(--p)); }',
  '',
  'let p = 0, holding = false, last = 0;',
  'const HOLD = 1000; // ms to confirm',
  'function frame(t) {',
  '  const dt = Math.min(50, t - last) / 1000; last = t;',
  '  p = holding ? Math.min(1, p + dt * 1000 / HOLD) : Math.max(0, p - dt * 3); // let go: drain back',
  '  btn.style.setProperty("--p", p);',
  '  if (p === 1 && holding) { holding = false; onConfirm(); }',
  '  requestAnimationFrame(frame);',
  '}',
  'requestAnimationFrame(frame);',
  'btn.addEventListener("pointerdown", () => (holding = true));',
  '["pointerup", "pointerleave", "pointercancel"].forEach(ev =>',
  '  btn.addEventListener(ev, () => (holding = false)));',
  '// keyboard: same on keydown / keyup of Space and Enter (preventDefault)'
].join('\n');

var CF_COLS = ['#c8ff2e', '#ff4fa3', '#3de0ff', '#ffd23a', '#9a7bff', '#ff7a3d', '#4dffb0'];
demos['confetti-burst'] = function (st, x) {
  var h = '';
  [['Write the brief', true], ['Review the designs', false], ['Ship it', false]].forEach(function (t) {
    h += '<label class="cf-r"><input type="checkbox"' + (t[1] ? ' checked' : '') + '><span class="cf-b"><svg viewBox="0 0 20 20"><path d="M5 10.5l3.2 3.2L15 6.5"/></svg></span><span class="cf-t">' + t[0] + '</span></label>';
  });
  st.innerHTML = '<div class="cf"><div class="cf-p">' + h + '</div><div class="cf-fx" aria-hidden="true"></div></div>';
  var root = $('.cf', st), fx = $('.cf-fx', st);
  function burst(box) {
    var rr = root.getBoundingClientRect(), k = rr.width / (root.offsetWidth || 1), r = box.getBoundingClientRect();
    var ox = (r.left + r.width / 2 - rr.left) / k, oy = (r.top + r.height / 2 - rr.top) / k;
    var sc = clamp(root.offsetWidth / 320, .75, 1.4), N = fx.childElementCount > 90 ? 16 : 32;
    var ring = document.createElement('i'); ring.className = 'cf-ring';
    ring.style.cssText = 'left:' + (ox - 22) + 'px;top:' + (oy - 22) + 'px;width:44px;height:44px';
    fx.appendChild(ring);
    ring.animate([{ transform: 'scale(.4)', opacity: 1 }, { transform: 'scale(1.3)', opacity: 0 }], { duration: 420, easing: 'cubic-bezier(.2, .7, .3, 1)', fill: 'forwards' }).onfinish = function () { ring.remove(); };
    for (var i = 0; i < N; i++) {
      var p = document.createElement('i'), dot = i % 3 === 0, w = dot ? 7 : 6, ht = dot ? 7 : 12;
      p.style.cssText = 'left:' + (ox - w / 2) + 'px;top:' + (oy - ht / 2) + 'px;width:' + w + 'px;height:' + ht + 'px;border-radius:' + (dot ? '50%' : '1.5px') + ';background:' + CF_COLS[i % CF_COLS.length];
      fx.appendChild(p);
      var a = -Math.PI / 2 + .3 + (Math.random() - .5) * Math.PI * 1.6, v = (260 + Math.random() * 300) * sc;
      var vx = Math.cos(a) * v, vy = Math.sin(a) * v, K = 4.2, G = 950 * sc, T = .75 + Math.random() * .3;
      var r0 = Math.random() * 360, spin = (Math.random() - .5) * 900, flip = 360 + Math.random() * 540, fr = [];
      for (var j = 0; j <= 12; j++) {
        var f = j / 12, tt = T * f, ex = (1 - Math.exp(-K * tt)) / K; // air drag slows the spray, gravity pulls it down
        var px = vx * ex, py = vy * ex + (G / K) * (tt - ex);
        fr.push({ offset: f, opacity: f < .6 ? 1 : 1 - (f - .6) / .4,
          transform: 'translate(' + px.toFixed(1) + 'px,' + py.toFixed(1) + 'px) rotate(' + (r0 + spin * tt).toFixed(0) + 'deg) rotateX(' + (dot ? 0 : flip * tt).toFixed(0) + 'deg) scale(' + (f === 0 ? .3 : 1) + ')' });
      }
      p.animate(fr, { duration: T * 1000, easing: 'linear', fill: 'forwards' }).onfinish = (function (n) { return function () { n.remove(); }; })(p);
    }
  }
  [].slice.call(st.querySelectorAll('.cf-r input')).forEach(function (inp) {
    x.on(inp, 'change', function () {
      if (!inp.checked || !Element.prototype.animate) return;
      if (RM) { inp.nextSibling.animate({ opacity: [.4, 1] }, { duration: 300, easing: 'ease-out' }); return; } // reduced motion: a short fade, no burst
      inp.nextSibling.animate([{ scale: .6 }, { scale: 1 }], { duration: 480, easing: 'cubic-bezier(.34, 1.56, .64, 1)' });
      burst(inp.nextSibling);
    });
  });
};
CODE['confetti-burst'] = [
  'function burst(x, y, n = 28) { // x, y = centre of the clicked checkbox',
  '  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;',
  '  const colors = ["#c8ff2e", "#ff4fa3", "#3de0ff", "#ffd23a", "#9a7bff"];',
  '  for (let i = 0; i < n; i++) {',
  '    const p = document.createElement("i");',
  '    p.style.cssText = `position:fixed;left:${x}px;top:${y}px;width:5px;height:10px;',
  '      pointer-events:none;background:${colors[i % colors.length]}`;',
  '    document.body.append(p);',
  '    const a = -Math.PI / 2 + (Math.random() - .5) * 5, v = 120 + Math.random() * 90;',
  '    const dx = Math.cos(a) * v, dy = Math.sin(a) * v;',
  '    p.animate([',
  '      { transform: "translate(0,0) rotate(0)", opacity: 1 },',
  '      { transform: `translate(${dx}px,${dy}px) rotate(${Math.random() * 360}deg)`, opacity: 1, offset: .5 },',
  '      { transform: `translate(${dx * 1.2}px,${dy + 140}px) rotate(${Math.random() * 720}deg)`, opacity: 0 } // gravity',
  '    ], { duration: 700 + Math.random() * 250, easing: "cubic-bezier(.2, .6, .4, 1)" })',
  '      .onfinish = () => p.remove();',
  '  }',
  '}',
  'box.addEventListener("change", () => {',
  '  if (!box.checked) return;',
  '  const r = box.getBoundingClientRect();',
  '  burst(r.left + r.width / 2, r.top + r.height / 2);',
  '});'
].join('\n');

demos['attention-pulse'] = function (st, x) {
  st.innerHTML = '<div class="ap"><button type="button" class="ap-tg" aria-pressed="true">Pulse</button>' +
    '<div class="ap-w is-on"><span class="ap-h is-run" aria-hidden="true"><i></i><i></i></span>' +
    '<button type="button" class="ap-b"><span class="ap-l ap-go">Claim reward' + mkIcon('M5 12h13M13 6l6 6-6 6') + '</span>' +
    '<span class="ap-l ap-ok" aria-hidden="true">' + mkIcon('M5 12.5l4.5 4.5L19 7') + 'Claimed</span></button></div><span class="ap-sr" role="status"></span></div>';
  var w = $('.ap-w', st), halo = $('.ap-h', st), b = $('.ap-b', st), tg = $('.ap-tg', st), sr = $('.ap-sr', st), on = true, offT = 0, doneT = 0;
  var hover = false, userOff = false;
  function stop(user) {
    if (user === true) { userOff = true; tg.setAttribute('aria-pressed', 'false'); }
    if (!on) return; on = false;
    w.classList.remove('is-on');
    clearTimeout(offT); offT = setTimeout(function () { halo.classList.remove('is-run'); }, 650); // after the fade, park the rings
  }
  function play() {
    if (on) return; on = true; clearTimeout(offT);
    halo.classList.remove('is-run'); void halo.offsetWidth; halo.classList.add('is-run'); // restart from the button edge
    w.classList.add('is-on'); tg.setAttribute('aria-pressed', 'true');
  }
  function idle() { if (!userOff && !hover && !b.classList.contains('is-done') && !b.matches(':focus-visible')) play(); } // nobody is on the button: ask again
  x.offs.push(function () { clearTimeout(offT); clearTimeout(doneT); });
  x.on(b, 'pointerenter', function (e) { if (e.pointerType === 'mouse') { hover = true; stop(); } });
  x.on(b, 'pointerleave', function () { hover = false; idle(); });
  x.on(b, 'pointerdown', function () { stop(); });
  x.on(b, 'focus', function () { stop(); });
  x.on(b, 'blur', idle);
  x.on(b, 'click', function () {
    stop(); b.classList.add('is-done'); sr.textContent = 'Reward claimed';
    clearTimeout(doneT); doneT = setTimeout(function () { b.classList.remove('is-done'); sr.textContent = ''; idle(); }, 1600);
  });
  x.on(tg, 'click', function () { if (userOff) { userOff = false; tg.setAttribute('aria-pressed', 'true'); play(); } else stop(true); });
};
CODE['attention-pulse'] = [
  '/* <button class="cta pulse">Claim reward</button> */',
  '.cta { position: relative; isolation: isolate; border-radius: 999px; background: #c8ff2e; }',
  '.cta::before, .cta::after { content: ""; position: absolute; inset: 0; z-index: -1;',
  '  border-radius: inherit; pointer-events: none; opacity: 0; transition: opacity .6s;',
  '  animation: ring 1.6s cubic-bezier(.2, .6, .35, 1) infinite both; }',
  '.cta::after { animation-delay: .8s; }',
  '.cta.pulse::before, .cta.pulse::after { opacity: 1; } /* the class only fades the rings in and out */',
  '@keyframes ring {',
  '  from { box-shadow: 0 0 0 0 rgb(200 255 46 / .5); }',
  '  to   { box-shadow: 0 0 0 18px rgb(200 255 46 / 0); }',
  '}',
  '@media (prefers-reduced-motion: reduce) { .cta::before, .cta::after { animation: none; } }',
  '',
  '// stop once the user is on the button: the rings fade out, they do not snap',
  '["pointerenter", "focus", "pointerdown"].forEach(ev =>',
  '  cta.addEventListener(ev, () => cta.classList.remove("pulse")));',
  '// optional: add the class again on pointerleave until the action is done'
].join('\n');

demos['error-shake'] = function (st, x) {
  st.innerHTML = '<div class="es"><form class="es-p" novalidate><span class="es-lab" aria-hidden="true">Newsletter</span>' +
    '<div class="es-row"><span class="es-f"><input type="email" value="max@" aria-label="Email" autocomplete="off" spellcheck="false" enterkeyhint="send"></span>' +
    '<button type="submit" class="es-b"><span class="es-bl es-go">Join</span><span class="es-bl es-ok" aria-hidden="true">' + mkIcon('M5 12.5l4.5 4.5L19 7') + 'Joined</span></button></div>' +
    '<p class="es-msg" aria-live="polite"></p></form></div>';
  var form = $('.es-p', st), f = $('.es-f', st), inp = $('input', st), b = $('.es-b', st), msg = $('.es-msg', st);
  function say(text, good) { msg.textContent = text; msg.classList.toggle('is-good', !!good); msg.classList.add('is-on'); }
  x.on(form, 'submit', function (e) {
    e.preventDefault();
    var v = inp.value.trim();
    if (/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) {
      f.classList.remove('is-bad'); f.classList.add('is-good'); inp.removeAttribute('aria-invalid');
      b.classList.add('is-done'); say('You are on the list', true); return;
    }
    f.classList.remove('is-good'); b.classList.remove('is-done');
    f.classList.add('is-bad'); inp.setAttribute('aria-invalid', 'true');
    say(v ? 'That email looks incomplete' : 'Enter your email first');
    if (!RM) { f.classList.remove('is-shake'); void f.offsetWidth; f.classList.add('is-shake'); } // restart, so every wrong submit shakes
  });
  x.on(f, 'animationend', function () { f.classList.remove('is-shake'); });
  x.on(inp, 'input', function () { // typing clears the error; the message fades out, its line stays reserved
    if (!f.classList.contains('is-bad') && !f.classList.contains('is-good')) return;
    f.classList.remove('is-bad', 'is-good'); b.classList.remove('is-done'); inp.removeAttribute('aria-invalid'); msg.classList.remove('is-on');
  });
};
CODE['error-shake'] = [
  '.field.shake { animation: shake .4s cubic-bezier(.36, .07, .19, .97); }',
  '@keyframes shake {',
  '  20% { transform: translateX(-6px); } 40% { transform: translateX(6px); }',
  '  60% { transform: translateX(-4px); } 80% { transform: translateX(4px); }',
  '}',
  '.field:has([aria-invalid="true"]) { border-color: #ff5468; }',
  '@media (prefers-reduced-motion: reduce) { .field.shake { animation: none; } }',
  '',
  'form.addEventListener("submit", e => {',
  '  e.preventDefault();',
  '  if (input.checkValidity() && input.value) return send();',
  '  input.setAttribute("aria-invalid", "true");',
  '  field.classList.remove("shake");',
  '  void field.offsetWidth;          // restart the animation on every wrong submit',
  '  field.classList.add("shake");',
  '});',
  'field.addEventListener("animationend", () => field.classList.remove("shake"));'
].join('\n');

/* ===== explore 2 ===== */
/* ---------- micro-interactions, explore batch 2 ---------- */
function mic2OnView(x, node, fn) { // run fn once, the first time the stage is really on screen
  if (!('IntersectionObserver' in window)) { fn(); return; }
  var io = new IntersectionObserver(function (e) { if (e[0].isIntersecting) { io.disconnect(); fn(); } }, { threshold: .6 });
  io.observe(node); x.offs.push(function () { io.disconnect(); });
}

demos['stateful-button'] = function (st, x) {
  st.innerHTML = '<div class="stb"><button class="stb-b" data-s="idle" aria-label="Send">' +
    '<span class="stb-l stb-l0">Send' + mkIcon('M4 12h15M13 6l6 6-6 6') + '</span>' +
    '<span class="stb-l stb-l1"><svg class="stb-spin" viewBox="0 0 24 24" aria-hidden="true"><circle class="stb-tr" cx="12" cy="12" r="9"/><circle class="stb-ar" cx="12" cy="12" r="9" pathLength="100"/></svg></span>' +
    '<span class="stb-l stb-l2"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 12.5l3.8 3.8 7.2-8" pathLength="1"/></svg></span>' +
    '</button><i class="stb-p"></i><span class="stb-sr" role="status"></span></div>';
  var b = $('.stb-b', st), sr = $('.stb-sr', st), tm = [];
  // the width morph is pure CSS on [data-s]; JS only moves the state along and ignores clicks while busy
  function set(s, label) { b.dataset.s = s; b.setAttribute('aria-label', label); b.setAttribute('aria-busy', s === 'busy'); sr.textContent = s === 'idle' ? '' : label; }
  x.on(b, 'click', function () {
    if (b.dataset.s !== 'idle') return;
    set('busy', 'Sending');
    tm.push(setTimeout(function () {
      set('done', 'Sent');
      tm.push(setTimeout(function () { set('idle', 'Send'); }, 2000));
    }, 1500));
  });
  x.offs.push(function () { tm.forEach(clearTimeout); });
};
CODE['stateful-button'] = [
  '<button class="btn" data-s="idle"><span class="l0">Send</span><span class="l1">(spinner)</span><span class="l2">(check)</span></button>',
  '',
  '.btn { width: 148px; height: 52px; border-radius: 999px; overflow: hidden; position: relative;',
  '  transition: width .55s cubic-bezier(.16, 1, .3, 1), background-color .35s; }',
  '.btn[data-s="busy"] { width: 52px; background: #24222e; }  /* shrinks to a circle */',
  '.btn[data-s="done"] { width: 52px; background: #4dffb0; }',
  '.btn > span { position: absolute; inset: 0; display: grid; place-items: center;',
  '  opacity: 0; transform: scale(.7); transition: opacity .16s, transform .3s; }',
  '.btn[data-s="idle"] .l0, .btn[data-s="busy"] .l1, .btn[data-s="done"] .l2 {',
  '  opacity: 1; transform: none; transition-delay: .2s; } /* new label waits for the shape */',
  '',
  '// JS: idle -> busy -> done -> idle, clicks ignored while busy',
  'btn.addEventListener("click", () => {',
  '  if (btn.dataset.s !== "idle") return;',
  '  btn.dataset.s = "busy";',
  '  setTimeout(() => {',
  '    btn.dataset.s = "done";',
  '    setTimeout(() => (btn.dataset.s = "idle"), 2000);',
  '  }, 1500); // in a real app: await the request',
  '});'
].join('\n');

demos['animated-checkmark'] = function (st, x) {
  st.innerHTML = '<div class="achk"><button class="achk-b" aria-label="Replay the check"><span class="achk-f"></span>' +
    '<svg class="achk-s" viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="28" pathLength="1" transform="rotate(-90 32 32)"/><path d="M20.5 33l8 8 15-16" pathLength="1"/></svg></button>' +
    '<button class="achk-r">' + mkIcon('M4.5 12a7.5 7.5 0 1 0 2.4-5.5M4.5 4v4h4') + 'Replay</button><span class="achk-sr" role="status"></span></div>';
  var b = $('.achk-b', st), sv = $('.achk-s', st), c = $('circle', sv), t = $('path', sv), sr = $('.achk-sr', st), H = 1.05, tm = [];
  function cur(n) { var v = parseFloat(getComputedStyle(n).strokeDashoffset); return isNaN(v) ? H : v; }
  // animate the dash offset from wherever it is now, so a replay mid-draw never snaps
  function go(n, to, dur, delay, ease) {
    var from = cur(n);
    if (n._a) { n._a.cancel(); n._a = null; }
    n.style.strokeDashoffset = String(to);
    if (RM || !n.animate || Math.abs(from - to) < .001) return;
    n._a = n.animate([{ strokeDashoffset: String(from) }, { strokeDashoffset: String(to) }], { duration: dur, delay: delay, easing: ease, fill: 'backwards' });
  }
  function later(fn, ms) { tm.push(setTimeout(fn, ms)); }
  function rays() {
    if (RM || !b.animate) return;
    for (var i = 0; i < 8; i++) {
      var r = document.createElement('i'), a = i * 45 + 22.5;
      r.className = 'achk-ray' + (i % 2 ? ' l' : ''); b.appendChild(r);
      r.animate([
        { transform: 'rotate(' + a + 'deg) translateY(-50px) scaleY(.2)', opacity: 1 },
        { transform: 'rotate(' + a + 'deg) translateY(-59px) scaleY(1)', opacity: 1, offset: .45 },
        { transform: 'rotate(' + a + 'deg) translateY(-66px) scaleY(.2)', opacity: 0 }
      ], { duration: 520, easing: 'cubic-bezier(.2, .7, .3, 1)' }).onfinish = (function (n) { return function () { n.remove(); }; })(r);
    }
  }
  function draw() {
    go(c, 0, 650, 0, 'cubic-bezier(.65, 0, .35, 1)');            // circle first, from 12 o'clock
    go(t, 0, 380, 520, 'cubic-bezier(.3, .6, .2, 1)');            // then the tick
    later(function () {
      b.classList.add('on'); sr.textContent = 'Done';
      if (!RM && sv.animate) sv.animate([{ transform: 'scale(1)' }, { transform: 'scale(1.08)', offset: .4 }, { transform: 'scale(1)' }], { duration: 420, easing: 'ease-out' });
      rays();
    }, RM ? 0 : 860);
  }
  function play() {
    tm.forEach(clearTimeout); tm = [];
    var shown = cur(c) < 1 || cur(t) < 1;
    b.classList.remove('on'); sr.textContent = '';
    if (!shown) { draw(); return; }
    var tick = cur(t) < 1;                                        // no tick yet: the circle leaves at once
    go(t, H, 200, 0, 'ease-in'); go(c, H, 320, tick ? 110 : 0, tick ? 'cubic-bezier(.5, 0, .75, 0)' : 'ease-in');   // undraw in reverse order
    later(draw, RM ? 180 : tick ? 470 : 340);
  }
  x.on(b, 'click', play);
  x.on($('.achk-r', st), 'click', play);
  mic2OnView(x, b, play);
  x.offs.push(function () { tm.forEach(clearTimeout); });
};
CODE['animated-checkmark'] = [
  '<svg viewBox="0 0 64 64" class="check">',
  '  <circle cx="32" cy="32" r="28" pathLength="1" transform="rotate(-90 32 32)"/>',
  '  <path d="M20.5 33l8 8 15-16" pathLength="1"/>',
  '</svg>',
  '',
  '.check circle, .check path { fill: none; stroke: #4dffb0; stroke-width: 4; stroke-linecap: round;',
  '  stroke-dasharray: 1 2; stroke-dashoffset: 1.05; } /* pathLength=1: 1 = the whole line */',
  '.check.play circle { animation: draw .65s cubic-bezier(.65, 0, .35, 1) forwards; }',
  '.check.play path { animation: draw .38s .52s cubic-bezier(.3, .6, .2, 1) forwards; }',
  '.check.play { animation: pop .42s .86s ease-out; }',
  '@keyframes draw { to { stroke-dashoffset: 0; } }',
  '@keyframes pop { 40% { transform: scale(1.08); } }',
  '',
  '// replay: remove the class, force a reflow, add it again',
  'check.classList.remove("play"); void check.getBoundingClientRect(); check.classList.add("play");'
].join('\n');

demos['circular-progress-ring'] = function (st, x) {
  var seg = '';
  [0, 40, 75, 100].forEach(function (v) { seg += '<button aria-pressed="false" data-v="' + v + '">' + v + '%</button>'; });
  st.innerHTML = '<div class="cpr"><div class="cpr-w" role="progressbar" aria-label="Progress" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0">' +
    '<svg class="cpr-s" viewBox="0 0 120 120" aria-hidden="true"><circle class="cpr-t" cx="60" cy="60" r="50"/><circle class="cpr-a" cx="60" cy="60" r="50" pathLength="100" transform="rotate(-90 60 60)"/></svg>' +
    '<span class="cpr-n num" aria-hidden="true"><b>0</b><i>%</i></span>' +
    '<svg class="cpr-k" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 12.5l4 4 8-9" pathLength="1"/></svg></div>' +
    '<div class="seg cpr-seg">' + seg + '</div></div>';
  var root = $('.cpr', st), w = $('.cpr-w', st), arc = $('.cpr-a', st), num = $('.cpr-n b', st), btns = [].slice.call(st.querySelectorAll('.cpr-seg button'));
  var v = 0, from = 0, to = 0, t0 = 0, D = 700, run = false, shown = 0;
  function paint() { // the arc and the number come from the same value, so they never drift apart
    arc.style.strokeDasharray = v.toFixed(2) + ' 100';
    arc.style.opacity = clamp(v / 1.5, 0, 1).toFixed(2);   // no round-cap dot at 0
    var r = Math.round(v); if (r !== shown) { shown = r; num.textContent = r; }
  }
  function set(n) {
    btns.forEach(function (b) { b.setAttribute('aria-pressed', +b.dataset.v === n); });
    w.setAttribute('aria-valuenow', n);
    if (n < 100) root.classList.remove('full');
    from = v; to = n; t0 = performance.now(); D = 380 + Math.abs(to - from) * 5.5; run = true;
    if (RM) { v = to; run = false; paint(); root.classList.toggle('full', n === 100); }
  }
  x.loop(function (t) {
    if (!run) return;
    var k = clamp((t - t0) / D, 0, 1), e = 1 - Math.pow(1 - k, 3);
    v = from + (to - from) * e; paint();
    if (k >= 1) { run = false; if (to === 100) root.classList.add('full'); }
  });
  btns.forEach(function (b) { x.on(b, 'click', function () { set(+b.dataset.v); }); });
  btns[2].setAttribute('aria-pressed', 'true');
  mic2OnView(x, w, function () { set(75); });
};
CODE['circular-progress-ring'] = [
  '<div class="ring" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0">',
  '  <svg viewBox="0 0 120 120">',
  '    <circle class="track" cx="60" cy="60" r="50"/>',
  '    <circle class="arc" cx="60" cy="60" r="50" pathLength="100" transform="rotate(-90 60 60)"/>',
  '  </svg>',
  '  <span class="num">0%</span>',
  '</div>',
  '',
  '.track, .arc { fill: none; stroke-width: 9; }',
  '.track { stroke: #24222e; }',
  '.arc { stroke: #c8ff2e; stroke-linecap: round; } /* starts at 12 o\'clock, fills clockwise */',
  '',
  '// JS: tween one value and paint both the arc and the number from it',
  'let v = 0, run = 0;',
  'function setProgress(to, ms = 700) {',
  '  const from = v, t0 = performance.now(), id = ++run; // a newer call cancels this one',
  '  ring.setAttribute("aria-valuenow", to);',
  '  (function frame(t) {',
  '    if (id !== run) return;',
  '    const k = Math.min(1, (t - t0) / ms), e = 1 - (1 - k) ** 3; // ease-out',
  '    v = from + (to - from) * e;',
  '    arc.style.strokeDasharray = v + " 100";',
  '    num.textContent = Math.round(v) + "%";',
  '    if (k < 1) requestAnimationFrame(frame);',
  '  })(t0);',
  '}'
].join('\n');

demos['like-heart-burst'] = function (st, x) {
  st.innerHTML = '<div class="lhb"><button class="lhb-b" aria-pressed="false" aria-label="Like"><span class="lhb-h">' +
    '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20s-7-4.5-7-10a4 4 0 0 1 7-2 4 4 0 0 1 7 2c0 5.5-7 10-7 10z"/></svg></span>' +
    '<span class="lhb-c num" aria-hidden="true"><b>128</b></span></button></div>';
  var b = $('.lhb-b', st), h = $('.lhb-h', st), svg = $('svg', h), cw = $('.lhb-c', st), n = 128, touched = false, hov = false, live = [];
  var COLS = ['#ff4fa3', '#ffd23a', '#3de0ff', '#9a7bff', '#4dffb0', '#ff7a3d'], OUT = 'cubic-bezier(.2, .7, .3, 1)';
  function scaleTo(kf, o) { // start from the current scale, so a fast re-tap never jumps
    if (RM || !svg.animate) return;
    var now = getComputedStyle(svg).transform;
    kf[0] = { transform: now && now !== 'none' ? now : 'scale(1)' };
    if (svg._a) svg._a.cancel();
    svg._a = svg.animate(kf, o);
  }
  function burst() { // fresh nodes per burst, removed when done, so a re-tap never cuts one short
    if (RM || !h.animate) return;
    var fx = document.createElement('span'), ring = document.createElement('i'), last;
    fx.className = 'lhb-fx'; ring.className = 'lhb-ring'; fx.appendChild(ring); h.insertBefore(fx, svg); live.push(fx);
    ring.animate([{ transform: 'scale(.15)', borderWidth: '26px', borderColor: '#ff4fa3' }, { transform: 'scale(.8)', borderWidth: '14px', borderColor: '#d45cff', offset: .45 }, { transform: 'scale(1)', borderWidth: '0px', borderColor: '#9a7bff' }], { duration: 480, easing: 'cubic-bezier(.33, .5, .5, 1)', fill: 'forwards' });
    for (var i = 0; i < 6; i++) for (var j = 0; j < 2; j++) {
      var d = document.createElement('i'), a = i * 60 + (j ? 18 : 0), r0 = j ? 32 : 37, r1 = j ? 38 : 45;
      d.className = 'lhb-dot' + (j ? ' sm' : ''); d.style.background = COLS[(i + j * 3) % 6]; fx.appendChild(d);
      last = d.animate([
        { transform: 'rotate(' + a + 'deg) translateY(-16px) scale(0)' },
        { transform: 'rotate(' + a + 'deg) translateY(-' + r0 + 'px) scale(1)', offset: .35 },
        { transform: 'rotate(' + a + 'deg) translateY(-' + r1 + 'px) scale(0)' }
      ], { duration: 720, delay: 200, easing: OUT, fill: 'both' });
    }
    last.onfinish = function () { fx.remove(); live = live.filter(function (f) { return f !== fx; }); };
  }
  function hush() { // an unlike fades a burst that is still flying, so it never outlives the like
    live.forEach(function (fx) { fx.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 160, easing: 'ease-out', fill: 'forwards' }).onfinish = function () { fx.remove(); }; });
    live = [];
  }
  function roll(up) { // the count slides up on like, down on unlike
    var old = cw.lastElementChild, nb = document.createElement('b');
    nb.textContent = n; cw.appendChild(nb);
    if (RM || !nb.animate) { old.remove(); return; }
    old.animate([{ transform: 'translateY(0)', opacity: 1 }, { transform: 'translateY(' + (up ? -90 : 90) + '%)', opacity: 0 }], { duration: 340, easing: 'cubic-bezier(.16, 1, .3, 1)', fill: 'forwards' }).onfinish = function () { old.remove(); };
    nb.animate([{ transform: 'translateY(' + (up ? 90 : -90) + '%)', opacity: 0 }, { transform: 'translateY(0)', opacity: 1 }], { duration: 420, easing: 'cubic-bezier(.16, 1, .3, 1)' });
  }
  x.on(b, 'click', function () {
    touched = true;
    var on = b.getAttribute('aria-pressed') !== 'true';
    b.setAttribute('aria-pressed', on);
    n += on ? 1 : -1; roll(on);
    if (on) {
      scaleTo([null, { transform: 'scale(.55)', offset: .14 }, { transform: 'scale(1.35)', offset: .45 }, { transform: 'scale(.9)', offset: .72 }, { transform: 'scale(1)' }], { duration: 680, easing: 'ease-in-out' });
      burst();
    } else {
      hush();
      scaleTo([null, { transform: 'scale(.78)', offset: .4 }, { transform: 'scale(1)' }], { duration: 340, easing: 'ease-out' });
    }
  });
  x.on(b, 'pointerenter', function () { hov = true; });
  x.on(b, 'pointerleave', function () { hov = false; });
  x.timer(function () { // idle: a soft double beat says "tap me" until the first tap
    if (touched || hov || !x.vis || document.activeElement === b) return;
    scaleTo([null, { transform: 'scale(1.24)', offset: .16 }, { transform: 'scale(1)', offset: .34 }, { transform: 'scale(1.14)', offset: .5 }, { transform: 'scale(1)' }], { duration: 900, easing: 'ease-in-out' });
  }, 3200);
};
CODE['like-heart-burst'] = [
  '<button class="like" aria-pressed="false" aria-label="Like"><span class="heart"><svg>...</svg></span> <span class="count">128</span></button>',
  '',
  '.like[aria-pressed="true"] svg { fill: #ff3d6e; stroke: #ff3d6e; transition: fill .25s; }',
  '.heart { position: relative; }',
  '.dot { position: absolute; left: 50%; top: 50%; width: 7px; height: 7px; margin: -3.5px; border-radius: 50%; background: #ff4fa3; }',
  '',
  '// JS: springy scale, then six dots fly out on a ring and shrink away',
  'btn.addEventListener("click", () => {',
  '  const on = btn.getAttribute("aria-pressed") !== "true";',
  '  btn.setAttribute("aria-pressed", on);',
  '  count.textContent = +count.textContent + (on ? 1 : -1);',
  '  if (!on) return; // unlike: no burst',
  '  svg.animate([{ transform: "scale(1)" }, { transform: "scale(1.35)", offset: .45 },',
  '    { transform: "scale(.9)", offset: .72 }, { transform: "scale(1)" }], 650);',
  '  for (let i = 0; i < 6; i++) {',
  '    const d = Object.assign(document.createElement("i"), { className: "dot" });',
  '    heart.append(d);',
  '    const r = "rotate(" + i * 60 + "deg) ";',
  '    d.animate([{ transform: r + "translateY(-16px) scale(0)" },',
  '      { transform: r + "translateY(-34px) scale(1)", offset: .35 },',
  '      { transform: r + "translateY(-42px) scale(0)" }],',
  '      { duration: 700, delay: 140, easing: "cubic-bezier(.2, .7, .3, 1)", fill: "both" }).onfinish = () => d.remove();',
  '  }',
  '});'
].join('\n');

/* ===== explore 3 ===== */
/* ---------- micro: copy, morphing icon, press feedback, text roll ---------- */
var CPF_COPY = '<svg class="cpf-cp" viewBox="0 0 24 24"><path d="M9 9h10v10H9zM5 15V5h10"/></svg>', CPF_OK = '<svg class="cpf-ck" viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7"/></svg>';
demos['copy-to-clipboard-feedback'] = function (st, x) {
  var sw = '';
  [['#C8FF2E', '#c8ff2e'], ['#FF4FA3', '#ff4fa3'], ['#3DE0FF', '#3de0ff']].forEach(function (c) {
    sw += '<div class="cpf-sw"><button class="cpf-sb" style="--c:' + c[1] + '" data-v="' + c[0] + '" aria-label="Copy ' + c[0] + '"><span class="cpf-ic">' + CPF_COPY + CPF_OK + '</span><span class="cpf-tip" aria-hidden="true">Copied</span></button><span>' + c[0] + '</span></div>';
  });
  st.innerHTML = '<div class="cpf"><div class="cpf-sws">' + sw + '</div>' +
    '<div class="cpf-box"><span class="cpf-code"><b aria-hidden="true">$</b>npm install motion</span>' +
    '<button class="cpf-btn" data-v="npm install motion" aria-label="Copy command"><span class="cpf-ic">' + CPF_COPY + CPF_OK + '</span><span class="cpf-lb" aria-hidden="true"><span>Copy</span><span>Copied</span></span></button></div>' +
    '<span class="cpf-sr" role="status" aria-live="polite"></span></div>';
  var live = $('.cpf-sr', st), tms = [];
  [].forEach.call(st.querySelectorAll('.cpf-sb, .cpf-btn'), function (b, i) {
    x.on(b, 'click', function () {
      var v = b.getAttribute('data-v');
      try { if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(v).catch(function () {}); } catch (e) {}
      if (b.classList.contains('is-ok')) { // a repeat click: pop the tick again and restart the timer
        var ck = $('.cpf-ck', b);
        if (!RM && ck.animate) ck.animate([{ transform: 'scale(.6)' }, { transform: 'scale(1)' }], { duration: 380, easing: 'cubic-bezier(.34, 1.56, .64, 1)' });
      }
      b.classList.add('is-ok');
      live.textContent = ''; setTimeout(function () { live.textContent = 'Copied ' + v; }, 30); // clear first, so a repeat is read again
      clearTimeout(tms[i]); tms[i] = setTimeout(function () { b.classList.remove('is-ok'); }, 1500);
    });
  });
  x.offs.push(function () { tms.forEach(clearTimeout); });
};
CODE['copy-to-clipboard-feedback'] = [
  '<button class="copy"><span class="icon"><svg class="i-copy">..</svg><svg class="i-check">..</svg></span>',
  '  <span class="label"><span>Copy</span><span>Copied</span></span></button>',
  '<span class="sr-only" role="status" aria-live="polite"></span>',
  '',
  '.i-check, .copy.ok .i-copy { opacity: 0; transform: scale(.4); }',
  '.copy.ok .i-check { opacity: 1; transform: none; }',
  '.icon svg { transition: opacity .2s, transform .4s cubic-bezier(.34, 1.56, .64, 1); }',
  '/* both labels share one grid cell, so the button never changes width */',
  '.label { display: grid; overflow: hidden; } .label span { grid-area: 1 / 1; }',
  '',
  'let timer;',
  'btn.addEventListener("click", async () => {',
  '  await navigator.clipboard.writeText(text);',
  '  btn.classList.add("ok");',
  '  status.textContent = "Copied";',
  '  clearTimeout(timer);                       // repeat clicks restart the clock',
  '  timer = setTimeout(() => btn.classList.remove("ok"), 1500);',
  '});'
].join('\n');

demos['morphing-icon'] = function (st, x) {
  var D = [
    ['mic-pl', '<span></span><span></span>', 'add', 'close', 'Add', 'Close', 'aria-expanded'],
    ['mic-pp', '<i></i><i></i>', 'play', 'pause', 'Play', 'Pause', null],
    ['mic-cv', '<span></span><span></span>', 'expand', 'collapse', 'Expand', 'Collapse', 'aria-expanded']
  ], h = '';
  D.forEach(function (d, i) {
    var inner = d[0] === 'mic-cv' ? '<span class="mic-x"><span class="mic-cv">' + d[1] + '</span></span>' : '<span class="mic-x ' + d[0] + '">' + d[1] + '</span>';
    h += '<div class="mic-col"><button class="mic-b' + (i === 1 ? ' mic-play' : '') + '" aria-label="' + d[4] + '"' + (d[6] ? ' ' + d[6] + '="false"' : '') + '>' + inner + '</button>' +
      '<span class="mic-cap" aria-hidden="true"><b>' + d[2] + '</b> / <b>' + d[3] + '</b></span></div>';
  });
  st.innerHTML = '<div class="mic">' + h + '</div>';
  [].forEach.call(st.querySelectorAll('.mic-col'), function (col, i) {
    var b = $('.mic-b', col), d = D[i];
    x.on(b, 'click', function () {
      var on = col.classList.toggle('mic-on');
      b.setAttribute('aria-label', on ? d[5] : d[4]);
      if (d[6]) b.setAttribute(d[6], on);
    });
  });
};
CODE['morphing-icon'] = [
  '/* plus to close: one shape, two bars; turning it 135 degrees lands it as an X */',
  '.plus { position: relative; width: 20px; height: 20px; transition: rotate .45s cubic-bezier(.34, 1.4, .64, 1); }',
  '.plus span { position: absolute; top: 50%; width: 100%; height: 2px; margin-top: -1px; background: currentColor; }',
  '.plus span:nth-child(2) { rotate: 90deg; }',
  '.open .plus { rotate: 135deg; } /* the overshoot in the curve sells the turn */',
  '',
  '/* play to pause: two halves of the triangle, same point count, reshape into bars */',
  '.half { position: absolute; inset: 0; background: currentColor; transition: clip-path .4s; }',
  '.half.a { clip-path: polygon(18% 4%, 60% 30.8%, 60% 69.2%, 18% 96%); } /* the halves overlap, so no seam */',
  '.half.b { clip-path: polygon(54% 27%, 90% 50%, 90% 50%, 54% 73%); }',
  '.playing .half.a { clip-path: polygon(20% 8%, 42% 8%, 42% 92%, 20% 92%); }',
  '.playing .half.b { clip-path: polygon(58% 8%, 80% 8%, 80% 92%, 58% 92%); }'
].join('\n');

demos['press-feedback'] = function (st, x) {
  st.innerHTML = '<div class="prf">' +
    '<div class="prf-col"><button class="prf-b prf-f">Press</button><span class="prf-cap">flat</span></div>' +
    '<div class="prf-col"><button class="prf-b prf-3">Press</button><span class="prf-cap">3D</span></div>' +
    '<div class="prf-col"><button class="prf-b prf-s">Press</button><span class="prf-cap">scale</span></div></div>';
  var tms = [];
  [].forEach.call(st.querySelectorAll('.prf-b'), function (b, i) {
    var t0 = 0, down = false;
    function press() { down = true; t0 = performance.now(); clearTimeout(tms[i]); b.classList.add('is-down'); }
    function lift() { // a quick tap still reaches the bottom before it springs back
      if (!down) return; down = false;
      clearTimeout(tms[i]); tms[i] = setTimeout(function () { b.classList.remove('is-down'); }, Math.max(0, 110 - (performance.now() - t0)));
    }
    x.on(b, 'pointerdown', function (e) { if (e.button === 0) press(); });
    ['pointerup', 'pointerleave', 'pointercancel', 'blur'].forEach(function (ev) { x.on(b, ev, lift); });
    x.on(b, 'keydown', function (e) { if ((e.key === 'Enter' || e.key === ' ') && !e.repeat) { if (e.key === ' ') e.preventDefault(); press(); } });
    x.on(b, 'keyup', function (e) { if (e.key === 'Enter' || e.key === ' ') lift(); });
  });
  x.offs.push(function () { tms.forEach(clearTimeout); });
};
CODE['press-feedback'] = [
  '/* 3D: the face sinks onto its own edge */',
  '.btn-3d { box-shadow: 0 5px 0 #7a9c12; transform: translateY(0);',
  '  transition: transform .45s cubic-bezier(.3, 1.6, .6, 1), box-shadow .45s cubic-bezier(.3, 1.6, .6, 1); }',
  '.btn-3d:active { transform: translateY(5px); box-shadow: 0 0 0 #7a9c12;',
  '  transition-duration: .07s; }                  /* fast down, springy up */',
  '',
  '/* scale: squish, then overshoot a little on release */',
  '.btn-scale { transition: transform .55s cubic-bezier(.34, 1.9, .5, 1); }',
  '.btn-scale:active { transform: scale(.9); transition: transform .1s ease-out; }',
  '',
  '/* flat: darker and one pixel lower */',
  '.btn-flat:active { background: #1a1922; transform: translateY(1px);',
  '  box-shadow: inset 0 2px 8px #0008; }'
].join('\n');

demos['text-roll'] = function (st, x) {
  function roll(txt) {
    var h = '';
    for (var i = 0; i < txt.length; i++) h += '<span class="trl-c" style="--i:' + i + '" data-c="' + esc(txt[i]) + '">' + esc(txt[i]) + '</span>';
    return '<span class="trl-w" aria-hidden="true">' + h + '</span>';
  }
  st.innerHTML = '<div class="trl"><a href="#" class="trl-a trl-big" aria-label="Let\'s talk">' + roll('Let\'s talk') + '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h13M13 6l6 6-6 6"/></svg></a>' +
    '<nav class="trl-nav" aria-label="Demo"><a href="#" class="trl-a" aria-label="Work">' + roll('Work') + '</a><a href="#" class="trl-a" aria-label="About">' + roll('About') + '</a><a href="#" class="trl-a" aria-label="Contact">' + roll('Contact') + '</a></nav></div>';
  var root = $('.trl', st), big = $('.trl-big', st), hover = false, hold = 0, tms = [];
  function flash(a, ms) { a.classList.add('is-on'); clearTimeout(a._t); a._t = setTimeout(function () { a.classList.remove('is-on'); }, ms); if (tms.indexOf(a) < 0) tms.push(a); }
  [].forEach.call(st.querySelectorAll('.trl-a'), function (a) {
    x.on(a, 'click', function (e) { e.preventDefault(); });
    x.on(a, 'pointerdown', function (e) { hold = Date.now() + 4000; if (e.pointerType !== 'mouse') flash(a, 900); }); // touch has no hover: roll on tap
  });
  x.on(root, 'pointerenter', function (e) { if (e.pointerType === 'mouse') { hover = true; big.classList.remove('is-on'); } });
  x.on(root, 'pointerleave', function () { hover = false; hold = Date.now() + 1500; });
  x.timer(function () { // idle: roll the main label now and then, so the tile reads at a glance
    if (RM || hover || !x.vis || Date.now() < hold || root.contains(document.activeElement)) return;
    flash(big, 1100);
  }, 3400);
  x.offs.push(function () { tms.forEach(function (a) { clearTimeout(a._t); }); });
};
CODE['text-roll'] = [
  '<a href="/contact" class="roll" aria-label="Contact">',
  '  <span class="letters" aria-hidden="true">',
  '    <span style="--i:0" data-c="C">C</span><span style="--i:1" data-c="o">o</span>...',
  '  </span></a>',
  '',
  '.letters { display: inline-flex; overflow: hidden; line-height: 1.2; }',
  '.letters span { position: relative; display: inline-block; white-space: pre;',
  '  transition: transform .55s cubic-bezier(.16, 1, .3, 1) calc(var(--i) * 24ms); }',
  '.letters span::after { content: attr(data-c); position: absolute; left: 0; top: 100%; }',
  '.roll:hover .letters span,',
  '.roll:focus-visible .letters span { transform: translateY(-100%); } /* the copy rolls in */'
].join('\n');

/* ===== explore 4 ===== */
/* ---------- micro, explore 4 ---------- */
function mx4Later(x, fn, ms) { var id = setTimeout(fn, ms); x.offs.push(function () { clearTimeout(id); }); return id; }
var MX4_CHK = 'M5 12.5l4.5 4.5L19 7.5';

demos['swipe-to-confirm'] = function (st, x) {
  var ck = '<svg class="stc-ck" viewBox="0 0 24 24"><path d="' + MX4_CHK + '"/></svg>';
  st.innerHTML = '<div class="stc"><div class="stc-sum"><span>Total</span><b class="num">249 kr</b></div>' +
    '<div class="stc-t"><i class="stc-f"></i><span class="stc-l"><span class="stc-a">Slide to pay</span><span class="stc-b">Paid</span></span>' +
    '<span class="stc-h" role="slider" tabindex="0" aria-label="Slide to pay" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0">' +
    '<svg class="stc-ar" viewBox="0 0 24 24"><path d="M5 12h13M13 6l6 6-6 6"/></svg>' + ck + '</span></div></div>';
  var root = $('.stc', st), t = $('.stc-t', st), h = $('.stc-h', st), p = 0, drag = null, done = false, back = 0, rst = 0;
  function max() { return Math.max(1, t.clientWidth - h.offsetWidth - 6); }
  function set(v) {
    var m = max(); p = clamp(v, 0, m);
    t.style.setProperty('--x', p.toFixed(1) + 'px'); t.style.setProperty('--k', (p / m).toFixed(3));
    h.setAttribute('aria-valuenow', Math.round(p / m * 100));
  }
  function used() { root.classList.add('used'); }
  function finish() {
    done = true; clearTimeout(back); set(max());
    h.setAttribute('aria-label', 'Paid'); h.setAttribute('aria-valuetext', 'Paid');
    root.classList.add('ok');
    clearTimeout(rst); rst = mx4Later(x, function () {   // reset so it can be tried again
      done = false; root.classList.remove('ok'); h.setAttribute('aria-label', 'Slide to pay'); h.removeAttribute('aria-valuetext'); set(0);
    }, 2400);
  }
  x.on(h, 'pointerdown', function (e) {
    if (done || (e.pointerType === 'mouse' && e.button !== 0)) return;
    var at = h.getBoundingClientRect().left - t.getBoundingClientRect().left - t.clientLeft - 3;   // real spot, mid nudge or mid spring-back
    root.classList.add('drag'); used(); clearTimeout(back); set(at);
    drag = { id: e.pointerId, sx: e.clientX - p };
    try { h.setPointerCapture(e.pointerId); } catch (err) {}
    e.preventDefault();
  });
  x.on(h, 'pointermove', function (e) { if (drag && e.pointerId === drag.id) set(e.clientX - drag.sx); });
  function release(e) {
    if (!drag || e.pointerId !== drag.id) return;
    drag = null; root.classList.remove('drag');
    if (p >= max() * .9) finish(); else set(0);   // springs back through the CSS transition
  }
  x.on(h, 'pointerup', release); x.on(h, 'pointercancel', release); x.on(h, 'lostpointercapture', release);
  x.on(h, 'keydown', function (e) {
    if (done) return;
    var m = max(), k = e.key, v = null;
    if (k === 'ArrowRight' || k === 'ArrowUp') v = p + m * .25;
    else if (k === 'ArrowLeft' || k === 'ArrowDown') v = p - m * .25;
    else if (k === 'Home') v = 0;
    else if (k === 'End') v = m;
    if (v === null) return;
    e.preventDefault(); used(); set(v);
    clearTimeout(back);
    if (p >= m * .9) finish();
    else if (p > 0) back = mx4Later(x, function () { if (!done) set(0); }, 1400);   // "let go" after a pause
  });
  x.on(h, 'blur', function () { if (!done && !drag) set(0); });
  if ('ResizeObserver' in window) {
    var ro = new ResizeObserver(function () { root.classList.add('drag'); set(done ? max() : 0); void t.offsetWidth; root.classList.remove('drag'); });
    ro.observe(t); x.offs.push(function () { ro.disconnect(); });
  }
};
CODE['swipe-to-confirm'] = '<div class="track"><i class="fill"></i><span class="label">Slide to pay</span>\n  <span class="handle" role="slider" tabindex="0" aria-valuemin="0" aria-valuemax="100"></span></div>\n\n.track { position: relative; height: 60px; border-radius: 999px; touch-action: pan-y; }\n.handle { position: absolute; left: 3px; top: 3px; width: 52px; height: 52px; border-radius: 50%;\n  transform: translateX(var(--x, 0px)); transition: transform .55s cubic-bezier(.16, 1, .3, 1); }\n.fill { position: absolute; left: 3px; top: 3px; bottom: 3px; border-radius: 999px;\n  width: calc(var(--x, 0px) + 52px); transition: width .55s cubic-bezier(.16, 1, .3, 1); }\n.track.drag .handle, .track.drag .fill { transition: none; } /* follow the finger 1:1 */\n\n// JS\nconst max = () => track.clientWidth - handle.offsetWidth - 6;\nlet x = 0, start = null;\nconst set = v => { x = Math.max(0, Math.min(max(), v)); track.style.setProperty("--x", x + "px"); };\nhandle.addEventListener("pointerdown", e => {\n  start = e.clientX - x; handle.setPointerCapture(e.pointerId); track.classList.add("drag");\n});\nhandle.addEventListener("pointermove", e => { if (start !== null) set(e.clientX - start); });\nhandle.addEventListener("pointerup", () => {\n  start = null; track.classList.remove("drag");\n  if (x >= max() * 0.9) { set(max()); confirm(); } else set(0); // springs back\n});\nhandle.addEventListener("keydown", e => {\n  if (e.key === "ArrowRight") set(x + max() / 4);\n  if (e.key === "ArrowLeft") set(x - max() / 4);\n  if (x >= max() * 0.9) { set(max()); confirm(); }\n});';

demos['ping-notification-dot'] = function (st, x) {
  var dot = '<i class="ping-d"><i class="ping-r"></i></i>';
  st.innerHTML = '<div class="ping"><button class="ping-b" aria-label="Notifications, new">' + mkIcon('M6 16v-5a6 6 0 0 1 12 0v5l1.5 2.5h-15zM10 20.5a2 2 0 0 0 4 0') + dot + '</button>' +
    '<button class="ping-live" aria-pressed="true" aria-label="Live">' + dot + '<span class="ping-lw" aria-hidden="true"><span>Live</span><span>Paused</span></span></button></div>';
  var bell = $('.ping-b', st), live = $('.ping-live', st), back = 0;
  x.on(bell, 'click', function () {
    if (bell.classList.contains('read')) return;
    bell.classList.add('read'); bell.setAttribute('aria-label', 'Notifications');
    clearTimeout(back); back = mx4Later(x, function () {   // a new one arrives a moment later
      bell.classList.remove('read'); bell.setAttribute('aria-label', 'Notifications, new');
      if (!RM && bell.animate) $('svg', bell).animate([{ transform: 'rotate(0)' }, { transform: 'rotate(14deg)' }, { transform: 'rotate(-10deg)' }, { transform: 'rotate(5deg)' }, { transform: 'rotate(0)' }], { duration: 600, easing: 'ease-out' });
    }, 2600);
  });
  x.on(live, 'click', function () {
    var on = live.getAttribute('aria-pressed') !== 'true';
    live.setAttribute('aria-pressed', on); live.setAttribute('aria-label', on ? 'Live' : 'Paused');
  });
};
CODE['ping-notification-dot'] = '<button class="icon-btn">...<i class="dot"></i></button>\n\n.icon-btn { position: relative; }\n.dot { position: absolute; top: 10px; right: 10px; width: 12px; height: 12px;\n  border-radius: 50%; background: #ff4fa3; }\n.dot::after { /* the ring */\n  content: ""; position: absolute; inset: 0; border-radius: inherit; background: inherit;\n  animation: ping 1.5s cubic-bezier(0, 0, .2, 1) infinite;\n}\n@keyframes ping {\n  0%        { transform: scale(1);   opacity: .75; }\n  80%, 100% { transform: scale(2.6); opacity: 0; }\n}\n.icon-btn.read .dot { transform: scale(0); transition: transform .3s; }\n@media (prefers-reduced-motion: reduce) { .dot::after { animation: none; } }';

demos['odometer-number'] = function (st, x) {
  var N = 5, val = 1297, cols = [], slots = [], ds = [], col = '', i, d;
  for (d = 0; d <= 10; d++) col += '<span>' + (d % 10) + '</span>';   // 0 to 9, then 0 again so 9 can roll on into 0
  var h = '';
  for (i = 0; i < N; i++) {
    if (i === N - 3) h += '<span class="odo-sep">,</span>';
    h += '<span class="odo-s"><span class="odo-c">' + col + '</span></span>';
    ds.push({ at: 0, to: 0, v: 0, t0: 0 });
  }
  st.innerHTML = '<div class="odo"><div class="odo-lab">FOLLOWERS</div><div class="odo-n num" role="status" aria-live="polite">' + h + '</div>' +
    '<div class="odo-ctl"><button class="odo-b" data-d="-1" aria-label="Minus one">' + mkIcon('M6 12h12') + '</button>' +
    '<button class="odo-b odo-up" data-d="1" aria-label="Plus one">' + mkIcon('M12 6v12M6 12h12') + '</button>' +
    '<button class="odo-b" data-d="r" aria-label="Shuffle">' + mkIcon('M4 7h3c5 0 5 10 10 10h3M17 4l3 3-3 3M4 17h3c1.6 0 2.7-1 3.6-2.4M13.4 9.4C14.3 8 15.4 7 17 7h3M17 14l3 3-3 3') + '</button></div></div>';
  slots = [].slice.call(st.querySelectorAll('.odo-s')); cols = slots.map(function (s) { return s.firstChild; });
  var sep = $('.odo-sep', st), out = $('.odo-n', st), last = 0;
  function mod(a) { return ((a % 10) + 10) % 10; }
  function paint(j) { cols[j].style.transform = 'translateY(' + (-mod(ds[j].at) * 100 / 11).toFixed(3) + '%)'; }
  // dir: 1 = the number went up, -1 = down, 0 = no animation
  function render(dir) {
    var s = String(val), pad = s.length, now = performance.now();
    while (s.length < N) s = '0' + s;
    for (var j = 0; j < N; j++) {
      var o = ds[j], step = mod(+s[j] - o.to);
      if (dir < 0 && step) step -= 10;           // counting down rolls the other way
      slots[j].classList.toggle('off', j < N - pad);
      if (!step) continue;
      if (o.at === o.to) o.t0 = now + (N - 1 - j) * 50;   // right digit leads, carries ripple left
      o.to += step;
      if (RM || !dir) { o.at = o.to = mod(o.to); o.v = 0; paint(j); }
    }
    sep.classList.toggle('off', val < 1000);
    out.setAttribute('aria-label', val.toLocaleString('en-US'));
  }
  render(0);
  x.loop(function (t) {
    var dt = Math.min(.034, (t - last) / 1000 || .016); last = t;
    var now = performance.now();
    for (var j = 0; j < N; j++) {
      var o = ds[j];
      if (o.at === o.to || now < o.t0) continue;
      o.v += ((o.to - o.at) * 150 - o.v * 24) * dt;   // critically damped spring: no overshoot
      o.at += o.v * dt;
      if (Math.abs(o.to - o.at) < .004 && Math.abs(o.v) < .05) { o.at = o.to = mod(o.to); o.v = 0; }
      paint(j);
    }
  });
  [].forEach.call(st.querySelectorAll('.odo-b'), function (b) {
    x.on(b, 'click', function () {
      var dd = b.dataset.d, old = val;
      if (dd === 'r') { var nv; do { nv = 40 + Math.floor(Math.random() * 99000); } while (Math.abs(nv - val) < 1000); val = nv; }
      else val = clamp(val + (+dd), 0, 99999);
      if (val !== old) render(val > old ? 1 : -1);
    });
  });
};
CODE['odometer-number'] = '<!-- one strip per digit: 0 to 9, then 0 again, in a box one digit tall -->\n<span class="digit">\n  <span class="col"><span>0</span><span>1</span>...<span>9</span><span>0</span></span>\n</span>\n\n.digit { display: inline-block; height: 1.1em; overflow: hidden; line-height: 1.1;\n  font-variant-numeric: tabular-nums; }\n.col { display: flex; flex-direction: column; }\n\n// JS: every digit keeps a running position, so 9 to 0 rolls one step on, not nine back\nconst mod = a => ((a % 10) + 10) % 10;\nconst pos = cols.map(() => ({ at: 0, to: 0, v: 0 }));\nfunction show(n, up) {\n  const s = String(n).padStart(cols.length, "0");\n  pos.forEach((p, i) => {\n    let step = mod(s[i] - p.to);\n    if (!up && step) step -= 10; // counting down rolls the other way\n    p.to += step;\n  });\n}\nlet last = performance.now();\nrequestAnimationFrame(function frame(t) {\n  const dt = Math.min(0.034, (t - last) / 1000); last = t;\n  pos.forEach((p, i) => {\n    p.v += ((p.to - p.at) * 150 - p.v * 24) * dt; // spring without overshoot\n    p.at += p.v * dt;\n    cols[i].style.transform = "translateY(" + -mod(p.at) * 100 / 11 + "%)";\n  });\n  requestAnimationFrame(frame);\n});';

demos['text-shimmer'] = function (st, x) {
  var rows = [['Thinking...', 'Thought for 4s', 'M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8zM19 16l.8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8z'],
    ['Syncing 3 files', 'Synced 3 files', 'M20 12a8 8 0 0 1-14.3 4.9M4 12a8 8 0 0 1 14.3-4.9M18.5 3v4.2h-4.2M5.5 21v-4.2h4.2']], h = '';
  rows.forEach(function (r) {
    h += '<button class="tshm-r" aria-pressed="false"><span class="tshm-i" aria-hidden="true">' + mkIcon(r[2]) + mkIcon(MX4_CHK) + '</span>' +
      '<span class="tshm-x"><span class="tshm-run">' + r[0] + '</span><span class="tshm-done" aria-hidden="true">' + r[1] + '</span></span></button>';
  });
  st.innerHTML = '<div class="tshm"><div class="tshm-p">' + h + '</div></div>';
  [].forEach.call(st.querySelectorAll('.tshm-r'), function (b) {
    var run = $('.tshm-run', b), dn = $('.tshm-done', b);
    x.on(b, 'click', function () {
      var on = b.getAttribute('aria-pressed') !== 'true';
      b.setAttribute('aria-pressed', on);
      run.setAttribute('aria-hidden', on); dn.setAttribute('aria-hidden', !on);
    });
  });
};
CODE['text-shimmer'] = '<span class="shimmer">Thinking...</span>\n\n.shimmer {\n  display: inline-block; /* the band is sized to the words */\n  color: transparent;\n  background: linear-gradient(90deg, #6e6b7c 40%, #fff 50%, #6e6b7c 60%) 0 0 / 250% 100%;\n  -webkit-background-clip: text; background-clip: text;\n  animation: shimmer 2s cubic-bezier(.4, 0, .6, 1) infinite;\n}\n@keyframes shimmer {\n  from { background-position: 100% 0; } /* band starts off the left edge */\n  to   { background-position: 0 0; }    /* and leaves off the right edge */\n}\n@media (prefers-reduced-motion: reduce) {\n  .shimmer { animation: none; background: none; color: #c7c4d2; }\n}';

/* ===== explore 5 ===== */
/* ---------- explore 5: scroll progress bar, theme toggle reveal, image comparison slider ---------- */
demos['scroll-progress-bar'] = function (st, x) {
  function para(ws) { return ws.map(function (w) { return '<i class="spb-p" style="width:' + w + '%"></i>'; }).join(''); }
  var art = '<i class="spb-k"></i><h4 class="spb-h">A long read</h4>' + para([100, 94, 98, 62]) + '<div class="spb-img"></div>' +
    para([97, 100, 91, 99, 48]) + '<i class="spb-sub"></i>' + para([100, 96, 88, 70]) + '<div class="spb-img" style="background:linear-gradient(135deg,#5a1d3e,#3a2486 55%,#173a4a)"></div>' +
    para([99, 92, 100, 95, 56]) + '<i class="spb-sub"></i>' + para([94, 100, 97, 40]) + '<p class="spb-end">The end</p>';
  st.innerHTML = '<div class="spb" aria-hidden="true"><div class="spb-s">' + art + '</div>' +
    '<div class="spb-t" aria-hidden="true"><i class="spb-f"></i></div><span class="spb-pc num" aria-hidden="true">0%</span></div>';
  var root = $('.spb', st), s = $('.spb-s', st), fill = $('.spb-f', st), pc = $('.spb-pc', st), shownP = -1, shownN = -1;
  // the bar is driven straight from scroll position: no transition, so it never lags or overshoots
  function sync() {
    var max = s.scrollHeight - s.clientHeight, p = max > 0 ? clamp(s.scrollTop / max, 0, 1) : 0;
    if (max > 0 && s.scrollTop >= max - 1) p = 1;
    if (Math.abs(p - shownP) > .0005) { shownP = p; fill.style.transform = 'translateX(' + ((p - 1) * 100).toFixed(2) + '%)'; }
    var n = Math.round(p * 100);
    if (n !== shownN) { shownN = n; pc.textContent = n + '%'; root.classList.toggle('done', n === 100); }
  }
  // the article scrolls by itself, forever (reduced motion: one still frame at 38%)
  var auto = autoScroll(s, { speed: 150, rest: 1200, hold: 1300, still: .38 });
  x.loop(function (t) { auto(t); sync(); });
};
CODE['scroll-progress-bar'] = [
  '<div class="progress"></div>',
  '',
  '.progress { position: fixed; top: 0; left: 0; right: 0; height: 3px; z-index: 10;',
  '  background: linear-gradient(90deg, #c8ff2e, #3de0ff);',
  '  transform-origin: 0 50%; transform: scaleX(0); }',
  '@keyframes grow { to { transform: scaleX(1); } }',
  '/* no JS: the page scroll drives the animation (the timeline comes after the shorthand) */',
  '@supports (animation-timeline: scroll()) {',
  '  .progress { animation: grow linear both; animation-timeline: scroll(root); }',
  '}',
  '',
  '// fallback for browsers without scroll timelines',
  'if (!CSS.supports("animation-timeline: scroll()")) {',
  '  const bar = document.querySelector(".progress");',
  '  addEventListener("scroll", () => {',
  '    const max = document.documentElement.scrollHeight - innerHeight;',
  '    bar.style.transform = "scaleX(" + (max > 0 ? scrollY / max : 0) + ")";',
  '  }, { passive: true });',
  '}'
].join('\n');

var TTR_SUN = '<svg class="ttr-sun" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4.2"/><path d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.3 5.3l1.6 1.6M17.1 17.1l1.6 1.6M5.3 18.7l1.6-1.6M17.1 6.9l1.6-1.6"/></svg>';
var TTR_MOON = '<svg class="ttr-moon" viewBox="0 0 24 24" aria-hidden="true"><path d="M20.5 14.6A8.6 8.6 0 0 1 9.4 3.5a8.6 8.6 0 1 0 11.1 11.1z"/></svg>';
function ttrApp() {
  return '<div class="ttr-top"><i class="ttr-av"></i><div class="ttr-nm"><i></i><i></i></div></div><div class="ttr-h">Today</div>' +
    '<div class="ttr-card"><div class="ttr-k"><b class="num">8.2k</b><span>steps</span></div><div class="ttr-ch">' +
    [38, 62, 46, 80, 55, 96, 70].map(function (p) { return '<i style="--h:' + p + '%"></i>'; }).join('') + '</div></div>' +
    '<div class="ttr-rw"><i></i><span></span><b></b></div><div class="ttr-rw"><i></i><span style="max-width:60px"></span><b></b></div>';
}
demos['theme-toggle-reveal'] = function (st, x) {
  st.innerHTML = '<div class="ttr fresh" data-t="dark"><div class="ttr-l ttr-base" data-t="dark">' + ttrApp() + '</div>' +
    '<div class="ttr-l ttr-new" data-t="light" aria-hidden="true" hidden>' + ttrApp() + '</div>' +
    '<button class="ttr-btn" type="button" aria-label="Switch to light theme">' + TTR_SUN + TTR_MOON + '</button></div>';
  var root = $('.ttr', st), base = $('.ttr-base', st), lay = $('.ttr-new', st), btn = $('.ttr-btn', st);
  var have = 'dark', want = 'dark', anim = null, ring = false, used = false;
  // the invite ring ends on a finished pulse (its keyframes end invisible), so it never pops off mid-pulse
  x.on(btn, 'animationstart', function (e) { if (e.animationName === 'ttr-ping') ring = true; });
  x.on(btn, 'animationiteration', function (e) { if (used && e.animationName === 'ttr-ping') root.classList.remove('fresh'); });
  lay.inert = true;
  x.offs.push(function () { if (anim) anim.cancel(); });
  function done() {
    // forward end: the new layer covers everything, so commit it underneath. Reversed end: nothing changed.
    if (lay.dataset.t === want) { have = want; base.dataset.t = have; }
    lay.hidden = true; if (anim) { anim.cancel(); anim = null; }
  }
  x.on(btn, 'click', function () {
    used = true; if (!ring) root.classList.remove('fresh');
    want = want === 'dark' ? 'light' : 'dark';
    root.dataset.t = want; btn.setAttribute('aria-label', 'Switch to ' + (want === 'dark' ? 'light' : 'dark') + ' theme');
    if (anim) { anim.reverse(); return; }               // clicked again mid-reveal: the circle shrinks back
    if (!lay.animate) { lay.dataset.t = want; done(); return; }
    var r = root.getBoundingClientRect(), b = btn.getBoundingClientRect(), k = r.width / (root.offsetWidth || 1);
    var cx = (b.left + b.width / 2 - r.left) / k, cy = (b.top + b.height / 2 - r.top) / k;
    var R = Math.hypot(Math.max(cx, root.offsetWidth - cx), Math.max(cy, root.offsetHeight - cy)) + 2;   // to the farthest corner
    lay.dataset.t = want; lay.hidden = false;
    var at = ' at ' + cx.toFixed(1) + 'px ' + cy.toFixed(1) + 'px)';
    anim = RM ? lay.animate({ opacity: [0, 1] }, { duration: 220, easing: 'linear', fill: 'both' })
      : lay.animate({ clipPath: ['circle(0px' + at, 'circle(' + R.toFixed(1) + 'px' + at] }, { duration: 680, easing: 'cubic-bezier(.45, 0, .2, 1)', fill: 'both' });
    anim.onfinish = done;
  });
};
CODE['theme-toggle-reveal'] = [
  'toggle.addEventListener("click", () => {',
  '  const r = toggle.getBoundingClientRect();',
  '  const x = r.left + r.width / 2, y = r.top + r.height / 2;',
  '  const R = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));',
  '  const flip = () => document.documentElement.classList.toggle("dark");',
  '  if (!document.startViewTransition || matchMedia("(prefers-reduced-motion: reduce)").matches) return flip();',
  '  document.startViewTransition(flip).ready.then(() => {',
  '    document.documentElement.animate(',
  '      { clipPath: ["circle(0px at " + x + "px " + y + "px)", "circle(" + R + "px at " + x + "px " + y + "px)"] },',
  '      { duration: 680, easing: "cubic-bezier(.45, 0, .2, 1)", pseudoElement: "::view-transition-new(root)" });',
  '  });',
  '});',
  '',
  '/* the new snapshot just covers the old one: no crossfade */',
  '::view-transition-old(root), ::view-transition-new(root) { animation: none; mix-blend-mode: normal; }',
  '',
  '/* icon swap: the leaving icon spins out, the arriving one spins in */',
  '.sun, .moon { transition: transform .55s cubic-bezier(.16, 1, .3, 1), opacity .3s; }',
  '.dark .moon, :root:not(.dark) .sun { opacity: 0; transform: rotate(-90deg) scale(.4); }'
].join('\n');

function icsScene() { return '<i class="ics-sun"></i><i class="ics-m1"></i><i class="ics-m2"></i><i class="ics-lk"></i>'; }
demos['image-comparison-slider'] = function (st, x) {
  st.innerHTML = '<div class="ics"><div class="ics-img ics-af">' + icsScene() + '</div><div class="ics-img ics-bf">' + icsScene() + '</div>' +
    '<span class="ics-tag l">Before</span><span class="ics-tag r">After</span>' +
    '<input class="ics-in" type="range" min="0" max="100" step="2" value="50" aria-label="Before and after split" aria-valuetext="50% before">' +
    '<div class="ics-h"><span class="ics-knob"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9.5 7l-5 5 5 5M14.5 7l5 5-5 5"/></svg></span></div></div>';
  var root = $('.ics', st), inp = $('.ics-in', st);
  var cur = 50, tgt = 50, drag = null, hover = false, touched = false, shown = '', idleT = 0, play = null, played = false, last = 0;
  function pct(e) { var r = root.getBoundingClientRect(); return clamp((e.clientX - r.left) / r.width * 100, 0, 100); }
  function sync(val) { var n = Math.round(val); inp.value = n; inp.setAttribute('aria-valuetext', n + '% before'); }
  function stopPlay() { touched = true; if (play) { play = null; tgt = cur; } }
  x.on(root, 'pointerdown', function (e) {
    if (e.button > 0) return;
    stopPlay();
    drag = { id: e.pointerId, x: e.clientX, touch: e.pointerType !== 'mouse', live: e.pointerType === 'mouse' };
    if (drag.live) { tgt = pct(e); sync(tgt); root.classList.add('drag'); root.setPointerCapture(e.pointerId); }
  });
  x.on(root, 'pointermove', function (e) {
    if (!drag || e.pointerId !== drag.id) return;
    if (!drag.live) {   // touch: wait for a sideways move, so a vertical swipe still scrolls the page
      if (Math.abs(e.clientX - drag.x) < 4) return;
      drag.live = true; root.classList.add('drag');
      try { root.setPointerCapture(e.pointerId); } catch (err) {}
    }
    tgt = pct(e); sync(tgt);
  });
  function end(e) {
    if (!drag || e.pointerId !== drag.id) return;
    if (!drag.live && e.type === 'pointerup') { tgt = pct(e); sync(tgt); }   // a tap jumps the handle there
    drag = null; root.classList.remove('drag');
  }
  x.on(root, 'pointerup', end); x.on(root, 'pointercancel', end);
  x.on(root, 'pointerenter', function (e) { if (e.pointerType === 'mouse') { hover = true; if (play) { play = null; tgt = cur; } } });
  x.on(root, 'pointerleave', function (e) { if (e.pointerType === 'mouse') hover = false; });
  x.on(inp, 'input', function () { stopPlay(); tgt = +inp.value; sync(tgt); });
  x.on(inp, 'focus', stopPlay);
  x.loop(function (t) {
    var dt = clamp(t - last, 0, 50); last = t;
    // idle intro: until the first touch, the handle sweeps once in a while to show it can move
    if (!touched && !RM && !hover && !drag) {
      if (!play) { idleT += dt; if (idleT > (played ? 5200 : 900)) { play = { t: t, c: cur }; idleT = 0; played = true; } }
      if (play) {
        var p = Math.min(1, (t - play.t) / 2800), k = p < .5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2;
        cur = tgt = clamp(play.c + (50 - play.c) * k + 24 * Math.sin(k * Math.PI * 2), 4, 96);   // starts where the handle is, ends in the middle
        if (p >= 1) { play = null; cur = tgt = 50; }
      }
    }
    var f = RM ? 1 : drag && drag.live ? .5 : .2;
    cur += (tgt - cur) * f; if (Math.abs(tgt - cur) < .02) cur = tgt;
    var key = cur.toFixed(2);
    if (key === shown) return; shown = key;
    root.style.setProperty('--ics-x', key + '%'); root.style.setProperty('--ics-k', key);
    root.style.setProperty('--ics-ol', clamp((cur - 10) / 14, 0, 1).toFixed(2));
    root.style.setProperty('--ics-or', clamp((90 - cur) / 14, 0, 1).toFixed(2));
  });
};
CODE['image-comparison-slider'] = [
  '<div class="compare">',
  '  <img src="after.jpg" alt="After">',
  '  <img class="before" src="before.jpg" alt="Before">',
  '  <input type="range" min="0" max="100" value="50" aria-label="Before and after split">',
  '  <i class="handle"></i>',
  '</div>',
  '',
  '.compare { position: relative; --x: 50%; }',
  '.compare img { display: block; width: 100%; }',
  '.before { position: absolute; inset: 0; clip-path: inset(0 calc(100% - var(--x)) 0 0); }',
  '.handle { position: absolute; top: 0; bottom: 0; left: var(--x); width: 2px; translate: -50%;',
  '  background: #fff; pointer-events: none; }',
  '/* the range input covers the image: drag, tap and arrow keys for free */',
  '.compare input { position: absolute; inset: 0; width: 100%; height: 100%; margin: 0;',
  '  opacity: 0; cursor: ew-resize; }',
  '',
  'const box = document.querySelector(".compare");',
  'box.querySelector("input").addEventListener("input", e =>',
  '  box.style.setProperty("--x", e.target.value + "%"));'
].join('\n');

/* ===== explore 6 ===== */
demos['animated-list'] = function (st, x) {
  var D = [['New follower', 'Ava Lind', 'var(--pink)', 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM5 20a7 7 0 0 1 14 0'],
    ['Order shipped', 'Arrives Friday', 'var(--lime)', 'M5 12l5 5L20 7'],
    ['New comment', 'Looks great!', 'var(--cyan)', 'M4 5h16v11H9l-5 4z'],
    ['File uploaded', 'brief.pdf', 'var(--violet)', 'M12 19V6M6 11l6-6 6 6'],
    ['Reminder', 'Standup at 10', 'var(--yellow)', 'M12 7v5l3 2M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z'],
    ['Starred', 'ui-lexicon', 'var(--orange)', 'M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.2L12 17l-5.4 3 1-6.2L3.2 9.5l6.1-.9z']];
  var IN = 'cubic-bezier(.16, 1, .3, 1)', OUT = 'cubic-bezier(.4, 0, .2, 1)';
  st.innerHTML = '<div class="al"><div class="al-bar"><button type="button" class="al-add">' + mkIcon('M12 5v14M5 12h14') + 'Add</button>' +
    '<button type="button" class="al-rm">' + mkIcon('M5 12h14') + 'Remove</button></div>' +
    '<div class="al-wrap"><ul class="al-box" aria-label="Notifications"></ul><div class="al-empty">All clear</div></div></div>';
  var root = $('.al', st), box = $('.al-box', st), addB = $('.al-add', st), rmB = $('.al-rm', st), n = 0, touched = false, hover = false, beat = 0;
  function live() { return [].filter.call(box.children, function (li) { return !li._gone; }); }
  function sync() { var k = live().length; rmB.setAttribute('aria-disabled', !k); root.classList.toggle('al-none', !k); }
  function mk() {
    var d = D[n++ % D.length];
    return el('<li class="al-i"><div class="al-in"><div class="al-r" style="--ac:' + d[2] + '"><i class="al-ic" aria-hidden="true">' + mkIcon(d[3]) + '</i>' +
      '<span class="al-t"><b>' + d[0] + '</b><small>' + d[1] + '</small></span><button type="button" class="al-x" aria-label="Remove ' + d[0] + '">' + mkIcon('M6 6l12 12M18 6L6 18') + '</button></div></div></li>');
  }
  // drop rows pushed fully below the box, so the list never grows without end
  function trim() { live().forEach(function (li) { if (li.offsetTop >= box.clientHeight + 8 && !li.contains(document.activeElement)) { li._gone = true; li.remove(); } }); }
  function add(instant) {
    var li = mk(), row = $('.al-r', li);
    box.insertBefore(li, box.firstChild); sync();
    if (!instant && !RM && li.animate) {
      var h = li.offsetHeight;
      // the li opens from 0 to its measured height, which pushes the others down; the row fades and drops in on top
      li.animate([{ height: '0px' }, { height: h + 'px' }], { duration: 520, easing: IN });
      row.animate([{ opacity: 0, transform: 'translateY(-8px) scale(.98)' }, { opacity: 1, transform: 'none' }], { duration: 420, delay: 60, easing: IN, fill: 'backwards' });
    }
    setTimeout(trim, instant || RM ? 0 : 560);
  }
  function remove(li) {
    if (!li || li._gone) return;
    var row = $('.al-r', li), h = li.getBoundingClientRect().height, cs = getComputedStyle(row), op = cs.opacity, tf = cs.transform;
    var had = li.contains(document.activeElement);
    li._gone = true; sync();
    if (had) { var nx = live()[0]; (nx ? $('.al-x', nx) : addB).focus(); }   // keep keyboard focus in the list
    li.inert = true;   // a leaving row takes no clicks and no focus; Remove uses aria-disabled, so it keeps focus when the list is empty
    if (RM || !li.animate) { li.remove(); return; }
    li.getAnimations().concat(row.getAnimations()).forEach(function (a) { a.cancel(); });   // start from where an unfinished enter is now
    row.animate([{ opacity: op, transform: tf }, { opacity: 0, transform: 'translateX(18px) scale(.98)' }], { duration: 220, easing: 'ease-in', fill: 'forwards' });
    li.animate([{ height: h + 'px' }, { height: '0px' }], { duration: 380, delay: 110, easing: OUT, fill: 'both' }).onfinish = function () { li.remove(); };
  }
  function touch() { if (!touched) { touched = true; root.classList.add('al-used'); } }
  x.on(addB, 'click', function () { touch(); add(); });
  x.on(rmB, 'click', function () { touch(); remove(live()[0]); });
  x.on(box, 'click', function (e) { var b = e.target.closest('.al-x'); if (b) { touch(); remove(b.closest('.al-i')); } });
  x.on(st, 'pointerenter', function () { hover = true; });
  x.on(st, 'pointerleave', function () { hover = false; });
  add(true); add(true); add(true);   // start with three rows, no animation
  // until someone uses it, the tile plays itself: add, add, then remove one from the middle
  if (!RM) x.timer(function () {
    if (touched || hover || !x.vis) return;
    var ls = live();
    if (beat++ % 3 === 2 && ls.length > 2) remove(ls[1]); else add();
  }, 2200);
};
CODE['animated-list'] = '/* <ul class="list"> of <li><div class="row"> */\n.list { height: 240px; overflow: hidden; }\n.list li { overflow: hidden; } /* li: height, row: opacity */\n\nconst ease = "cubic-bezier(.16, 1, .3, 1)";\nfunction add(li) {\n  list.prepend(li);\n  const h = li.offsetHeight; // measure, then open from 0\n  li.animate([{ height: "0px" }, { height: h + "px" }], { duration: 500, easing: ease });\n  li.firstElementChild.animate(\n    [{ opacity: 0, transform: "translateY(-8px)" }, { opacity: 1, transform: "none" }],\n    { duration: 400, delay: 60, easing: ease, fill: "backwards" });\n}\nfunction remove(li) {\n  li.firstElementChild.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 200, fill: "forwards" });\n  li.animate([{ height: li.offsetHeight + "px" }, { height: "0px" }],\n    { duration: 380, delay: 100, easing: "cubic-bezier(.4, 0, .2, 1)", fill: "forwards" })\n    .onfinish = () => li.remove();\n}\n// prefers-reduced-motion: skip the animations, insert and remove at once';


/* ---------- one WebGL budget for every tile that can give its context back ----------
   A browser keeps about 16 WebGL contexts alive and kills the oldest one when a page asks for more. Timers alone cannot
   hold that line during a fast scroll, so every such tile asks here first.
   - At the cap, the live tile furthest from the middle of the screen hands its context back. If the asking tile is itself the
     furthest, it waits.
   - Only one context is made every few frames, so shader compiles never pile up in one frame.
   - None is made while the page flies past (a flick, End, a sidebar jump): nobody could see the tile anyway.
   glbTake(el, drop, retry): true when el may make a context now. drop() must free it and call glbGive(el).
   retry() is called on a later frame after a "no" (for tiles with no frame loop of their own that asks again). */
var GLB = { live: [], wait: [], cap: matchMedia('(hover: none)').matches ? (window.innerWidth <= 700 ? 3 : 4) : 9, last: 0, fastT: 0, sy: 0, st: 0, raf: 0 }; // touch devices: mobile browsers allow fewer contexts (Chrome on Android about 8 in all, as far as known), and 4 older tiles keep one each
window.addEventListener('scroll', function () {
  var now = performance.now(), y = window.scrollY, dt = Math.max(8, now - GLB.st);
  if (Math.abs(y - GLB.sy) / dt > 2.5) GLB.fastT = now; // faster than 2 500 px a second
  GLB.sy = y; GLB.st = now;
}, { passive: true });
function glbDist(el) { // how far the tile's middle is from the middle of the screen
  var r = el.getBoundingClientRect();
  if (!r.width && !r.height) return 1e9;
  return Math.abs((r.top + r.bottom) / 2 - window.innerHeight / 2);
}
function glbGive(el) { for (var i = GLB.live.length; i--;) if (GLB.live[i].el === el) GLB.live.splice(i, 1); }
function glbLater(el, fn) { for (var i = GLB.wait.length; i--;) if (GLB.wait[i].el === el) return; GLB.wait.push({ el: el, fn: fn }); if (!GLB.raf) GLB.raf = requestAnimationFrame(glbPump); }
function glbPump() { GLB.raf = 0; var w = GLB.wait; GLB.wait = []; w.forEach(function (o) { if (o.el.isConnected) o.fn(); }); }
function glbTake(el, drop, retry) {
  var now = performance.now(), i, insp = !!el.closest('#insp'), ok = true; // the inspector never waits
  for (i = GLB.live.length; i--;) if (GLB.live[i].el === el) return true;
  if (!insp && (now - GLB.last < 48 || now - GLB.fastT < 140)) ok = false;
  else if (GLB.live.length >= GLB.cap) {
    if (now - (el._glbNo || 0) < 250) ok = false; // asked a moment ago: do not measure again every frame
    else {
      var far = null, fd = insp ? -1 : glbDist(el);
      for (i = 0; i < GLB.live.length; i++) { var d = glbDist(GLB.live[i].el); if (d > fd) { fd = d; far = GLB.live[i]; } }
      if (far) { far.drop(); glbGive(far.el); if (far.retry) glbLater(far.el, far.retry); /* it asks again, so it comes back when there is room */ } else { el._glbNo = now; ok = false; }
    }
  }
  if (!ok) {
    if (retry) glbLater(el, retry);
    return false;
  }
  if (!insp) GLB.last = now;
  GLB.live.push({ el: el, drop: drop, retry: retry }); return true;
}

/* ---------- advanced 1: WebGL2 tile runner, shared by the three shader tiles below ----------
   The GL context only exists while the tile is near the screen: it is made about 600 px before the tile scrolls in and
   given back (WEBGL_lose_context) 5 s after it is far away, so a page full of shader tiles stays under the browser's
   context limit. Each demo keeps its own state (time, camera, pointer), so a new context carries on where the old one
   stopped. o.cls: class prefix. o.size(w, h): canvas pixels for a w x h host. o.build(gl): { name: program } (compiled
   in parallel when KHR_parallel_shader_compile exists; the poster stays until they link). o.setup(gl, programs):
   { draw(), resize(w, h)? } or null. o.tick(dt): advance the state, return false when nothing changed. o.slow(r): called
   when frames stay over 25 ms for a second, r = wanted frame time / measured one; return true after lowering the render
   scale. o.wake(): the tile is back on screen after a pause. */
function adv1Size(w, h, q) { // device pixels (DPR up to 2) under a 600 000 pixel budget, times the quality step q
  var d = Math.min(2, window.devicePixelRatio || 1, Math.sqrt(600000 / (w * h))) * q;
  return [w * d, h * d];
}
function adv1Step(q, r) { return Math.max(.3, q * clamp(Math.sqrt(r) * .92, .4, .85)); } // pixels scale with the frame time: one step lands near 60 fps
function adv1Prog(gl, fs) {
  var VS = '#version 300 es\nvoid main() { vec2 p = vec2(float((gl_VertexID << 1) & 2), float(gl_VertexID & 2)); gl_Position = vec4(p * 2. - 1., 0., 1.); }';
  function sh(t, s) { var o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); return o; }
  var p = gl.createProgram(), v = sh(gl.VERTEX_SHADER, VS), f = sh(gl.FRAGMENT_SHADER, fs);
  gl.attachShader(p, v); gl.attachShader(p, f); gl.linkProgram(p);
  return p;
}
function adv1Ready(gl, p) { // link result, with the uniform locations hung on the program
  if (!gl.getProgramParameter(p, gl.LINK_STATUS)) { adv1Gl.err = gl.getProgramInfoLog(p) + ' ' + gl.getShaderInfoLog(gl.getAttachedShaders(p)[1]); return false; }
  p.U = {};
  for (var i = 0, n = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS); i < n; i++) { var nm = gl.getActiveUniform(p, i).name.replace(/\[0\]$/, ''); p.U[nm] = gl.getUniformLocation(p, nm); }
  return true;
}
function adv1Gl(x, host, o) {
  var cv = null, gl = null, R = null, pend = null, near = false, dead = false, gone = false, farT = 0, lost = 0;
  var last = 0, avg = 0, slowMs = 0, dirty = true;
  function release() {
    clearTimeout(farT); pend = null; glbGive(host); if (!cv) return;
    var c = cv, g = gl; cv = gl = R = null;
    if (g) { var e = g.getExtension('WEBGL_lose_context'); if (e) e.loseContext(); }
    c.remove();
  }
  function fail() { release(); dead = true; host.classList.add(o.cls + '-nogl'); }
  function fit() {
    if (!cv) return;
    var w = host.clientWidth, h = host.clientHeight; if (!w || !h) return;
    var s = o.size(w, h), cw = Math.max(1, Math.round(s[0])), ch = Math.max(1, Math.round(s[1]));
    if (cv.width !== cw || cv.height !== ch) { cv.width = cw; cv.height = ch; if (R && R.resize) R.resize(cw, ch); }
    dirty = true;
  }
  function make() {
    if (cv || dead || gone || !glbTake(host, release)) return;
    cv = document.createElement('canvas'); cv.className = o.cls + '-cv'; cv.setAttribute('aria-hidden', 'true');
    host.insertBefore(cv, host.firstChild);
    try { gl = cv.getContext('webgl2', { alpha: false, antialias: false, depth: false, stencil: false, premultipliedAlpha: false }); } catch (err) { gl = null; }
    if (!gl) { fail(); return; }
    var c = cv;
    c.addEventListener('webglcontextlost', function (e) { e.preventDefault(); if (c !== cv) return; release(); if (++lost > 2) fail(); }); // the browser took it: try again later, give up after 3
    var par = gl.getExtension('KHR_parallel_shader_compile');
    pend = { par: par, P: o.build(gl) }; // compile now, link result read once it is ready, so a slow driver never stalls a scroll
  }
  function finish() {
    var P = pend.P, ok = true;
    if (pend.par) for (var k in P) if (!gl.getProgramParameter(P[k], pend.par.COMPLETION_STATUS_KHR)) return; // still compiling
    for (var k2 in P) ok = ok && adv1Ready(gl, P[k2]);
    pend = null;
    R = ok ? o.setup(gl, P) : null;
    if (!R) { fail(); return; }
    fit();
  }
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) {
      near = es[es.length - 1].isIntersecting; clearTimeout(farT);
      if (near) make(); else farT = setTimeout(release, 700);
    }, { rootMargin: '120px 0px' });
    io.observe(host); x.offs.push(function () { io.disconnect(); });
  } else { near = true; make(); }
  x.offs.push(function () { gone = true; release(); });
  if ('ResizeObserver' in window) { var ro = new ResizeObserver(fit); ro.observe(host); x.offs.push(function () { ro.disconnect(); }); }
  x.loop(function (t) {
    var gap = last ? t - last : 16.7, dt = Math.min(.05, gap / 1000); last = t;
    if (!cv && near && !dead && !gone) make();
    if (pend) finish();
    if (gap > 400 && o.wake) o.wake();
    var ch = o.tick(dt);
    if (!R) return;
    if (ch !== false || dirty) {
      dirty = false; R.draw();
      if (!cv.classList.contains('on')) { var c = cv; requestAnimationFrame(function () { c.classList.add('on'); }); }
    }
    // slow-frame guard: a smoothed frame gap over 25 ms for a second lowers the scale; a single long gap (a pause, a tab switch) is skipped
    if (gap > 400) { avg = slowMs = 0; return; }
    avg = avg ? avg * .85 + gap * .15 : gap;
    slowMs = avg > 25 ? slowMs + gap : 0;
    if (slowMs > 1000 && o.slow) { var r = 16.7 / avg; slowMs = 0; avg = 0; if (o.slow(r)) fit(); }
  });
  return { redraw: function () { dirty = true; } };
}

/* ---------- depth: raymarched SDF scene ---------- */
var RSDF_FS = [
  '#version 300 es',
  'precision highp float;',
  'uniform vec2 uR; uniform float uT; uniform vec2 uA;',
  'out vec4 o;',
  'const vec3 L = vec3(-.5462, .7283, .4142);', // key light, up and to the left (normalised)
  'const vec3 KEY = vec3(1.55, 1.42, 1.25);',
  'mat2 rot(float a) { float c = cos(a), s = sin(a); return mat2(c, s, -s, c); }',
  'float smin(float a, float b, float k) { float h = max(k - abs(a - b), 0.) / k; return min(a, b) - h * h * k * .25; }',
  'vec3 P1, P2, P3; mat2 R1, R2;',
  'float dBox(vec3 p) { p -= P1; p.xz *= R1; vec3 q = abs(p) - vec3(.34); return length(max(q, 0.)) + min(max(q.x, max(q.y, q.z)), 0.) - .08; }',
  'float dTor(vec3 p) { p -= P2; p.xz *= R2; p = vec3(p.x, p.z, -p.y); return length(vec2(length(p.xz) - .36, p.y)) - .13; }',
  'float dSph(vec3 p) { return length(p - P3) - .33; }',
  'float obj(vec3 p) { return smin(smin(dBox(p), dTor(p), .3), dSph(p), .34); }',
  'float map(vec3 p) { return min(obj(p), p.y); }',
  'vec3 nrm(vec3 p) { const vec2 k = vec2(1., -1.); const float h = .0015;', // tetrahedron gradient: 4 taps
  '  return normalize(k.xyy * obj(p + k.xyy * h) + k.yyx * obj(p + k.yyx * h) + k.yxy * obj(p + k.yxy * h) + k.xxx * obj(p + k.xxx * h)); }',
  'vec3 tint(vec3 p) { vec3 w = exp(-vec3(dBox(p), dTor(p), dSph(p)) * 16.);', // each shape keeps its colour, blends where they melt
  '  return (w.x * vec3(.50, .40, 1.) + w.y * vec3(.24, .92, .62) + w.z * vec3(1., .46, .24)) / (w.x + w.y + w.z); }',
  'float gMd, gMt;', // closest approach of the last miss: soft edges, also at a lowered render scale
  'float trace(vec3 ro, vec3 rd, float tmax, int n) {',
  '  gMd = 1e9; gMt = 0.;',
  '  vec3 oc = ro - vec3(0., .5, 0.); float b = dot(oc, rd), h = b * b - dot(oc, oc) + 3.1;', // bounding sphere first
  '  if (h < 0.) return -1.;',
  '  h = sqrt(h); float t = max(-b - h, 0.), t1 = min(-b + h, tmax);',
  '  for (int i = 0; i < 64; i++) { if (i >= n || t > t1) break; float d = obj(ro + rd * t); if (d < .001) return t; if (d < gMd) { gMd = d; gMt = t; } t += d; }',
  '  return -1.;',
  '}',
  'float shadow(vec3 ro, vec3 rd) { float r = 1., t = .03;', // soft shadow: closest miss along the ray to the light
  '  for (int i = 0; i < 24; i++) { float h = obj(ro + rd * t); r = min(r, 10. * h / t); t += clamp(h, .03, .3); if (r < .003 || t > 5.) break; }',
  '  r = clamp(r, 0., 1.); return r * r * (3. - 2. * r); }',
  'float ao(vec3 p, vec3 n) { float s = 0., w = 1.;', // 5 taps along the normal
  '  for (int i = 0; i < 5; i++) { float h = .02 + .11 * float(i); s += (h - map(p + n * h)) * w; w *= .75; }',
  '  return clamp(1. - 2.4 * s, 0., 1.); }',
  'vec3 bg(vec3 rd) { return mix(vec3(.018, .019, .026), vec3(.062, .066, .085), smoothstep(-.15, .7, rd.y)); }',
  'vec3 sky(vec3 rd) { return bg(rd) * 1.4 + vec3(2.2, 2.1, 1.9) * smoothstep(.9, .95, dot(rd, L)) + vec3(.25, .4, .55) * smoothstep(.5, 1., -rd.z * .6 - rd.x * .8) * .25; }',
  'float checker(vec2 p, float w) { vec2 i = 2. * (abs(fract((p - .5 * w) * .5) - .5) - abs(fract((p + .5 * w) * .5) - .5)) / w; return .5 - .5 * i.x * i.y; }',
  'vec3 floorCol(vec3 p, float w) { float c = checker(p.xz * 1.6, min(w, 1.)); return mix(vec3(.055, .057, .066), vec3(.1, .102, .114), c) * (.45 + .9 * exp(-.18 * dot(p.xz, p.xz))); }',
  'vec3 lite(vec3 p, vec3 n, vec3 rd, vec3 alb, float spec, float sh, float oc) {',
  '  float dif = max(dot(n, L), 0.);',
  '  vec3 hv = normalize(L - rd);',
  '  vec3 amb = mix(vec3(.05, .045, .04), vec3(.15, .17, .23), .5 + .5 * n.y);',
  '  vec3 c = alb * (KEY * dif * sh + amb * oc);',
  '  c += KEY * pow(max(dot(n, hv), 0.), 60.) * dif * sh * spec;',
  '  c += alb * vec3(.35, .5, .7) * pow(clamp(1. + dot(n, rd), 0., 1.), 3.) * .45 * oc;', // cool rim from behind
  '  return c;',
  '}',
  'vec3 bounce(vec3 ro, vec3 rd, float skyK) {', // one mirror bounce: 32 steps, no shadows
  '  float tf = rd.y < 0. ? -ro.y / rd.y : 1e9;',
  '  float t = trace(ro, rd, min(tf, 12.), 32);',
  '  if (t > 0.) { vec3 p = ro + rd * t, n = nrm(p); return lite(p, n, rd, tint(p), .5, 1., 1.); }',
  '  if (tf < 12.) { vec3 p = ro + rd * tf; return mix(lite(p, vec3(0., 1., 0.), rd, floorCol(p, .3), .2, 1., 1.), bg(rd), 1. - exp(-.02 * tf * tf)); }',
  '  return sky(rd) * skyK;',
  '}',
  'void main() {',
  '  vec2 uv = (gl_FragCoord.xy - .5 * uR) / uR.y;',
  '  P1 = vec3(-.84, .46, -.1); R1 = rot(uT * .3 + .5);',
  '  P2 = vec3(.84, .5, -.04); R2 = rot(uT * .45 - 1.);',
  '  P3 = vec3(sin(uT * .55) * .46, .5 + .2 * sin(uT * 1.1), .3 + .12 * cos(uT * .55));', // the ball swings between the two: it never sinks all the way into one
  '  float cp = cos(uA.y);',
  '  vec3 ta = vec3(0., .4, 0.), ro = ta + 5.5 * vec3(cp * sin(uA.x), sin(uA.y), cp * cos(uA.x));',
  '  vec3 w = normalize(ta - ro), u = normalize(cross(w, vec3(0., 1., 0.))), v = cross(u, w);',
  '  vec3 rd = normalize(uv.x * u + uv.y * v + 1.9 * w);',
  '  float pf = 1. / (uR.y * 1.9);', // world size of one pixel at distance 1
  '  vec3 col = bg(rd);',
  '  float tf = rd.y < 0. ? -ro.y / rd.y : 1e9;',
  '  float t = trace(ro, rd, min(tf, 20.), 64), cov = 1.;',
  '  if (t < 0.) {',
  '    float md = gMd, mt = gMt;', // a miss within about a pixel of a shape: shade that shape and blend it in by cover
  '    cov = mt > 0. ? 1. - smoothstep(0., mt * pf * 1.6, md) : 0.;',
  '    if (cov > 0.) t = mt;',
  '    if (tf < 20.) {',
  '      vec3 p = ro + rd * tf, n = vec3(0., 1., 0.);',
  '      float sh = shadow(p + n * .002, L);',
  '      col = lite(p, n, rd, floorCol(p, tf * pf * 4. / max(-rd.y, .08)), .25, sh, ao(p, n));',
  '      float fr = .08 + .55 * pow(1. - max(-rd.y, 0.), 4.);',
  '      col = mix(col, bounce(p + n * .002, reflect(rd, n), .35), fr);', // glossy floor: the shapes show upside down in it
  '      col = mix(col, bg(rd), 1. - exp(-.012 * tf * tf));',
  '    }',
  '  }',
  '  if (t > 0.) {',
  '    vec3 p = ro + rd * t, n = nrm(p), alb = tint(p);',
  '    float sh = dot(n, L) > 0. ? shadow(p + n * .01, L) : 0.;',
  '    vec3 c = lite(p, n, rd, alb, 1., sh, ao(p, n));',
  '    float fr = .05 + .6 * pow(1. - max(dot(n, -rd), 0.), 5.);', // capped: grazing mirror rays flicker at a lowered render scale
  '    col = mix(col, mix(c, bounce(p + n * .02, reflect(rd, n), 1.), fr), cov);',
  '  }',
  '  col = col * (2.51 * col + .03) / (col * (2.43 * col + .59) + .14);', // ACES fit
  '  col = pow(clamp(col, 0., 1.), vec3(.4545));',
  '  col *= 1. - .35 * dot(uv * .9, uv * .9);',
  '  o = vec4(col + (fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453) - .5) / 255., 1.);',
  '}'
].join('\n');
demos['raymarched-sdf-scene'] = function (st, x) {
  st.innerHTML = '<div class="rsdf" tabindex="0" role="img" aria-label="Ray marched 3D scene: a box, a ring and a ball melting together on a glossy floor. Drag or use the arrow keys to orbit."><p class="rsdf-fb">WebGL2 is off here, so the scene cannot be drawn.</p></div>';
  var host = x.dragArea(st.firstChild);
  var yaw = .12, pitch = .3, vy = 0, vp = 0, T = 3.4, auto = RM ? 0 : 1, now = 0, use = -1e9, drag = null, q = 1, moved = true;
  function dt0(e) { return Math.max(1, e.timeStamp - drag.ts) / 1000; }
  x.on(host, 'pointerdown', function (e) {
    if (e.button) return;
    drag = { id: e.pointerId, x: e.clientX, y: e.clientY, ts: e.timeStamp }; vy = vp = 0; use = now; auto = 0; // the auto orbit stops at once, so the view stays where it is let go
    try { host.setPointerCapture(e.pointerId); } catch (err) {}
    host.classList.add('rsdf-drag');
  });
  x.on(host, 'pointermove', function (e) {
    if (!drag || e.pointerId !== drag.id) return;
    var k = 3.4 / Math.max(200, host.clientWidth), dx = e.clientX - drag.x, dy = e.clientY - drag.y, s = dt0(e);
    yaw -= dx * k; pitch = clamp(pitch + dy * k, .08, 1.05);
    vy = vy * .4 + (-dx * k / s) * .6; vp = vp * .4 + (dy * k / s) * .6;
    drag.x = e.clientX; drag.y = e.clientY; drag.ts = e.timeStamp; use = now; moved = true;
  });
  function up(e) {
    if (!drag || e.pointerId !== drag.id) return;
    if (e.type === 'pointercancel' || e.timeStamp - drag.ts > 80 || RM) vy = vp = 0; // a pause before letting go: no flick
    vy = clamp(vy, -4, 4); vp = clamp(vp, -2, 2);
    drag = null; use = now; host.classList.remove('rsdf-drag');
  }
  x.on(host, 'pointerup', up); x.on(host, 'pointercancel', up);
  x.on(host, 'keydown', function (e) {
    var d = { ArrowLeft: [1, 0], ArrowRight: [-1, 0], ArrowUp: [0, 1], ArrowDown: [0, -1] }[e.key];
    if (!d || e.altKey || e.ctrlKey || e.metaKey) return;
    e.preventDefault();
    if (RM) { yaw += d[0] * .2; pitch = clamp(pitch + d[1] * .12, .08, 1.05); } else { vy = d[0] * 1.6; vp = d[1] * 1.1; }
    use = now; moved = true; auto = 0;
  });
  adv1Gl(x, host, {
    cls: 'rsdf',
    size: function (w, h) { return adv1Size(w, h, q); },
    slow: function (r) { if (q <= .3) return false; q = adv1Step(q, r); return true; },
    build: function (gl) { return { p: adv1Prog(gl, RSDF_FS) }; },
    setup: function (gl, P) {
      var p = P.p, cv = gl.canvas;
      return { draw: function () {
        gl.viewport(0, 0, cv.width, cv.height); gl.useProgram(p);
        gl.uniform2f(p.U.uR, cv.width, cv.height); gl.uniform1f(p.U.uT, T); gl.uniform2f(p.U.uA, yaw, pitch);
        gl.drawArrays(gl.TRIANGLES, 0, 3);
      } };
    },
    tick: function (dt) {
      now += dt;
      var ch = moved; moved = false;
      if (!drag) {
        if (Math.abs(vy) + Math.abs(vp) > 1e-3) { yaw += vy * dt; pitch = clamp(pitch + vp * dt, .08, 1.05); var f = Math.exp(-dt * 3.5); vy *= f; vp *= f; ch = true; }
        else vy = vp = 0;
        var want = RM || now - use < 3.5 ? 0 : 1; // the slow auto orbit fades back in 3.5 s after the last touch
        auto += (want - auto) * (1 - Math.exp(-dt * 1.1));
        if (auto > 1e-3) { yaw += dt * .16 * auto; ch = true; }
      }
      if (!RM) { T += dt; ch = true; }
      return ch;
    }
  });
};
CODE['raymarched-sdf-scene'] = '// WebGL2 fragment shader on one full-screen triangle. No meshes: the scene is a distance function.\nfloat smin(float a, float b, float k) {            // smooth union: shapes melt together\n  float h = max(k - abs(a - b), 0.) / k; return min(a, b) - h * h * k * .25; }\nfloat obj(vec3 p) { return smin(smin(box(p), torus(p), .3), sphere(p), .34); }\nfloat map(vec3 p) { return min(obj(p), p.y); }      // plus a floor at y = 0\n\nfloat march(vec3 ro, vec3 rd) {                    // sphere tracing\n  float t = 0.;\n  for (int i = 0; i < 64; i++) {\n    float d = obj(ro + rd * t);\n    if (d < .001) return t;                         // hit\n    t += d; if (t > 20.) break;                     // safe step = distance to the nearest surface\n  }\n  return -1.;\n}\nfloat softShadow(vec3 ro, vec3 rd) {               // the closest near-miss gives the penumbra\n  float r = 1., t = .03;\n  for (int i = 0; i < 24; i++) {\n    float h = obj(ro + rd * t); r = min(r, 10. * h / t); t += clamp(h, .03, .3);\n  }\n  return clamp(r, 0., 1.);\n}\n// shade: diffuse * softShadow * ambient occlusion (5 taps along the normal),\n// then mix in one reflected ray (32 steps) by Fresnel: pow(1. - dot(n, -rd), 5.)\n\n// JS: draw at device pixels, and shrink the canvas when frames get slow (CSS scales it back up)\nlet q = 1;                                           // quality step\nfunction fit() { const d = Math.min(2, devicePixelRatio) * q;\n  canvas.width = box.clientWidth * d; canvas.height = box.clientHeight * d; }\nif (frameMs > 25) { q *= Math.sqrt(16.7 / frameMs); fit(); }   // pixels scale with the frame time';

/* ---------- surface: liquid mercury metaballs ---------- */
var LQM_FS = [
  '#version 300 es',
  'precision highp float;',
  'uniform vec2 uR; uniform vec4 uB[5]; uniform vec4 uS;',
  'out vec4 o;',
  'float smin(float a, float b, float k) { float h = max(k - abs(a - b), 0.) / k; return min(a, b) - h * h * k * .25; }',
  'float map(vec3 p) { float d = length(p - uB[0].xyz) - uB[0].w;',
  '  for (int i = 1; i < 5; i++) d = smin(d, length(p - uB[i].xyz) - uB[i].w, .6);',
  '  return d; }',
  'vec3 nrm(vec3 p) { const vec2 k = vec2(1., -1.); const float h = .002;',
  '  return normalize(k.xyy * map(p + k.xyy * h) + k.yyx * map(p + k.yyx * h) + k.yxy * map(p + k.yxy * h) + k.xxx * map(p + k.xxx * h)); }',
  'float sbox(vec3 d, vec3 c, vec3 up, vec2 sz) {', // a soft rectangular light seen in direction c
  '  float a = dot(d, c); if (a <= 0.) return 0.;',
  '  vec3 u = normalize(up - c * dot(up, c)), v = cross(c, u);',
  '  vec2 q = abs(vec2(dot(d, u), dot(d, v)) / a), e = 1. - smoothstep(sz * .72, sz, q);',
  '  return e.x * e.y; }',
  'vec3 env(vec3 d) {', // procedural studio: gradient sky, dark floor, softboxes
  '  vec3 c = mix(vec3(.045, .05, .065), vec3(.2, .21, .25), smoothstep(0., .9, d.y));',
  '  float fl = smoothstep(-1., -.02, d.y); c = mix(vec3(.012, .012, .016) + vec3(.2, .205, .23) * fl * fl * fl, c, smoothstep(-.035, .035, d.y));', // floor: bright at the horizon, black straight down
  '  c += vec3(.45, .5, .6) * exp(-abs(d.y) * 26.) * .45;',
  '  c += vec3(2.6, 2.5, 2.35) * sbox(d, normalize(vec3(-.5, .5, .72)), vec3(0., 1., 0.), vec2(.34, .95));',
  '  c += vec3(1.5, 1.6, 1.8) * sbox(d, normalize(vec3(.9, .28, .3)), vec3(0., 1., 0.), vec2(.14, .85));',
  '  c += vec3(1.1, 1.1, 1.15) * sbox(d, vec3(0., 1., 0.), vec3(1., 0., 0.), vec2(1.3, .2));',
  '  c += vec3(.24, .86, 1.) * .5 * sbox(d, normalize(vec3(-.9, -.2, -.25)), vec3(0., 1., 0.), vec2(.55, .55));', // a cyan card
  '  return c; }',
  'void main() {',
  '  vec2 uv = (gl_FragCoord.xy - .5 * uR) / uR.y;',
  '  vec3 ro = vec3(0., 0., 5.), rd = normalize(vec3(uv, -1.6));',
  '  vec3 col = mix(vec3(.075, .08, .1), vec3(.012, .012, .018), smoothstep(.0, .85, length(uv * vec2(.85, 1.15) - vec2(0., .06))));',
  '  vec3 oc = ro - uS.xyz; float b = dot(oc, rd), h = b * b - dot(oc, oc) + uS.w * uS.w;', // bounding sphere: empty pixels skip the march
  '  if (h > 0.) {',
  '    h = sqrt(h); float t = max(-b - h, 0.), t1 = -b + h, md = 1e9, mt = t; bool hit = false;',
  '    for (int i = 0; i < 48; i++) { float d = map(ro + rd * t); if (d < md) { md = d; mt = t; } if (d < .0015) { hit = true; break; } t += d; if (t > t1) break; }',
  '    float px = mt / (uR.y * 1.6);', // one pixel at that depth: a near miss still gets partial cover, so edges stay smooth
  '    float cov = hit ? 1. : 1. - smoothstep(0., px * 1.4, md);',
  '    if (cov > 0.) {',
  '      vec3 p = ro + rd * (hit ? t : mt), n = nrm(p), r = reflect(rd, n);',
  '      float fr = pow(1. - max(dot(n, -rd), 0.), 5.);',
  '      vec3 m = env(r) * mix(vec3(.74, .77, .82), vec3(1.), fr);',
  '      float occ = clamp(.5 + .5 * map(p + n * .3) / .3, 0., 1.);', // creases between drops darken
  '      m *= .45 + .55 * occ;',
  '      col = mix(col, m, cov);',
  '    }',
  '  }',
  '  col = col * (2.51 * col + .03) / (col * (2.43 * col + .59) + .14);',
  '  o = vec4(pow(clamp(col, 0., 1.), vec3(.4545)), 1.);',
  '}'
].join('\n');
demos['liquid-mercury-metaballs'] = function (st, x) {
  st.innerHTML = '<div class="lqm" role="img" aria-label="Five chrome drops drift and melt into each other like mercury. The fifth follows the pointer."><p class="lqm-fb">WebGL2 is off here, so the drops cannot be drawn.</p></div>';
  var host = st.firstChild;
  var B = new Float32Array(20), S = new Float32Array(4), T = 1.5, q = 1, aim = null, cur = [1.1, .5, .3], W = 1, Hh = 1;
  var D = [[1.15, .23, .4, .55, .31, 1.3, .52], [-1.2, .19, 2.1, .62, .27, .4, .45], [.9, .29, 4., .7, .37, 2.6, .48], [-.7, .33, 5.2, .5, .21, 3.7, .4]]; // x amp, x speed, phase, y amp, y speed, y phase, radius
  function place(dt) {
    for (var i = 0; i < 4; i++) {
      var d = D[i];
      B[i * 4] = d[0] * Math.sin(T * d[1] + d[2]); B[i * 4 + 1] = d[3] * Math.sin(T * d[4] + d[5]); B[i * 4 + 2] = .35 * Math.sin(T * .17 * (i + 1) + d[2]); B[i * 4 + 3] = d[6];
    }
    var t = aim || [1.05 * Math.cos(T * .33), .55 * Math.sin(T * .51), .25], k = dt == null ? 1 : 1 - Math.exp(-dt * (aim ? 7 : 2.2));
    for (var j = 0; j < 3; j++) cur[j] += (t[j] - cur[j]) * k;
    B[16] = cur[0]; B[17] = cur[1]; B[18] = cur[2]; B[19] = .4;
    var cx = 0, cy = 0, cz = 0, r = 0;
    for (i = 0; i < 5; i++) { cx += B[i * 4] / 5; cy += B[i * 4 + 1] / 5; cz += B[i * 4 + 2] / 5; }
    for (i = 0; i < 5; i++) r = Math.max(r, Math.hypot(B[i * 4] - cx, B[i * 4 + 1] - cy, B[i * 4 + 2] - cz) + B[i * 4 + 3]);
    S[0] = cx; S[1] = cy; S[2] = cz; S[3] = r + .25; // smooth union grows the shape by up to k / 4
  }
  function point(e) {
    var r = host.getBoundingClientRect(); W = r.width; Hh = r.height;
    var ux = (e.clientX - r.left - W / 2) / Hh, uy = -(e.clientY - r.top - Hh / 2) / Hh, s = 4.7 / 1.6; // the pointer ray hits the z = .3 plane
    aim = [clamp(ux * s, -W / Hh * 1.45 + .4, W / Hh * 1.45 - .4), clamp(uy * s, -1.05, 1.05), .3];
  }
  x.on(host, 'pointermove', point); x.on(host, 'pointerdown', point);
  x.on(host, 'pointerleave', function () { aim = null; });
  x.on(host, 'pointercancel', function () { aim = null; });
  x.on(host, 'pointerup', function (e) { if (e.pointerType !== 'mouse') aim = null; });
  var still = false;
  place();
  adv1Gl(x, host, {
    cls: 'lqm',
    size: function (w, h) { return adv1Size(w, h, q); },
    slow: function (r) { if (q <= .3) return false; q = adv1Step(q, r); return true; },
    build: function (gl) { return { p: adv1Prog(gl, LQM_FS) }; },
    setup: function (gl, P) {
      var p = P.p, cv = gl.canvas;
      return { draw: function () {
        gl.viewport(0, 0, cv.width, cv.height); gl.useProgram(p);
        gl.uniform2f(p.U.uR, cv.width, cv.height); gl.uniform4fv(p.U.uB, B); gl.uniform4fv(p.U.uS, S);
        gl.drawArrays(gl.TRIANGLES, 0, 3);
      } };
    },
    tick: function (dt) {
      if (!RM) T += dt;
      var b = cur[0] + cur[1]; place(dt);
      if (!RM) return true;
      var ch = Math.abs(cur[0] + cur[1] - b) > 1e-4 || !still; still = true; return ch; // reduced motion: only the pointer drop moves
    }
  });
};
CODE['liquid-mercury-metaballs'] = '// WebGL2. Five spheres joined with a smooth union, ray marched, shaded by reflection only.\nuniform vec4 uB[5];                                  // xyz centre, w radius (animated in JS)\nfloat smin(float a, float b, float k) { float h = max(k - abs(a - b), 0.) / k; return min(a, b) - h * h * k * .25; }\nfloat map(vec3 p) {\n  float d = length(p - uB[0].xyz) - uB[0].w;\n  for (int i = 1; i < 5; i++) d = smin(d, length(p - uB[i].xyz) - uB[i].w, .6);\n  return d;\n}\nvec3 env(vec3 d) {                                   // a fake photo studio\n  vec3 c = mix(floorDark, skyGrey, smoothstep(-.03, .03, d.y));\n  c += 2.5 * softbox(d, normalize(vec3(-.5, .5, .72)));   // big key light\n  c += 1.6 * softbox(d, normalize(vec3(.9, .28, .3)));    // thin strip light\n  return c;\n}\nvoid main() {\n  // skip the march when the ray misses a sphere that holds every drop (uS)\n  float t = march(ro, rd, 48);                       // 48 steps\n  vec3 n = normal(ro + rd * t);\n  float fresnel = pow(1. - dot(n, -rd), 5.);\n  vec3 col = env(reflect(rd, n)) * mix(vec3(.75), vec3(1.), fresnel);\n}\n// JS: the cursor drop eases toward the pointer ray where it crosses z = .3\ncursor.x += (target.x - cursor.x) * (1 - Math.exp(-dt * 7));';

/* ---------- surface: refractive glass sphere ---------- */
var RGLS_FS = [
  '#version 300 es',
  'precision highp float;',
  'uniform vec2 uR; uniform float uT; uniform vec3 uS;',
  'out vec4 o;',
  'const float ZP = -1.7;', // the pattern lies on the plane z = -1.7, the ball moves in z = 0
  'const vec3 LD = vec3(-.2297, .3215, .9186);',
  'vec3 pal(float i) { i = mod(i, 4.); return i < 1. ? vec3(.78, 1., .18) : i < 2. ? vec3(.24, .88, 1.) : i < 3. ? vec3(.6, .48, 1.) : vec3(1., .31, .64); }',
  'vec3 pat(vec2 q, float w) {',
  '  vec3 c = mix(vec3(.05, .05, .07), vec3(.02, .02, .03), clamp(length(q) * .35, 0., 1.));',
  '  float s = (q.x + q.y) * .7071 * 1.7 + uT * .22, f = fract(s);', // diagonal stripes that slide
  '  float band = smoothstep(-w, w, f - .06) - smoothstep(-w, w, f - .42);',
  '  c = mix(c, pal(floor(s)) * .44, band * .9);',
  '  vec2 g = abs(fract(q * 2.5 + .5) - .5) / 2.5;', // faint grid
  '  float ln = (1. - smoothstep(.003, .003 + w, min(g.x, g.y))) * .22;',
  '  vec2 dq = (fract(q * 2.5 + .5) - .5) / 2.5;', // a white dot on every crossing
  '  ln = max(ln, 1. - smoothstep(.03, .03 + w, length(dq)));',
  '  return c + vec3(.86, .87, .92) * ln * .6; }',
  'vec3 lit(vec2 q, float w) {', // shadow of the ball on the pattern, with the bright focus it makes
  '  vec2 sc = uS.xy - LD.xy * (-ZP) / LD.z; float d = length(q - sc) / uS.z;',
  '  vec3 c = pat(q, w) * (1. - .45 * smoothstep(1.25, .45, d));',
  '  return c + vec3(1., .96, .88) * (.42 * exp(-d * d * 16.) + .07 * exp(-d * d * 2.5)); }',
  'vec3 studio(vec3 d) { return mix(vec3(.03, .03, .04), vec3(.35, .37, .43), smoothstep(-.2, .8, d.y)) + vec3(2.2) * smoothstep(.93, .98, dot(d, normalize(vec3(-.45, .6, .66)))); }',
  'void main() {',
  '  vec2 uv = (gl_FragCoord.xy - .5 * uR) / uR.y;',
  '  vec3 ro = vec3(0., 0., 4.), rd = normalize(vec3(uv, -2.)), C = vec3(uS.xy, 0.);',
  '  float tb = (ZP - ro.z) / rd.z, w = tb / (2. * uR.y) * 1.2;', // w: one pixel on the pattern plane
  '  vec3 col = lit((ro + rd * tb).xy, w);',
  '  vec3 oc = ro - C; float b = dot(oc, rd), dd = sqrt(max(dot(oc, oc) - b * b, 0.)), r = uS.z;',
  '  float cov = clamp((r - dd) / (-b / (2. * uR.y)) + .5, 0., 1.);', // 1 px soft edge
  '  {', // no branch: fwidth stays valid inside the ball
  '    float h = sqrt(max(b * b - dot(oc, oc) + r * r, 0.));',
  '    vec3 p = ro + rd * (-b - h), n = normalize(p - C);',
  '    vec3 rc;',
  '    for (int k = 0; k < 3; k++) {', // R, G and B bend by slightly different amounts: dispersion
  '      float ior = 1.5 + .02 * float(k);',
  '      vec3 d1 = refract(rd, n, 1. / ior);',
  '      vec3 p2 = p + d1 * (-2. * dot(p - C, d1)), n2 = normalize(p2 - C);', // exit point on the far side
  '      vec3 d2 = refract(d1, -n2, ior); if (dot(d2, d2) < .5) d2 = reflect(d1, -n2);',
  '      vec2 q = p2.xy + d2.xy * (ZP - p2.z) / min(d2.z, -.05);',
  '      rc[k] = lit(q, max(w, length(fwidth(q)) * .8))[k];',
  '    }',
  '    float c = max(dot(n, -rd), 0.), F = .04 + .96 * pow(1. - c, 5.);',
  '    vec3 rf = reflect(rd, n);',
  '    vec3 g = rc * vec3(.95, .97, 1.) * (1. - F) + studio(rf) * F;',
  '    g += vec3(1.4) * pow(max(dot(rf, normalize(vec3(-.45, .6, .66))), 0.), 180.);',
  '    g += vec3(.75, .88, 1.) * smoothstep(.88, 1., 1. - c) * .16;', // thin bright rim
  '    col = mix(col, g, cov);',
  '  }',
  '  col = col * (2.51 * col + .03) / (col * (2.43 * col + .59) + .14);',
  '  o = vec4(pow(clamp(col, 0., 1.), vec3(.4545)), 1.);',
  '}'
].join('\n');
demos['refractive-glass-sphere'] = function (st, x) {
  st.innerHTML = '<div class="rgls" role="img" aria-label="A clear glass ball floats over sliding stripes and bends, flips and colour-fringes them. It follows the pointer."><p class="rgls-fb">WebGL2 is off here, so the glass cannot be drawn.</p></div>';
  var host = st.firstChild;
  var T = 2, aim = null, P = [0, 0], A = 1.33, R = .44, still = false, first = true;
  function room() { return [Math.max(0, A - R - .06), Math.max(0, 1 - R - .06)]; } // the ball stays whole inside the tile
  function idle() { var m = room(); return [Math.sin(T * .45) * m[0] * .62, Math.sin(T * .9) * m[1] * .55]; } // figure eight
  function point(e) {
    var r = host.getBoundingClientRect(), m = room(); A = r.width / r.height * .5 * 2;
    aim = [clamp((e.clientX - r.left - r.width / 2) / r.height * 2, -m[0], m[0]), clamp(-(e.clientY - r.top - r.height / 2) / r.height * 2, -m[1], m[1])];
  }
  x.on(host, 'pointermove', point); x.on(host, 'pointerdown', point);
  x.on(host, 'pointerleave', function () { aim = null; });
  x.on(host, 'pointercancel', function () { aim = null; });
  x.on(host, 'pointerup', function (e) { if (e.pointerType !== 'mouse') aim = null; });
  adv1Gl(x, host, {
    cls: 'rgls',
    size: function (w, h) { var d = Math.min(1.5, window.devicePixelRatio || 1); A = w / h; return [w * d, h * d]; }, // cheap: full resolution
    build: function (gl) { return { p: adv1Prog(gl, RGLS_FS) }; },
    setup: function (gl, Pg) {
      var p = Pg.p, cv = gl.canvas;
      return { draw: function () {
        gl.viewport(0, 0, cv.width, cv.height); gl.useProgram(p);
        gl.uniform2f(p.U.uR, cv.width, cv.height); gl.uniform1f(p.U.uT, T); gl.uniform3f(p.U.uS, P[0], P[1], R);
        gl.drawArrays(gl.TRIANGLES, 0, 3);
      } };
    },
    tick: function (dt) {
      if (!RM) T += dt;
      var t = aim || (RM ? [room()[0] * .35, .08] : idle()), k = first ? 1 : 1 - Math.exp(-dt * (aim ? 8 : 2.5)); first = false;
      var ox = P[0], oy = P[1]; P[0] += (t[0] - P[0]) * k; P[1] += (t[1] - P[1]) * k;
      if (!RM) return true;
      var ch = Math.abs(P[0] - ox) + Math.abs(P[1] - oy) > 1e-5 || !still; still = true; return ch;
    }
  });
};
CODE['refractive-glass-sphere'] = '// WebGL2, one pass, no marching: an exact ray-sphere hit, then two refractions.\nvec3 glass(vec3 rd, vec3 p, vec3 n, vec3 C) {      // p: entry point, n: its normal\n  vec3 col;\n  for (int k = 0; k < 3; k++) {\n    float ior = 1.50 + .02 * float(k);             // R 1.50, G 1.52, B 1.54: dispersion\n    vec3 d1 = refract(rd, n, 1. / ior);            // into the glass\n    vec3 p2 = p + d1 * (-2. * dot(p - C, d1));     // out the far side\n    vec3 d2 = refract(d1, -normalize(p2 - C), ior);\n    vec2 q = p2.xy + d2.xy * (PLANE_Z - p2.z) / d2.z;   // where it lands on the pattern\n    col[k] = pattern(q)[k];                        // the image comes out flipped\n  }\n  float F = .04 + .96 * pow(1. - dot(n, -rd), 5.); // Fresnel: edges reflect more\n  return mix(col, studio(reflect(rd, n)), F);\n}\n// JS: the ball eases toward the pointer, idle it traces a figure eight\nball.x += (aim.x - ball.x) * (1 - Math.exp(-dt * 8));';


/* ===== advanced 2: reflective floor ===== */
demos['reflective-floor'] = function (st, x) {
  var REF = !!(window.CSS && CSS.supports && (CSS.supports('-webkit-box-reflect', 'below 0px') || CSS.supports('box-reflect', 'below 0px')));
  var faces = ['ft', 'rt', 'bk', 'lf'].map(function (f) { return '<i class="rfl-f rfl-' + f + '"></i>'; }).join('');
  var row = '<div class="rfl-pv"><div class="rfl-cube">' + faces + '</div></div><div class="rfl-t"><small>Series 01</small><b>Gloss</b></div>';
  st.innerHTML = '<div class="rfl' + (REF ? '' : ' rfl-nobr') + '"><i class="rfl-glow"></i><div class="rfl-floor"></div>' +
    '<div class="rfl-row">' + row + '</div>' + (REF ? '' : '<div class="rfl-ref" aria-hidden="true"><div class="rfl-row">' + row + '</div></div>') +
    '<i class="rfl-glaze"></i><i class="rfl-hz"></i></div>';
  var root = st.firstChild, IDLE = RM ? 0 : 26;   // idle turn in deg/s
  var Y = { p: -34, v: IDLE, t: 0 }, hov = false, anchor = 0, last = 0, shown = '';
  x.pointer(root, {
    move: function (px, py, e, r) {
      var nx = px / r.width - .5;
      if (!hov) { hov = true; anchor = Y.p - nx * 200; }   // keep the angle where the pointer came in, so nothing jumps
      Y.t = anchor + nx * 200;
    },
    leave: function () { hov = false; }
  });
  x.loop(function (t) {
    var dt = clamp((t - last) / 1000, 0, .033); last = t;
    if (hov) { Y.v += (-90 * (Y.p - Y.t) - 17 * Y.v) * dt; }   // follow the pointer with a soft spring
    else Y.v += (IDLE - Y.v) * (1 - Math.exp(-dt * 1.6));   // let go: ease back to the idle turn
    Y.p += Y.v * dt;
    var s = Y.p.toFixed(2) + 'deg';
    if (s !== shown) { shown = s; root.style.setProperty('--yaw', s); }
  });
};
CODE['reflective-floor'] = [
  '/* HTML: <div class="row"><div class="pv"><div class="cube">4 faces</div></div><b>Gloss</b></div> */',
  '.row { display: flex; align-items: flex-end;',
  '  -webkit-box-reflect: below 1px linear-gradient(transparent 35%, #0008); }',
  '.pv { perspective: 400px; perspective-origin: 50% 100%; } /* eye on the floor: the cube\'s base stays on the line */',
  '.cube { transform-style: preserve-3d; transform: translateZ(-50px) rotateY(var(--yaw)); }',
  '.floor-glaze { position: absolute; top: 64%; bottom: 0; left: 0; right: 0;',
  '  backdrop-filter: blur(1.4px); } /* softens the mirror image */',
  '',
  '/* no box-reflect (Firefox): a flipped copy under the floor line */',
  '@supports not (-webkit-box-reflect: below 0) {',
  '  .mirror { transform: scaleY(-1); filter: blur(2px);',
  '    mask: linear-gradient(#0008, transparent 46%); }',
  '}',
  '',
  '// pointer x turns it, idle keeps a slow turn',
  'scene.onpointermove = e => { const r = scene.getBoundingClientRect();',
  '  target = anchor + ((e.clientX - r.left) / r.width - .5) * 200; };',
  'root.style.setProperty("--yaw", yaw + "deg");'
].join('\n');


/* ---------- advanced 3: shared WebGL2 lifecycle ----------
   One full-screen triangle and one fragment shader. The context is made on the first visible frame and released
   (canvas removed, context lost on purpose) after 3 s off screen, so tiles far down the page hold no GPU context. */
function adv3Gl(x, host, o) {
  var S = { gl: null, cv: null, U: {}, W: 0, H: 0, dpr: 1, dead: false, away: 0, lost: 0, failed: false };
  var VS = '#version 300 es\nvoid main() { vec2 p = vec2(float((gl_VertexID << 1) & 2), float(gl_VertexID & 2)); gl_Position = vec4(p * 2. - 1., 0., 1.); }';
  function fail() {
    S.failed = true; release();
    if (!host.querySelector('.' + o.pre + '-fb')) host.appendChild(el('<div class="' + o.pre + '-fb">WebGL2 is off here, so this tile shows a still stand-in.</div>'));
  }
  function size() {
    if (!S.gl) return;
    var w = host.clientWidth, h = host.clientHeight; if (!w || !h) return;
    S.dpr = Math.min(o.dpr || 1.5, window.devicePixelRatio || 1);
    var cw = Math.round(w * S.dpr), ch = Math.round(h * S.dpr);
    if (S.cv.width !== cw || S.cv.height !== ch) { S.cv.width = cw; S.cv.height = ch; }
    S.W = w; S.H = h; S.gl.viewport(0, 0, cw, ch);
  }
  function release() {
    glbGive(host); if (!S.gl) return;
    var gl = S.gl, cv = S.cv, ext = gl.getExtension('WEBGL_lose_context');
    S.gl = null; S.cv = null; cv._bye = true; cv.remove();
    if (ext) ext.loseContext();
  }
  function build() {
    if (!glbTake(host, release)) return;
    var cv = document.createElement('canvas'), gl = null;
    cv.setAttribute('aria-hidden', 'true');
    try { gl = cv.getContext('webgl2', { antialias: false, alpha: false, depth: false, stencil: false, premultipliedAlpha: false, powerPreference: 'low-power' }); } catch (e) { gl = null; }
    if (!gl) { fail(); return; }
    function sh(t, src) { var s = gl.createShader(t); gl.shaderSource(s, src); gl.compileShader(s); return gl.getShaderParameter(s, gl.COMPILE_STATUS) ? s : null; }
    var vs = sh(gl.VERTEX_SHADER, VS), fs = sh(gl.FRAGMENT_SHADER, o.fs), pr = gl.createProgram();
    if (!vs || !fs) { S.gl = gl; S.cv = cv; fail(); return; }
    gl.attachShader(pr, vs); gl.attachShader(pr, fs); gl.linkProgram(pr);
    if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) { S.gl = gl; S.cv = cv; fail(); return; }
    gl.useProgram(pr); gl.bindVertexArray(gl.createVertexArray());
    S.U = {}; o.uni.forEach(function (n) { S.U[n] = gl.getUniformLocation(pr, n); });
    cv.addEventListener('webglcontextlost', function (e) {
      e.preventDefault(); if (cv._bye) return;
      if (S.cv === cv) { S.gl = null; S.cv = null; cv.remove(); glbGive(host); }
      if (++S.lost > 3) fail();   // lost again and again: stop trying
    });
    host.insertBefore(cv, host.firstChild);
    S.gl = gl; S.cv = cv; size();
  }
  S.ready = function () { if (S.dead || S.failed) return false; if (!S.gl) build(); return !!S.gl; };
  S.draw = function () { S.gl.drawArrays(S.gl.TRIANGLES, 0, 3); };
  if ('ResizeObserver' in window) { var ro = new ResizeObserver(size); ro.observe(host); x.offs.push(function () { ro.disconnect(); }); }
  x.timer(function () { if (x.vis) S.away = 0; else if (++S.away >= 1) release(); }, 1000);
  x.offs.push(function () { S.dead = true; release(); });
  return S;
}
function adv3Ease(k, dt) { return 1 - Math.pow(1 - k, dt * 60); } // a per-frame lerp factor at 60 fps, the same at any frame rate

/* ---------- paper cutout parallax ---------- */
var pcpN = 0;
demos['paper-cutout-parallax'] = function (st, x) {
  var id = 'pcpG' + (++pcpN), rnd = (function (s) { return function () { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; }; })(7);
  // far to near: depth, base line, amplitude, colour, trees
  var L = [
    { d: .16, y: 455, a: 55, c: '#c0739f', k: '#8a4f8c', t: 0 },
    { d: .3, y: 505, a: 60, c: '#9556a0', k: '#673a85', t: 0 },
    { d: .46, y: 560, a: 52, c: '#6d4196', k: '#472a72', t: 8 },
    { d: .64, y: 620, a: 46, c: '#4b2f82', k: '#2f1e5c', t: 0 },
    { d: .82, y: 672, a: 42, c: '#302163', k: '#1c1442', t: 6 },
    { d: 1, y: 735, a: 34, c: '#1a1340', k: '#0d0a24', t: 0 }
  ];
  function hill(l) {
    var f = [.004 + rnd() * .003, .011 + rnd() * .006, .027 + rnd() * .01], p = [rnd() * 6.3, rnd() * 6.3, rnd() * 6.3];
    function y(xx) { return l.y + l.a * (Math.sin(xx * f[0] + p[0]) * .62 + Math.sin(xx * f[1] + p[1]) * .28 + Math.sin(xx * f[2] + p[2]) * .1); }
    var top = '', xx;
    for (xx = -140; xx <= 1340; xx += 16) top += (xx === -140 ? 'M' : 'L') + xx + ' ' + y(xx).toFixed(1);
    var d = top + 'L1340 900L-140 900Z';
    for (var i = 0; i < l.t; i++) { // pines standing on the ridge
      var tx = 60 + (1080 / l.t) * (i + rnd() * .8), ty = y(tx) + 6, h = 52 + rnd() * 60 * l.d, w = h * .3;
      d += 'M' + (tx - w).toFixed(1) + ' ' + ty.toFixed(1) + 'L' + tx.toFixed(1) + ' ' + (ty - h).toFixed(1) + 'L' + (tx + w).toFixed(1) + ' ' + ty.toFixed(1) + 'Z';
      d += 'M' + (tx - w * .78).toFixed(1) + ' ' + (ty - h * .38).toFixed(1) + 'L' + tx.toFixed(1) + ' ' + (ty - h * 1.12).toFixed(1) + 'L' + (tx + w * .78).toFixed(1) + ' ' + (ty - h * .38).toFixed(1) + 'Z';
    }
    var gid = id + 'h' + Math.round(l.y); // paper lit from above: lighter at the ridge, darker lower down
    return '<linearGradient id="' + gid + '" gradientUnits="userSpaceOnUse" x1="0" y1="' + (l.y - l.a) + '" x2="0" y2="' + (l.y + l.a + 150) + '"><stop offset="0" stop-color="' + l.c + '"/><stop offset="1" stop-color="' + l.k + '"/></linearGradient>' +
      '<path d="' + d + '" fill="url(#' + gid + ')"/><path d="' + top + '" fill="none" stroke="rgba(255,222,236,.24)" stroke-width="2"/>';
  }
  function svg(inner) { return '<svg viewBox="0 0 1200 800" preserveAspectRatio="xMidYMax slice" aria-hidden="true">' + inner + '</svg>'; }
  var cloud = function (cx, cy, s) { return '<path fill="#7a4f8c" d="M' + (cx - 70 * s) + ' ' + cy + 'a' + 30 * s + ' ' + 30 * s + ' 0 0 1 ' + 38 * s + ' -' + 26 * s + 'a' + 40 * s + ' ' + 40 * s + ' 0 0 1 ' + 72 * s + ' -' + 6 * s + 'a' + 28 * s + ' ' + 28 * s + ' 0 0 1 ' + 30 * s + ' ' + 32 * s + 'z"/>'; };
  var html = '<div class="pcp" role="img" aria-label="Paper cutout landscape. Move the pointer and the layers shift by depth.">' +
    '<div class="pcp-sky"><svg aria-hidden="true"><filter id="' + id + '"><feTurbulence type="fractalNoise" baseFrequency=".85" numOctaves="2" stitchTiles="stitch"/><feColorMatrix values="0 0 0 0 1  0 0 0 0 .9  0 0 0 0 .85  0 0 0 .55 0"/></filter><rect width="100%" height="100%" filter="url(#' + id + ')"/></svg></div>' +
    '<div class="pcp-l pcp-sun" data-d=".05">' + svg('<defs><radialGradient id="' + id + 's"><stop offset="0" stop-color="#ffc58f" stop-opacity=".55"/><stop offset="1" stop-color="#ff8a6a" stop-opacity="0"/></radialGradient></defs><circle cx="790" cy="400" r="240" fill="url(#' + id + 's)"/><circle cx="790" cy="400" r="86" fill="#ffc690"/>') + '</div>' +
    '<div class="pcp-l pcp-cl" data-d=".1">' + svg(cloud(330, 300, 1.2) + cloud(960, 250, .9) + cloud(640, 340, .7)) + '</div>';
  L.forEach(function (l) { html += '<div class="pcp-l" data-d="' + l.d + '">' + svg(hill(l)) + '</div>'; });
  st.innerHTML = html + '<div class="pcp-frame"></div><span class="pcp-tag">6 LAYERS</span></div>';
  var root = st.firstChild, lays = [].slice.call(root.querySelectorAll('.pcp-l')), ds = lays.map(function (n) { return +n.getAttribute('data-d'); });
  var cur = { x: 0, y: 0 }, tgt = { x: 0, y: 0 }, over = false, last = 0, W = 1, H = 1, amp = RM ? .4 : 1;
  function dims() { W = root.clientWidth || 1; H = root.clientHeight || 1; }
  dims(); if ('ResizeObserver' in window) { var ro = new ResizeObserver(dims); ro.observe(root); x.offs.push(function () { ro.disconnect(); }); }
  x.pointer(root, {
    move: function (px, py, e, r) { over = true; tgt.x = clamp(px / r.width * 2 - 1, -1, 1); tgt.y = clamp(py / r.height * 2 - 1, -1, 1); },
    leave: function () { over = false; }
  });
  function paint() {
    var mx = W * .13 * amp, my = H * .055 * amp; // stays inside the overscan (15% sideways, 7% up and down)
    for (var i = 0; i < lays.length; i++) lays[i].style.transform = 'translate3d(' + (-cur.x * mx * ds[i]).toFixed(2) + 'px,' + (-cur.y * my * ds[i]).toFixed(2) + 'px,0)';
  }
  x.loop(function (t) {
    var dt = clamp((t - last) / 1000, 0, .05); last = t;
    if (!over) { if (RM) { tgt.x = 0; tgt.y = 0; } else { tgt.x = Math.sin(t / 2600) * .7; tgt.y = Math.sin(t / 3700) * .35; } }
    var k = adv3Ease(.08, dt), dx = tgt.x - cur.x, dy = tgt.y - cur.y;
    if (Math.abs(dx) + Math.abs(dy) < 1e-4) return;
    cur.x += dx * k; cur.y += dy * k; paint();
  });
  paint();
};
CODE['paper-cutout-parallax'] = '<!-- each layer: an oversized box with one SVG hill path -->\n<div class="scene">\n  <div class="layer" data-d=".16"><svg viewBox="0 0 1200 800" preserveAspectRatio="xMidYMax slice">\n    <path d="M-140 455 L... L1340 900 L-140 900Z" fill="#6a4688"/></svg></div>\n  <!-- ... five more, darker and nearer ... -->\n</div>\n\n.layer { position: absolute; inset: -7% -15%; will-change: transform; }\n/* each cut casts a soft shadow on the layer behind it */\n.layer svg { filter: drop-shadow(0 -4px 10px rgba(5, 2, 16, .8)); }\n\n// JS: near layers move most; only transforms change per frame\nconst layers = [...document.querySelectorAll(".layer")];\nconst cur = { x: 0, y: 0 }, tgt = { x: 0, y: 0 };\nscene.addEventListener("pointermove", e => {\n  const r = scene.getBoundingClientRect();\n  tgt.x = (e.clientX - r.left) / r.width * 2 - 1;\n  tgt.y = (e.clientY - r.top) / r.height * 2 - 1;\n});\n(function frame() {\n  cur.x += (tgt.x - cur.x) * 0.08; cur.y += (tgt.y - cur.y) * 0.08;\n  for (const l of layers) {\n    const d = +l.dataset.d;\n    l.style.transform = `translate3d(${-cur.x * 46 * d}px, ${-cur.y * 14 * d}px, 0)`; // 46px: about 13% of the width\n  }\n  requestAnimationFrame(frame);\n})();';

/* ---------- infinite tunnel ---------- */
var TNL_FS = [
  '#version 300 es',
  'precision highp float;',
  'uniform vec2 uRes, uOff; uniform float uT;',
  'out vec4 o;',
  'vec3 neon(float i) { float k = mod(i, 3.); return k < 1. ? vec3(1., .31, .64) : k < 2. ? vec3(.24, .88, 1.) : vec3(1., .82, .23); }',
  'void main() {',
  '  vec2 p = (gl_FragCoord.xy - .5 * uRes) / uRes.y;',
  '  float r0 = length(p);',
  // bend: every ring stays a circle; a ring of radius rho has its centre at uOff * (1 - rho / R), so deeper (smaller)
  // rings sit nearer the pointer. Solving |p - c(rho)| = rho for rho is one quadratic: no loop, no fold while |uOff| < R.
  '  const float R = .85;',
  '  vec2 A = p - uOff, Bv = uOff / R; float ab = dot(A, Bv), k = 1. - dot(Bv, Bv);',
  '  float rho = (ab + sqrt(max(ab * ab + k * dot(A, A), 0.))) / k;',
  '  if (rho < R) p = A + Bv * rho;',
  '  float r = max(length(p), 1e-3), px = 1. / uRes.y;',
  '  float u = atan(p.y, p.x) / 6.2831853 * 16.;',
  '  float z = .45 / r + uT, zr = z * 3.;',
  '  float fu = 16. * px / (6.2831853 * r), fz = 1.35 * px / (r * r);', // analytic pixel widths: no seam where atan wraps
  '  float gu = .5 - abs(fract(u) - .5), gz = .5 - abs(fract(zr) - .5);',
  '  float seam = max(1. - smoothstep(0., fu * 1.5 + .03, gu), 1. - smoothstep(0., fz * 1.5 + .04, gz));',
  '  float ri = floor(z + .5), rd = abs(fract(z + .5) - .5);',
  '  vec3 c = neon(ri);',
  '  float ring = 1. - smoothstep(0., max(fz * .7, .018), rd), halo = exp(-rd * 9.);',
  '  float rib = sin(fract(zr) * 3.14159);',
  '  float side = .65 + .35 * sin(floor(u) * 2.4 + mod(floor(zr), 45.) * 1.3);',
  '  vec3 panel = vec3(.1, .085, .2) * (.3 + .9 * rib) * side + c * halo * .5 * (.4 + .6 * rib);',
  '  vec3 col = panel * (1. - seam) + c * seam * (.22 + .8 * halo) + c * ring * 2.6;',
  '  float d4 = (.5 - abs(fract(u / 4. + .5) - .5)) * 4.;', // four rails of running lights
  '  float rail = 1. - smoothstep(0., fu * 2. + .05, d4);',
  '  float dash = smoothstep(.36, .3, abs(fract(z * 2. - uT * 1.6) - .5)) * (1. - smoothstep(.0, .5, fz * 6.));',
  '  col += vec3(.75, .88, 1.) * rail * dash * 1.4;',
  '  float fog = smoothstep(.02, .5, r); fog = pow(fog, 1.5);',
  '  col *= fog;',
  '  col += neon(floor(uT + .5) + 1.) * .06 * smoothstep(.2, .0, r);',
  '  col *= 1. - .3 * smoothstep(.55, 1.1, r0);',
  '  col = col / (1. + col * .45);',
  '  o = vec4(pow(col, vec3(.85)), 1.);',
  '}'
].join('\n');
demos['infinite-tunnel'] = function (st, x) {
  st.innerHTML = '<div class="tnl" role="img" aria-label="An endless glowing tunnel. Move the pointer to bend it."></div>';
  var root = st.firstChild, G = adv3Gl(x, root, { pre: 'tnl', fs: TNL_FS, uni: ['uRes', 'uOff', 'uT'], dpr: 1.5 });
  var tgt = { x: 0, y: 0 }, cur = RM ? { x: .35, y: -.2 } : { x: 0, y: 0 }, over = false, last = 0, T = 3.1; // reduced motion: start on the still pose, no drift in
  x.pointer(root, {
    move: function (px, py, e, r) { over = true; tgt.x = clamp(px / r.width * 2 - 1, -1, 1); tgt.y = clamp(py / r.height * 2 - 1, -1, 1); },
    leave: function () { over = false; }
  });
  x.loop(function (t) {
    var dt = clamp((t - last) / 1000, 0, .05); last = t;
    if (!G.ready() || !G.W) return;
    if (!over) { if (RM) { tgt.x = .35; tgt.y = -.2; } else { tgt.x = Math.sin(t / 2900) * .55; tgt.y = Math.sin(t / 2100 + 1) * .35; } }
    var k = adv3Ease(.06, dt); cur.x += (tgt.x - cur.x) * k; cur.y += (tgt.y - cur.y) * k;
    if (!RM) T = (T + dt * 1.25) % 15; // every pattern repeats at 15, so the wrap is seamless and floats stay exact
    var gl = G.gl, asp = G.W / G.H;
    gl.uniform2f(G.U.uRes, gl.drawingBufferWidth, gl.drawingBufferHeight);
    gl.uniform2f(G.U.uOff, cur.x * .27 * Math.min(asp, 1.6), -cur.y * .27); // shader y points up
    gl.uniform1f(G.U.uT, T);
    G.draw();
  });
};
CODE['infinite-tunnel'] = '// one fragment shader pass: polar mapping turns the screen into a tube\nuniform vec2 uRes, uOff;   // uOff: where the far end bends to (the pointer)\nuniform float uT;          // time = how far down the tube we are\nout vec4 outColor;\nvec3 neon(float i) { float k = mod(i, 3.); return k < 1. ? vec3(1., .31, .64) : k < 2. ? vec3(.24, .88, 1.) : vec3(1., .82, .23); }\n\nvoid main() {\n  vec2 p = (gl_FragCoord.xy - .5 * uRes) / uRes.y;\n  // bend: a ring of radius rho is centred at uOff * (1 - rho / R): deeper rings sit nearer the pointer.\n  // |p - c(rho)| = rho is one quadratic in rho, so each ring stays a circle.\n  const float R = .85;\n  vec2 A = p - uOff, B = uOff / R; float ab = dot(A, B), k = 1. - dot(B, B);\n  float rho = (ab + sqrt(ab * ab + k * dot(A, A))) / k;\n  if (rho < R) p = A + B * rho;\n  float r = length(p);\n  float u = atan(p.y, p.x) / 6.2831853 * 16.; // around the wall\n  float z = .45 / r + uT;                     // down the tunnel\n  float seams = smoothstep(.45, .5, abs(fract(u) - .5));\n  float ring  = smoothstep(.02, 0., abs(fract(z + .5) - .5));\n  vec3 c = neon(floor(z + .5));                // each ring its own colour\n  vec3 col = vec3(.05, .045, .09) + c * (seams * .35 + ring * 2.);\n  col *= pow(smoothstep(.02, .5, r), 1.5);   // fog to black at the centre\n  outColor = vec4(col, 1.);\n}';

/* ---------- starfield warp ---------- */
demos['starfield-warp'] = function (st, x) {
  st.innerHTML = '<div class="sfw" role="img" aria-label="Starfield. Press and hold to jump to warp speed."><div class="sfw-flash"></div><span class="sfw-hud">WARP <span class="sfw-bar"><i></i></span><span class="sfw-n">0.0</span></span></div>';
  var root = st.firstChild, flash = $('.sfw-flash', root), bar = $('.sfw-bar i', root), num = $('.sfw-n', root);
  var N = 600, S = new Float32Array(N * 3), Z0 = 1000, held = false, used = false, last = 0, cycle = 0, warp = 0, z = 0, lastN = '';
  var steer = { x: 0, y: 0 }, aim = { x: 0, y: 0 };
  function seed(i, far) { S[i * 3] = (Math.random() * 2 - 1) * 900; S[i * 3 + 1] = (Math.random() * 2 - 1) * 900; S[i * 3 + 2] = far ? Z0 * (.75 + Math.random() * .25) : 4 + Math.random() * Z0; }
  for (var i = 0; i < N; i++) seed(i, false);
  var cv = x.canvas(root, function () { first = true; });
  root.insertBefore(cv.c, root.firstChild);
  var first = true, cols = ['rgba(150,170,230,', 'rgba(205,220,255,', 'rgba(255,255,255,'];
  function down(e) { if (e.button > 0) return; held = true; used = true; try { root.setPointerCapture(e.pointerId); } catch (err) {} }
  function up() { held = false; }
  x.on(root, 'pointerdown', down); x.on(root, 'pointerup', up); x.on(root, 'pointercancel', up); x.on(root, 'lostpointercapture', up);
  x.on(root, 'contextmenu', function (e) { e.preventDefault(); });
  x.on(root, 'pointermove', function (e) { var r = root.getBoundingClientRect(); aim.x = clamp((e.clientX - r.left) / r.width * 2 - 1, -1, 1); aim.y = clamp((e.clientY - r.top) / r.height * 2 - 1, -1, 1); });
  x.on(root, 'pointerleave', function () { if (!held) { aim.x = 0; aim.y = 0; } });
  x.loop(function (t) {
    var dt = clamp((t - last) / 1000, 0, .05); last = t;
    var g = cv.g, w = cv.w, h = cv.h; if (!w) return;
    cycle += dt;
    var want = held ? 1 : (!used && !RM && cycle % 6 > 3.6 && cycle % 6 < 5.2) ? 1 : 0; // idle demo: a short jump every 6 s
    warp += (want - warp) * adv3Ease(want > warp ? .035 : .06, dt);
    var k = adv3Ease(.05, dt); steer.x += (aim.x - steer.x) * k; steer.y += (aim.y - steer.y) * k;
    var e = warp * warp * (3 - 2 * warp), speed = RM ? 0 : (85 + 2400 * e) * dt, cx = w / 2 + steer.x * w * .12, cy = h / 2 + steer.y * h * .12, f = Math.min(w, h) * .9;
    if (RM && !first && Math.abs(want - warp) < .002) return; // reduced motion: still frames only
    first = false;
    // a translucent clear leaves the trails; at warp it fades slower, so streaks grow longer
    g.globalCompositeOperation = 'source-over';
    g.fillStyle = 'rgba(4,4,10,' + (RM ? 1 : .55 - .3 * e).toFixed(3) + ')'; g.fillRect(0, 0, w, h);
    g.globalCompositeOperation = 'lighter'; g.lineCap = 'round';
    var paths = [new Path2D(), new Path2D(), new Path2D()], streak = RM ? 260 * e + 2 : speed + 2;
    for (var i = 0; i < N; i++) {
      var o = i * 3, sz = S[o + 2], nz = sz - speed;
      if (nz < 2) { seed(i, true); continue; }
      var x1 = cx + S[o] / nz * f, y1 = cy + S[o + 1] / nz * f;
      if (x1 < -50 || x1 > w + 50 || y1 < -50 || y1 > h + 50) { seed(i, true); continue; }
      var pz = nz + streak, x0 = cx + S[o] / pz * f, y0 = cy + S[o + 1] / pz * f;
      S[o + 2] = nz;
      var b = nz < Z0 * .22 ? 2 : nz < Z0 * .55 ? 1 : 0;
      if (x1 - x0 < .4 && x1 - x0 > -.4 && y1 - y0 < .4 && y1 - y0 > -.4) x0 -= .5;
      paths[b].moveTo(x0, y0); paths[b].lineTo(x1, y1);
    }
    for (b = 0; b < 3; b++) { g.strokeStyle = cols[b] + (.35 + b * .3).toFixed(2) + ')'; g.lineWidth = .7 + b * .6 + e * b * .5; g.stroke(paths[b]); }
    flash.style.opacity = (e * .9).toFixed(3); flash.style.setProperty('--cx', (cx / w * 100).toFixed(1) + '%'); flash.style.setProperty('--cy', (cy / h * 100).toFixed(1) + '%');
    bar.style.setProperty('--w', e.toFixed(3));
    var label = (e * 9.9).toFixed(1); if (label !== lastN) { num.textContent = label; lastN = label; }
  });
};
CODE['starfield-warp'] = '// 600 stars in one Float32Array: x, y, z. Canvas 2D, one path per brightness.\nconst N = 600, S = new Float32Array(N * 3);\nlet warp = 0, held = false;\nscene.onpointerdown = () => held = true;\nscene.onpointerup = scene.onpointercancel = () => held = false;\n\nfunction frame() {\n  warp += ((held ? 1 : 0) - warp) * 0.05;           // ease in and out of the jump\n  const speed = 1 + 40 * warp * warp;\n  g.globalCompositeOperation = "source-over";\n  g.fillStyle = `rgba(4,4,10,${0.55 - 0.3 * warp})`; // translucent clear = trails\n  g.fillRect(0, 0, w, h);\n  g.globalCompositeOperation = "lighter";\n  const paths = [new Path2D(), new Path2D(), new Path2D()];\n  for (let i = 0; i < N; i++) {\n    const o = i * 3, z = (S[o + 2] -= speed);\n    if (z < 2) { reset(i); continue; }\n    const zp = z + speed + 2;                          // where it was a moment ago\n    const b = z < 220 ? 2 : z < 550 ? 1 : 0;\n    paths[b].moveTo(w / 2 + S[o] / zp * f, h / 2 + S[o + 1] / zp * f);\n    paths[b].lineTo(w / 2 + S[o] / z * f,  h / 2 + S[o + 1] / z * f);\n  }\n  paths.forEach((p, b) => { g.strokeStyle = COLS[b]; g.lineWidth = 0.7 + b * 0.6; g.stroke(p); });\n  requestAnimationFrame(frame);\n}';


/* ===== advanced 4: scroll fly-through, point cloud morph, isometric voxel wave ===== */
/* A WebGL2 context that only lives while its tile is near the screen. It is made when the tile comes within 300 px and
   released (WEBGL_lose_context) 1.2 s after it leaves, so a page with many GL tiles stays under the browser's cap on live
   contexts. All demo state lives outside make(), so a rebuilt context carries on where the last one stopped. */
function adv4Gl(x, box, attrs, make, fail) {
  var cur = null, offT = 0, backT = 0, failed = false, near = !('IntersectionObserver' in window), quick = 0;
  function lose(gl) { if (gl.isContextLost()) return; var e = gl.getExtension('WEBGL_lose_context'); if (e) e.loseContext(); }
  function fit() {
    if (!cur) return;
    var dpr = Math.min(2, window.devicePixelRatio || 1), w = box.clientWidth, h = box.clientHeight; if (!w || !h) return;
    var pw = Math.round(w * dpr), ph = Math.round(h * dpr);
    if (cur.cv.width !== pw || cur.cv.height !== ph) { cur.cv.width = pw; cur.cv.height = ph; }
    cur.r.fit(pw, ph, w, h, dpr);
    if (!cur.dead) cur.r.draw(); // setting a canvas size clears it: draw now, so a resize never shows an empty frame
  }
  function up() {
    if (cur || failed || !box.isConnected || !glbTake(box, down, again)) return;
    var cv = document.createElement('canvas'), gl = null, r = null;
    cv.className = 'adv4-cv'; cv.setAttribute('aria-hidden', 'true');
    try { gl = cv.getContext('webgl2', attrs); } catch (e) { gl = null; }
    if (gl) { try { r = make(gl, cv); } catch (e) { r = null; } }
    if (!r) { if (gl) lose(gl); glbGive(box); failed = true; fail(); return; }
    box.insertBefore(cv, box.firstChild);
    var me = cur = { gl: gl, cv: cv, r: r, dead: false, born: performance.now() };
    cv.addEventListener('webglcontextlost', function (e) {
      e.preventDefault(); me.dead = true; if (cur !== me) return; // a normal release also fires this
      // lost while on screen (GPU reset, or the browser took it back): build a new one, at most 3 times in quick succession
      quick = performance.now() - me.born < 2000 ? quick + 1 : 0;
      if (cur === me && quick < 3) { clearTimeout(backT); backT = setTimeout(function () { if (cur === me) { down(); if (near) up(); } }, 400); }
    });
    fit();
  }
  function again() { if (near) up(); }
  function down() { glbGive(box); if (!cur) return; var c = cur; cur = null; lose(c.gl); c.cv.remove(); }
  if ('ResizeObserver' in window) { var ro = new ResizeObserver(fit); ro.observe(box); x.offs.push(function () { ro.disconnect(); }); }
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (en) {
      near = en[en.length - 1].isIntersecting;
      if (near) { clearTimeout(offT); if (cur && cur.dead) down(); up(); }
      else { clearTimeout(offT); offT = setTimeout(down, 700); }
    }, { rootMargin: '120px' });
    io.observe(box); x.offs.push(function () { io.disconnect(); });
  } else setTimeout(up, 0);
  x.offs.push(function () { clearTimeout(offT); clearTimeout(backT); down(); });
  return {
    draw: function () { if (!cur && near) up(); /* the budget took it, or made it wait */ if (cur && !cur.dead && cur.cv.width) cur.r.draw(); },
    age: function () { return cur && !cur.dead ? performance.now() - cur.born : 0; }
  };
}
function adv4Prog(gl, vs, fs) {
  function sh(type, src) { var s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s)); return s; }
  var p = gl.createProgram(); gl.attachShader(p, sh(gl.VERTEX_SHADER, vs)); gl.attachShader(p, sh(gl.FRAGMENT_SHADER, fs)); gl.linkProgram(p);
  if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error('link');
  var u = {}, n = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS);
  for (var i = 0; i < n; i++) { var nm = gl.getActiveUniform(p, i).name; u[nm] = gl.getUniformLocation(p, nm); }
  return { p: p, u: u };
}
function adv4Sm(v) { v = clamp(v, 0, 1); return v * v * (3 - 2 * v); }

/* ---------- scroll: scroll fly-through ---------- */
var SFT_ITEMS = [
  ['c', -1, 'Arrival', '01', 'radial-gradient(80% 90% at 20% 20%, #c8ff2e, transparent 60%), linear-gradient(135deg, #1f6b5a, #0f2d3a)'],
  ['c', 1, 'Signal', '02', 'radial-gradient(70% 80% at 80% 30%, #ff4fa3, transparent 62%), linear-gradient(135deg, #4b2a8a, #1a1236)'],
  ['w', 0, 'DEPTH', '', ''],
  ['c', -1, 'Drift', '03', 'radial-gradient(90% 70% at 30% 80%, #3de0ff, transparent 60%), linear-gradient(160deg, #213a7a, #0c1430)'],
  ['t', 1, 'z  -1 840 px', '', ''],
  ['c', 1, 'Orbit', '04', 'conic-gradient(from 200deg at 60% 55%, #ffd23a, #ff7a3d, #9a7bff, #ffd23a)'],
  ['c', -1, 'Prism', '05', 'linear-gradient(120deg, #9a7bff, #3de0ff 55%, #4dffb0)'],
  ['w', 0, 'FOCUS', '', 'sft-w2'],
  ['c', 1, 'Haze', '06', 'radial-gradient(90% 90% at 70% 70%, #ff7a3d, transparent 60%), linear-gradient(135deg, #4a1630, #160a14)'],
  ['t', -1, 'fog  0.62', '', ''],
  ['c', -1, 'Bloom', '07', 'radial-gradient(60% 70% at 40% 40%, #ff9ecf, transparent 65%), linear-gradient(135deg, #5b2a6e, #1c1030)'],
  ['c', 1, 'Echo', '08', 'radial-gradient(80% 80% at 60% 30%, #4dffb0, transparent 60%), linear-gradient(135deg, #14504a, #0a1a1c)']
];
demos['scroll-fly-through'] = function (st, x) {
  var h = '';
  SFT_ITEMS.forEach(function (it) {
    var inner = it[0] === 'c' ? '<div class="sft-card"><i style="--g:' + it[4] + '"></i><b>' + it[2] + '</b><span>' + it[3] + ' / chapter</span></div>'
      : it[0] === 'w' ? '<div class="sft-word ' + it[4] + '">' + it[2] + '</div>' : '<div class="sft-tag">' + it[2] + '</div>';
    h += '<div class="sft-it"><div class="sft-in">' + inner + '</div></div>';
  });
  st.innerHTML = '<div class="sft" role="img" aria-label="Scroll fly-through. The view auto scrolls, and the camera flies forward through cards placed at different depths, which come out of the fog and pass by.">' +
    '<div class="sft-glow"></div><canvas class="sft-fc" aria-hidden="true"></canvas><div class="sft-view">' + h + '</div>' +
    '<div class="sft-hud" aria-hidden="true"><span class="sft-ms"><i></i></span><span class="sft-z">0 px</span></div></div>';
  var box = st.firstChild, view = $('.sft-view', st), fc = $('.sft-fc', st), fx = fc.getContext('2d'), dpr = 1, dot = $('.sft-ms i', st), zl = $('.sft-z', st);
  var items = [].slice.call(st.querySelectorAll('.sft-it')).map(function (n, i) { return { n: n, it: SFT_ITEMS[i], o: -1, bl: -1 }; });
  var W = 0, H = 0, P = 0, gap = 0, L = 0, near = 0, gs = 0;
  function fit() {
    var w = box.clientWidth, hh = box.clientHeight; if (!w || !hh) return;
    var first = !W; W = w; H = hh; P = W * .95; gap = W * .42; L = gap * items.length; near = P * .55; gs = gap / 2;
    view.style.perspective = P.toFixed(0) + 'px';
    dpr = Math.min(2, window.devicePixelRatio || 1); fc.width = Math.round(W * dpr); fc.height = Math.round(H * dpr);
    if (first) p = gap * (RM ? 4.55 : 3.2);
    dirty = true;
  }
  var p = 0, v = 0, acc = 1.2, kick = 0, last = 0, dirty = true;
  /* the floor grid, projected by hand on a 2D canvas: anti-aliased lines whose alpha falls as they crowd
     together in the distance, so nothing shimmers or forms moire while the camera moves */
  function fade(f) { return f < .1 ? f / .1 : f < .26 ? 1 : f < .7 ? 1 - (f - .26) / .44 : 0; }
  function drawFloor() {
    var cx = W / 2, hy = H * .42, ch = H * .3, d0 = P - near, far = L * .7, off = p % gs, prev = null;
    fx.setTransform(dpr, 0, 0, dpr, 0, 0); fx.clearRect(0, 0, W, H); fx.lineWidth = 1;
    function sy(d) { return hy + ch * P / d; }
    for (var k = 0; ; k++) {   // cross lines, near to far
      var sd = k * gs - off; if (sd < 0) continue; if (sd > far) break;
      var y = sy(d0 + sd), gapPx = prev == null ? 99 : prev - y; prev = y;
      var a = .5 * fade(sd / L) * clamp((gapPx - 1.5) / 5, 0, 1); if (a < .01 || y > H + 1) continue;
      fx.strokeStyle = 'rgba(154,123,255,' + a.toFixed(3) + ')';
      fx.beginPath(); fx.moveTo(0, y); fx.lineTo(W, y); fx.stroke();
    }
    var span = Math.ceil((W * 1.6) / gs);
    for (var j = -span; j <= span; j++) {   // rails toward the vanishing point, in short pieces to carry the fade
      var X = j * gs, SEG = 22;
      for (var q = 0; q < SEG; q++) {
        var s0 = far * q / SEG, s1 = far * (q + 1) / SEG, am = .32 * fade((s0 + s1) / 2 / L);
        var x0 = cx + X * P / (d0 + s0), x1 = cx + X * P / (d0 + s1);
        if (am < .01 || Math.max(x0, x1) < -2 || Math.min(x0, x1) > W + 2) continue;
        var dens = clamp((gs * P / (d0 + s1) - 1.5) / 5, 0, 1); if (dens < .02) continue;
        fx.strokeStyle = 'rgba(61,224,255,' + (am * dens).toFixed(3) + ')';
        fx.beginPath(); fx.moveTo(x0, sy(d0 + s0)); fx.lineTo(x1, sy(d0 + s1)); fx.stroke();
      }
    }
  }
  if ('ResizeObserver' in window) { var ro = new ResizeObserver(fit); ro.observe(box); x.offs.push(function () { ro.disconnect(); }); }
  fit();
  x.loop(function (t) {
    var dt = last ? clamp((t - last) / 1000, 0, .05) : 0; last = t;
    if (!W) { fit(); if (!W) return; }
    if (!RM) {
      // a scroll flick every 2.1 s (fast, then it glides out), on top of a slow drift: it reads as someone scrolling
      acc += dt; if (acc >= 2.1) { acc -= 2.1; v += W * 1.3; kick = 1; }
      v += (W * .06 - v) * (1 - Math.exp(-dt * 1.5)); p += v * dt; kick *= Math.exp(-dt * 4);
      dirty = true;
    }
    if (!dirty) return; dirty = false;
    for (var i = 0; i < items.length; i++) {
      var I = items[i], u = ((p - i * gap) % L + L) % L, z = near - L + u;
      var a = adv4Sm((z - (near - L)) / (L * .38)), b = adv4Sm((near - z) / (P * .32)), o = a * b;
      var X = I.it[1] * W * (I.it[0] === 't' ? .17 : .25), Y = H * (I.it[0] === 'w' ? -.2 : I.it[0] === 't' ? .2 : .04);
      I.n.style.transform = 'translate3d(' + X.toFixed(1) + 'px,' + Y.toFixed(1) + 'px,' + z.toFixed(1) + 'px)';
      var oq = Math.round(o * 200) / 200; if (oq !== I.o) { I.o = oq; I.n.style.opacity = oq; I.n.style.visibility = oq ? '' : 'hidden'; }
      var bl = Math.round(((1 - a) * 4 + (1 - b) * 2.5) * 2) / 2; if (bl !== I.bl) { I.bl = bl; I.n.style.filter = bl ? 'blur(' + bl + 'px)' : 'none'; }
    }
    drawFloor();
    dot.style.transform = 'translateY(' + (kick * .5).toFixed(3) + 'em)'; dot.style.opacity = (.45 + kick * .55).toFixed(2);
    zl.textContent = Math.round(p).toLocaleString('en-US').replace(/,/g, ' ') + ' px';
  });
};
CODE['scroll-fly-through'] = '/* HTML: <div class="view"><div class="item">...</div> x 12</div> */\n.view { perspective: 600px; perspective-origin: 50% 42%; }\n.item { position: absolute; left: 50%; top: 42%; will-change: transform, opacity; }\n\n// JS: each item sits at its own depth. Scroll moves them all toward the camera,\n// and an item that passes the camera wraps to the far end (an endless corridor).\nconst gap = 260, L = gap * items.length, near = 330;   // near: where an item has faded out\nfunction render(scroll) {\n  items.forEach((el, i) => {\n    const z = near - L + (((scroll - i * gap) % L) + L) % L;\n    const fogIn  = smooth((z - (near - L)) / (L * .38));   // 0 in the far fog, 1 when close\n    const fadeOut = smooth((near - z) / 190);              // 0 just before it reaches the camera\n    el.style.transform = `translate3d(${el.dataset.x}px, ${el.dataset.y}px, ${z}px)`;\n    el.style.opacity = fogIn * fadeOut;\n    el.style.filter = `blur(${(1 - fogIn) * 4}px)`;\n  });\n}\nconst smooth = v => (v = Math.min(1, Math.max(0, v)), v * v * (3 - 2 * v));\naddEventListener("scroll", () => render(scrollY));';

/* ---------- motion: point cloud morph ---------- */
var PCM_N = 20000, PCM_LOW = 8000, PCM_NAMES = ['sphere', 'knot', 'word'];
function pcmShapes(N) {
  var A = new Float32Array(N * 3), B = new Float32Array(N * 3), C = new Float32Array(N * 3), S = new Float32Array(N), i, k, g = Math.PI * (3 - Math.sqrt(5));
  var ord = new Uint32Array(N), sw; for (i = 0; i < N; i++) ord[i] = i;
  for (i = N - 1; i > 0; i--) { k = Math.random() * (i + 1) | 0; sw = ord[i]; ord[i] = ord[k]; ord[k] = sw; } // shuffled, so the first 8 000 points still cover the whole sphere
  for (i = 0; i < N; i++) { // Fibonacci sphere, with a thin random shell
    var y = 1 - 2 * (ord[i] + .5) / N, r = Math.sqrt(1 - y * y), th = g * ord[i], rr = 1.02 + (Math.random() - .5) * .05;
    A[i * 3] = Math.cos(th) * r * rr; A[i * 3 + 1] = y * rr; A[i * 3 + 2] = Math.sin(th) * r * rr; S[i] = Math.random();
  }
  for (i = 0; i < N; i++) { // (2,3) torus knot with a round tube
    var ph = Math.random() * Math.PI * 2, q = 3 * ph, R = .62 + .28 * Math.cos(q);
    var a = Math.random() * Math.PI * 2, tb = .085 * Math.sqrt(Math.random());
    B[i * 3] = R * Math.cos(2 * ph) + Math.cos(a) * tb; B[i * 3 + 1] = R * Math.sin(2 * ph) + Math.sin(a) * tb; B[i * 3 + 2] = .28 * Math.sin(q) + Math.sin(a + 1.3) * tb;
  }
  // the word, sampled from an offscreen 2D canvas (a system font, so no web font has to be loaded first)
  var cw = 640, ch = 240, c = document.createElement('canvas'), g2 = c.getContext('2d'), pts = [];
  c.width = cw; c.height = ch;
  g2.fillStyle = '#fff'; g2.textAlign = 'center'; g2.textBaseline = 'middle'; g2.font = '900 190px "Segoe UI", system-ui, Arial, sans-serif';
  g2.fillText('FORM', cw / 2, ch / 2 + 8);
  var d = g2.getImageData(0, 0, cw, ch).data, x0 = cw, x1 = 0, y0 = ch, y1 = 0;
  for (var yy = 0; yy < ch; yy += 2) for (var xx = 0; xx < cw; xx += 2) if (d[(yy * cw + xx) * 4 + 3] > 128) { pts.push(xx, yy); if (xx < x0) x0 = xx; if (xx > x1) x1 = xx; if (yy < y0) y0 = yy; if (yy > y1) y1 = yy; }
  if (pts.length < 40) { C.set(A); } else {
    var sc = 2.7 / Math.max(1, x1 - x0), cx = (x0 + x1) / 2, cy = (y0 + y1) / 2;
    for (i = 0; i < N; i++) {
      k = (Math.random() * pts.length / 2 | 0) * 2;
      C[i * 3] = (pts[k] + Math.random() * 2 - cx) * sc; C[i * 3 + 1] = -(pts[k + 1] + Math.random() * 2 - cy) * sc; C[i * 3 + 2] = (Math.random() - .5) * .14;
    }
  }
  return { pos: [A, B, C], seed: S };
}
demos['point-cloud-morph'] = function (st, x) {
  st.innerHTML = '<div class="pcm" tabindex="0" role="img" aria-label="Point cloud. Points flow between a sphere, a torus knot and a word. Move the pointer through it to scatter the points; click, Enter or Space morphs to the next shape now.">' +
    '<span class="pcm-lb" aria-hidden="true"><b class="pcm-sh">sphere</b><span class="pcm-n">20 000 points</span></span></div>';
  var box = st.firstChild, shL = $('.pcm-sh', st), nL = $('.pcm-n', st), SH = pcmShapes(PCM_N);
  var S = { s: 0, u: 0, hold: .6, go: false, T: 3, n: PCM_N, fr: [], mx: 0, my: 0, tx: 0, ty: 0, h: 0, ht: 0, W: 1, H: 1, dpr: 1, lb: '' };
  var VS = '#version 300 es\nin vec3 aA; in vec3 aB; in float aS;\nuniform float uU, uT, uH, uSize, uYaw, uPitch; uniform vec2 uM, uK, uI;\nout vec3 vC; out float vA;\n' +
    'void main() {\n' +
    '  float k = clamp(uU * 1.35 - aS * .35, 0., 1.); k = k * k * (3. - 2. * k);\n' + // each point leaves a little later than the last
    '  vec3 p = mix(aA, aB, k), q = p * 2.3 + vec3(uT * .31, uT * .27, uT * .23) + aS * 6.283;\n' +
    '  float tr = sin(3.14159 * k);\n' +
    '  p += vec3(sin(q.y), sin(q.z), sin(q.x)) * .02 + vec3(sin(q.z * 1.7 + aS * 9.), cos(q.x * 1.3 + aS * 4.), sin(q.y * 1.9)) * .3 * tr;\n' + // drift, and a swirl in flight
    '  float g = clamp(p.y * .42 + .5 + (aS - .5) * .25, 0., 1.);\n' +
    '  float cy = cos(uYaw), sy = sin(uYaw), cp = cos(uPitch), sp = sin(uPitch);\n' +
    '  p = vec3(cy * p.x + sy * p.z, p.y, -sy * p.x + cy * p.z);\n' +
    '  p = vec3(p.x, cp * p.y - sp * p.z, sp * p.y + cp * p.z);\n' +
    '  float z = p.z + 3.4;\n' +
    '  vec2 n = p.xy * 2.05 / z * uI;\n' + // perspective, scaled by the short side
    '  vec2 dv = (n - uM) * uK; float dl = length(dv);\n' +
    '  float push = uH * .17 * exp(-dl * dl / .05);\n' + // scatter away from the pointer
    '  vec2 dir = normalize(dv + vec2(sin(aS * 91.), cos(aS * 57.)) * dl * .7 + 1e-5);\n' + // a little random spread, so no hard ring
    '  n += dir * push * (.55 + aS * .9) * uI;\n' +
    '  gl_Position = vec4(n, 0., 1.);\n' +
    '  gl_PointSize = uSize * 3.4 / z * (aS > .985 ? 1.9 : 1.);\n' +
    '  vec3 c1 = vec3(.24, .88, 1.), c2 = vec3(.6, .48, 1.), c3 = vec3(1., .31, .64);\n' +
    '  vC = g < .5 ? mix(c1, c2, g * 2.) : mix(c2, c3, g * 2. - 1.);\n' +
    '  vA = (.3 + .32 * clamp(1.6 - z / 3.4 * .9, 0., 1.)) * (1. + push * 1.5) * (aS > .985 ? 1.6 : 1.);\n' +
    '}';
  var FS = '#version 300 es\nprecision mediump float;\nin vec3 vC; in float vA; out vec4 o;\nvoid main() { vec2 d = gl_PointCoord - .5; float r = dot(d, d) * 4.; if (r > 1.) discard; float a = exp(-r * 3.2) * vA; o = vec4(vC * a, a); }';
  function label() {
    var t = S.u > 0 ? PCM_NAMES[S.s] + ' → ' + PCM_NAMES[(S.s + 1) % 3] : PCM_NAMES[S.s];
    if (t !== S.lb) { S.lb = t; shL.textContent = t; }
  }
  function fail() { $('.pcm-lb', box).hidden = true; box.insertAdjacentHTML('beforeend', '<p class="adv4-fb">This browser has no WebGL2, so the point cloud cannot run here.</p>'); }
  var GL = adv4Gl(x, box, { alpha: true, premultipliedAlpha: true, antialias: false, depth: false, stencil: false }, function (gl) {
    var P = adv4Prog(gl, VS, FS), vao = gl.createVertexArray(), bufs = SH.pos.map(function (a) { var b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, a, gl.STATIC_DRAW); return b; });
    var sb = gl.createBuffer(), la = gl.getAttribLocation(P.p, 'aA'), lb = gl.getAttribLocation(P.p, 'aB'), ls = gl.getAttribLocation(P.p, 'aS'), bound = -1;
    gl.bindVertexArray(vao);
    gl.bindBuffer(gl.ARRAY_BUFFER, sb); gl.bufferData(gl.ARRAY_BUFFER, SH.seed, gl.STATIC_DRAW); gl.enableVertexAttribArray(ls); gl.vertexAttribPointer(ls, 1, gl.FLOAT, false, 0, 0);
    gl.enableVertexAttribArray(la); gl.enableVertexAttribArray(lb);
    function bind() { // re-point the two attributes at the from and to shapes (no re-upload)
      gl.bindBuffer(gl.ARRAY_BUFFER, bufs[S.s]); gl.vertexAttribPointer(la, 3, gl.FLOAT, false, 0, 0);
      gl.bindBuffer(gl.ARRAY_BUFFER, bufs[(S.s + 1) % 3]); gl.vertexAttribPointer(lb, 3, gl.FLOAT, false, 0, 0); bound = S.s;
    }
    gl.useProgram(P.p); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE); gl.clearColor(0, 0, 0, 0);
    return {
      fit: function (pw, ph, w, h, dpr) { gl.viewport(0, 0, pw, ph); S.W = w; S.H = h; S.dpr = dpr; },
      draw: function () {
        gl.bindVertexArray(vao); if (bound !== S.s) bind();
        var m = Math.min(S.W, S.H), u = P.u;
        gl.uniform2f(u.uK, S.W / m, S.H / m); gl.uniform2f(u.uI, m / S.W, m / S.H);
        gl.uniform1f(u.uU, S.u); gl.uniform1f(u.uT, S.T); gl.uniform1f(u.uH, S.h); gl.uniform2f(u.uM, S.mx, S.my);
        gl.uniform1f(u.uSize, 2.1 * S.dpr * clamp(m / 330, .8, 1.7) * (S.n < PCM_N ? 1.45 : 1)); // fewer points are drawn larger
        gl.uniform1f(u.uYaw, Math.sin(S.T * .32) * .55); gl.uniform1f(u.uPitch, .16 + Math.sin(S.T * .21) * .1);
        gl.clear(gl.COLOR_BUFFER_BIT); gl.drawArrays(gl.POINTS, 0, S.n);
      }
    };
  }, fail);
  function aim(e) { var r = box.getBoundingClientRect(); if (!r.width) return; S.tx = (e.clientX - r.left) / r.width * 2 - 1; S.ty = 1 - (e.clientY - r.top) / r.height * 2; if (!S.ht && S.h < .02) { S.mx = S.tx; S.my = S.ty; } S.ht = 1; } // jump only when the old scatter has closed
  function off() { S.ht = 0; }
  x.on(box, 'pointermove', aim); x.on(box, 'pointerdown', aim);
  x.on(box, 'pointerleave', off); x.on(box, 'pointercancel', off);
  x.on(box, 'pointerup', function (e) { if (e.pointerType !== 'mouse') off(); });
  x.on(box, 'click', function () { S.go = true; });
  x.on(box, 'keydown', function (e) { if ((e.key === 'Enter' || e.key === ' ') && !e.altKey && !e.ctrlKey && !e.metaKey) { e.preventDefault(); S.go = true; } });
  var last = 0;
  x.loop(function (t) {
    var raw = last ? t - last : 0, dt = last ? clamp(raw / 1000, 0, .05) : .016; last = t;
    if (!RM) {
      S.T += dt;
      if (S.u === 0) { S.hold += dt; if (S.hold >= 2.2 || S.go) { S.go = false; S.hold = 0; S.u = 1e-4; } }
      else { S.go = false; S.u = Math.min(1, S.u + dt / 2); if (S.u >= 1) { S.s = (S.s + 1) % 3; S.u = 0; } } // the new from is the old to: no jump. A click in flight is dropped, so each shape still gets its hold
    } else if (S.go) { S.go = false; S.s = (S.s + 1) % 3; S.u = 0; }
    var k = RM ? 1 : 1 - Math.exp(-dt * 10);
    S.mx += (S.tx - S.mx) * k; S.my += (S.ty - S.my) * k; S.h += (S.ht - S.h) * (RM ? 1 : 1 - Math.exp(-dt * 5));
    label(); GL.draw();
    // adaptive: if this tile cannot hold 50 fps, draw 8 000 points (average of 60 clean frames, not in the first second)
    if (S.n === PCM_N && raw > 0 && raw < 250 && GL.age() > 1000) {
      S.fr.push(Math.min(raw, 50)); // capped, so one hitch cannot trigger it
      if (S.fr.length >= 60) { var sum = 0; S.fr.forEach(function (f) { sum += f; }); if (sum / S.fr.length > 20) { S.n = PCM_LOW; nL.textContent = '8 000 points'; } S.fr.length = 0; }
    }
  });
};
CODE['point-cloud-morph'] = '// WebGL2, gl.POINTS. Three target shapes are built once (sphere, torus knot, text sampled\n// from a 2D canvas) and uploaded as buffers; the two attributes point at "from" and "to".\nin vec3 aFrom; in vec3 aTo; in float aSeed;\nuniform float uMorph, uTime, uHover; uniform vec2 uMouse;\nvoid main() {\n  float k = clamp(uMorph * 1.35 - aSeed * .35, 0., 1.);  // each point starts a little later\n  k = k * k * (3. - 2. * k);\n  vec3 p = mix(aFrom, aTo, k);\n  p += sin(p.yzx * 2.3 + uTime) * .3 * sin(3.14159 * k);  // swirl while in flight\n  vec2 n = project(rotate(p));\n  vec2 d = n - uMouse; float l = length(d);\n  n += d / l * uHover * .17 * exp(-l * l / .05);           // scatter away from the pointer\n  gl_Position = vec4(n, 0., 1.);\n  gl_PointSize = 2. * dpr * 3.4 / depth;\n}\n// fragment: soft round dot, premultiplied colour; blendFunc(ONE, ONE) makes it glow\n\n// JS: hold 2.2 s, morph over 2 s, then the old "to" becomes the new "from"\nif (morph >= 1) { shape = (shape + 1) % 3; morph = 0; bindAttribs(shape, (shape + 1) % 3); }';

/* ---------- depth: isometric voxel wave ---------- */
var IVW_N = 14;
function ivwPal(t) { // violet floor, cyan mid, mint crest
  var A = [[42, 30, 96], [124, 92, 255], [61, 224, 255], [77, 255, 176]], f = clamp(t, 0, 1) * 3, i = Math.min(2, Math.floor(f)), u = f - i, a = A[i], b = A[i + 1];
  return [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u];
}
demos['isometric-voxel-wave'] = function (st, x) {
  st.innerHTML = '<div class="ivw" tabindex="0" role="img" aria-label="Isometric voxel wave. A grid of cubes rises and falls in a wave. Move the pointer over it, or use the arrow keys, to move where the wave starts; click or Enter for a splash."><span class="ivw-lb" aria-hidden="true">source <b>7, 7</b></span></div>';
  var box = st.firstChild, lbB = $('.ivw-lb b', st), N = IVW_N;
  var COL = [], NC = 40; for (var q = 0; q < NC; q++) { var c = ivwPal(q / (NC - 1)); COL.push(['rgb(' + c.map(Math.round) + ')', 'rgb(' + c.map(function (v) { return Math.round(v * .58); }) + ')', 'rgb(' + c.map(function (v) { return Math.round(v * .36); }) + ')']); }
  var NOI = []; for (var i0 = 0; i0 < N * N; i0++) NOI.push(Math.random());
  var tw = 0, th = 0, ox = 0, oy = 0, W = 0, H = 0;
  var cv = x.canvas(box, function (o) {
    W = o.w; H = o.h;
    tw = Math.min(W * .84 / N, H * .82 * 2 / (N + 4.4)); th = tw / 2;
    ox = W / 2; oy = (H - (N * th + 4.4 * th)) / 2 + 4.4 * th; dirty = true;
  });
  var S = { si: 6.5, sj: 6.5, ti: 6.5, tj: 6.5, on: false, kb: false, T: 0, sp: [], lb: '' }, dirty = true;
  function cell(e) {
    var r = box.getBoundingClientRect(), mx = e.clientX - r.left - ox, my = e.clientY - r.top - oy + th * 1.4; // read on a plane at mid height
    var a = mx / (tw / 2), b = my / (th / 2) - 1;
    return [clamp((a + b) / 2, -1, N), clamp((b - a) / 2, -1, N)];
  }
  x.on(box, 'pointermove', function (e) { if (!tw) return; var c = cell(e); S.ti = c[0]; S.tj = c[1]; S.on = true; S.kb = false; dirty = true; });
  function off() { S.on = false; dirty = true; }
  x.on(box, 'pointerleave', off); x.on(box, 'pointercancel', off);
  x.on(box, 'pointerup', function (e) { if (e.pointerType !== 'mouse') off(); });
  function splash(i, j) { if (RM) return; S.sp.push({ i: i, j: j, t: 0 }); if (S.sp.length > 4) S.sp.shift(); }
  x.on(box, 'click', function (e) { if (!tw) return; var c = cell(e); splash(c[0], c[1]); });
  x.on(box, 'keydown', function (e) {
    var d = { ArrowLeft: [-1, 1], ArrowRight: [1, -1], ArrowUp: [-1, -1], ArrowDown: [1, 1] }[e.key];
    if (e.altKey || e.ctrlKey || e.metaKey) return;
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); splash(S.ti, S.tj); return; }
    if (!d) return; e.preventDefault();
    if (!S.kb) { S.ti = Math.round(S.si); S.tj = Math.round(S.sj); }
    S.kb = S.on = true; S.ti = clamp(Math.round(S.ti) + d[0], 0, N - 1); S.tj = clamp(Math.round(S.tj) + d[1], 0, N - 1); dirty = true;
  });
  x.on(box, 'blur', function () { if (S.kb) { S.kb = false; S.on = false; } });
  var last = 0, Z = new Float32Array(N * N);
  x.loop(function (t) {
    var dt = last ? clamp((t - last) / 1000, 0, .05) : .016; last = t;
    if (!W) return;
    if (!RM) S.T += dt;
    // wave source: eases toward the pointed cell; with no pointer it drifts slowly round the middle
    var gi = S.on ? S.ti : 6.5 + Math.cos(S.T * .35) * 3.2, gj = S.on ? S.tj : 6.5 + Math.sin(S.T * .35) * 3.2;
    var k = RM ? 1 : 1 - Math.exp(-dt * (S.on ? 6 : 1.5));
    S.si += (gi - S.si) * k; S.sj += (gj - S.sj) * k;
    if (RM && !dirty) return; dirty = false;
    var lb = Math.round(clamp(S.si, 0, N - 1)) + ', ' + Math.round(clamp(S.sj, 0, N - 1)); if (lb !== S.lb) { S.lb = lb; lbB.textContent = lb; }
    for (var s = S.sp.length - 1; s >= 0; s--) { S.sp[s].t += dt; if (S.sp[s].t > 2.2) S.sp.splice(s, 1); }
    var i, j, idx;
    for (i = 0; i < N; i++) for (j = 0; j < N; j++) {
      var d = Math.hypot(i - S.si, j - S.sj), z = .5 + .5 * Math.sin(d * .95 - S.T * 3.1);
      z = z / (1 + d * .06) + NOI[i * N + j] * .12;
      for (s = 0; s < S.sp.length; s++) { var P = S.sp[s], dd = Math.hypot(i - P.i, j - P.j) - P.t * 7; z += 1.1 * Math.exp(-dd * dd * .5) * (1 - P.t / 2.2); }
      Z[i * N + j] = clamp(z, 0, 1.7);
    }
    var g = cv.g, hw = tw / 2 * .9, hh = th / 2 * .9;
    g.clearRect(0, 0, W, H);
    // soft floor shadow
    g.fillStyle = 'rgba(0,0,0,.35)'; g.beginPath(); g.moveTo(ox, oy - th * .2); g.lineTo(ox + N * tw / 2 + 6, oy + N * th / 2); g.lineTo(ox, oy + N * th + th * .2); g.lineTo(ox - N * tw / 2 - 6, oy + N * th / 2); g.fill();
    g.lineWidth = 1; g.strokeStyle = 'rgba(255,255,255,.16)';
    // painter's order: back to front by diagonal (i + j); cubes on one diagonal never overlap
    for (var sd = 0; sd <= 2 * (N - 1); sd++) {
      g.beginPath();
      for (i = Math.max(0, sd - N + 1); i <= Math.min(N - 1, sd); i++) {
        j = sd - i; idx = i * N + j;
        var zz = Z[idx], hz = th * (.4 + zz * 2.3), sx = ox + (i - j) * tw / 2, sy = oy + (i + j + 1) * th / 2, cc = COL[Math.round(clamp(zz / 1.3, 0, 1) * (NC - 1))];
        g.fillStyle = cc[1]; g.beginPath(); g.moveTo(sx - hw, sy - hz); g.lineTo(sx, sy + hh - hz); g.lineTo(sx, sy + hh); g.lineTo(sx - hw, sy); g.fill();
        g.fillStyle = cc[2]; g.beginPath(); g.moveTo(sx + hw, sy - hz); g.lineTo(sx, sy + hh - hz); g.lineTo(sx, sy + hh); g.lineTo(sx + hw, sy); g.fill();
        g.fillStyle = cc[0]; g.beginPath(); g.moveTo(sx, sy - hh - hz); g.lineTo(sx + hw, sy - hz); g.lineTo(sx, sy + hh - hz); g.lineTo(sx - hw, sy - hz); g.closePath(); g.fill(); g.stroke();
      }
    }
  });
};
CODE['isometric-voxel-wave'] = '// Canvas 2D. Each cube is three filled rhombi: top (light), left (mid), right (dark).\nconst N = 14, tw = 28, th = tw / 2;          // a tile is twice as wide as it is tall\nfunction cube(g, i, j, h, [top, left, right]) {\n  const x = ox + (i - j) * tw / 2, y = oy + (i + j + 1) * th / 2, w = tw / 2, v = th / 2;\n  g.fillStyle = left;  poly(g, [x - w, y - h], [x, y + v - h], [x, y + v], [x - w, y]);\n  g.fillStyle = right; poly(g, [x + w, y - h], [x, y + v - h], [x, y + v], [x + w, y]);\n  g.fillStyle = top;   poly(g, [x, y - v - h], [x + w, y - h], [x, y + v - h], [x - w, y - h]);\n}\nfunction frame(t) {\n  // painter\'s order: back to front by diagonal; cubes on one diagonal never overlap\n  for (let s = 0; s <= 2 * (N - 1); s++)\n    for (let i = Math.max(0, s - N + 1); i <= Math.min(N - 1, s); i++) {\n      const j = s - i, d = Math.hypot(i - src.i, j - src.j);\n      const z = (.5 + .5 * Math.sin(d * .95 - t * 3.1)) / (1 + d * .06);   // 0..1, lower far from the source\n      cube(g, i, j, th * (.4 + 2.3 * z), colorsFor(z));\n    }\n}\n// pointer to cell (inverse isometric): a = mx / (tw / 2), b = my / (th / 2) - 1\n// i = (a + b) / 2, j = (b - a) / 2; the source eases toward it';


/* ===== advanced 5: dotted globe with arcs, god rays, water caustics, bloom glow ===== */
var ADV5_VS = '#version 300 es\nin vec2 a;\nvoid main() { gl_Position = vec4(a, 0., 1.); }';
function adv5Prog(gl, fs) {
  function sh(type, src) { var s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s)); return s; }
  var p = gl.createProgram(); gl.attachShader(p, sh(gl.VERTEX_SHADER, ADV5_VS)); gl.attachShader(p, sh(gl.FRAGMENT_SHADER, fs));
  gl.bindAttribLocation(p, 0, 'a'); gl.linkProgram(p);
  if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error('link: ' + gl.getProgramInfoLog(p));
  var u = {}, n = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS);
  for (var i = 0; i < n; i++) { var nm = gl.getActiveUniform(p, i).name.replace(/\[0\]$/, ''); u[nm] = gl.getUniformLocation(p, nm); }
  return { p: p, u: u };
}
function adv5Quad(gl) {
  var b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
}
function adv5Target(gl, w, h, hdr) { // a texture with a framebuffer: RGBA8, or half float when asked for and the browser can draw to it
  var t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t);
  if (hdr) gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA16F, w, h, 0, gl.RGBA, gl.HALF_FLOAT, null);
  else gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, w, h, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  var f = gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, f);
  gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, t, 0);
  var ok = !hdr || gl.checkFramebufferStatus(gl.FRAMEBUFFER) === gl.FRAMEBUFFER_COMPLETE;
  gl.bindFramebuffer(gl.FRAMEBUFFER, null);
  if (!ok) { gl.deleteTexture(t); gl.deleteFramebuffer(f); return adv5Target(gl, w, h, false); }
  return { t: t, f: f, w: w, h: h, hdr: !!hdr };
}
function adv5Free(gl, T) { if (T) { gl.deleteTexture(T.t); gl.deleteFramebuffer(T.f); } }
/* A WebGL2 canvas that only exists while its tile is near the screen. A page full of tiles would otherwise run out of
   contexts (the browser drops the oldest). It is built when the stage comes within 240 px of the view, released 1.5 s
   after it leaves, and rebuilt on return; all state lives in the demo, so nothing jumps. o.make(gl) returns
   { size(pw, ph, w, h), draw() }; o.fail() shows the stand-in when WebGL2 is missing. o.px caps the pixel count. */
function adv5Gl(x, host, o) {
  var cur = null, offT = 0, failed = false, lost = 0, W = 0, H = 0, near = !('IntersectionObserver' in window);
  function lose(gl) { var e = gl.getExtension('WEBGL_lose_context'); if (e) e.loseContext(); }
  function fit() {
    var w = host.clientWidth, h = host.clientHeight; if (!w || !h) return; W = w; H = h;
    if (!cur) return;
    var s = Math.min(Math.min(2, window.devicePixelRatio || 1), Math.sqrt((o.px || 1.4e6) / (w * h)));
    var pw = Math.max(1, Math.round(w * s)), ph = Math.max(1, Math.round(h * s));
    if (cur.cv.width !== pw || cur.cv.height !== ph || !cur.sized) { cur.cv.width = pw; cur.cv.height = ph; cur.sized = true; cur.r.size(pw, ph, w, h); }
    if (o.onSize) o.onSize(w, h);
  }
  function up() {
    if (cur || failed || !host.isConnected || !glbTake(host, down, again)) return;
    var cv = document.createElement('canvas'), gl = null, r = null;
    cv.className = 'adv5-c'; cv.setAttribute('aria-hidden', 'true');
    try { gl = cv.getContext('webgl2', o.attrs || { alpha: false, antialias: false, depth: false, stencil: false, premultipliedAlpha: false, preserveDrawingBuffer: false }); } catch (e) { gl = null; }
    if (gl) { try { r = o.make(gl); } catch (e) { r = null; if (window.console) console.warn(e); } }
    if (!r) { if (gl) lose(gl); glbGive(host); failed = true; o.fail(); return; }
    host.insertBefore(cv, host.firstChild);
    var me = cur = { gl: gl, cv: cv, r: r, dead: false, sized: false };
    cv.addEventListener('webglcontextlost', function (e) { e.preventDefault(); me.dead = true; if (o.onUp) o.onUp(); }); // the browser took it: rebuild on the next frame (onUp marks a still tile dirty, so its loop draws again)
    fit(); if (o.onUp) o.onUp();
  }
  function again() { if (near) up(); }
  function down() { glbGive(host); if (!cur) return; var c = cur; cur = null; if (!c.dead) lose(c.gl); c.cv.remove(); }
  if ('ResizeObserver' in window) { var ro = new ResizeObserver(fit); ro.observe(host); x.offs.push(function () { ro.disconnect(); }); }
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (en) {
      near = en[en.length - 1].isIntersecting;
      if (near) { clearTimeout(offT); up(); }
      else { clearTimeout(offT); offT = setTimeout(down, 700); }
    }, { rootMargin: '120px' });
    io.observe(x.stage); x.offs.push(function () { io.disconnect(); });
  } else setTimeout(up, 0);
  x.offs.push(function () { clearTimeout(offT); failed = true; down(); });
  return {
    draw: function () {
      if (cur && cur.dead) { down(); if (++lost > 4) { failed = true; o.fail(); return false; } up(); }
      if (!cur && near) up(); // the budget took it, or made it wait
      if (!cur || !cur.sized) return false;
      cur.r.draw(); return true;
    },
    w: function () { return W; }, h: function () { return H; }
  };
}

/* ---------- dotted globe with arcs ---------- */
/* land mask: Natural Earth 110 m land (public domain), 2 degree cells, 180 x 90 bits from the north-west corner, base64 */
var ADV5_LAND = 'AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABf+Af/gAAAAAAAAAAAAAAAAAAAAAAA///////AABAAgAADgAAAAAAAAAAACNf+////wAA9AAAAAB8AAAAAAAAAABxCz4f///wAAYAAAEAAHwAAAAAAAAAAOivgAf//wAAAAADgAf/4AHAAAAAAAD+334AP//gAAAAAMBD///8DAAAADwADfy3/gP//gAAA4AMD///////wAAf////zdjwH//AAAP/gJ//////////0P//////h+H/gAAAf/7///////////c//////9l4D8AeAA+/f///////////CP/////xg4B4AAAH9/////////////Af/////gHgA4AAAP5///////////PwAHoP///gH0AAAAAH4//////////yIAADQB///8H+AAAAGDx/////////8A8AAAAA////v/gAAAOCr/////////wA4AAAAAP///v/wAAAbv///////////AwAAAAAP/////wAAAD////////////AAAAAAAD////6YAAAD///////////9AAAAAAAD////8AAAAB///////////5AAAAAAAD////+AAAAB/f4ff//////wAAAAAAAD////gAAAAP5vwPP//////jAAAAAAAD////AAAAAfi/3/n/////+CAAAAAAAD///+AAAAAfCDf/n////+MCAAAAAAAB///8AAAAAOeBP///////mOAAAAAAAA///8AAAAAH+AA///////E8AAAAAAAAf//wAAAAAP/gB///////hgAAAAAAAAP//wAAAAAf/7////////gAAAAAAAAAD/AwAAAAAf////f/////gAAAAAAAAAF/AQAAAAB///+/n/////AAAAAAAAAAC+AAAAAAD/////0/////AAAAAAAAAAAeAQAAAAD////f/D///8gAAAAAAAAAAfEEAAAAD////v/B/z/AAAAAAAAAAAAPMBwAAAD////v+A/B+gAAAAAAAAAAAD8AAAAAD////34A+B/AgAAAAAAAAAAAPAAAAAH////3wAcAfggAAAAAAAAAAAHAAAAAH////+AAcAfgQAAAAAAAAAAABDYAAAD////9wAMATAAAAAAAAAAAAAA3/AAAB/////gAKAQAIAAAAAAAAAAAAH/gAAA/////gACAICIAAAAAAAAAAAAH/8AAAfH///AAAAsHAAAAAAAAAAAAAH/+AAAAB//+AAAAUOAAAAAAAAAAAAAP/+AAAAD//8AAAAc+yAAAAAAAAAAAAP//gAAAD//4AAAAMeggAAAAAAAAAAAP//8AAAB//wAAAAGdg+AAAAAAAAAAAf///AAAA//wAAAACAQPkAAAAAAAAAAP///gAAA//wAAAABwAHwAAAAAAAAAAP///AAAA//wAAAAABACQIAAAAAAAAAH///AAAAf/wAAAAAAAAAAAAAAAAAAAD//+AAAA//4gAAAAABxAAAAAAAAAAAD//+AAAA//wgAAAAAPxgAAAAAAAAAAA//+AAAA//zgAAAAAf/gABAAAAAAAAAf/8AAAA//DgAAAAAf/gAAAAAAAAAAAf/8AAAAf/DAAAAAD//4CAAAAAAAAAAf/4AAAAf/DAAAAAH//4AAAAAAAAAAA//AAAAAf+CAAAAAH//8AAAAAAAAAAA//AAAAAf+AAAAAAH//+AAAAAAAAAAA/+AAAAAP8AAAAAAH//+AAAAAAAAAAA/+AAAAAH4AAAAAAD//+AAAAAAAAAAA/8AAAAAHwAAAAAAD4f8AAAAAAAAAAA/4AAAAAAAAAAAAACAH4AAAAAAAAAAB/wAAAAAAAAAAAAAAAD4AEAAAAAAAAB/AAAAAAAAAAAAAAAAAAAGAAAAAAAAB+AAAAAAAAAAAAAAAAAQAMAAAAAAAAB8AAAAAAAAAAAAAAAAAQAYAAAAAAAAB4AAAAAAAAAAAAAAAAAAAwAAAAAAAAD4AAAAAAAAAAAAAAAAAAAgAAAAAAAADwAAAAAAAAAAAAAAAAAAAAAAAAAAAADwgAAAAAAAAAAAAAAAAAAAAAAAAAAABwAAAAAAAAAAAAAAAAAAAAAAAAAAAAA4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAMAAAAAAAAA/AB/////gAAAAAAAAAAAsAAAAAAADv/+H//////gAAAAAAAAAB+AAAAH/////8////////gAAAAAAGeI/AAAD///////////////gAAB//////8AAAH//////////////+AAB///////gAAP///////////////8AAM//////4ABw////////////////+AAAf///////Hj////////////////wAAAf//////////////////////////A//7///////////////////////////////////////////////////////////////////////////////////////';
var adv5Globe = null;
function adv5GlobeDots() { // Fibonacci sphere, kept only over land: unit vectors (x right, y up, z toward lon 0)
  if (adv5Globe) return adv5Globe;
  var raw = atob(ADV5_LAND), N = 11000, ga = Math.PI * (3 - Math.sqrt(5)), xs = [], ys = [], zs = [];
  for (var i = 0; i < N; i++) {
    var y = 1 - 2 * (i + .5) / N, r = Math.sqrt(1 - y * y), th = ga * i;
    var lat = Math.asin(y) * 180 / Math.PI, lon = ((th * 180 / Math.PI) % 360 + 540) % 360 - 180;
    var row = Math.min(89, Math.floor((90 - lat) / 2)), col = Math.min(179, Math.floor((lon + 180) / 2)), b = row * 180 + col;
    if (!(raw.charCodeAt(b >> 3) >> (7 - (b & 7)) & 1)) continue;
    var la = lat * Math.PI / 180, lo = lon * Math.PI / 180;
    xs.push(Math.cos(la) * Math.sin(lo)); ys.push(Math.sin(la)); zs.push(Math.cos(la) * Math.cos(lo));
  }
  adv5Globe = { x: new Float32Array(xs), y: new Float32Array(ys), z: new Float32Array(zs), n: xs.length };
  return adv5Globe;
}
demos['dotted-globe-with-arcs'] = function (st, x) {
  st.innerHTML = '<div class="dgl" tabindex="0" role="application" aria-label="A globe of dots turning slowly, with glowing arcs flying between cities. Drag sideways or use the arrow keys to spin it."></div>';
  var root = st.firstChild, D = adv5GlobeDots(), dirty = true;
  var cv = x.canvas(root, function () { dirty = true; }), g = cv.g;
  function v3(lat, lon) { var a = lat * Math.PI / 180, o = lon * Math.PI / 180; return [Math.cos(a) * Math.sin(o), Math.sin(a), Math.cos(a) * Math.cos(o)]; }
  var CITY = [[59.9, 10.7], [40.7, -74], [51.5, -.1], [-23.5, -46.6], [35.7, 139.7], [37.8, -122.4], [1.35, 103.8], [-33.9, 151.2], [25.2, 55.3], [19.1, 72.9], [-33.9, 18.4], [48.9, 2.35], [19.4, -99.1], [55.8, 37.6], [6.5, 3.4], [-34.6, -58.4], [31.2, 121.5], [64.1, -21.9], [30, 31.2], [49.3, -123.1]].map(function (c) { return v3(c[0], c[1]); });
  var IDLE = .16, A = -.35, B = .34, vel = RM ? 0 : IDLE, T = 0, prev = 0, drag = null, arcs = [], rings = [], spawnT = .2;
  var cosA, sinA, cosB = Math.cos(B), sinB = Math.sin(B), cx, cy, R, grad = null;
  function rot(p, o) { var x1 = p[0] * cosA + p[2] * sinA, z1 = -p[0] * sinA + p[2] * cosA; o[0] = x1; o[1] = p[1] * cosB - z1 * sinB; o[2] = p[1] * sinB + z1 * cosB; return o; }
  function geo() {
    var w = cv.w, h = cv.h; cx = w / 2; cy = h / 2 + h * .02; R = Math.min(w * .4, h * .41);
    var halo = g.createRadialGradient(cx, cy, R * .9, cx, cy, R * 1.4);
    halo.addColorStop(0, 'rgba(77,255,176,.20)'); halo.addColorStop(.35, 'rgba(77,255,176,.07)'); halo.addColorStop(1, 'rgba(77,255,176,0)');
    var body = g.createRadialGradient(cx - R * .38, cy - R * .42, R * .05, cx, cy, R * 1.05);
    body.addColorStop(0, '#15312a'); body.addColorStop(.55, '#0a1714'); body.addColorStop(1, '#050b0a');
    var rim = g.createRadialGradient(cx, cy, R * .8, cx, cy, R);
    rim.addColorStop(0, 'rgba(120,255,200,0)'); rim.addColorStop(1, 'rgba(120,255,200,.16)');
    grad = { halo: halo, body: body, rim: rim, w: w, h: h };
  }
  function pickArc() { // two cities both facing the viewer, 25 to 120 degrees apart
    var t = [0, 0, 0], u = [0, 0, 0];
    for (var k = 0; k < 24; k++) {
      var i = Math.random() * CITY.length | 0, j = Math.random() * CITY.length | 0; if (i === j) continue;
      var a = CITY[i], b = CITY[j], d = Math.acos(clamp(a[0] * b[0] + a[1] * b[1] + a[2] * b[2], -1, 1));
      if (d < .45 || d > 2.1) continue;
      if (rot(a, t)[2] < .2 || rot(b, u)[2] < .05) continue;
      if (arcs.some(function (q) { return q.a === a && q.b === b; })) continue;
      return { a: a, b: b, om: d, h: .1 + .22 * d / Math.PI, age: 0, dur: 1.1 + d * .55 };
    }
    return null;
  }
  function slerp(q, u, o) { var s = Math.sin(q.om), k0 = Math.sin((1 - u) * q.om) / s, k1 = Math.sin(u * q.om) / s, l = 1 + q.h * Math.sin(Math.PI * u); o[0] = (q.a[0] * k0 + q.b[0] * k1) * l; o[1] = (q.a[1] * k0 + q.b[1] * k1) * l; o[2] = (q.a[2] * k0 + q.b[2] * k1) * l; return o; }
  function hidden(p) { return p[2] < 0 && p[0] * p[0] + p[1] * p[1] < 1; } // behind the sphere and inside its disc
  if (RM) for (var s0 = 0; s0 < 12 && arcs.length < 4; s0++) { cosA = Math.cos(A); sinA = Math.sin(A); var q0 = pickArc(); if (q0) { q0.age = q0.dur; q0.still = true; arcs.push(q0); } }
  var P = [0, 0, 0], Q = [0, 0, 0], buckets = [[], [], [], [], [], []];
  function ringAt(c, rad, alpha, lw) { // a small circle lying on the sphere around point c
    var t1 = Math.abs(c[1]) < .9 ? [0, 1, 0] : [1, 0, 0], ax = [c[1] * t1[2] - c[2] * t1[1], c[2] * t1[0] - c[0] * t1[2], c[0] * t1[1] - c[1] * t1[0]];
    var l = Math.hypot(ax[0], ax[1], ax[2]); ax = [ax[0] / l, ax[1] / l, ax[2] / l];
    var ay = [c[1] * ax[2] - c[2] * ax[1], c[2] * ax[0] - c[0] * ax[2], c[0] * ax[1] - c[1] * ax[0]], cr = Math.cos(rad), sr = Math.sin(rad), first = true;
    g.beginPath();
    for (var k = 0; k <= 28; k++) {
      var th = k / 28 * Math.PI * 2, ct = Math.cos(th) * sr, s2 = Math.sin(th) * sr;
      rot([c[0] * cr + ax[0] * ct + ay[0] * s2, c[1] * cr + ax[1] * ct + ay[1] * s2, c[2] * cr + ax[2] * ct + ay[2] * s2], P);
      if (P[2] < 0) { first = true; continue; }
      var sx = cx + P[0] * R, sy = cy - P[1] * R; if (first) g.moveTo(sx, sy); else g.lineTo(sx, sy); first = false;
    }
    g.strokeStyle = 'rgba(160,255,215,' + alpha.toFixed(3) + ')'; g.lineWidth = lw; g.stroke();
  }
  function draw() {
    var w = cv.w, h = cv.h; if (!w || !h) return;
    if (!grad || grad.w !== w || grad.h !== h) geo();
    cosA = Math.cos(A); sinA = Math.sin(A);
    g.clearRect(0, 0, w, h);
    g.fillStyle = grad.halo; g.fillRect(0, 0, w, h);
    g.beginPath(); g.arc(cx, cy, R, 0, Math.PI * 2); g.fillStyle = grad.body; g.fill();
    // land dots, front half only, brighter and larger toward the viewer; six alpha buckets keep it to six fills
    var dot = clamp(R / 125, .55, 1.6), b, i, n = D.n;
    for (b = 0; b < 6; b++) buckets[b].length = 0;
    for (i = 0; i < n; i++) {
      var px = D.x[i], py = D.y[i], pz = D.z[i], x1 = px * cosA + pz * sinA, z1 = -px * sinA + pz * cosA, y2 = py * cosB - z1 * sinB, z2 = py * sinB + z1 * cosB;
      if (z2 <= .02) continue;
      b = Math.min(5, z2 * 6 | 0); buckets[b].push(cx + x1 * R, cy - y2 * R);
    }
    for (b = 0; b < 6; b++) {
      var L = buckets[b], zf = (b + .5) / 6, r = dot * (.55 + .5 * zf); if (!L.length) continue;
      g.beginPath();
      for (i = 0; i < L.length; i += 2) { g.moveTo(L[i] + r, L[i + 1]); g.arc(L[i], L[i + 1], r, 0, 6.2832); }
      g.fillStyle = 'rgba(' + (150 + 90 * zf | 0) + ',255,' + (200 + 30 * zf | 0) + ',' + (.18 + .78 * zf * zf).toFixed(3) + ')'; g.fill();
    }
    g.beginPath(); g.arc(cx, cy, R, 0, Math.PI * 2); g.fillStyle = grad.rim; g.fill();
    // arcs: a bright head runs ahead, the tail follows it in; everything adds light
    g.globalCompositeOperation = 'lighter'; g.lineCap = 'round';
    var K = 36;
    for (var a = 0; a < arcs.length; a++) {
      var q = arcs[a], head = clamp(q.age / q.dur, 0, 1), tail = clamp((q.age - q.dur * .55) / q.dur, 0, 1);
      head = 1 - Math.pow(1 - head, 2.2); tail = tail * tail * (3 - 2 * tail);
      if (q.still) { head = 1; tail = 0; }
      if (head - tail < .002) continue;
      var prevOk = false, ox = 0, oy = 0;
      for (var k = 0; k <= K; k++) {
        var u = tail + (head - tail) * k / K; rot(slerp(q, u, Q), P);
        var sx = cx + P[0] * R, sy = cy - P[1] * R, ok = !hidden(P);
        if (ok && prevOk) {
          var f = k / K; g.beginPath(); g.moveTo(ox, oy); g.lineTo(sx, sy);
          g.strokeStyle = 'rgba(' + (90 + 165 * f * f | 0) + ',255,' + (190 + 65 * f | 0) + ',' + (.1 + .9 * f * f).toFixed(3) + ')';
          g.lineWidth = dot * (1.2 + 1.8 * f); g.stroke();
        }
        prevOk = ok; ox = sx; oy = sy;
      }
      // the head: a small glow while it travels
      if (head < 1 && prevOk) { var hg = g.createRadialGradient(ox, oy, 0, ox, oy, dot * 7); hg.addColorStop(0, 'rgba(230,255,245,.9)'); hg.addColorStop(1, 'rgba(77,255,176,0)'); g.fillStyle = hg; g.fillRect(ox - dot * 7, oy - dot * 7, dot * 14, dot * 14); }
      // the two cities
      [q.a, q.b].forEach(function (c, ci) {
        rot(c, P); if (P[2] <= 0) return;
        var on = ci === 0 ? 1 - tail : (head >= 1 ? 1 - tail : 0); if (on <= 0) return;
        g.beginPath(); g.arc(cx + P[0] * R, cy - P[1] * R, dot * 1.7, 0, 6.2832); g.fillStyle = 'rgba(220,255,240,' + (.9 * on * (.4 + .6 * P[2])).toFixed(3) + ')'; g.fill();
      });
    }
    for (var j = 0; j < rings.length; j++) { var rg = rings[j], e = rg.age; ringAt(rg.c, .015 + e * .09, (1 - e) * (1 - e) * .85, dot * 1.2); }
    g.globalCompositeOperation = 'source-over';
  }
  // drag: the surface follows the pointer sideways; letting go keeps the speed, which eases back to the idle turn
  var lastX = 0, lastT = 0, vS = 0;
  x.on(root, 'pointerdown', function (e) {
    if (e.button > 0) return;
    drag = e.pointerId; lastX = e.clientX; lastT = performance.now(); vS = 0; root.classList.add('dgl-drag');
    try { root.setPointerCapture(e.pointerId); } catch (err) {}
  });
  x.on(root, 'pointermove', function (e) {
    if (drag !== e.pointerId) return;
    var now = performance.now(), dx = e.clientX - lastX, dt = Math.max(1, now - lastT) / 1000; lastX = e.clientX; lastT = now;
    var da = dx / Math.max(40, R); A += da; vS += (da / dt - vS) * .45; dirty = true;
  });
  function up(e) {
    if (drag !== e.pointerId) return; drag = null; root.classList.remove('dgl-drag');
    vel = RM ? 0 : (performance.now() - lastT > 90 ? IDLE : clamp(vS, -7, 7)); // held still before letting go: no flick
  }
  x.on(root, 'pointerup', up); x.on(root, 'pointercancel', up);
  x.on(root, 'keydown', function (e) {
    var d = e.key === 'ArrowLeft' ? -1 : e.key === 'ArrowRight' ? 1 : 0; if (!d || e.altKey || e.ctrlKey || e.metaKey) return;
    e.preventDefault(); if (RM) { A += d * .3; dirty = true; } else vel = clamp(vel + d * 1.4, -7, 7);
  });
  x.loop(function (t) {
    var dt = clamp((t - prev) / 1000, 0, .033); prev = t;
    if (!RM) {
      T += dt;
      if (drag === null) { A += vel * dt; vel += (IDLE - vel) * (1 - Math.exp(-dt * 1.3)); }
      spawnT -= dt;
      if (spawnT <= 0 && arcs.length < 5) { cosA = Math.cos(A); sinA = Math.sin(A); var q = pickArc(); if (q) arcs.push(q); spawnT = .55 + Math.random() * .5; }
      for (var i = arcs.length - 1; i >= 0; i--) {
        var a = arcs[i], was = a.age; a.age += dt;
        if (was < a.dur && a.age >= a.dur) rings.push({ c: a.b, age: 0 });
        if (a.age > a.dur * 1.6) arcs.splice(i, 1);
      }
      for (var j = rings.length - 1; j >= 0; j--) { rings[j].age += dt / .9; if (rings[j].age >= 1) rings.splice(j, 1); }
      draw();
    } else if (dirty) { dirty = false; draw(); }
  });
};
CODE['dotted-globe-with-arcs'] = [
  '// Canvas 2D. dots: unit vectors on land (Fibonacci sphere + a land bitmap). A = yaw, B = tilt.',
  'for (let i = 0; i < dots.length; i++) {',
  '  const [x, y, z] = dots[i];',
  '  const x1 = x * cos(A) + z * sin(A), z1 = -x * sin(A) + z * cos(A);',
  '  const y2 = y * cos(B) - z1 * sin(B), z2 = y * sin(B) + z1 * cos(B);',
  '  if (z2 <= 0) continue;                              // back side: skip',
  '  ctx.globalAlpha = 0.2 + 0.8 * z2 * z2;                // brighter toward you',
  '  ctx.moveTo(cx + x1 * R + r, cy - y2 * R); ctx.arc(cx + x1 * R, cy - y2 * R, r, 0, 7);',
  '}',
  '// an arc: great-circle slerp between two cities, lifted in the middle',
  'function arcPoint(a, b, om, u, h) {',
  '  const k0 = sin((1 - u) * om) / sin(om), k1 = sin(u * om) / sin(om);',
  '  const lift = 1 + h * sin(PI * u);',
  '  return a.map((v, i) => (v * k0 + b[i] * k1) * lift);',
  '}',
  '// draw from tail to head with ctx.globalCompositeOperation = "lighter"; hide a point',
  '// when z < 0 and x*x + y*y < 1 (behind the globe).',
  '// drag: A += dx / R; on release keep the speed and ease back to the idle turn',
  'vel += (IDLE - vel) * (1 - Math.exp(-dt * 1.3)); A += vel * dt;'
].join('\n');

/* ---------- god rays ---------- */
var ADV5_GDR_SCENE = [
  'uniform vec2 uRes; uniform vec2 uSun; uniform vec4 uS[12];',
  'float sdBox(vec2 p, vec2 b, float r) { vec2 q = abs(p) - b + r; return length(max(q, 0.)) + min(max(q.x, q.y), 0.) - r; }',
  'float sdTri(vec2 p, float r) { const float k = 1.7320508; p.x = abs(p.x) - r; p.y = p.y + r / k; if (p.x + k * p.y > 0.) p = vec2(p.x - k * p.y, -k * p.x - p.y) / 2.; p.x -= clamp(p.x, -2. * r, 0.); return -length(p) * sign(p.y); }',
  'float shapes(vec2 p) {',
  '  float d = 1e5;',
  '  for (int i = 0; i < 12; i++) {',
  '    vec4 s = uS[i]; vec2 q = p - s.xy; float r = s.z, e;',
  '    if (s.w < .5) e = length(q) - r;',
  '    else if (s.w < 1.5) e = abs(length(q) - r * .74) - r * .26;',
  '    else if (s.w < 2.5) e = sdBox(q, vec2(r * 1.45, r * .5), r * .5);',
  '    else if (s.w < 3.5) e = sdBox(q, vec2(r * .82), r * .26);',
  '    else e = sdTri(vec2(q.x, -q.y + r * .2), r * .95) - r * .14;',
  '    d = min(d, e);',
  '  }',
  '  return d;',
  '}',
  'float ridge(float x) { float u = x / uRes.x; return uRes.y * (.86 - .055 * sin(u * 5.1 + 1.3) - .03 * sin(u * 12.7 + 2.) - .012 * sin(u * 29. + .5)); }',
  'float occl(vec2 p) { return max(1. - smoothstep(-.8, .8, shapes(p)), smoothstep(-.8, .8, p.y - ridge(p.x))); }',
  'float sunR() { return min(uRes.x, uRes.y) * .068; }'
].join('\n');
demos['god-rays'] = function (st, x) {
  st.innerHTML = '<div class="gdr" role="img" aria-label="Beams of light stream from a sun through a row of drifting shapes. Move the pointer to steer the sun."></div>';
  var root = st.firstChild, W = 0, H = 0, T = 0, prev = 0, dirty = true, follow = 0, holdT = 0;
  var sun = { x: 0, y: 0, set: false }, ptr = { x: 0, y: 0, on: false }, S = new Float32Array(48);
  var KIND = [1, 0, 3, 2, 4, 0, 3, 1, 0, 2, 4, 3], SIZE = [.075, .042, .05, .04, .062, .036, .046, .058, .05, .036, .052, .04], YOFF = [-.02, .1, -.11, .06, -.05, .14, .02, -.13, .08, -.04, .12, -.09];
  function idle(t) { var s = Math.sin(t * .17 + 2.2); return [W * (.5 + .32 * s), H * (.3 + .1 * s * s)]; } // a slow arc that keeps passing behind the row
  function layout(t) { // the row drifts left forever and bobs a little
    var m = Math.min(W, H), span = W + m * .5, gap = span / 12;
    for (var i = 0; i < 12; i++) {
      var px = ((i * gap - t * W * .022) % span + span) % span - m * .25;
      S[i * 4] = px; S[i * 4 + 1] = H * (.42 + YOFF[i]) + Math.sin(t * .6 + i * 1.7) * H * .018; S[i * 4 + 2] = m * SIZE[i]; S[i * 4 + 3] = KIND[i];
    }
  }
  var occP, cmpP, occ = null;
  var gl = adv5Gl(x, root, {
    px: 1.3e6,
    fail: function () { root.innerHTML = '<div class="gdr-fb"></div><p class="adv5-fbn">WebGL2 is off here: a still stand-in</p>'; },
    onUp: function () { dirty = true; },
    onSize: function (w, h) { W = w; H = h; if (!sun.set) { var s = RM ? [W * .6, H * .3] : idle(T); sun.x = s[0]; sun.y = s[1]; sun.set = true; } dirty = true; },
    make: function (g) {
      occ = null; // a new context: the old targets died with the old one
      // pass 1, half size: the light source, and black wherever a shape or the hills block it
      occP = adv5Prog(g, '#version 300 es\nprecision highp float;\n' + ADV5_GDR_SCENE + '\nuniform vec2 uPx; out vec4 o;\nvoid main() {\n' +
        '  vec2 p = vec2(gl_FragCoord.x, uPx.y - gl_FragCoord.y) / uPx * uRes;\n' +
        '  float d = length(p - uSun), r = sunR();\n' +
        '  float L = smoothstep(r * 1.05, r * .85, d) + .9 * exp(-d * d / (r * r * 6.));\n' +
        '  o = vec4(vec3(L * (1. - occl(p))), 1.);\n}');
      // pass 2, full size: radial blur of pass 1 toward the light (GPU Gems 3, ch. 13) over the sky and silhouettes
      cmpP = adv5Prog(g, '#version 300 es\nprecision highp float;\n' + ADV5_GDR_SCENE + '\nuniform vec2 uPx; uniform sampler2D uOcc; uniform float uDensity, uWeight, uDecay, uExposure; out vec4 o;\n' +
        'float hash(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }\nvoid main() {\n' +
        '  vec2 uv = gl_FragCoord.xy / uPx, p = vec2(uv.x, 1. - uv.y) * uRes;\n' +
        '  vec2 L = vec2(uSun.x / uRes.x, 1. - uSun.y / uRes.y);\n' +
        '  vec2 dl = (uv - L) * uDensity / 40.; vec2 c = uv; float il = 1., acc = 0.;\n' +
        '  for (int i = 0; i < 40; i++) { c -= dl; acc += texture(uOcc, c).r * il * uWeight; il *= uDecay; }\n' +
        '  float r = sunR(), d = length(p - uSun), m = min(uRes.x, uRes.y);\n' +
        '  vec3 col = mix(vec3(.03, .028, .06), vec3(.008, .01, .022), uv.y);\n' +
        '  col += vec3(.55, .28, .12) * .16 * exp(-d * d / (m * m * .08));\n' +
        '  col += vec3(1., .93, .78) * smoothstep(r, r * .82, d) + vec3(1., .7, .4) * .5 * exp(-d * d / (r * r * 4.));\n' +
        '  float sd = shapes(p), hill = smoothstep(-.8, .8, p.y - ridge(p.x)), oc = max(1. - smoothstep(-.8, .8, sd), hill);\n' +
        '  float face = 0., near = exp(-d / (m * .55));\n' +
        '  if (sd < 1. && sd > -m * .03) { vec2 e = vec2(1., 0.);\n' +
        '    vec2 n = normalize(vec2(shapes(p + e.xy) - shapes(p - e.xy), shapes(p + e.yx) - shapes(p - e.yx)) + 1e-5);\n' +
        '    face = max(dot(n, normalize(uSun - p)), 0.); }\n' +
        '  vec3 sil = vec3(.02, .02, .035) + vec3(1., .66, .36) * smoothstep(-m * .018, 0., sd) * (.15 + 1.1 * face) * near;\n' +
        '  sil = mix(sil, vec3(.012, .012, .022) + vec3(.5, .3, .16) * smoothstep(-m * .012, 0., ridge(p.x) - p.y) * near * .6, hill);\n' +
        '  col = mix(col, sil, oc);\n' +
        '  float ray = pow(acc * uExposure, 1.7) * 1.25;\n' +
        '  col += vec3(1., .78, .52) * ray * (1. - .35 * oc);\n' +
        '  col = 1. - exp(-col * 1.25);\n' +
        '  o = vec4(col + (hash(gl_FragCoord.xy) - .5) / 255., 1.);\n}');
      adv5Quad(g);
      return {
        size: function (pw, ph) { adv5Free(g, occ); occ = adv5Target(g, Math.ceil(pw / 2), Math.ceil(ph / 2)); },
        draw: function () {
          var a = occP.u, b = cmpP.u;
          g.bindFramebuffer(g.FRAMEBUFFER, occ.f); g.viewport(0, 0, occ.w, occ.h); g.useProgram(occP.p);
          g.uniform2f(a.uRes, W, H); g.uniform2f(a.uSun, sun.x, sun.y); g.uniform4fv(a.uS, S); g.uniform2f(a.uPx, occ.w, occ.h);
          g.drawArrays(g.TRIANGLE_STRIP, 0, 4);
          g.bindFramebuffer(g.FRAMEBUFFER, null); g.viewport(0, 0, g.drawingBufferWidth, g.drawingBufferHeight); g.useProgram(cmpP.p);
          g.activeTexture(g.TEXTURE0); g.bindTexture(g.TEXTURE_2D, occ.t); g.uniform1i(b.uOcc, 0);
          g.uniform2f(b.uRes, W, H); g.uniform2f(b.uSun, sun.x, sun.y); g.uniform4fv(b.uS, S); g.uniform2f(b.uPx, g.drawingBufferWidth, g.drawingBufferHeight);
          g.uniform1f(b.uDensity, 1.); g.uniform1f(b.uWeight, .05); g.uniform1f(b.uDecay, .977); g.uniform1f(b.uExposure, 1.04);
          g.drawArrays(g.TRIANGLE_STRIP, 0, 4);
        }
      };
    }
  });
  function aim(px, py) { ptr.x = clamp(px, W * .04, W * .96); ptr.y = clamp(py, H * .06, H * .7); ptr.on = true; holdT = 0; dirty = true; }
  x.pointer(root, {
    move: function (px, py) { aim(px, py); },
    enter: function (px, py) { aim(px, py); },
    leave: function (e) { if (e && e.pointerType === 'touch') { holdT = 2.6; return; } ptr.on = false; dirty = true; } // a finger lifts at once: the sun stays a moment, then drifts back
  });
  x.on(root, 'pointerdown', function (e) { var r = root.getBoundingClientRect(); aim(e.clientX - r.left, e.clientY - r.top); });
  x.loop(function (t) {
    var dt = clamp((t - prev) / 1000, 0, .033); prev = t;
    if (!W) return;
    if (!RM) T += dt;
    if (holdT > 0) { holdT -= dt; if (holdT <= 0) { ptr.on = false; dirty = true; } }
    var f0 = follow, sx = sun.x, sy = sun.y;
    follow += ((ptr.on ? 1 : 0) - follow) * (1 - Math.exp(-dt * (RM ? 30 : 3.2)));
    var id = RM ? [W * .6, H * .3] : idle(T), tx = id[0] + (ptr.x - id[0]) * follow, ty = id[1] + (ptr.y - id[1]) * follow;
    var k = RM ? 1 : 1 - Math.exp(-dt * 9); sun.x += (tx - sun.x) * k; sun.y += (ty - sun.y) * k;
    var moved = Math.abs(sun.x - sx) + Math.abs(sun.y - sy) > .02 || Math.abs(follow - f0) > 1e-4;
    if (RM && !moved && !dirty) return;
    layout(RM ? 4 : T);
    if (gl.draw()) dirty = false;
  });
};
CODE['god-rays'] = [
  '// WebGL2, two passes (GPU Gems 3, ch. 13: volumetric light scattering)',
  '// 1. half size: the light (sun disc + halo), black where a shape blocks it',
  'o = vec4(vec3(sunLight(p) * (1. - occluder(p))), 1.);',
  '',
  '// 2. full size: march from each pixel toward the light, adding up the mask',
  'vec2 L = sunUV;                                // light position, 0..1',
  'vec2 step = (uv - L) * density / 40.;          // density 1.0',
  'vec2 c = uv; float illum = 1., rays = 0.;',
  'for (int i = 0; i < 40; i++) {',
  '  c -= step;',
  '  rays += texture(uOcclusion, c).r * illum * weight;   // weight .05',
  '  illum *= decay;                                       // decay .977',
  '}',
  'col = mix(sky(p), silhouette(p), occluder(p));',
  'col += vec3(1., .78, .52) * pow(rays * exposure, 1.7) * 1.25;  // the power keeps the gaps dark',
  '',
  '// JS: the sun eases toward the pointer, and back to its idle arc on leave',
  'follow += ((hover ? 1 : 0) - follow) * (1 - Math.exp(-dt * 3.2));',
  'target = lerp(idleArc(t), pointer, follow);',
  'sun += (target - sun) * (1 - Math.exp(-dt * 9));'
].join('\n');

/* ---------- water caustics ---------- */
demos['water-caustics'] = function (st, x) {
  st.innerHTML = '<div class="wcx" role="img" aria-label="Light patterns from moving water play over a tiled pool floor. Click or tap to drop a ripple."></div>';
  var root = st.firstChild, T = RM ? 9.5 : 0, prev = 0, dirty = true, RP = new Float32Array(16), rip = [], W = 0, H = 0;
  var P;
  var gl = adv5Gl(x, root, {
    px: 1.2e6,
    fail: function () { root.innerHTML = '<div class="wcx-fb"></div><p class="adv5-fbn">WebGL2 is off here: a still stand-in</p>'; },
    onUp: function () { dirty = true; },
    onSize: function (w, h) { W = w; H = h; dirty = true; },
    make: function (g) {
      P = adv5Prog(g, [
        '#version 300 es', 'precision highp float;',
        'uniform vec2 uRes, uPx; uniform float uT; uniform vec4 uR[4]; out vec4 o;',
        'float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }',
        // the classic iterative caustic: 5 rounds of sin/cos domain warp, then a sharp power
        'float caustic(vec2 uv, float t) {',
        '  vec2 p = uv * 6.2831853 - 250., i = p; float c = 1., inten = .005;',
        '  for (int n = 0; n < 5; n++) {',
        '    float tt = t * (1. - 3.5 / float(n + 1));',
        '    i = p + vec2(cos(tt - i.x) + sin(tt + i.y), sin(tt - i.y) + cos(tt + i.x));',
        '    c += 1. / length(vec2(p.x / (sin(i.x + tt) / inten), p.y / (cos(i.y + tt) / inten)));',
        '  }',
        '  c /= 5.; c = 1.17 - pow(c, 1.4);',
        '  return pow(abs(c), 8.);',
        '}',
        'void main() {',
        '  vec2 p = vec2(gl_FragCoord.x, uPx.y - gl_FragCoord.y) / uPx * uRes;',
        '  float m = min(uRes.x, uRes.y);',
        // ripples: a ring that runs outward and pushes the warp input for 2 s
        '  vec2 off = vec2(0.); float ring = 0.;',
        '  for (int k = 0; k < 4; k++) {',
        '    vec4 r = uR[k]; if (r.w < .5) continue;',
        '    vec2 d = p - r.xy; float dist = length(d), rad = r.z * m * .5, fade = 1. - r.z / 2.;',
        '    float env = exp(-pow((dist - rad) / (m * .085), 2.)) * fade * fade;',
        '    off += d / (dist + 1e-3) * sin((dist - rad) / (m * .018)) * env;',
        '    ring += env * max(sin((dist - rad) / (m * .018)), 0.);',
        '  }',
        '  vec2 uv = p / m * 1.75;',
        '  float t = uT * .42 + 23.;',
        '  vec2 w = uv + off * .045;',
        '  float c = caustic(w, t), c2 = caustic(w + vec2(.006, .004), t);',
        // refraction: the tiles wobble a little with the same field
        '  vec2 tuv = p / (m * .1) + vec2(sin(t * 1.3 + uv.y * 7.), cos(t * 1.1 + uv.x * 6.)) * .05 + off * .32;',
        '  vec2 f = fract(tuv), id = floor(tuv);',
        '  float e = min(min(f.x, 1. - f.x), min(f.y, 1. - f.y)), gr = smoothstep(.03, .075, e);',
        '  float h = hash(id);',
        '  vec3 tile = mix(vec3(.50, .80, .86), vec3(.60, .87, .90), h);',
        '  float ly = floor(uRes.y / (m * .1) * .5);',
        '  float lane = step(abs(id.y - ly), .5);', // a lane line that runs on past both edges
        '  lane = min(lane, 1.);',
        '  tile = mix(tile, vec3(.06, .16, .34), lane);',
        '  vec3 fl = mix(vec3(.30, .52, .58) * (1. - .5 * lane), tile, gr);',
        '  fl *= .88 + .12 * smoothstep(.0, .5, e);',
        // light: blue ambient under water, plus the caustic net (green and blue a hair apart)
        '  vec3 light = vec3(.12, .32, .46) + vec3(c2 * .95, c * 1.08, c * 1.1 + c2 * .2) * 1.7;',
        '  vec3 col = fl * light;',
        '  col = mix(col, vec3(.02, .20, .30), .22);',
        '  col += vec3(.55, .85, .9) * ring * .22;',
        '  vec2 q = gl_FragCoord.xy / uPx - .5; col *= 1. - dot(q, q) * .9;',
        '  o = vec4(col + (hash(gl_FragCoord.xy + t) - .5) / 255., 1.);',
        '}'
      ].join('\n'));
      adv5Quad(g);
      return {
        size: function () {},
        draw: function () {
          var u = P.u; g.bindFramebuffer(g.FRAMEBUFFER, null); g.viewport(0, 0, g.drawingBufferWidth, g.drawingBufferHeight); g.useProgram(P.p);
          g.uniform2f(u.uRes, W, H); g.uniform2f(u.uPx, g.drawingBufferWidth, g.drawingBufferHeight); g.uniform1f(u.uT, T); g.uniform4fv(u.uR, RP);
          g.drawArrays(g.TRIANGLE_STRIP, 0, 4);
        }
      };
    }
  });
  function drop(px, py) { if (RM) return; rip.push({ x: px, y: py, a: 0 }); if (rip.length > 4) rip.shift(); }
  function loc(e) { var r = root.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; }
  var down = null, lastDrop = 0;
  x.on(root, 'pointerdown', function (e) { var a = loc(e); drop(a[0], a[1]); if (e.pointerType === 'mouse') { down = a; lastDrop = performance.now(); } });
  x.on(root, 'pointermove', function (e) { // mouse held down: a trail of ripples
    if (!down || !(e.buttons & 1)) { down = null; return; }
    var a = loc(e), now = performance.now();
    if (now - lastDrop > 140 && Math.hypot(a[0] - down[0], a[1] - down[1]) > 18) { drop(a[0], a[1]); down = a; lastDrop = now; }
  });
  x.on(root, 'pointerup', function () { down = null; });
  x.loop(function (t) {
    var dt = clamp((t - prev) / 1000, 0, .033); prev = t;
    if (!W) return;
    if (RM) { if (!dirty) return; if (gl.draw()) dirty = false; return; }
    T += dt;
    for (var i = rip.length - 1; i >= 0; i--) { rip[i].a += dt; if (rip[i].a >= 2) rip.splice(i, 1); }
    for (var k = 0; k < 4; k++) { var r = rip[k]; RP[k * 4] = r ? r.x : 0; RP[k * 4 + 1] = r ? r.y : 0; RP[k * 4 + 2] = r ? r.a : 0; RP[k * 4 + 3] = r ? 1 : 0; }
    gl.draw();
  });
};
CODE['water-caustics'] = [
  '// WebGL2, one pass. The caustic net: 5 rounds of sin/cos domain warp.',
  'float caustic(vec2 uv, float t) {',
  '  vec2 p = uv * 6.2831853 - 250., i = p; float c = 1.;',
  '  for (int n = 0; n < 5; n++) {',
  '    float tt = t * (1. - 3.5 / float(n + 1));',
  '    i = p + vec2(cos(tt - i.x) + sin(tt + i.y), sin(tt - i.y) + cos(tt + i.x));',
  '    c += 1. / length(vec2(p.x / (sin(i.x + tt) / .005), p.y / (cos(i.y + tt) / .005)));',
  '  }',
  '  c = 1.17 - pow(c / 5., 1.4);',
  '  return pow(abs(c), 8.);                       // thin bright lines',
  '}',
  'void main() {',
  '  vec2 off = ripple(p);                            // radial sine from a click, fades over 2 s',
  '  float c = caustic(uv + off * .045, uTime);',
  '  vec2 tileUV = p / tileSize + wobble(uTime) + off * .32;   // tiles refract with the water',
  '  vec3 floorCol = tiles(tileUV);',
  '  vec3 light = vec3(.12, .32, .46) + vec3(.95, 1.08, 1.1) * c * 1.7;  // blue ambient + net',
  '  o = vec4(floorCol * light, 1.);',
  '}'
].join('\n');

/* ---------- bloom glow ---------- */
demos['bloom-glow'] = function (st, x) {
  st.innerHTML = '<div class="blx" role="img" aria-label="Neon signs on a dark brick wall spill soft light. Hover or tap a sign to make it glow brighter."></div>';
  var root = st.firstChild, T = 0, prev = 0, W = 0, H = 0, dirty = true, hot = -1, tapT = 0;
  var K = [{ p: .8, v: 0, t: .8 }, { p: .8, v: 0, t: .8 }, { p: .8, v: 0, t: .8 }], FL = [1, 1, 1], flick = { i: -1, t: 0, next: 3 };
  var SIGN = []; // hit circles in css px: [x, y, r]
  var cs = getComputedStyle(document.body), FONT = cs.getPropertyValue('--display').trim() || 'system-ui, sans-serif';
  var mk = document.createElement('canvas'), mtex = null, needMask = true;
  function layout() {
    var m = Math.min(W, H);
    SIGN = [[W * .5, H * .6, m * .34], [W * .2, H * .27, m * .17], [W * .81, H * .27, m * .15]];
  }
  function paintMask(pw, ph) { // the neon tubes: sign 1 in red, 2 in green, 3 in blue; soft edge, hot core
    mk.width = pw; mk.height = ph;
    var g = mk.getContext('2d'), s = pw / W, m = Math.min(W, H), tw = Math.max(2, m * .016);
    g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = '#000'; g.fillRect(0, 0, pw, ph);
    g.setTransform(s, 0, 0, s, 0, 0); g.lineCap = 'round'; g.lineJoin = 'round';
    function tube(col, fn) {
      g.globalCompositeOperation = 'lighter'; g.strokeStyle = g.fillStyle = col;
      g.filter = 'blur(' + (tw * s * .55).toFixed(1) + 'px)'; g.lineWidth = tw * 1.5; fn(); // soft glass edge
      g.filter = 'none'; g.lineWidth = tw * .7; fn();                                   // hot core
    }
    var A = SIGN[0], B = SIGN[1], C = SIGN[2], fs = Math.min(m * .34, W * .2);
    tube('rgb(255,0,0)', function () {
      g.font = '500 ' + fs.toFixed(1) + 'px ' + FONT; g.textAlign = 'center'; g.textBaseline = 'middle';
      g.fillText('glow', A[0], A[1]);
      g.beginPath(); g.moveTo(A[0] - fs * 1.05, A[1] + fs * .62); g.lineTo(A[0] + fs * 1.05, A[1] + fs * .62); g.stroke();
    });
    g.globalCompositeOperation = 'source-over';
    tube('rgb(0,255,0)', function () { // a ringed planet: the back of the orbit is hidden by the planet
      var r = B[2] * .55; g.beginPath(); g.ellipse(B[0], B[1], r * 1.75, r * .46, -.32, Math.PI, Math.PI * 2); g.stroke();
    });
    g.globalCompositeOperation = 'source-over'; g.fillStyle = '#000'; g.filter = 'none';
    g.beginPath(); g.arc(B[0], B[1], B[2] * .55 - tw * .2, 0, Math.PI * 2); g.fill();
    tube('rgb(0,255,0)', function () {
      var r = B[2] * .55; g.beginPath(); g.arc(B[0], B[1], r, 0, Math.PI * 2); g.stroke();
      g.beginPath(); g.ellipse(B[0], B[1], r * 1.75, r * .46, -.32, 0, Math.PI); g.stroke();
    });
    tube('rgb(0,0,255)', function () {
      var r = C[2]; g.beginPath();
      g.moveTo(C[0] + r * .28, C[1] - r * .95); g.lineTo(C[0] - r * .38, C[1] + r * .08); g.lineTo(C[0] + r * .06, C[1] + r * .08); g.lineTo(C[0] - r * .26, C[1] + r * .95);
      g.lineTo(C[0] + r * .42, C[1] - r * .18); g.lineTo(C[0] - r * .02, C[1] - r * .18); g.closePath(); g.stroke();
    });
    g.globalCompositeOperation = 'source-over';
  }
  var EMIS = [
    'uniform sampler2D uMask; uniform vec3 uK;',
    'const vec3 C0 = vec3(1., .2, .58), C1 = vec3(.16, .82, 1.), C2 = vec3(1., .64, .12);',
    'vec3 emis(vec2 uv) {',
    '  vec3 m = texture(uMask, uv).rgb;',
    '  vec3 e = C0 * m.r * uK.x + C1 * m.g * uK.y + C2 * m.b * uK.z;',
    '  vec3 h = pow(m, vec3(3.)) * uK;',
    '  return e + (h.x + h.y + h.z) * .5;',
    '}'
  ].join('\n');
  var HEAD = '#version 300 es\nprecision highp float;\nout vec4 o;\n';
  var pBright, pDown, pUp, pOut, L = [];
  var gl = adv5Gl(x, root, {
    px: 1.4e6,
    fail: function () {
      root.innerHTML = '<div class="blx-fb"><i class="blx-r"></i><i class="blx-b"><svg viewBox="0 0 20 40"><path d="M13 2L4 21h7L6 38l11-21h-7z"/></svg></i><i class="blx-w">glow</i></div><p class="adv5-fbn">WebGL2 is off here: CSS drop-shadow stand-in</p>';
    },
    onUp: function () { needMask = true; dirty = true; },
    onSize: function (w, h) { W = w; H = h; layout(); needMask = true; dirty = true; },
    make: function (g) {
      L = [];
      // 1. scene + threshold at half size: only the bright tubes pass
      pBright = adv5Prog(g, HEAD + EMIS + '\nuniform vec2 uPx;\nvoid main() { vec3 e = emis(gl_FragCoord.xy / uPx); o = vec4(max(e - .06, 0.) * .3, 1.); }');
      // 2. dual Kawase: down 3 levels (5 taps each), then up (8 taps), mixing in the level of the same size
      pDown = adv5Prog(g, HEAD + 'uniform sampler2D uSrc; uniform vec2 uPx, uHp;\nvoid main() { vec2 uv = gl_FragCoord.xy / uPx;\n' +
        '  vec3 s = texture(uSrc, uv).rgb * 4. + texture(uSrc, uv - uHp).rgb + texture(uSrc, uv + uHp).rgb + texture(uSrc, uv + vec2(uHp.x, -uHp.y)).rgb + texture(uSrc, uv - vec2(uHp.x, -uHp.y)).rgb;\n' +
        '  o = vec4(s / 8., 1.); }');
      pUp = adv5Prog(g, HEAD + 'uniform sampler2D uSrc, uAdd; uniform vec2 uPx, uHp; uniform float uMix, uDith; float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }\nvoid main() { vec2 uv = gl_FragCoord.xy / uPx, h = uHp;\n' +
        '  vec3 s = texture(uSrc, uv + vec2(-h.x * 2., 0.)).rgb + texture(uSrc, uv + vec2(h.x * 2., 0.)).rgb + texture(uSrc, uv + vec2(0., h.y * 2.)).rgb + texture(uSrc, uv + vec2(0., -h.y * 2.)).rgb\n' +
        '    + (texture(uSrc, uv + h).rgb + texture(uSrc, uv - h).rgb + texture(uSrc, uv + vec2(h.x, -h.y)).rgb + texture(uSrc, uv + vec2(-h.x, h.y)).rgb) * 2.;\n' +
        '  o = vec4(max(mix(s / 12., texture(uAdd, uv).rgb, uMix) + (hash(gl_FragCoord.xy) - .5) / 255. * uDith, 0.), 1.); }');
      // 3. composite: the wall, lit by the blurred light, plus the sharp tubes, plus the bloom
      pOut = adv5Prog(g, HEAD + EMIS + '\nuniform sampler2D uBloom; uniform vec2 uPx, uRes; uniform float uGlow, uWall;\n' +
        'float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }\nvoid main() {\n' +
        '  vec2 uv = gl_FragCoord.xy / uPx, p = vec2(uv.x, 1. - uv.y) * uRes; float m = min(uRes.x, uRes.y);\n' +
        '  vec2 bs = vec2(m * .12, m * .05), b = p / bs; b.x += .5 * mod(floor(b.y), 2.); vec2 f = fract(b), id = floor(b);\n' +
        '  float mort = smoothstep(0., .035, f.x) * smoothstep(1., .965, f.x) * smoothstep(0., .09, f.y) * smoothstep(1., .91, f.y);\n' +
        '  vec3 wall = mix(vec3(.018, .016, .02), vec3(.1, .08, .088) * (.7 + .6 * hash(id)), mort);\n' +
        '  vec3 bl = texture(uBloom, uv).rgb / .3;\n' +
        '  vec3 lit = bl * uWall; lit /= 1. + lit * .3; vec3 col = wall * (.4 + lit) + emis(uv) + bl * uGlow;\n' +
        '  vec2 q = uv - .5; col *= 1. - dot(q, q) * .8;\n' +
        '  col = 1. - exp(-col * 1.35);\n' +
        '  o = vec4(col + (hash(gl_FragCoord.xy) - .5) / 255., 1.);\n}');
      adv5Quad(g);
      var HDR = !!(g.getExtension('EXT_color_buffer_float') || g.getExtension('EXT_color_buffer_half_float')); // smooth glow falloff; without it 8 bits and a dither
      mtex = g.createTexture(); g.bindTexture(g.TEXTURE_2D, mtex);
      g.texParameteri(g.TEXTURE_2D, g.TEXTURE_MIN_FILTER, g.LINEAR); g.texParameteri(g.TEXTURE_2D, g.TEXTURE_MAG_FILTER, g.LINEAR);
      g.texParameteri(g.TEXTURE_2D, g.TEXTURE_WRAP_S, g.CLAMP_TO_EDGE); g.texParameteri(g.TEXTURE_2D, g.TEXTURE_WRAP_T, g.CLAMP_TO_EDGE);
      var PW = 0, PH = 0;
      function pass(P, T0, w, h) { g.bindFramebuffer(g.FRAMEBUFFER, T0 ? T0.f : null); g.viewport(0, 0, w, h); g.useProgram(P.p); g.uniform2f(P.u.uPx, w, h); }
      function bind(P, name, unit, t) { g.activeTexture(g.TEXTURE0 + unit); g.bindTexture(g.TEXTURE_2D, t); g.uniform1i(P.u[name], unit); }
      return {
        size: function (pw, ph) {
          PW = pw; PH = ph; L.forEach(function (t) { adv5Free(g, t); }); L = [];
          for (var i = 1; i <= 4; i++) L.push(adv5Target(g, Math.max(1, Math.ceil(pw / Math.pow(2, i))), Math.max(1, Math.ceil(ph / Math.pow(2, i))), HDR)); // 1/2, 1/4, 1/8, 1/16
          for (var j = 1; j <= 3; j++) L.push(adv5Target(g, L[j - 1].w, L[j - 1].h, HDR)); // up targets: 1/2, 1/4, 1/8
          needMask = true;
        },
        draw: function () {
          if (needMask) { paintMask(PW, PH); g.bindTexture(g.TEXTURE_2D, mtex); g.pixelStorei(g.UNPACK_FLIP_Y_WEBGL, true); g.texImage2D(g.TEXTURE_2D, 0, g.RGBA, g.RGBA, g.UNSIGNED_BYTE, mk); g.pixelStorei(g.UNPACK_FLIP_Y_WEBGL, false); needMask = false; }
          var k = [K[0].p * FL[0], K[1].p * FL[1], K[2].p * FL[2]];
          pass(pBright, L[0], L[0].w, L[0].h); bind(pBright, 'uMask', 0, mtex); g.uniform3f(pBright.u.uK, k[0], k[1], k[2]); g.drawArrays(g.TRIANGLE_STRIP, 0, 4);
          for (var i = 1; i < 4; i++) { var s = L[i - 1], d = L[i]; pass(pDown, d, d.w, d.h); bind(pDown, 'uSrc', 0, s.t); g.uniform2f(pDown.u.uHp, 1 / s.w, 1 / s.h); g.drawArrays(g.TRIANGLE_STRIP, 0, 4); }
          var src = L[3];
          for (var u = 2; u >= 0; u--) { var dst = L[4 + u]; pass(pUp, dst, dst.w, dst.h); bind(pUp, 'uSrc', 0, src.t); bind(pUp, 'uAdd', 1, L[u].t); g.uniform2f(pUp.u.uHp, .5 / src.w, .5 / src.h); g.uniform1f(pUp.u.uMix, u === 0 ? .22 : .2); g.uniform1f(pUp.u.uDith, L[0].hdr ? 0 : 1); g.drawArrays(g.TRIANGLE_STRIP, 0, 4); src = dst; }
          pass(pOut, null, PW, PH); bind(pOut, 'uMask', 0, mtex); bind(pOut, 'uBloom', 1, src.t);
          g.uniform3f(pOut.u.uK, k[0], k[1], k[2]); g.uniform2f(pOut.u.uRes, W, H); g.uniform1f(pOut.u.uGlow, 1.4); g.uniform1f(pOut.u.uWall, L[0].hdr ? 50 : 12); // 8 bit targets: less wall gain, or the steps show
          g.drawArrays(g.TRIANGLE_STRIP, 0, 4);
        }
      };
    }
  });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { needMask = true; dirty = true; });
  function pick(px, py) {
    var best = -1, bd = 1e9;
    for (var i = 0; i < SIGN.length; i++) { var s = SIGN[i], d = Math.hypot(px - s[0], py - s[1]) / s[2]; if (d < 1.15 && d < bd) { bd = d; best = i; } }
    return best;
  }
  function loc(e) { var r = root.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; }
  x.on(root, 'pointermove', function (e) { if (e.pointerType === 'touch') return; var a = loc(e), h = pick(a[0], a[1]); if (h !== hot) { hot = h; root.style.cursor = h >= 0 ? 'pointer' : ''; } });
  x.on(root, 'pointerleave', function (e) { if (e.pointerType !== 'touch') hot = -1; });
  x.on(root, 'pointerdown', function (e) { var a = loc(e); hot = pick(a[0], a[1]); if (e.pointerType !== 'mouse') tapT = hot >= 0 ? 2.6 : 0; });
  function sp(s, dt) { s.v += (-90 * (s.p - s.t) - 13 * s.v) * dt; s.p += s.v * dt; }
  x.loop(function (t) {
    var dt = clamp((t - prev) / 1000, 0, .033); prev = t;
    if (!W) return;
    if (tapT > 0) { tapT -= dt; if (tapT <= 0) hot = -1; }
    for (var i = 0; i < 3; i++) K[i].t = hot < 0 ? .8 : hot === i ? 1.3 : .5;
    var moving = false;
    if (RM) { for (var j = 0; j < 3; j++) { if (Math.abs(K[j].p - K[j].t) > .001) { K[j].p += (K[j].t - K[j].p) * Math.min(1, dt * 14); moving = true; } } }
    else {
      T += dt; moving = true;
      for (var k = 0; k < 3; k++) sp(K[k], dt);
      // now and then one tube stutters like an old transformer (never the one you are pointing at)
      flick.next -= dt; FL[0] = FL[1] = FL[2] = 1;
      if (flick.i < 0 && flick.next <= 0) { flick.i = Math.random() * 3 | 0; flick.t = 0; if (flick.i === hot) flick.i = -1; flick.next = 5 + Math.random() * 5; }
      if (flick.i >= 0) { flick.t += dt; var ph = flick.t; FL[flick.i] = ph < .05 || (ph > .11 && ph < .14) || (ph > .3 && ph < .33) ? .25 : 1; if (ph > .45) flick.i = -1; }
      var br = 1 + .035 * Math.sin(T * 2.1); FL[0] *= br; FL[1] *= 1 + .03 * Math.sin(T * 1.7 + 1); FL[2] *= 1 + .03 * Math.sin(T * 2.6 + 2);
    }
    if (!moving && !dirty && !needMask) return;
    if (gl.draw()) dirty = false;
  });
};
CODE['bloom-glow'] = [
  '// WebGL2. Blur targets are RGBA16F when the browser can draw to them, RGBA8 with a dither if not.',
  '// 1. bright pass at half size: keep only what is brighter than a threshold',
  'o = vec4(max(scene(uv) - .06, 0.) * .3, 1.);       // scaled down: headroom for 8 bits',
  '// 2. dual Kawase blur: 3 levels down (5 taps) ...',
  'vec3 down = (t(uv) * 4. + t(uv - hp) + t(uv + hp) + t(uv + vec2(hp.x, -hp.y)) + t(uv - vec2(hp.x, -hp.y))) / 8.;',
  '// ... then back up (8 taps), mixing in the level of the same size',
  'vec3 up = (t(uv + vec2(-2. * hp.x, 0.)) + t(uv + vec2(2. * hp.x, 0.)) + t(uv + vec2(0., 2. * hp.y)) + t(uv + vec2(0., -2. * hp.y))',
  '        + 2. * (t(uv + hp) + t(uv - hp) + t(uv + vec2(hp.x, -hp.y)) + t(uv + vec2(-hp.x, hp.y)))) / 12.;',
  '// 3. composite: scene + bloom, then tone map so the cores go white',
  'vec3 lit = bloom * 50.; lit /= 1. + lit * .3;      // the glow also lights the wall, with a soft cap',
  'vec3 col = wall * (.4 + lit) + scene(uv) + bloom * intensity;',
  'o = vec4(1. - exp(-col * 1.35), 1.);',
  '',
  '// JS: each sign has its own emission; the hovered one springs up',
  'k[i].target = hovered === i ? 1.3 : hovered < 0 ? .8 : .5;'
].join('\n');

/* ---------- essentials: drag and drop ----------
   Five patterns share a few helpers. Every drag uses Pointer Events with the capture on a parent that never moves,
   so reordering the DOM cannot end a drag. touch-action: none sits only on the grips and the small draggable items:
   a finger swipe anywhere else still scrolls the page. Keyboard: focus a grip or item, Space picks it up, the arrow
   keys move it, Space drops it, Esc cancels, and an aria-live line says each step. */
var DND_GRIP = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="9" cy="6" r="1.7"/><circle cx="15" cy="6" r="1.7"/><circle cx="9" cy="12" r="1.7"/><circle cx="15" cy="12" r="1.7"/><circle cx="9" cy="18" r="1.7"/><circle cx="15" cy="18" r="1.7"/></svg>';
var DND_UNDO = 'M4 12a8 8 0 1 0 2.5-5.8M4 4.5V9h4.5';
function dndBar(title) { return '<div class="dnd-bar"><b>' + title + '</b><button type="button" class="dnd-rst" aria-disabled="true">' + mkIcon(DND_UNDO) + 'Reset</button></div>'; }
function dndKey(e) { return e.key === ' ' || e.key === 'Spacebar' || e.key === 'Enter'; }
function dndStop(e) { e.preventDefault(); e.stopPropagation(); }
/* Esc ends a mouse or finger drag too. The focus may be anywhere then, so listen on the document, before the page (the details dialog closes on Esc). */
function dndEsc(x, live, cancel) { x.on(document, 'keydown', function (e) { if (e.key === 'Escape' && live()) { dndStop(e); cancel(); } }, true); }
function dndLater(x, fn, ms) { var id = setTimeout(fn, ms); x.offs.push(function () { clearTimeout(id); }); return id; }
/* FLIP: measure, change the DOM, put each node back where it was with a transform, then let CSS slide it home */
function dndFlip(nodes, mutate) {
  var before = nodes.map(function (n) { return n.getBoundingClientRect(); });
  nodes.forEach(function (n) { n.style.transition = 'none'; });
  mutate();
  nodes.forEach(function (n, i) {
    var r = n.getBoundingClientRect(), dx = before[i].left - r.left, dy = before[i].top - r.top;
    n.style.translate = dx || dy ? dx.toFixed(1) + 'px ' + dy.toFixed(1) + 'px' : '';
  });
  void document.body.offsetWidth;
  nodes.forEach(function (n) { n.style.transition = ''; n.style.translate = ''; });
}
function dndRow(d, i, extra) {
  return '<li class="dnd-r" data-k="' + i + '" data-n="' + esc(d[0]) + '"><button type="button" class="dnd-g" aria-label="Reorder ' + esc(d[0]) + '" aria-roledescription="drag handle">' + DND_GRIP + '</button>' +
    (extra || '') + '<i style="background:' + d[1] + '"></i><span>' + esc(d[0]) + '</span>' + (d[2] ? '<em>' + d[2] + '</em>' : '') + '</li>';
}
/* One list engine for Drag handle, Drag indicator and Drag autoscroll.
   mode 'shift': the row follows the pointer and the others slide out of its way.
   mode 'line': rows stay put, a line marks the gap, the move happens on drop. */
function dndList(x, o) {
  var root = o.root, list = o.list, S = null, pend = null, tm = 0, home = rows().map(function (r) { return r.dataset.k; }).join();
  function rows() { return [].slice.call(list.children); }
  function grip(r) { return r.querySelector('.dnd-g'); }
  function pos(i, n) { return 'position ' + (i + 1) + ' of ' + n; }
  function sync() {
    o.reset.setAttribute('aria-disabled', rows().map(function (r) { return r.dataset.k; }).join() === home);
    if (o.change) o.change(rows());
  }
  function pick(row, cy, kb, id) {
    var rs = rows(), n = rs.length, from = rs.indexOf(row);
    clearTimeout(tm); rs.forEach(function (r) { r.classList.remove('settle'); });
    S = { row: row, rows: rs, n: n, from: from, to: from, g: from, kb: kb, id: id, pitch: n > 1 ? rs[1].offsetTop - rs[0].offsetTop : row.offsetHeight,
      top0: rs[0].offsetTop, h: row.offsetHeight, home: row.offsetTop, y: row.offsetTop, px: null, py: null, grab: 0 };
    if (cy != null) S.grab = cy - list.getBoundingClientRect().top - row.offsetTop;
    root.classList.add('used', 'dragging'); root.classList.toggle('dnd-kb', !!kb); row.classList.add('lift');
    if (o.mode === 'line') { gap(from); o.line.classList.add('on'); if (!kb) { $('span', o.ghost).textContent = row.dataset.n; o.ghost.classList.add('on'); } }
    if (kb) o.live.textContent = 'Picked up ' + row.dataset.n + ', ' + pos(from, n) + '. Arrow keys move it, Space drops it, Escape cancels.';
  }
  function setTo(k) { // shift mode: the rows between the old and the new spot slide one step
    k = clamp(k, 0, S.n - 1); if (k === S.to) return; S.to = k;
    S.rows.forEach(function (r, i) {
      if (r === S.row) return;
      var s = S.from < k && i > S.from && i <= k ? -S.pitch : k < S.from && i >= k && i < S.from ? S.pitch : 0;
      r.style.translate = s ? '0 ' + s + 'px' : '';
    });
  }
  function place() { S.row.style.translate = '0 ' + (S.y - S.home).toFixed(1) + 'px'; } // translate, not transform: the lift scale must not scale the offset
  function gap(k) { // line mode: k is the gap above row k, 0 to n
    S.g = k; S.to = k > S.from ? k - 1 : k;
    var y = list.offsetTop + S.top0 + k * S.pitch - (S.pitch - S.h) / 2;
    o.line.style.transform = 'translateY(' + y.toFixed(1) + 'px)';
    o.line.classList.toggle('same', S.to === S.from);
  }
  function move(cx, cy) {
    S.px = cx; S.py = cy;
    var ly = cy - list.getBoundingClientRect().top;
    if (o.mode === 'line') {
      gap(clamp(Math.round((ly - S.top0 + (S.pitch - S.h) / 2) / S.pitch), 0, S.n));
      var R = root.getBoundingClientRect(), gw = o.ghost.offsetWidth, gh = o.ghost.offsetHeight;
      o.ghost.style.translate = clamp(cx - R.left + 14, 4, R.width - gw - 4).toFixed(1) + 'px ' + clamp(cy - R.top - gh / 2, 4, R.height - gh - 4).toFixed(1) + 'px'; // translate property: the .gone scale then shrinks it in place
      return;
    }
    S.y = clamp(ly - S.grab, S.top0 - S.pitch * .4, S.top0 + (S.n - 1) * S.pitch + S.pitch * .4);
    place(); setTo(Math.round((S.y - S.top0) / S.pitch));
  }
  function finish(cancel, away) { // away: focus is leaving, so do not pull it back
    if (!S) return;
    var s = S, row = s.row, refocus = !away && (s.kb || document.activeElement === grip(row));
    S = null; pend = null;
    if (cancel) s.to = s.from;
    root.classList.remove('dragging', 'dnd-kb');
    if (o.mode === 'line') { o.line.classList.remove('on'); o.ghost.classList.remove('on'); }
    row.classList.add('settle');
    dndFlip(s.rows, function () {
      s.rows.forEach(function (r) { r.style.translate = ''; });
      if (s.to !== s.from) { var rest = s.rows.filter(function (r) { return r !== row; }); list.insertBefore(row, rest[s.to] || null); }
    });
    row.classList.remove('lift');
    tm = dndLater(x, function () { row.classList.remove('settle'); }, 600);
    if (refocus) grip(row).focus({ preventScroll: true });
    if (s.kb && o.reveal) o.reveal({ y: row.offsetTop, h: s.h }); // a cancelled row may be back outside the visible part
    o.live.textContent = cancel ? 'Cancelled. ' + row.dataset.n + ' is back at ' + pos(s.from, s.n) + '.' : 'Dropped ' + row.dataset.n + ' at ' + pos(s.to, s.n) + '.';
    sync();
  }
  x.on(list, 'pointerdown', function (e) {
    if (S || pend || (e.pointerType === 'mouse' && e.button !== 0)) return;
    var row = e.target.closest('.dnd-r'), g = e.target.closest('.dnd-g');
    if (!row || (!g && !(o.rowDrag && e.pointerType !== 'touch'))) return; // a finger only drags by the grip
    e.preventDefault();
    try { list.setPointerCapture(e.pointerId); } catch (err) { /* pointer already gone */ }
    if (g) { pick(row, e.clientY, false, e.pointerId); move(e.clientX, e.clientY); }
    else pend = { id: e.pointerId, x: e.clientX, y: e.clientY, row: row };
  });
  x.on(list, 'pointermove', function (e) {
    if (pend && e.pointerId === pend.id) {
      if (Math.abs(e.clientX - pend.x) + Math.abs(e.clientY - pend.y) < 5) return;
      var p = pend; pend = null; pick(p.row, p.y, false, e.pointerId);
    }
    if (S && !S.kb && e.pointerId === S.id) move(e.clientX, e.clientY);
  });
  function up(e, cancel) { if (pend && e.pointerId === pend.id) pend = null; if (S && !S.kb && e.pointerId === S.id) finish(cancel); }
  x.on(list, 'pointerup', function (e) { up(e, false); });
  x.on(list, 'pointercancel', function (e) { up(e, true); });
  x.on(list, 'lostpointercapture', function (e) { up(e, false); });
  x.on(list, 'keydown', function (e) {
    var g = e.target.closest('.dnd-g'); if (!g) return;
    var k = e.key;
    if (!S) { if (dndKey(e)) { dndStop(e); pick(g.closest('.dnd-r'), null, true); } return; }
    if (!S.kb) return;
    if (dndKey(e)) { dndStop(e); finish(false); }
    else if (k === 'Escape') { dndStop(e); finish(true); }
    else if (k === 'ArrowUp' || k === 'ArrowDown' || k === 'Home' || k === 'End') {
      dndStop(e);
      var t = clamp(k === 'Home' ? 0 : k === 'End' ? S.n - 1 : S.to + (k === 'ArrowDown' ? 1 : -1), 0, S.n - 1);
      if (o.mode === 'line') gap(t > S.from ? t + 1 : t);
      else { setTo(t); S.y = S.top0 + S.to * S.pitch; place(); }
      if (o.reveal) o.reveal(S);
      o.live.textContent = S.row.dataset.n + ', ' + pos(S.to, S.n) + '.';
    } else if (k === 'Tab') finish(true, true);
  });
  x.on(list, 'focusout', function (e) { if (S && S.kb && e.target === grip(S.row)) finish(true, true); });
  dndEsc(x, function () { return pend || (S && !S.kb); }, function () { pend = null; if (S) finish(true); });
  x.on(o.reset, 'click', function () {
    if (S || o.reset.getAttribute('aria-disabled') === 'true') return;
    var rs = rows(), by = {}; rs.forEach(function (r) { by[r.dataset.k] = r; });
    dndFlip(rs, function () { home.split(',').forEach(function (k) { list.appendChild(by[k]); }); });
    sync(); o.live.textContent = 'Order reset.';
  });
  x.offs.push(function () { clearTimeout(tm); });
  return { state: function () { return S; }, move: move };
}

demos['drag-handle'] = function (st, x) {
  var D = [['Stretch', '#4dffb0'], ['Coffee', '#ffd23a'], ['Read the news', '#3de0ff'], ['Plan the day', '#ff4fa3']];
  st.innerHTML = '<div class="dnd dgh">' + dndBar('Morning') + '<div class="dnd-card"><ul class="dnd-l" aria-label="Morning tasks">' + D.map(function (d, i) { return dndRow(d, i); }).join('') + '</ul></div><p class="dnd-sr" aria-live="assertive"></p></div>';
  dndList(x, { root: $('.dgh', st), list: $('.dnd-l', st), reset: $('.dnd-rst', st), live: $('.dnd-sr', st), mode: 'shift' });
};
CODE['drag-handle'] = [
  '<ul class="list">',
  '  <li><button class="grip" aria-label="Reorder Coffee"><svg><!-- six dots --></svg></button>Coffee</li>',
  '  <li><button class="grip" aria-label="Reorder Stretch"><svg><!-- six dots --></svg></button>Stretch</li>',
  '</ul>',
  '',
  '.list li { display: flex; align-items: center; gap: 8px; height: 40px; transition: transform .3s; }',
  '.grip { cursor: grab; touch-action: none; } /* only the grip blocks page scrolling */',
  '.grip:hover { background: #ffffff14; color: #c8ff2e; }',
  'li.lift { position: relative; z-index: 1; transition: none; box-shadow: 0 10px 24px #0008; }',
  '',
  '// JS: only a press on the grip starts a drag; the rows between slide out of the way',
  'let drag = null;',
  'list.addEventListener("pointerdown", e => {',
  '  const grip = e.target.closest(".grip"); if (!grip) return; // pressing the text does nothing',
  '  const rows = [...list.children], row = grip.parentElement, from = rows.indexOf(row);',
  '  drag = { rows, row, from, to: from, y0: e.clientY, pitch: rows[1].offsetTop - rows[0].offsetTop };',
  '  row.classList.add("lift"); list.setPointerCapture(e.pointerId); // capture on the list, which never moves',
  '});',
  'list.addEventListener("pointermove", e => {',
  '  if (!drag) return;',
  '  const { rows, row, from, pitch } = drag, dy = e.clientY - drag.y0;',
  '  row.style.transform = `translateY(${dy}px)`;',
  '  drag.to = Math.max(0, Math.min(rows.length - 1, from + Math.round(dy / pitch)));',
  '  rows.forEach((r, i) => {',
  '    if (r === row) return;',
  '    const s = i > from && i <= drag.to ? -pitch : i < from && i >= drag.to ? pitch : 0;',
  '    r.style.transform = s ? `translateY(${s}px)` : "";',
  '  });',
  '});',
  'list.addEventListener("pointerup", () => {',
  '  if (!drag) return;',
  '  const { rows, row, to } = drag; drag = null;',
  '  rows.forEach(r => { r.style.transition = "none"; r.style.transform = ""; }); // no slide: the DOM move puts them there',
  '  list.insertBefore(row, rows.filter(r => r !== row)[to] || null);',
  '  list.offsetHeight; rows.forEach(r => r.style.transition = ""); row.classList.remove("lift");',
  '});',
  '// keyboard: Space on a grip picks up, arrows move, Space drops, Esc cancels; say each step in an aria-live region'
].join('\n');

demos['drag-preview'] = function (st, x) {
  var D = [['Write copy', '#ff4fa3', 0], ['Pick fonts', '#3de0ff', 0], ['Hero photo', '#ffd23a', 0], ['Price table', '#9a7bff', 1], ['Launch post', '#c8ff2e', 1]], C = ['To do', 'Done'];
  st.innerHTML = '<div class="dnd dpv">' + dndBar('Board') + '<div class="dpv-b">' + C.map(function (c, ci) {
    return '<section class="dpv-col" aria-label="' + c + '"><h4><span>' + c + '</span><i class="num"></i></h4><div class="dpv-l" role="list">' + D.map(function (d, i) {
      return d[2] !== ci ? '' : '<div class="dpv-c" role="listitem" tabindex="0" data-k="' + i + '" data-n="' + d[0] + '" aria-roledescription="draggable card" aria-label="' + d[0] + '"><i style="background:' + d[1] + '"></i><span>' + d[0] + '</span></div>';
    }).join('') + '</div></section>';
  }).join('') + '</div><p class="dnd-sr" aria-live="assertive"></p></div>';
  var root = $('.dpv', st), lists = [].slice.call(st.querySelectorAll('.dpv-l')), cols = [].slice.call(st.querySelectorAll('.dpv-col')), reset = $('.dnd-rst', st), live = $('.dnd-sr', st);
  var P = null, pend = null, last = 0;
  function cards() { return [].slice.call(root.querySelectorAll('.dpv-l .dpv-c')); }
  function key() { return lists.map(function (l) { return [].map.call(l.children, function (c) { return c.dataset.k; }).join(); }).join('|'); }
  var home = key();
  function sync() { lists.forEach(function (l, i) { $('i', cols[i].firstChild).textContent = l.children.length; }); reset.setAttribute('aria-disabled', key() === home); }
  function where(card) { var l = card.parentNode; return C[lists.indexOf(l)] + ', ' + ([].indexOf.call(l.children, card) + 1) + ' of ' + l.children.length; }
  function rel(card) { var R = root.getBoundingClientRect(), r = card.getBoundingClientRect(); return [r.left - R.left, r.top - R.top]; }
  function put(list, before) { // move the placeholder; the other cards slide
    if (P.card.parentNode === list && P.card.nextElementSibling === before) return;
    var kb = P.kb; P.moving = true;
    dndFlip(cards(), function () { list.insertBefore(P.card, before); });
    if (kb && !P.away) P.card.focus({ preventScroll: true });
    P.moving = false; sync();
    cols.forEach(function (c, i) { c.classList.toggle('to', lists[i] === list); });
  }
  function lift(card, cx, cy, kb, id) {
    var R = root.getBoundingClientRect(), r = card.getBoundingClientRect(), g = card.cloneNode(true);
    g.className = 'dpv-c dpv-gh'; g.removeAttribute('tabindex'); g.removeAttribute('role'); g.setAttribute('aria-hidden', 'true');
    g.style.width = r.width + 'px'; g.style.height = r.height + 'px';
    root.appendChild(g);
    var x0 = r.left - R.left, y0 = r.top - R.top;
    P = { card: card, g: g, kb: kb, id: id, phase: 'lift', home: [card.parentNode, card.nextElementSibling], ox: cx == null ? r.width / 2 : cx - r.left, oy: cy == null ? r.height / 2 : cy - r.top,
      x: { p: x0, v: 0, t: x0 }, y: { p: y0, v: 0, t: y0 }, r: 0, s: 1, t0: 0, moving: false };
    card.classList.add('ph'); root.classList.add('used', 'dragging'); root.classList.toggle('dnd-kb', !!kb);
    cols.forEach(function (c) { c.classList.toggle('to', c.contains(card)); });
    paint();
    if (kb) live.textContent = 'Picked up ' + card.dataset.n + ', ' + where(card) + '. Arrow keys move it, Space drops it, Escape cancels.';
  }
  function follow(cx, cy) { // the ghost aims at the pointer; the placeholder goes to the slot under the ghost
    var R = root.getBoundingClientRect(), w = P.g.offsetWidth, h = P.g.offsetHeight;
    P.x.t = clamp(cx - R.left - P.ox, 8, R.width - w - 8); P.y.t = clamp(cy - R.top - P.oy, 8, R.height - h - 8); // room for the scale and tilt
    var mx = P.x.t + R.left + w / 2, my = P.y.t + R.top + h / 2, best = 0, bd = 1e9;
    cols.forEach(function (c, i) { var b = c.getBoundingClientRect(), d = Math.abs(mx - (b.left + b.width / 2)); if (d < bd) { bd = d; best = i; } });
    var l = lists[best], others = [].filter.call(l.children, function (c) { return c !== P.card; });
    var pitch = P.card.offsetHeight + (parseFloat(getComputedStyle(l).rowGap) || 0), ly = my - l.getBoundingClientRect().top;
    var slot = clamp(Math.floor((ly + (pitch - P.card.offsetHeight) / 2) / pitch), 0, others.length);
    put(l, others[slot] || null);
  }
  function drop(cancel) {
    if (!P || P.phase !== 'lift') return;
    if (cancel) put(P.home[0], P.home[1] && P.home[1].parentNode === P.home[0] ? P.home[1] : null);
    P.phase = 'settle'; P.t0 = performance.now(); pend = null;
    cols.forEach(function (c) { c.classList.remove('to'); });
    root.classList.remove('dragging', 'dnd-kb');
    live.textContent = cancel ? 'Cancelled. ' + P.card.dataset.n + ' is back in ' + where(P.card) + '.' : 'Dropped ' + P.card.dataset.n + ' in ' + where(P.card) + '.';
    if (RM) land();
  }
  function land() {
    if (!P) return;
    var c = P.card; P.g.remove(); c.classList.remove('ph'); P = null;
    c.classList.remove('land'); void c.offsetWidth; c.classList.add('land');
  }
  function paint() { P.g.style.transform = 'translate(' + P.x.p.toFixed(1) + 'px, ' + P.y.p.toFixed(1) + 'px) rotate(' + P.r.toFixed(2) + 'deg) scale(' + P.s.toFixed(3) + ')'; }
  x.loop(function (t) {
    var dt = last ? Math.min(.05, (t - last) / 1000) : .016; last = t;
    if (!P) return;
    if (P.kb && P.phase === 'lift') { var q = rel(P.card); P.x.t = q[0]; P.y.t = q[1]; }
    if (P.phase === 'settle') { var q2 = rel(P.card); P.x.t = q2[0]; P.y.t = q2[1]; }
    if (RM) { P.x.p = P.x.t; P.y.p = P.y.t; P.r = 0; P.s = P.phase === 'lift' ? 1.03 : 1; paint(); return; }
    if (P.phase === 'lift') { // lag: ease toward the pointer, tilt with the sideways speed
      var k = 1 - Math.exp(-dt * 15), ox = P.x.p;
      P.x.p += (P.x.t - P.x.p) * k; P.y.p += (P.y.t - P.y.p) * k;
      P.x.v = (P.x.p - ox) / dt; P.y.v = 0;
      P.r += (clamp(P.x.v / 70, -9, 9) + 2.5 - P.r) * (1 - Math.exp(-dt * 10));
      P.s += (1.06 - P.s) * (1 - Math.exp(-dt * 14));
    } else { // spring into the slot, with a small overshoot
      [P.x, P.y].forEach(function (s) { var n = 4, h = dt / n; for (var i = 0; i < n; i++) { s.v += (-320 * (s.p - s.t) - 20 * s.v) * h; s.p += s.v * h; } });
      P.r += -P.r * (1 - Math.exp(-dt * 14)); P.s += (1 - P.s) * (1 - Math.exp(-dt * 14));
      var done = Math.abs(P.x.p - P.x.t) < .4 && Math.abs(P.y.p - P.y.t) < .4 && Math.abs(P.x.v) + Math.abs(P.y.v) < 30;
      if (done || t - P.t0 > 1200) { land(); return; }
    }
    paint();
  });
  x.on(root, 'pointerdown', function (e) {
    var card = e.target.closest('.dpv-l .dpv-c');
    if (!card || pend || (P && P.phase === 'lift') || (e.pointerType === 'mouse' && e.button !== 0)) return;
    if (P) land();
    e.preventDefault();
    try { root.setPointerCapture(e.pointerId); } catch (err) { /* pointer already gone */ }
    pend = { id: e.pointerId, x: e.clientX, y: e.clientY, card: card };
  });
  x.on(root, 'pointermove', function (e) {
    if (pend && e.pointerId === pend.id && !P) {
      if (Math.abs(e.clientX - pend.x) + Math.abs(e.clientY - pend.y) < 5) return;
      lift(pend.card, pend.x, pend.y, false, e.pointerId);
    }
    if (P && P.phase === 'lift' && !P.kb && e.pointerId === P.id) follow(e.clientX, e.clientY);
  });
  function up(e, cancel) { if (pend && e.pointerId === pend.id) { pend = null; if (P && !P.kb && P.id === e.pointerId) drop(cancel); } }
  x.on(root, 'pointerup', function (e) { up(e, false); });
  x.on(root, 'pointercancel', function (e) { up(e, true); });
  x.on(root, 'lostpointercapture', function (e) { up(e, false); });
  x.on(root, 'keydown', function (e) {
    var card = e.target.closest('.dpv-l .dpv-c'); if (!card) return;
    var k = e.key;
    if (!P || P.phase !== 'lift') { if (dndKey(e)) { dndStop(e); if (P) land(); lift(card, null, null, true); } return; }
    if (!P.kb) return;
    if (dndKey(e)) { dndStop(e); drop(false); return; }
    if (k === 'Escape') { dndStop(e); drop(true); return; }
    if (k === 'Tab') { P.away = true; drop(true); return; }
    var l = card.parentNode, li = lists.indexOf(l), others = [].filter.call(l.children, function (c) { return c !== card; }), i = [].indexOf.call(l.children, card);
    if (k === 'ArrowUp' || k === 'ArrowDown') { dndStop(e); put(l, others[clamp(i + (k === 'ArrowDown' ? 1 : -1), 0, others.length)] || null); }
    else if (k === 'ArrowLeft' || k === 'ArrowRight') {
      dndStop(e);
      var nl = lists[clamp(li + (k === 'ArrowRight' ? 1 : -1), 0, lists.length - 1)];
      if (nl !== l) put(nl, nl.children[Math.min(i, nl.children.length)] || null);
    } else return;
    live.textContent = card.dataset.n + ', ' + where(card) + '.';
  });
  x.on(root, 'focusout', function (e) { if (P && P.kb && P.phase === 'lift' && !P.moving && e.target === P.card) { P.away = true; drop(true); } });
  dndEsc(x, function () { return pend || (P && !P.kb && P.phase === 'lift'); }, function () { pend = null; drop(true); });
  x.on(reset, 'click', function () {
    if (P || reset.getAttribute('aria-disabled') === 'true') return;
    var by = {}; cards().forEach(function (c) { by[c.dataset.k] = c; });
    dndFlip(cards(), function () { home.split('|').forEach(function (s, i) { if (s) s.split(',').forEach(function (k) { lists[i].appendChild(by[k]); }); }); });
    sync(); live.textContent = 'Board reset.';
  });
  sync();
};
CODE['drag-preview'] = [
  '.card { touch-action: none; cursor: grab; }',
  '.card.placeholder { background: none; border: 1.5px dashed #3d3a4c; }',
  '.card.placeholder > * { opacity: .2; } /* the slot it came from, faded */',
  '.ghost { position: fixed; left: 0; top: 0; z-index: 10; pointer-events: none;',
  '  box-shadow: 0 18px 34px #0009, 0 4px 10px #0006; }',
  '',
  '// JS: a clone follows the pointer with lag and tilts with speed, then springs into its slot',
  'let g = null;',
  'board.addEventListener("pointerdown", e => {',
  '  const card = e.target.closest(".card"); if (!card) return;',
  '  const r = card.getBoundingClientRect(), ghost = card.cloneNode(true);',
  '  ghost.classList.add("ghost"); ghost.style.width = r.width + "px"; document.body.append(ghost);',
  '  card.classList.add("placeholder"); board.setPointerCapture(e.pointerId);',
  '  g = { card, ghost, ox: e.clientX - r.left, oy: e.clientY - r.top, x: r.left, y: r.top, tx: r.left, ty: r.top, vx: 0, vy: 0, tilt: 0, drop: false };',
  '  requestAnimationFrame(tick);',
  '});',
  'board.addEventListener("pointermove", e => {',
  '  if (!g || g.drop) return;',
  '  g.tx = e.clientX - g.ox; g.ty = e.clientY - g.oy;',
  '  const next = [...board.children].find(c => c !== g.card && e.clientY < c.getBoundingClientRect().top + c.offsetHeight / 2) || null;',
  '  if (next !== g.card.nextElementSibling) board.insertBefore(g.card, next); // the placeholder moves to the slot under the pointer',
  '});',
  'board.addEventListener("pointerup", () => { if (g) g.drop = true; });',
  'function tick() {',
  '  if (!g) return;',
  '  if (g.drop) { // spring to the slot, then swap the ghost for the real card',
  '    const r = g.card.getBoundingClientRect();',
  '    g.vx = (g.vx + (r.left - g.x) * .2) * .72; g.vy = (g.vy + (r.top - g.y) * .2) * .72;',
  '    g.x += g.vx; g.y += g.vy; g.tilt *= .8;',
  '    if (Math.hypot(r.left - g.x, r.top - g.y) < .5 && Math.hypot(g.vx, g.vy) < .3) {',
  '      g.ghost.remove(); g.card.classList.remove("placeholder"); g = null; return;',
  '    }',
  '  } else { // lag behind the pointer and lean into the movement',
  '    const nx = g.x + (g.tx - g.x) * .25;',
  '    g.tilt += (Math.max(-9, Math.min(9, (nx - g.x) * .8)) + 2.5 - g.tilt) * .2;',
  '    g.x = nx; g.y += (g.ty - g.y) * .25;',
  '  }',
  '  g.ghost.style.transform = `translate(${g.x}px, ${g.y}px) rotate(${g.tilt}deg) scale(${g.drop ? 1 : 1.06})`;',
  '  requestAnimationFrame(tick);',
  '}'
].join('\n');

demos['drop-zone'] = function (st, x) {
  var F = [['photo.jpg', '#ff4fa3', 'IMG'], ['notes.pdf', '#ffd23a', 'PDF'], ['song.mp3', '#3de0ff', 'MP3']];
  var UP = 'M7 17.5h-.5a4.5 4.5 0 0 1-.6-9 6 6 0 0 1 11.6 1.3A4 4 0 0 1 17 17.5h-1M12 12v8M8.8 14.8L12 11.6l3.2 3.2';
  st.innerHTML = '<div class="dnd dzn">' + dndBar('Upload') + '<div class="dzn-w"><div class="dzn-tray" role="list" aria-label="Files">' + F.map(function (f, i) {
    return '<div class="dzn-f" role="listitem" tabindex="0" data-k="' + i + '" aria-roledescription="draggable file" aria-label="' + f[0] + '"><i class="dzn-ic" style="--fc:' + f[1] + '">' + f[2] + '</i><span>' + f[0] + '</span></div>';
  }).join('') + '</div><div class="dzn-box" role="region" aria-label="Drop zone"><svg class="dzn-ants" aria-hidden="true"><rect x="1" y="1" rx="13" width="100%" height="100%"/></svg>' +
    '<div class="dzn-msg"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="' + UP + '"/></svg><b>Drag files here</b></div><div class="dzn-in" role="list" aria-label="Added files"></div></div></div><p class="dnd-sr" aria-live="assertive"></p></div>';
  var root = $('.dzn', st), box = $('.dzn-box', st), msg = $('.dzn-msg b', st), inn = $('.dzn-in', st), reset = $('.dnd-rst', st), live = $('.dnd-sr', st);
  var P = null, pend = null, last = 0, more = 0;
  function files() { return [].slice.call(st.querySelectorAll('.dzn-f')); }
  function text() { msg.textContent = root.classList.contains('over') ? 'Drop to add' : root.classList.contains('dragging') ? 'Drop it here' : inn.children.length ? 'Drag more here' : 'Drag files here'; }
  function sync() { reset.setAttribute('aria-disabled', !inn.children.length); text(); }
  function over(v) { if (root.classList.contains('over') !== v) { root.classList.toggle('over', v); text(); } }
  function pop(p) { p.classList.remove('dzn-pop'); void p.offsetWidth; p.classList.add('dzn-pop'); }
  function fit() { // keep every pill inside the box: the oldest ones fold into a +N pill (offsets, so the pop scale does not count)
    var ps, m = $('.dzn-more', inn);
    while (inn.children.length && inn.offsetTop + inn.offsetHeight > box.clientHeight - 4 && (ps = [].filter.call(inn.children, function (c) { return c !== m; })).length > 1) {
      ps[0].remove(); more++;
      if (!m) { m = el('<span class="dzn-p dzn-more" role="listitem"></span>'); inn.appendChild(m); }
      m.textContent = '+' + more; pop(m);
    }
  }
  function add(name, color, tag) {
    var p = el('<span class="dzn-p" role="listitem"><i style="--fc:' + color + '">' + esc(tag) + '</i><span>' + esc(name) + '</span></span>');
    inn.insertBefore(p, $('.dzn-more', inn)); pop(p); fit();
  }
  function lift(f, cx, cy, kb, id) {
    var R = root.getBoundingClientRect(), r = f.getBoundingClientRect(), g = f.cloneNode(true);
    g.className = 'dzn-f dzn-gh'; g.removeAttribute('tabindex'); g.removeAttribute('role'); g.setAttribute('aria-hidden', 'true');
    g.style.width = r.width + 'px'; g.style.height = r.height + 'px'; root.appendChild(g);
    var x0 = r.left - R.left, y0 = r.top - R.top;
    P = { f: f, g: g, kb: kb, id: id, ox: cx == null ? r.width / 2 : cx - r.left, oy: cy == null ? r.height / 2 : cy - r.top, x: x0, y: y0, tx: x0, ty: y0 - (kb ? 6 : 0), r: 0, over: false };
    f.classList.add('ph'); root.classList.add('used', 'dragging'); root.classList.toggle('dnd-kb', !!kb); text();
    if (kb) live.textContent = 'Picked up ' + f.getAttribute('aria-label') + '. Press the right arrow to move it over the drop zone, Space to drop, Escape to cancel.';
  }
  function aim(cx, cy) {
    var R = root.getBoundingClientRect(), w = P.g.offsetWidth, h = P.g.offsetHeight, b = box.getBoundingClientRect();
    P.tx = clamp(cx - R.left - P.ox, 8, R.width - w - 8); P.ty = clamp(cy - R.top - P.oy, 8, R.height - h - 8);
    P.over = cx >= b.left && cx <= b.right && cy >= b.top && cy <= b.bottom; // rect math: a captured pointer sends no :hover
    over(P.over);
  }
  function kbOver(v) {
    var R = root.getBoundingClientRect(), b = box.getBoundingClientRect(), r = P.f.getBoundingClientRect();
    P.over = v; over(v);
    if (v) { P.tx = b.left - R.left + (b.width - P.g.offsetWidth) / 2; P.ty = b.top - R.top + (b.height - P.g.offsetHeight) / 2; }
    else { P.tx = r.left - R.left; P.ty = r.top - R.top - 6; }
    live.textContent = v ? 'Over the drop zone. Space drops it.' : 'Back in the list.';
  }
  function drop(cancel) {
    if (!P) return;
    var p = P, R = root.getBoundingClientRect(), r = p.f.getBoundingClientRect(), kb = p.kb, name = p.f.getAttribute('aria-label');
    P = null; pend = null; root.classList.remove('dragging', 'dnd-kb'); over(false);
    if (!cancel && p.over) {
      var c = F[+p.f.dataset.k];
      p.g.classList.add('gone'); add(c[0], c[1], c[2]);
      var nx = p.f.nextElementSibling;
      while (nx && nx.hidden) nx = nx.nextElementSibling;
      p.f.classList.add('out');
      dndLater(x, function () { if (p.f.classList.contains('out')) { p.f.hidden = true; p.f.classList.remove('out', 'ph'); } }, RM ? 0 : 280); // Reset may have brought it back already
      if (kb) { var to = nx || files().filter(function (f) { return !f.hidden && f !== p.f; })[0] || reset; to.focus({ preventScroll: true }); }
      live.textContent = 'Added ' + name + '.';
    } else {
      p.g.classList.add('back'); p.g.style.transform = 'translate(' + (r.left - R.left) + 'px, ' + (r.top - R.top) + 'px)';
      dndLater(x, function () { p.f.classList.remove('ph'); }, RM ? 0 : 300);
      if (kb) live.textContent = 'Cancelled. ' + name + ' is back in the list.';
    }
    dndLater(x, function () { p.g.remove(); }, RM ? 0 : 380);
    sync();
  }
  x.loop(function (t) {
    var dt = last ? Math.min(.05, (t - last) / 1000) : .016; last = t;
    if (!P) return;
    var k = RM ? 1 : 1 - Math.exp(-dt * 22), ox = P.x;
    P.x += (P.tx - P.x) * k; P.y += (P.ty - P.y) * k;
    P.r += ((RM ? 0 : clamp((P.x - ox) / dt / 90, -7, 7)) - P.r) * (RM ? 1 : 1 - Math.exp(-dt * 10));
    P.g.style.transform = 'translate(' + P.x.toFixed(1) + 'px, ' + P.y.toFixed(1) + 'px) rotate(' + P.r.toFixed(2) + 'deg) scale(' + (P.over ? .94 : 1.05) + ')';
  });
  x.on(root, 'pointerdown', function (e) {
    var f = e.target.closest('.dzn-tray .dzn-f');
    if (!f || P || pend || (e.pointerType === 'mouse' && e.button !== 0)) return;
    e.preventDefault();
    try { root.setPointerCapture(e.pointerId); } catch (err) { /* pointer already gone */ }
    pend = { id: e.pointerId, x: e.clientX, y: e.clientY, f: f };
  });
  x.on(root, 'pointermove', function (e) {
    if (pend && e.pointerId === pend.id && !P) {
      if (Math.abs(e.clientX - pend.x) + Math.abs(e.clientY - pend.y) < 5) return;
      lift(pend.f, pend.x, pend.y, false, e.pointerId);
    }
    if (P && !P.kb && e.pointerId === P.id) aim(e.clientX, e.clientY);
  });
  function up(e, cancel) { if (pend && e.pointerId === pend.id) { pend = null; if (P && !P.kb) drop(cancel); } }
  x.on(root, 'pointerup', function (e) { up(e, false); });
  x.on(root, 'pointercancel', function (e) { up(e, true); });
  x.on(root, 'lostpointercapture', function (e) { up(e, false); });
  x.on(root, 'keydown', function (e) {
    var f = e.target.closest('.dzn-tray .dzn-f'); if (!f) return;
    var k = e.key;
    if (!P) { if (dndKey(e)) { dndStop(e); lift(f, null, null, true); } return; }
    if (!P.kb) return;
    if (dndKey(e)) { dndStop(e); drop(false); }
    else if (k === 'Escape') { dndStop(e); drop(true); }
    else if (k === 'ArrowRight' || k === 'ArrowDown') { dndStop(e); kbOver(true); }
    else if (k === 'ArrowLeft' || k === 'ArrowUp') { dndStop(e); kbOver(false); }
    else if (k === 'Tab') drop(true);
  });
  x.on(root, 'focusout', function (e) { if (P && P.kb && e.target === P.f) drop(true); });
  dndEsc(x, function () { return pend || (P && !P.kb); }, function () { pend = null; drop(true); });
  /* a real file from the desktop: HTML drag and drop events, only on the zone; anywhere else in the tile the drop is refused */
  x.on(root, 'dragover', function (e) { if (P) return; e.preventDefault(); var inz = box.contains(e.target); if (e.dataTransfer) e.dataTransfer.dropEffect = inz ? 'copy' : 'none'; root.classList.toggle('dragging', inz); over(inz); });
  x.on(root, 'dragleave', function (e) { if (!P && !root.contains(e.relatedTarget)) { root.classList.remove('dragging'); over(false); } });
  x.on(root, 'drop', function (e) {
    e.preventDefault(); if (P) return;
    var inz = box.contains(e.target), fs = e.dataTransfer && e.dataTransfer.files ? [].slice.call(e.dataTransfer.files) : [];
    root.classList.remove('dragging'); over(false);
    if (!inz || !fs.length) { text(); return; }
    root.classList.add('used');
    fs.forEach(function (f) { var ext = (f.name.split('.').length > 1 ? f.name.split('.').pop() : 'FILE').slice(0, 4).toUpperCase(); add(f.name, '#c3ccda', ext); });
    live.textContent = 'Added ' + fs.length + (fs.length === 1 ? ' file: ' + fs[0].name : ' files') + '.';
    sync();
  });
  if ('ResizeObserver' in window) { var ro = new ResizeObserver(fit); ro.observe(box); x.offs.push(function () { ro.disconnect(); }); }
  x.on(reset, 'click', function () {
    if (P || reset.getAttribute('aria-disabled') === 'true') return;
    inn.innerHTML = ''; more = 0;
    files().forEach(function (f) { if (f.hidden || f.classList.contains('out')) { f.hidden = false; f.classList.remove('out', 'ph', 'back-in'); void f.offsetWidth; f.classList.add('back-in'); } });
    sync(); live.textContent = 'Upload reset.';
  });
  sync();
};
CODE['drop-zone'] = [
  '<div class="file">photo.jpg</div>',
  '<div class="zone"><svg><!-- cloud --></svg><b>Drag files here</b><div class="added"></div></div>',
  '',
  '.file { touch-action: none; cursor: grab; }',
  '.zone { border: 2px dashed #45425a; border-radius: 14px; transition: background .25s, border-color .25s; }',
  '.zone.ready { border-color: #8f8aa8; }                      /* something is being dragged */',
  '.zone.over { border-color: #c8ff2e; background: #c8ff2e14; } /* it is over the zone */',
  '.zone.over svg { animation: bob .6s ease-in-out infinite alternate; }',
  '@keyframes bob { to { transform: translateY(-5px); } }',
  '.pill { animation: pop .5s cubic-bezier(.3, 1.6, .5, 1); }',
  '@keyframes pop { from { scale: .4; opacity: 0; } }',
  '',
  '// JS: the pointer is captured, so there is no :hover; test the zone rect instead',
  'const inside = e => { const r = zone.getBoundingClientRect();',
  '  return e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom; };',
  'function add(name) { const p = document.createElement("span"); p.className = "pill"; p.textContent = name; zone.querySelector(".added").append(p); }',
  'let x0 = 0, y0 = 0;',
  'file.addEventListener("pointerdown", e => { x0 = e.clientX; y0 = e.clientY; file.setPointerCapture(e.pointerId); zone.classList.add("ready"); });',
  'file.addEventListener("pointermove", e => {',
  '  if (!file.hasPointerCapture(e.pointerId)) return;',
  '  file.style.translate = `${e.clientX - x0}px ${e.clientY - y0}px`;',
  '  zone.classList.toggle("over", inside(e));',
  '});',
  'file.addEventListener("pointerup", e => {',
  '  if (inside(e)) { add(file.textContent); file.remove(); } else file.style.translate = "";',
  '  zone.classList.remove("ready", "over");',
  '});',
  '// real files from the desktop arrive as HTML drag and drop events',
  'zone.addEventListener("dragover", e => { e.preventDefault(); zone.classList.add("ready", "over"); });',
  'zone.addEventListener("dragleave", () => zone.classList.remove("ready", "over"));',
  'zone.addEventListener("drop", e => {',
  '  e.preventDefault(); zone.classList.remove("ready", "over");',
  '  for (const f of e.dataTransfer.files) add(f.name);',
  '});'
].join('\n');

demos['drag-indicator'] = function (st, x) {
  var D = [['Header', '#9a7bff'], ['Hero image', '#ff7a3d'], ['Feature grid', '#4dffb0'], ['Footer', '#3de0ff']];
  st.innerHTML = '<div class="dnd dgi">' + dndBar('Layers') + '<div class="dnd-card"><ul class="dnd-l" aria-label="Layers">' + D.map(function (d, i) { return dndRow(d, i); }).join('') + '</ul><i class="dgi-ln" aria-hidden="true"></i></div>' +
    '<span class="dgi-gh" aria-hidden="true">' + DND_GRIP + '<span></span></span><p class="dnd-sr" aria-live="assertive"></p></div>';
  dndList(x, { root: $('.dgi', st), list: $('.dnd-l', st), reset: $('.dnd-rst', st), live: $('.dnd-sr', st), mode: 'line', line: $('.dgi-ln', st), ghost: $('.dgi-gh', st), rowDrag: true });
};
CODE['drag-indicator'] = [
  '<div class="wrap"><ul class="list"><li>Header</li><li>Hero image</li><li>Footer</li></ul><i class="line"></i></div>',
  '',
  '.wrap { position: relative; }',
  '.list li { height: 40px; margin-bottom: 6px; cursor: grab; touch-action: none; } /* or a grip, see Drag handle */',
  'li.source { opacity: .45; } /* the row being moved stays in place, faded */',
  '.line { position: absolute; left: 8px; right: 8px; height: 2px; margin-top: -1px; border-radius: 2px;',
  '  background: #3de0ff; opacity: 0; pointer-events: none; transition: top .12s; }',
  '.line::before, .line::after { content: ""; position: absolute; top: -3px; width: 8px; height: 8px;',
  '  border-radius: 50%; border: 2px solid #3de0ff; background: #0d0c12; box-sizing: border-box; }',
  '.line::before { left: -4px; } .line::after { right: -4px; }',
  '.line.on { opacity: 1; }',
  '',
  '// JS: rows stay put while dragging; the line snaps to the nearest gap, the move happens on drop',
  'let drag = null;',
  'const rows = () => [...list.children];',
  'list.addEventListener("pointerdown", e => {',
  '  const row = e.target.closest("li"); if (!row) return;',
  '  drag = { row, gap: rows().indexOf(row) }; row.classList.add("source");',
  '  line.style.top = (row.offsetTop - 3) + "px"; line.classList.add("on"); // start in the gap above the row',
  '  list.setPointerCapture(e.pointerId);',
  '});',
  'list.addEventListener("pointermove", e => {',
  '  if (!drag) return;',
  '  const rs = rows(), y = e.clientY - list.getBoundingClientRect().top;',
  '  drag.gap = rs.filter(r => r.offsetTop + r.offsetHeight / 2 < y).length; // rows above the pointer',
  '  const ref = rs[drag.gap], end = rs.at(-1);',
  '  line.style.top = (ref ? ref.offsetTop - 3 : end.offsetTop + end.offsetHeight + 3) + "px"; // middle of the gap',
  '});',
  'list.addEventListener("pointerup", () => {',
  '  if (!drag) return;',
  '  list.insertBefore(drag.row, rows()[drag.gap] || null);',
  '  drag.row.classList.remove("source"); line.classList.remove("on"); drag = null;',
  '});'
].join('\n');

demos['drag-autoscroll'] = function (st, x) {
  var T = [['Intro', '1:12'], ['Night drive', '3:41'], ['Glass city', '4:05'], ['Low tide', '2:58'], ['Paper moons', '3:33'], ['Static', '2:21'], ['Northbound', '4:17'], ['Soft focus', '3:02'],
    ['Signal', '3:49'], ['Afterglow', '4:26'], ['Slow orbit', '3:15'], ['Neon rain', '2:47'], ['Echoes', '3:58'], ['Daybreak', '4:40'], ['Outro', '1:36'], ['Hidden track', '2:09']];
  var CL = ['#ff4fa3', '#3de0ff', '#ffd23a', '#9a7bff', '#4dffb0', '#ff7a3d', '#c8ff2e', '#c3ccda'];
  st.innerHTML = '<div class="dnd das">' + dndBar('Queue') + '<div class="das-box"><div class="das-sc"><ul class="dnd-l" aria-label="Queue">' + T.map(function (t, i) { return dndRow([t[0], CL[i % CL.length], t[1]], i, '<b class="das-n num"></b>'); }).join('') + '</ul></div>' +
    '<i class="das-z das-t" aria-hidden="true">' + mkIcon('M7 14l5-5 5 5') + '</i><i class="das-z das-b" aria-hidden="true">' + mkIcon('M7 10l5 5 5-5') + '</i></div><p class="dnd-sr" aria-live="assertive"></p></div>';
  var root = $('.das', st), sc = x.scrollArea($('.das-sc', st)), list = $('.dnd-l', st), last = 0, acc = 0, zt = -1, zb = -1;
  function number(rs) { rs.forEach(function (r, i) { $('.das-n', r).textContent = (i < 9 ? '0' : '') + (i + 1); }); }
  var api = dndList(x, { root: root, list: list, reset: $('.dnd-rst', st), live: $('.dnd-sr', st), mode: 'shift', rowDrag: true, change: number,
    reveal: function (s) { // keyboard: keep the carried row in view, with scrollTop math (scrollIntoView would move the page)
      var top = s.y + list.offsetTop, m = 8;
      if (top < sc.scrollTop + m) sc.scrollTop = top - m;
      else if (top + s.h > sc.scrollTop + sc.clientHeight - m) sc.scrollTop = top + s.h - sc.clientHeight + m;
    } });
  number([].slice.call(list.children));
  /* autoscroll: each frame, from the last pointer y (a still pointer sends no pointermove). The speed ramps with the
     square of the depth into the hot zone, and stays at full speed past the edge. Outside the zones, at an end of
     the list, or when the drag ends (drop or Esc), it stops. */
  x.loop(function (t) {
    var s = api.state(), dt = last ? Math.min(.05, (t - last) / 1000) : .016, a = 0, b = 0; last = t;
    if (s && !s.kb && s.py != null) {
      var R = sc.getBoundingClientRect(), z = clamp(R.height * .22, 26, 70);
      a = clamp((R.top + z - s.py) / z, 0, 1); b = clamp((s.py - (R.bottom - z)) / z, 0, 1);
      if (sc.scrollTop <= 0) a = 0; if (sc.scrollTop >= sc.scrollHeight - sc.clientHeight - 1) b = 0; // at an end of the list there is nothing left to scroll: the zone goes dark
      acc += (b * b - a * a) * 900 * dt;
      var step = acc < 0 ? Math.ceil(acc) : Math.floor(acc);
      if (step) { acc -= step; var y0 = sc.scrollTop; sc.scrollTop = y0 + step; if (sc.scrollTop !== y0) api.move(s.px, s.py); else acc = 0; }
    } else acc = 0;
    a = Math.round(a * 20) / 20; b = Math.round(b * 20) / 20;
    if (a !== zt || b !== zb) {
      zt = a; zb = b;
      root.style.setProperty('--zt', a); root.style.setProperty('--zb', b);
      root.classList.toggle('hot-t', a > 0); root.classList.toggle('hot-b', b > 0);
    }
  });
  x.on(sc, 'scroll', function () { var s = api.state(); if (s && !s.kb && s.py != null) api.move(s.px, s.py); }, { passive: true }); // a wheel while dragging
};
CODE['drag-autoscroll'] = [
  '<div class="wrap">',
  '  <div class="box"><ul class="list"><!-- many rows, each with a grip --></ul></div>',
  '  <i class="edge top"></i><i class="edge bottom"></i>',
  '</div>',
  '',
  '.wrap { position: relative; }',
  '.box { height: 240px; overflow-y: auto; }',
  '.grip { display: inline-grid; cursor: grab; touch-action: none; } /* touch-action needs a non-inline box */',
  '.edge { position: absolute; left: 0; right: 0; height: 48px; pointer-events: none; opacity: 0; }',
  '.edge.top { top: 0; background: linear-gradient(#3de0ff55, transparent); }',
  '.edge.bottom { bottom: 0; background: linear-gradient(transparent, #3de0ff55); }',
  '',
  '// JS: while a drag is on, scroll every frame; the speed ramps up toward the edge',
  'const ZONE = 48, MAX = 900; // px, px per second',
  'const [edgeTop, edgeBottom] = wrap.querySelectorAll(".edge");',
  'let dragging = false, py = 0, last = 0, acc = 0;',
  'function frame(t) {',
  '  const dt = Math.min(.05, (t - last) / 1000), r = box.getBoundingClientRect(); last = t;',
  '  const up = Math.max(0, Math.min(1, (r.top + ZONE - py) / ZONE));',
  '  const down = Math.max(0, Math.min(1, (py - (r.bottom - ZONE)) / ZONE));',
  '  edgeTop.style.opacity = up; edgeBottom.style.opacity = down;',
  '  acc += (down * down - up * up) * MAX * dt; // squared: gentle at the zone border, fast at the wall',
  '  const step = Math.trunc(acc); acc -= step; box.scrollTop += step;',
  '  // the list moved under a still pointer: move the dragged row too (see Drag handle)',
  '  if (dragging) requestAnimationFrame(frame);',
  '  else { edgeTop.style.opacity = edgeBottom.style.opacity = 0; acc = 0; }',
  '}',
  'box.addEventListener("pointerdown", e => {',
  '  if (!e.target.closest(".grip")) return;',
  '  dragging = true; py = e.clientY; last = performance.now();',
  '  box.setPointerCapture(e.pointerId); requestAnimationFrame(frame);',
  '});',
  'box.addEventListener("pointermove", e => { py = e.clientY; });',
  'box.addEventListener("pointerup", () => { dragging = false; });'
].join('\n');

/* ===== new 28: range slider, OTP input, floating label input, star rating, context menu, tree view, resizable split pane ===== */
demos['range-slider'] = function (st, x) {
  function thumb(t, label) { return '<div class="rsl-th" role="slider" tabindex="0" aria-label="' + label + '" aria-valuemin="0" aria-valuemax="100" data-t="' + t + '"><span class="rsl-tip"></span></div>'; }
  st.innerHTML = '<div class="rsl"><div class="rsl-in">' +
    '<div class="rsl-b"><div class="rsl-h"><span>Volume</span><output class="rsl-o"></output></div>' +
    '<div class="rsl-t" data-k="one"><div class="rsl-f"></div>' + thumb('b', 'Volume') + '</div></div>' +
    '<div class="rsl-b"><div class="rsl-h"><span>Price</span><output class="rsl-o"></output></div>' +
    '<div class="rsl-t" data-k="range"><div class="rsl-f"></div>' + thumb('a', 'Minimum price') + thumb('b', 'Maximum price') +
    '<div class="rsl-tk" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></div></div></div></div></div>';
  function kr(n) { return String(n * 100).replace(/\B(?=(\d{3})+(?!\d))/g, ' '); }
  [].forEach.call(st.querySelectorAll('.rsl-t'), function (tr) {
    var range = tr.dataset.k === 'range', th = [].slice.call(tr.querySelectorAll('.rsl-th')), out = tr.parentNode.querySelector('.rsl-o');
    var v = range ? { a: 20, b: 75 } : { a: 0, b: 60 }, GAP = range ? 5 : 0, drag = null;
    function fmt(n) { return range ? kr(n) : String(n); }
    function render() {
      tr.style.setProperty('--rsl-a', v.a); tr.style.setProperty('--rsl-b', v.b);
      th.forEach(function (t) {
        var n = v[t.dataset.t];
        t.setAttribute('aria-valuenow', n); t.setAttribute('aria-valuetext', range ? fmt(n) + ' kr' : n + ' percent');
        t.firstChild.textContent = fmt(n);
      });
      out.textContent = range ? fmt(v.a) + ' - ' + fmt(v.b) + ' kr' : v.b + '%';
    }
    function set(k, n) {   // whole steps, and the two thumbs of a range never cross
      n = Math.round(clamp(n, 0, 100));
      if (range) n = k === 'a' ? Math.min(n, v.b - GAP) : Math.max(n, v.a + GAP);
      v[k] = n; render();
    }
    function pct(e) { var r = tr.getBoundingClientRect(); return (e.clientX - r.left) / r.width * 100; }
    function pick(e) {   // the thumb under the pointer, or the nearest one when the track itself is pressed
      var t = e.target.closest('.rsl-th'); if (t || !range) return t || th[0];
      var p = pct(e); return Math.abs(p - v.a) <= Math.abs(p - v.b) ? th[0] : th[1];
    }
    function live(e) {
      drag.live = true; drag.t.classList.add('on');
      try { tr.setPointerCapture(e.pointerId); } catch (err) {}
      set(drag.t.dataset.t, pct(e));
    }
    x.on(tr, 'pointerdown', function (e) {
      if (e.button > 0) return;
      drag = { id: e.pointerId, x: e.clientX, t: pick(e), live: false };
      drag.t.focus({ preventScroll: true });
      if (e.pointerType === 'mouse') { e.preventDefault(); live(e); }   // a finger waits for a sideways move, so a vertical swipe still scrolls the page
    });
    x.on(tr, 'pointermove', function (e) {
      if (!drag || e.pointerId !== drag.id) return;
      if (!drag.live) { if (Math.abs(e.clientX - drag.x) >= 4) live(e); return; }
      set(drag.t.dataset.t, pct(e));
    });
    function end(e) {
      if (!drag || e.pointerId !== drag.id) return;
      if (!drag.live && e.type === 'pointerup') set(drag.t.dataset.t, pct(e));   // a tap jumps the thumb there
      drag.t.classList.remove('on'); drag = null;
    }
    x.on(tr, 'pointerup', end); x.on(tr, 'pointercancel', end);
    th.forEach(function (t) {
      x.on(t, 'keydown', function (e) {
        var k = t.dataset.t, d = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1, PageUp: 10, PageDown: -10 }[e.key];
        if (e.key === 'Home') set(k, 0); else if (e.key === 'End') set(k, 100);
        else if (d) set(k, v[k] + d * (e.shiftKey ? 10 : 1));
        else return;
        e.preventDefault(); e.stopPropagation();
      });
    });
    render();
  });
};
CODE['range-slider'] = [
  '<div class="range" style="--a: 20; --b: 75">',
  '  <div class="fill"></div>',
  '  <div class="thumb" data-t="a" role="slider" tabindex="0" aria-label="Minimum price"',
  '    aria-valuemin="0" aria-valuemax="100" aria-valuenow="20"></div>',
  '  <div class="thumb" data-t="b" role="slider" tabindex="0" aria-label="Maximum price"',
  '    aria-valuemin="0" aria-valuemax="100" aria-valuenow="75"></div>',
  '</div>',
  '',
  '.range { position: relative; height: 6px; border-radius: 99px; background: #26262d;',
  '  touch-action: pan-y; } /* sideways drags are ours, vertical swipes scroll the page */',
  '.fill { position: absolute; inset: 0 calc(100% - var(--b) * 1%) 0 calc(var(--a) * 1%);',
  '  border-radius: inherit; background: #c8ff2e; }',
  '.thumb { position: absolute; top: 50%; width: 20px; height: 20px; margin: -10px 0 0 -10px;',
  '  border-radius: 50%; background: #fff; border: 4px solid #c8ff2e; cursor: grab; }',
  '.thumb[data-t=a] { left: calc(var(--a) * 1%); }',
  '.thumb[data-t=b] { left: calc(var(--b) * 1%); }',
  '',
  'const range = document.querySelector(".range"), v = { a: 20, b: 75 }, GAP = 5;',
  'function set(k, n) {',
  '  n = Math.round(Math.min(100, Math.max(0, n)));',
  '  v[k] = k === "a" ? Math.min(n, v.b - GAP) : Math.max(n, v.a + GAP); // never cross',
  '  range.style.setProperty("--" + k, v[k]);',
  '  range.querySelector("[data-t=" + k + "]").setAttribute("aria-valuenow", v[k]);',
  '}',
  'const pct = e => { const r = range.getBoundingClientRect(); return (e.clientX - r.left) / r.width * 100; };',
  'let key = null;',
  'range.addEventListener("pointerdown", e => {',
  '  const p = pct(e); // grab the thumb nearest to the press',
  '  key = Math.abs(p - v.a) <= Math.abs(p - v.b) ? "a" : "b";',
  '  range.setPointerCapture(e.pointerId); set(key, p);',
  '});',
  'range.addEventListener("pointermove", e => { if (key) set(key, pct(e)); });',
  'range.addEventListener("pointerup", () => { key = null; });',
  'range.querySelectorAll(".thumb").forEach(t => t.addEventListener("keydown", e => {',
  '  const d = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 }[e.key];',
  '  if (d) { e.preventDefault(); set(t.dataset.t, v[t.dataset.t] + d * (e.shiftKey ? 10 : 1)); }',
  '}));'
].join('\n');

demos['otp-input'] = function (st, x) {
  var N = 6, PIN = '428193', timers = [], boxes = [];
  st.innerHTML = '<div class="otp"><div class="otp-c"><b class="otp-t">Enter verification code</b><span class="otp-s">We sent 6 digits to ••• 42</span>' +
    '<div class="otp-r" role="group" aria-label="Verification code"></div><div class="otp-m" aria-live="polite"></div>' +
    '<div class="otp-a"><button type="button" class="otp-p">Paste demo code</button><button type="button" class="otp-x">Clear</button></div></div></div>';
  var row = $('.otp-r', st), msg = $('.otp-m', st);
  for (var i = 0; i < N; i++) {
    if (i === 3) row.appendChild(el('<span class="otp-sep" aria-hidden="true"></span>'));
    var b = el('<input class="otp-b" type="text" inputmode="numeric" maxlength="1" spellcheck="false" aria-label="Digit ' + (i + 1) + ' of ' + N + '" autocomplete="' + (i ? 'off' : 'one-time-code') + '">');
    row.appendChild(b); boxes.push(b);
  }
  var wrong = false;   // a wrong code is on show and about to clear
  function clearTimers() { timers.forEach(clearTimeout); timers = []; }
  x.offs.push(clearTimers);
  function code() { return boxes.map(function (b) { return b.value; }).join(''); }
  function say(t, cls) { msg.textContent = t; msg.className = 'otp-m' + (cls ? ' ' + cls : ''); }
  function reset() { row.classList.remove('ok', 'err'); say('The demo code is ' + PIN.slice(0, 3) + ' ' + PIN.slice(3)); }
  function go(i) { boxes[i].focus({ preventScroll: true }); }
  function put(i, d) {
    var b = boxes[i]; b.value = d; b.classList.toggle('full', !!d);
    if (d) { b.classList.remove('otp-pop'); void b.offsetWidth; b.classList.add('otp-pop'); }
  }
  function check() {
    if (code().length < N) return;
    if (code() === PIN) { row.classList.add('ok'); say('Verified. You are in.', 'ok'); boxes.forEach(function (b) { b.blur(); }); }
    else {
      row.classList.remove('err'); void row.offsetWidth; row.classList.add('err'); say('That code is wrong. Try again.', 'err');
      wrong = true;   // after the shake: empty boxes, back to the first; the message stays until you type
      timers.push(setTimeout(function () { wrong = false; boxes.forEach(function (b) { b.value = ''; b.classList.remove('full'); }); go(0); }, RM ? 0 : 450));
    }
  }
  function fill(from, digits) {
    for (var k = 0; k < digits.length && from + k < N; k++) put(from + k, digits[k]);
    go(Math.min(from + digits.length, N - 1)); check();
  }
  function wipe() { wrong = false; clearTimers(); boxes.forEach(function (b) { b.value = ''; b.classList.remove('full'); }); reset(); }
  function restart(d) { wipe(); put(0, d); go(d ? 1 : 0); }   // typing during the shake starts the new code in box 1
  boxes.forEach(function (b, i) {
    x.on(b, 'focus', function () { b.select(); });
    x.on(b, 'input', function () {   // also covers a phone keyboard and an SMS code suggestion
      if (wrong) { restart(b.value.replace(/\D/g, '').slice(-1)); return; }
      clearTimers(); if (row.classList.contains('ok') || row.classList.contains('err')) reset();
      var d = b.value.replace(/\D/g, '');
      if (d.length > 1) { fill(i, d.slice(0, N - i)); return; }
      put(i, d); if (d && i < N - 1) go(i + 1);
      check();
    });
    x.on(b, 'keydown', function (e) {
      var k = e.key;
      if (k === 'Escape') { b.blur(); return; }   // Esc leaves the field first; a second Esc closes the dialog
      if (k === 'Backspace') { wrong = false; clearTimers(); reset(); if (b.value) put(i, ''); else if (i > 0) { put(i - 1, ''); go(i - 1); } }
      else if (k === 'ArrowLeft' || k === 'ArrowRight') { var j = i + (k === 'ArrowLeft' ? -1 : 1); if (j >= 0 && j < N) go(j); }
      else if (k === 'Home' || k === 'End') go(k === 'Home' ? 0 : N - 1);
      else if (k.length === 1 && !e.ctrlKey && !e.metaKey) {
        if (!/\d/.test(k)) { e.preventDefault(); return; }   // digits only
        if (wrong) restart(k);
        else if (!b.value) return;                        // an empty box: the input event handles it
        else {
        reset(); put(i, k); if (i < N - 1) go(i + 1); check(); }   // a full box: overwrite and move on
      } else return;
      e.preventDefault(); e.stopPropagation();
    });
    x.on(b, 'paste', function (e) {
      var t = (e.clipboardData || window.clipboardData).getData('text').replace(/\D/g, '');
      e.preventDefault(); if (!t) return;
      wrong = false; clearTimers(); reset(); fill(t.length >= N ? 0 : i, t.slice(0, N));
    });
  });
  x.on($('.otp-x', st), 'click', function () { wipe(); go(0); });
  x.on($('.otp-p', st), 'click', function () {   // what a real paste does, typed in one digit at a time so you can see it
    wipe();
    if (RM) { fill(0, PIN); return; }
    PIN.split('').forEach(function (d, k) { timers.push(setTimeout(function () { put(k, d); if (k === N - 1) check(); }, k * 60)); });
  });
  reset();
};
CODE['otp-input'] = [
  '<div class="otp" role="group" aria-label="Verification code">',
  '  <input inputmode="numeric" maxlength="1" autocomplete="one-time-code" aria-label="Digit 1 of 6">',
  '  <input inputmode="numeric" maxlength="1" aria-label="Digit 2 of 6">',
  '  <!-- ...four more -->',
  '</div>',
  '',
  '.otp { display: flex; gap: 6px; }',
  '.otp input { width: 38px; height: 46px; text-align: center; font: 650 21px ui-monospace, monospace;',
  '  border: 1px solid #ffffff1a; border-radius: 10px; background: #18181d; color: inherit; }',
  '.otp input:focus { outline: none; border-color: #c8ff2e; box-shadow: 0 0 0 3px #c8ff2e29; }',
  '',
  'const boxes = [...document.querySelectorAll(".otp input")];',
  'function fill(from, digits) { // a paste or an SMS suggestion spreads over the boxes',
  '  [...digits].forEach((d, k) => { if (boxes[from + k]) boxes[from + k].value = d; });',
  '  boxes[Math.min(from + digits.length, boxes.length - 1)].focus();',
  '}',
  'boxes.forEach((b, i) => {',
  '  b.addEventListener("focus", () => b.select());',
  '  b.addEventListener("input", () => {',
  '    const d = b.value.replace(/\\D/g, "");',
  '    if (d.length > 1) return fill(i, d);',
  '    b.value = d;',
  '    if (d && boxes[i + 1]) boxes[i + 1].focus(); // jump forward',
  '  });',
  '  b.addEventListener("keydown", e => {',
  '    if (e.key === "Backspace" && !b.value && boxes[i - 1]) { // jump back and clear',
  '      e.preventDefault(); boxes[i - 1].value = ""; boxes[i - 1].focus();',
  '    }',
  '  });',
  '  b.addEventListener("paste", e => {',
  '    e.preventDefault();',
  '    const t = e.clipboardData.getData("text").replace(/\\D/g, "");',
  '    fill(t.length >= boxes.length ? 0 : i, t);',
  '  });',
  '});'
].join('\n');

demos['floating-label-input'] = function (st, x) {
  st.innerHTML = '<div class="fli"><div class="fli-w">' +
    '<label class="fli-f fli-o"><input class="fli-in" type="text" placeholder=" " autocomplete="off" spellcheck="false"><span class="fli-l">Full name</span></label>' +
    '<label class="fli-f fli-d"><input class="fli-in" type="email" placeholder=" " autocomplete="off" spellcheck="false"><span class="fli-l">Email address</span><i class="fli-bar"></i></label>' +
    '</div></div>';
  [].forEach.call(st.querySelectorAll('.fli-in'), function (inp) {
    x.on(inp, 'keydown', function (e) { if (e.key === 'Escape') inp.blur(); });   // Esc leaves the field first; a second Esc closes the dialog
  });
};
CODE['floating-label-input'] = [
  '<label class="field">',
  '  <input placeholder=" ">  <!-- one space: :placeholder-shown now means "empty" -->',
  '  <span>Full name</span>',
  '</label>',
  '',
  '.field { position: relative; display: block; height: 52px; }',
  '.field input { width: 100%; height: 100%; padding: 4px 14px 0; border: 1.5px solid #3a3943;',
  '  border-radius: 12px; background: none; color: inherit; font-size: 15px; outline: none; }',
  '.field input:focus { border-color: #c8ff2e; }',
  '.field span { position: absolute; left: 12px; top: 50%; padding: 0 4px; color: #9a99a3;',
  '  pointer-events: none; transform-origin: 0 50%; translate: 0 -50%;',
  '  transition: transform .32s cubic-bezier(.16, 1, .3, 1), color .25s; }',
  '/* focused or filled: the label glides up onto the border and shrinks */',
  '.field input:focus + span,',
  '.field input:not(:placeholder-shown) + span {',
  '  transform: translateY(-26px) scale(.78);',
  '  background: #0a090e; /* the page colour, so the label cuts the border */',
  '}',
  '.field input:focus + span { color: #c8ff2e; }'
].join('\n');

demos['star-rating'] = function (st, x) {
  var WORDS = ['Terrible', 'Poor', 'Okay', 'Good', 'Excellent'], value = 0, stars = [];
  var STAR = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.6l2.85 5.9 6.45.8-4.75 4.45 1.2 6.4L12 17.1l-5.75 3.05 1.2-6.4L2.7 9.3l6.45-.8z"/></svg>';
  st.innerHTML = '<div class="str"><div class="str-c"><b class="str-q">How was your stay?</b><div class="str-r" role="radiogroup" aria-label="Rating"></div><div class="str-l" aria-live="polite"></div></div></div>';
  var row = $('.str-r', st), lab = $('.str-l', st);
  WORDS.forEach(function (w, i) {
    var b = el('<button type="button" class="str-s" role="radio" aria-checked="false" tabindex="' + (i ? -1 : 0) + '" aria-label="' + (i + 1) + ' star' + (i ? 's' : '') + ', ' + w + '" data-i="' + (i + 1) + '">' + STAR + '</button>');
    row.appendChild(b); stars.push(b);
  });
  function paint(n, hover) {
    row.classList.toggle('hov', !!hover);
    stars.forEach(function (s, k) { s.classList.toggle('on', k < n); s.classList.toggle('cur', !!hover && k === n - 1); });
  }
  function rest() {
    paint(value, false);
    lab.textContent = value ? WORDS[value - 1] + ', ' + value + ' of 5' : 'Not rated yet';
    lab.classList.toggle('set', !!value);
  }
  function choose(n) {
    value = n;
    stars.forEach(function (s, k) { s.setAttribute('aria-checked', k === n - 1); s.tabIndex = k === n - 1 ? 0 : -1; s.classList.remove('str-pop'); });
    void row.offsetWidth;   // restart the pop on every star up to the choice, one after another
    stars.forEach(function (s, k) { if (k < n) { s.style.setProperty('--str-d', k * .05 + 's'); s.classList.add('str-pop'); } });
    rest();
  }
  x.on(row, 'pointerover', function (e) {
    var s = e.target.closest('.str-s'); if (!s || e.pointerType === 'touch') return;
    var n = +s.dataset.i; paint(n, true); lab.textContent = WORDS[n - 1]; lab.classList.remove('set');
  });
  x.on(row, 'pointerleave', rest);
  x.on(row, 'click', function (e) { var s = e.target.closest('.str-s'); if (s) choose(+s.dataset.i); });
  x.on(row, 'keydown', function (e) {
    var d = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 }[e.key];
    if (!d && e.key !== 'Home' && e.key !== 'End') return;
    e.preventDefault(); e.stopPropagation();
    var n = e.key === 'Home' ? 1 : e.key === 'End' ? 5 : clamp((value || (d > 0 ? 0 : 2)) + d, 1, 5);
    choose(n); stars[n - 1].focus({ preventScroll: true });
  });
  rest();
};
CODE['star-rating'] = [
  '<div class="stars" role="radiogroup" aria-label="Rating">',
  '  <button role="radio" aria-checked="false" aria-label="1 star"><svg>...</svg></button>',
  '  <!-- ...four more -->',
  '</div>',
  '',
  '.stars path { fill: #2a2933; stroke: #4a4955; transition: fill .18s; }',
  '.stars .on path { fill: #ffd23a; stroke: #ffe37a; }',
  '.stars .pop svg { animation: pop .5s cubic-bezier(.3, 1.6, .5, 1) var(--d, 0s) both; }',
  '@keyframes pop { 35% { transform: scale(1.38) rotate(-8deg); } }',
  '',
  'const stars = [...document.querySelectorAll(".stars button")];',
  'let value = 0;',
  'const paint = n => stars.forEach((s, k) => s.classList.toggle("on", k < n));',
  'stars.forEach((s, i) => {',
  '  s.addEventListener("pointerenter", () => paint(i + 1)); // preview up to the hovered star',
  '  s.addEventListener("click", () => {',
  '    value = i + 1;',
  '    stars.forEach((t, k) => {',
  '      t.setAttribute("aria-checked", k === i);',
  '      t.classList.remove("pop"); void t.offsetWidth; // restart the animation',
  '      if (k <= i) { t.style.setProperty("--d", k * .05 + "s"); t.classList.add("pop"); }',
  '    });',
  '    paint(value);',
  '  });',
  '});',
  'stars[0].parentNode.addEventListener("pointerleave", () => paint(value)); // back to the choice'
].join('\n');

demos['context-menu'] = function (st, x) {
  var FILES = [['Holiday.jpg', 'img'], ['Budget.xlsx', 'xls'], ['Notes.md', 'doc'], ['Demo.mp4', 'vid']];
  st.innerHTML = '<div class="cm"><div class="cm-g">' + FILES.map(function (f) {
    return '<div class="cm-it" tabindex="0" data-name="' + f[0] + '"><span class="cm-ic cm-' + f[1] + '"></span><span class="cm-n">' + f[0] + '</span></div>';
  }).join('') + '</div><div class="cm-toast" aria-live="polite"></div>' +
    '<ul class="cm-menu" role="menu" aria-label="File actions" hidden>' +
    '<li role="menuitem" tabindex="-1" data-act="Opened">Open<kbd>Enter</kbd></li>' +
    '<li role="menuitem" tabindex="-1" data-act="Renamed">Rename<kbd>F2</kbd></li>' +
    '<li role="menuitem" tabindex="-1" data-act="Duplicated">Duplicate<kbd>Ctrl D</kbd></li>' +
    '<li role="menuitem" tabindex="-1" aria-haspopup="menu" aria-expanded="false" class="cm-has">Move to<span class="cm-chev"></span></li>' +
    '<li class="cm-sep" role="separator"></li>' +
    '<li role="menuitem" tabindex="-1" data-act="Deleted" class="cm-del">Delete<kbd>Del</kbd></li></ul>' +
    '<ul class="cm-menu cm-sub" role="menu" aria-label="Move to" hidden>' +
    '<li role="menuitem" tabindex="-1" data-act="Moved to Desktop:">Desktop</li>' +
    '<li role="menuitem" tabindex="-1" data-act="Moved to Documents:">Documents</li>' +
    '<li role="menuitem" tabindex="-1" data-act="Moved to Archive:">Archive</li></ul></div>';
  var root = $('.cm', st), menu = $('.cm-menu', st), sub = $('.cm-sub', st), has = $('.cm-has', st), toast = $('.cm-toast', st);
  var files = [].slice.call(st.querySelectorAll('.cm-it')), target = null, toastT = 0, lpT = 0, subT = 0, goneT = 0;
  x.offs.push(function () { clearTimeout(toastT); clearTimeout(lpT); clearTimeout(subT); clearTimeout(goneT); });
  function items(m) { return [].slice.call(m.querySelectorAll('[role=menuitem]')); }
  function go(n) { n.focus({ preventScroll: true }); }
  function place(m, px, py, flipX) {   // keep the menu inside the box: flip left at the right edge, slide up at the bottom
    var W = root.clientWidth, H = root.clientHeight, w = m.offsetWidth, h = m.offsetHeight, pad = 6, ox = 'left', oy = 'top';
    if (px + w > W - pad) { px = (flipX != null ? flipX : px) - w; ox = 'right'; }
    if (py + h > H - pad) { py = Math.max(pad, H - pad - h); oy = 'bottom'; }
    m.style.left = Math.max(pad, px) + 'px'; m.style.top = py + 'px';
    m.style.transformOrigin = ox + ' ' + oy;
  }
  function closeSub() { sub.hidden = true; has.classList.remove('open'); has.setAttribute('aria-expanded', 'false'); }
  function openSub(first) {
    clearTimeout(subT);
    if (sub.hidden) {
      sub.hidden = false; has.classList.add('open'); has.setAttribute('aria-expanded', 'true');
      var W = root.clientWidth, sw = sub.offsetWidth, mx = menu.offsetLeft, mw = menu.offsetWidth, hy = menu.offsetTop + has.offsetTop - 4;
      // to the right of the menu, else to the left, else (a narrow box) over the menu, shifted down a little so both read
      var px = mx + mw + 2 + sw <= W - 6 ? mx + mw + 2 : mx - 2 - sw >= 6 ? mx - 2 - sw : Math.max(6, W - 6 - sw);
      place(sub, px, px < mx + mw && px + sw > mx ? hy + 14 : hy);
    }
    if (first) go(items(sub)[0]);
  }
  function close(back) {
    if (menu.hidden) return;
    closeSub(); menu.hidden = true;
    if (target) { target.classList.remove('tgt'); if (back) go(target); }
  }
  function open(it, px, py) {
    close(false);
    target = it; it.classList.add('tgt');
    menu.hidden = false; menu.classList.remove('in'); void menu.offsetWidth; menu.classList.add('in');
    place(menu, px, py); go(items(menu)[0]);
  }
  function show(html) { toast.innerHTML = html; toast.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(function () { toast.classList.remove('on'); }, 1700); }
  function act(li) {
    var a = li.dataset.act; if (!a) return;
    var t = target; close(true);
    if (a === 'Deleted' && t) { t.classList.add('gone'); clearTimeout(goneT); goneT = setTimeout(function () { t.classList.remove('gone'); }, 1600); }
    var nm = '<b>' + esc(t ? t.dataset.name : '') + '</b>', mv = /^Moved to (.+):$/.exec(a);
    show(mv ? 'Moved ' + nm + ' to ' + esc(mv[1]) : esc(a) + ' ' + nm);
  }
  function rel(e) { var R = root.getBoundingClientRect(); return [e.clientX - R.left, e.clientY - R.top]; }
  function under(it) { return [it.offsetLeft + it.offsetWidth / 2, it.offsetTop + it.offsetHeight - 6]; }
  files.forEach(function (it, i) {
    x.on(it, 'contextmenu', function (e) {
      e.preventDefault(); clearTimeout(lpT);
      var p = e.clientX || e.clientY ? rel(e) : under(it);   // the menu key sends 0, 0: open under the file
      open(it, p[0], p[1]);
    });
    x.on(it, 'click', function () { if (menu.hidden) show('Right-click or long-press a file for its menu'); });
    x.on(it, 'keydown', function (e) {
      if ((e.key === 'F10' && e.shiftKey) || e.key === 'ContextMenu') { var p = under(it); open(it, p[0], p[1]); }
      else if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') go(files[(i + (e.key === 'ArrowLeft' ? files.length - 1 : 1)) % files.length]);
      else return;
      e.preventDefault(); e.stopPropagation();
    });
    x.on(it, 'pointerdown', function (e) {   // touch: a long press opens the menu (iOS sends no contextmenu event)
      if (e.pointerType !== 'touch') return;
      var p = rel(e); clearTimeout(lpT); lpT = setTimeout(function () { open(it, p[0], p[1]); }, 480);
    });
    ['pointerup', 'pointercancel', 'pointerleave'].forEach(function (t) { x.on(it, t, function () { clearTimeout(lpT); }); });
  });
  x.on(root, 'contextmenu', function (e) { if (e.target.closest('.cm-menu')) e.preventDefault(); });
  [menu, sub].forEach(function (m) {
    x.on(m, 'pointerover', function (e) {   // hover and keyboard share one highlight: hovering an item focuses it
      var li = e.target.closest('[role=menuitem]'); if (!li) return;
      go(li); clearTimeout(subT);
      if (m === menu) subT = setTimeout(li === has ? function () { openSub(false); } : closeSub, li === has ? 120 : 220);
    });
    x.on(m, 'click', function (e) { var li = e.target.closest('[role=menuitem]'); if (!li) return; if (li === has) openSub(true); else act(li); });
    x.on(m, 'keydown', function (e) {
      var list = items(m), i = list.indexOf(document.activeElement), k = e.key;
      if (k === 'ArrowDown' || k === 'ArrowUp') go(list[(i + (k === 'ArrowDown' ? 1 : list.length - 1)) % list.length]);
      else if (k === 'Home' || k === 'End') go(list[k === 'Home' ? 0 : list.length - 1]);
      else if (k === 'ArrowRight') { if (m === menu && document.activeElement === has) openSub(true); }
      else if (k === 'ArrowLeft') { if (m === sub) { closeSub(); go(has); } }
      else if (k === 'Enter' || k === ' ') { if (document.activeElement === has) openSub(true); else act(document.activeElement); }
      else if (k === 'Escape') { if (m === sub) { closeSub(); go(has); } else close(true); }
      else if (k === 'Tab') close(true);
      else return;
      e.preventDefault(); e.stopPropagation();
    });
  });
  x.on(root, 'pointerdown', function (e) { if (!menu.hidden && !e.target.closest('.cm-menu')) close(false); });
  x.on(root, 'focusout', function (e) { if (!menu.hidden && e.relatedTarget && !root.contains(e.relatedTarget)) close(false); });
};
CODE['context-menu'] = [
  '<div class="file" tabindex="0">Holiday.jpg</div>',
  '<ul class="ctx" role="menu" hidden>',
  '  <li role="menuitem" tabindex="-1">Open</li>',
  '  <li role="menuitem" tabindex="-1">Rename</li>',
  '  <li role="menuitem" tabindex="-1">Delete</li>',
  '</ul>',
  '',
  '.ctx { position: fixed; min-width: 150px; padding: 4px; border-radius: 10px; background: #1c1c22;',
  '  box-shadow: 0 16px 36px #0009; animation: ctx-in .13s ease-out; }',
  '@keyframes ctx-in { from { opacity: 0; transform: scale(.94); } }',
  '.ctx [role=menuitem]:focus { background: #c8ff2e; color: #0f0f12; outline: none; }',
  '',
  'const menu = document.querySelector(".ctx"), items = [...menu.children];',
  'function open(x, y) {',
  '  menu.hidden = false;',
  '  const w = menu.offsetWidth, h = menu.offsetHeight, flip = x + w > innerWidth;',
  '  if (flip) x -= w;                                    // flip at the right edge',
  '  if (y + h > innerHeight) y = innerHeight - h - 6;    // and slide up at the bottom',
  '  menu.style.left = x + "px"; menu.style.top = y + "px";',
  '  menu.style.transformOrigin = (flip ? "right" : "left") + " top"; // grow out of the pointer',
  '  items[0].focus();',
  '}',
  'document.querySelectorAll(".file").forEach(f => f.addEventListener("contextmenu", e => {',
  '  e.preventDefault(); // no browser menu here',
  '  open(e.clientX, e.clientY);',
  '}));',
  'document.addEventListener("pointerdown", e => { if (!menu.contains(e.target)) menu.hidden = true; });',
  'menu.addEventListener("keydown", e => {',
  '  const i = items.indexOf(document.activeElement);',
  '  if (e.key === "ArrowDown") items[(i + 1) % items.length].focus();',
  '  else if (e.key === "ArrowUp") items[(i - 1 + items.length) % items.length].focus();',
  '  else if (e.key === "Escape") menu.hidden = true;',
  '});'
].join('\n');

demos['tree-view'] = function (st, x) {
  var DATA = [['src', [['components', [['Button.tsx'], ['Tree.tsx']]], ['styles', [['theme.css'], ['reset.css']]], ['main.ts']], true],
    ['public', [['logo.png'], ['favicon.png']]], ['docs', [['guide.md'], ['api.md']]], ['README.md']];
  function kind(n) { return /\.tsx?$/.test(n) ? 'ts' : /\.css$/.test(n) ? 'css' : /\.md$/.test(n) ? 'md' : /\.png$/.test(n) ? 'img' : ''; }
  function build(nodes, d) {
    return nodes.map(function (n) {
      var dir = !!n[1];
      return '<li role="treeitem" tabindex="-1" aria-selected="false"' + (dir ? ' aria-expanded="' + !!n[2] + '"' : '') + '>' +
        '<div class="tv-row" style="--tv-d:' + d + '"><span class="tv-chev"' + (dir ? '' : ' hidden') + '></span><span class="tv-ic ' + (dir ? 'tv-dir' : 'tv-file tv-' + kind(n[0])) + '"></span>' +
        '<span class="tv-nm">' + esc(n[0]) + '</span>' + (dir ? '<span class="tv-ct">' + n[1].length + '</span>' : '') + '</div>' +
        (dir ? '<div class="tv-kids"><ul role="group" style="--tv-d:' + (d + 1) + '">' + build(n[1], d + 1) + '</ul></div>' : '') + '</li>';
    }).join('');
  }
  st.innerHTML = '<div class="tv"><div class="tv-p"><div class="tv-bar">Explorer</div><div class="tv-box"><ul class="tv-tree" role="tree" aria-label="Project files">' + build(DATA, 0) + '</ul></div></div></div>';
  var box = x.scrollArea($('.tv-box', st)), tree = $('.tv-tree', st), all = [].slice.call(tree.querySelectorAll('[role=treeitem]')), cur = all[0];
  function parentOf(li) { return li.parentNode.closest('[role=treeitem]'); }
  function shown() { return all.filter(function (li) { for (var p = parentOf(li); p; p = parentOf(p)) if (p.getAttribute('aria-expanded') !== 'true') return false; return true; }); }
  function focusItem(li) {   // roving tabindex: only the current row is in the Tab order
    cur = li; all.forEach(function (n) { n.tabIndex = n === li ? 0 : -1; }); li.focus({ preventScroll: true });
    var row = li.firstChild, top = row.getBoundingClientRect().top - box.getBoundingClientRect().top + box.scrollTop;
    if (top < box.scrollTop + 4) box.scrollTop = top - 4;
    else if (top + row.offsetHeight > box.scrollTop + box.clientHeight - 4) box.scrollTop = top + row.offsetHeight - box.clientHeight + 4;
  }
  function select(li) { all.forEach(function (n) { n.setAttribute('aria-selected', n === li); }); }
  function toggle(li, on) {
    if (!li.hasAttribute('aria-expanded')) return;
    li.setAttribute('aria-expanded', on != null ? on : li.getAttribute('aria-expanded') !== 'true');
  }
  x.on(tree, 'click', function (e) {
    var row = e.target.closest('.tv-row'); if (!row) return;
    var li = row.parentNode; if (li.hasAttribute('aria-expanded')) toggle(li); else select(li);
    focusItem(li);
  });
  x.on(tree, 'keydown', function (e) {
    var vis = shown(), i = vis.indexOf(cur), k = e.key, dir = cur.hasAttribute('aria-expanded'), open = cur.getAttribute('aria-expanded') === 'true';
    if (k === 'ArrowDown') { if (i < vis.length - 1) focusItem(vis[i + 1]); }
    else if (k === 'ArrowUp') { if (i > 0) focusItem(vis[i - 1]); }
    else if (k === 'ArrowRight') { if (dir && !open) toggle(cur, true); else if (dir) focusItem(cur.querySelector('[role=treeitem]')); }
    else if (k === 'ArrowLeft') { if (dir && open) toggle(cur, false); else if (parentOf(cur)) focusItem(parentOf(cur)); }
    else if (k === 'Home' || k === 'End') focusItem(vis[k === 'Home' ? 0 : vis.length - 1]);
    else if (k === 'Enter' || k === ' ') { if (dir) toggle(cur); else select(cur); }
    else if (k === '*') [].forEach.call(cur.parentNode.children, function (s) { toggle(s, true); });   // open every sibling folder
    else return;
    e.preventDefault(); e.stopPropagation();
  });
  all[0].tabIndex = 0;
};
CODE['tree-view'] = [
  '<ul role="tree" aria-label="Project files">',
  '  <li role="treeitem" aria-expanded="true" tabindex="0">',
  '    <div class="row"><i class="chev"></i>src</div>',
  '    <div class="kids"><ul role="group">',
  '      <li role="treeitem" tabindex="-1"><div class="row">main.ts</div></li>',
  '    </ul></div>',
  '  </li>',
  '</ul>',
  '',
  '/* the children animate to their real height: a grid row from 0fr to 1fr */',
  '.kids { display: grid; grid-template-rows: 0fr; transition: grid-template-rows .22s ease; }',
  '.kids > ul { min-height: 0; overflow: hidden; }',
  '[aria-expanded=true] > .kids { grid-template-rows: 1fr; }',
  '.chev { transition: transform .2s; }',
  '[aria-expanded=true] > .row .chev { transform: rotate(90deg); }',
  '',
  'const tree = document.querySelector("[role=tree]");',
  'const all = [...tree.querySelectorAll("[role=treeitem]")];',
  'const parent = li => li.parentNode.closest("[role=treeitem]");',
  'const visible = () => all.filter(li => { // every ancestor folder is open',
  '  for (let p = parent(li); p; p = parent(p)) if (p.ariaExpanded !== "true") return false;',
  '  return true;',
  '});',
  'function focus(li) { all.forEach(n => n.tabIndex = n === li ? 0 : -1); li.focus(); } // roving tabindex',
  'tree.addEventListener("click", e => {',
  '  const li = e.target.closest("[role=treeitem]");',
  '  if (li.ariaExpanded) li.ariaExpanded = li.ariaExpanded !== "true";',
  '  focus(li);',
  '});',
  'tree.addEventListener("keydown", e => {',
  '  const li = document.activeElement, v = visible(), i = v.indexOf(li), open = li.ariaExpanded === "true";',
  '  if (e.key === "ArrowDown" && v[i + 1]) focus(v[i + 1]);',
  '  else if (e.key === "ArrowUp" && v[i - 1]) focus(v[i - 1]);',
  '  else if (e.key === "ArrowRight" && li.ariaExpanded) open ? focus(li.querySelector("[role=treeitem]")) : li.ariaExpanded = "true";',
  '  else if (e.key === "ArrowLeft") open ? li.ariaExpanded = "false" : parent(li) && focus(parent(li));',
  '  else return;',
  '  e.preventDefault();',
  '});'
].join('\n');

demos['resizable-split-pane'] = function (st, x) {
  st.innerHTML = '<div class="spl"><div class="spl-fr">' +
    '<div class="spl-p spl-l"><div class="spl-bar">Files</div><ul class="spl-files"><li class="dir">src</li><li class="on">app.ts</li><li>routes.ts</li><li>theme.css</li><li class="dir">tests</li><li>README.md</li></ul></div>' +
    '<div class="spl-d" role="separator" tabindex="0" aria-orientation="vertical" aria-label="Resize panels" aria-valuemin="20" aria-valuemax="75"><span class="spl-g"></span><span class="spl-v"></span></div>' +
    '<div class="spl-p spl-r"><div class="spl-bar">app.ts</div><pre class="spl-code">' +
    '<b>1</b><i class="k">import</i> nav <i class="k">from</i> <i class="s">\'./nav\'</i>\n<b>2</b>\n' +
    '<b>3</b><i class="k">export function</i> <i class="f">go</i>(el) {\n<b>4</b>  <i class="k">const</i> app = nav(el)\n' +
    '<b>5</b>  app.<i class="f">mount</i>(<i class="s">\'#root\'</i>)\n<b>6</b>  <i class="k">return</i> app\n<b>7</b>}</pre></div></div></div>';
  var root = $('.spl', st), fr = $('.spl-fr', st), div = $('.spl-d', st), badge = $('.spl-v', st);
  var MIN = 20, MAX = 75, DEF = 38, val = DEF, drag = null;
  function set(v, anim) {
    var fw = fr.clientWidth, lo = fw ? Math.max(MIN, Math.ceil(96 / fw * 100)) : MIN;   // the file pane never gets narrower than 96 px
    val = Math.round(clamp(v, lo, MAX));
    root.classList.toggle('anim', !!anim);
    root.style.setProperty('--spl-x', val + '%');
    div.setAttribute('aria-valuenow', val); badge.textContent = val + '%';
  }
  function pct(cx) { var r = fr.getBoundingClientRect(); return (cx - r.left) / r.width * 100; }
  x.on(div, 'pointerdown', function (e) {
    if (e.button > 0) return;
    drag = { id: e.pointerId, off: e.clientX - div.getBoundingClientRect().left };   // keep the grab point under the pointer
    try { div.setPointerCapture(e.pointerId); } catch (err) {}
    div.classList.add('on'); root.classList.add('drag');
    if (e.pointerType === 'mouse') e.preventDefault();
    div.focus({ preventScroll: true });   // preventDefault also blocks focus: give it back, so the arrow keys work after a click
  });
  x.on(div, 'pointermove', function (e) { if (drag && e.pointerId === drag.id) set(pct(e.clientX - drag.off), false); });
  function end() { if (!drag) return; drag = null; div.classList.remove('on'); root.classList.remove('drag'); }
  x.on(div, 'pointerup', end); x.on(div, 'pointercancel', end); x.on(div, 'lostpointercapture', end);
  x.on(div, 'dblclick', function () { set(DEF, true); });
  x.on(div, 'keydown', function (e) {
    var k = e.key, step = e.shiftKey ? 10 : 2;
    if (k === 'ArrowLeft' || k === 'ArrowRight') set(val + (k === 'ArrowLeft' ? -step : step), true);
    else if (k === 'Home' || k === 'End') set(k === 'Home' ? MIN : MAX, true);
    else if (k === 'Enter') set(DEF, true);
    else return;
    e.preventDefault(); e.stopPropagation();
  });
  set(DEF, false);
};
CODE['resizable-split-pane'] = [
  '<div class="split" style="--x: 38%">',
  '  <aside class="left">Files</aside>',
  '  <div class="divider" role="separator" tabindex="0" aria-orientation="vertical"',
  '    aria-valuemin="20" aria-valuemax="75" aria-valuenow="38"></div>',
  '  <main class="right">Editor</main>',
  '</div>',
  '',
  '.split { display: flex; }',
  '.left { flex: 0 0 var(--x); min-width: 96px; }',
  '.right { flex: 1; min-width: 0; }',
  '.divider { flex: 0 0 9px; cursor: col-resize; touch-action: pan-y; position: relative; }',
  '.divider::before { content: ""; position: absolute; inset: 0 4px; background: #ffffff1a;',
  '  transition: inset .15s, background .15s; }',
  '.divider:hover::before, .divider:focus-visible::before, .divider.on::before {',
  '  inset: 0 3px; background: #c8ff2e; } /* the line thickens and lights up */',
  '',
  'const split = document.querySelector(".split"), div = split.querySelector(".divider");',
  'let val = 38, off = null;',
  'function set(v) {',
  '  val = Math.round(Math.min(75, Math.max(20, v)));',
  '  split.style.setProperty("--x", val + "%"); div.setAttribute("aria-valuenow", val);',
  '}',
  'div.addEventListener("pointerdown", e => {',
  '  off = e.clientX - div.getBoundingClientRect().left; // keep the grab point under the pointer',
  '  div.setPointerCapture(e.pointerId); div.classList.add("on");',
  '});',
  'div.addEventListener("pointermove", e => {',
  '  if (off === null) return;',
  '  const r = split.getBoundingClientRect();',
  '  set((e.clientX - off - r.left) / r.width * 100);',
  '});',
  'div.addEventListener("pointerup", () => { off = null; div.classList.remove("on"); });',
  'div.addEventListener("dblclick", () => set(38)); // back to the default',
  'div.addEventListener("keydown", e => {',
  '  if (e.key === "ArrowLeft") set(val - 2); else if (e.key === "ArrowRight") set(val + 2); else return;',
  '  e.preventDefault();',
  '});'
].join('\n');

/* ===== new 28: bottom sheet, swipe actions, typing indicator, password strength meter, border beam, animated beam, aurora background ===== */
/* CSS-only loops: a class pauses their animations while the tile is off screen */
function n28Pause(st, x, root) {
  if (!('IntersectionObserver' in window)) return;
  var io = new IntersectionObserver(function (e) { root.classList.toggle('n28-off', !e[0].isIntersecting); }, { rootMargin: '80px' });
  io.observe(st); x.offs.push(function () { io.disconnect(); });
}

demos['bottom-sheet'] = function (st, x) {
  var PL = [['#ff9ecf', 'Kaffebrenneriet', '120 m'], ['#c8ff2e', 'Tim Wendelboe', '350 m'], ['#3de0ff', 'Fuglen', '600 m'], ['#ffd23a', 'Supreme Roastworks', '900 m'], ['#9a7bff', 'Talormade', '1.2 km']], li = '';
  PL.forEach(function (p) { li += '<li><span class="bsh-dot" style="background:' + p[0] + '"></span><b>' + p[1] + '</b><em>' + p[2] + '</em></li>'; });
  st.innerHTML = '<div class="bsh"><div class="bsh-map" aria-hidden="true"><i class="bsh-rd r1"></i><i class="bsh-rd r2"></i><i class="bsh-rd r3"></i><i class="bsh-park"></i><i class="bsh-wat"></i>' +
    '<i class="bsh-pin p1"></i><i class="bsh-pin p2"></i><i class="bsh-pin p3"></i></div>' +
    '<button class="bsh-open" type="button">Show places</button><div class="bsh-scr"></div>' +
    '<div class="bsh-sh" role="dialog" aria-label="Nearby places. Arrow up and down move it between peek, half and full" tabindex="0">' +
    '<div class="bsh-grab"><span class="bsh-hd"></span><span class="bsh-hint">Drag up or down</span></div>' +
    '<div class="bsh-ti"><b>Nearby coffee</b><span class="bsh-snap">peek</span></div><ul class="bsh-list">' + li + '</ul></div></div>';
  var root = $('.bsh', st), sheet = $('.bsh-sh', st), openBtn = $('.bsh-open', st), scrim = $('.bsh-scr', st), snapLab = $('.bsh-snap', st);
  x.dragArea(sheet);   // touch-action:none: a swipe over the sheet scrolls the page until the tile is tapped
  var H = 260, D = {}, h = 0, v = 0, target = 0, moving = false, drag = null, last = 0, acc = 0, DT = 1 / 120;
  function measure() {
    H = root.clientHeight || 260;
    D = { peek: 64, half: Math.round(H * 0.52), full: H - 14 };
    root.style.setProperty('--bsh-full', D.full + 'px');
  }
  // past the top snap the sheet stretches with iOS rubber-band resistance and can never leave the tile
  function band(y) { var d = H - D.full; return (1 - 1 / (y * 0.55 / d + 1)) * d; }
  function shown(y) { return y > D.full ? D.full + band(y - D.full) : Math.max(0, y); }
  function render(y) {
    root.style.setProperty('--bsh-h', shown(y == null ? h : y).toFixed(2) + 'px');
    var s = clamp((h - D.peek) / (D.full - D.peek), 0, 1);
    root.style.setProperty('--bsh-s', s.toFixed(3));
    root.classList.toggle('dim', s > 0.25);
    openBtn.hidden = h > 8 || target > 0;
  }
  function name(t) { return t === D.full ? 'full' : t === D.half ? 'half' : t === D.peek ? 'peek' : 'closed'; }
  function snapTo(t) {
    var wasIn = sheet.contains(document.activeElement);
    target = t; snapLab.textContent = name(t);
    sheet.inert = t === 0;
    if (t === 0 && wasIn) openBtn.focus({ preventScroll: true });
    if (RM) { h = t; v = 0; moving = false; render(); return; }
    moving = true; last = 0;
  }
  // a damped spring that starts from the release speed, run in fixed 120 Hz steps (same feel at 60 or 144 Hz)
  x.loop(function (ts) {
    if (!moving || drag) { last = 0; return; }
    acc += last ? Math.min(0.05, (ts - last) / 1000) : DT; last = ts;
    var k = 420, c = 2 * Math.sqrt(k) * 0.82, done = false, h0 = h;
    while (acc >= DT && !done) {
      acc -= DT; h0 = h;
      v += (k * (target - h) - c * v) * DT; h += v * DT;
      if (h < 0) { h = 0; v = 0; }   // closing: it lands on the bottom edge, no bounce below it
      if (Math.abs(target - h) < 0.3 && Math.abs(v) < 4) { h = target; v = 0; done = true; }
    }
    if (done) { moving = false; acc = 0; render(); return; }
    render(h0 + (h - h0) * (acc / DT));   // drawn between the last two steps: smooth at any refresh rate
  });
  function pick(pos, vel) {   // where the sheet would coast to in 0.18 s, then the nearest snap point
    var proj = pos + vel * 0.18;
    if (proj < D.peek * 0.55) return 0;
    var best = D.peek;
    [D.peek, D.half, D.full].forEach(function (o) { if (Math.abs(o - proj) < Math.abs(best - proj)) best = o; });
    return best;
  }
  x.on(sheet, 'pointerdown', function (e) {
    if (e.button > 0) return;
    moving = false;
    drag = { id: e.pointerId, onGrab: !!e.target.closest('.bsh-grab'), y: e.clientY, h0: Math.min(h, D.full + 40), t: performance.now(), lastY: e.clientY, vel: 0 };
    try { sheet.setPointerCapture(e.pointerId); } catch (err) {}
    root.classList.add('drag', 'used');
  });
  x.on(sheet, 'pointermove', function (e) {
    if (!drag || e.pointerId !== drag.id) return;
    var now = performance.now(), dy = drag.lastY - e.clientY, dt = Math.max(1, now - drag.t);
    drag.vel = drag.vel * 0.6 + (dy / dt * 1000) * 0.4;   // px per second, smoothed
    drag.lastY = e.clientY; drag.t = now;
    h = Math.max(0, drag.h0 + (drag.y - e.clientY)); v = 0; render();
  });
  function end(e) {
    if (!drag || e.pointerId !== drag.id) return;
    if (e.type === 'pointercancel') { drag = null; root.classList.remove('drag'); snapTo(target); return; }   // the page took the swipe: no tap, no fling
    var moved = Math.abs(drag.y - e.clientY) > 4, vel = drag.vel, onGrab = drag.onGrab;   // pointer capture retargets pointerup, so remember where the press began
    if (performance.now() - drag.t > 90) vel = 0;   // held still before letting go: no fling
    drag = null; root.classList.remove('drag');
    if (!moved) {   // a tap on the handle steps up, and from full back to peek
      if (!onGrab) { snapTo(target); return; }
      snapTo(target === D.peek ? D.half : target === D.half ? D.full : D.peek); return;
    }
    v = RM ? 0 : vel;
    snapTo(pick(h, vel));
  }
  x.on(sheet, 'pointerup', end); x.on(sheet, 'pointercancel', end);
  x.on(scrim, 'click', function () { snapTo(D.peek); });
  x.on(openBtn, 'click', function () { snapTo(D.half); sheet.focus({ preventScroll: true }); });
  x.on(sheet, 'keydown', function (e) {
    var order = [0, D.peek, D.half, D.full], i = order.indexOf(target);
    if (e.key === 'ArrowUp' && i < 3) snapTo(order[i + 1]);
    else if (e.key === 'ArrowDown' && i > 0) snapTo(order[i - 1]);
    else if (e.key === 'Escape' && target > D.peek) snapTo(D.peek);   // Esc lowers the sheet first; a second Esc closes the dialog
    else if (e.key !== 'ArrowUp' && e.key !== 'ArrowDown') return;
    e.preventDefault(); e.stopPropagation();
  });
  if ('ResizeObserver' in window) {
    var ro = new ResizeObserver(function () {
      var was = name(target); measure();
      target = was === 'closed' ? 0 : D[was]; h = target; v = 0; moving = false; render();
    });
    ro.observe(root); x.offs.push(function () { ro.disconnect(); });
  }
  measure(); h = 0; sheet.inert = true; render();
  mx4Later(x, function () { snapTo(D.peek); }, 250);   // it rises to peek once, so you can see it is there
};
CODE['bottom-sheet'] = [
  '<div class="sheet" tabindex="0"><div class="grab"></div><!-- content --></div>',
  '',
  '.sheet { position: absolute; left: 0; right: 0; bottom: 0; height: var(--full);',
  '  transform: translateY(calc(var(--full) - var(--h))); touch-action: none; }',
  '',
  'const H = sheet.parentElement.clientHeight;          // the box the sheet lives in',
  'const D = { peek: 64, half: H * 0.52, full: H - 14 }; // snap points in px from the bottom',
  'let h = 0, v = 0, target = D.peek, drag = null;',
  'sheet.addEventListener("pointerdown", e => {',
  '  cancelAnimationFrame(raf); last = 0; // a grab stops the spring',
  '  drag = { y: e.clientY, h0: h, lastY: e.clientY, t: performance.now(), vel: 0 };',
  '  sheet.setPointerCapture(e.pointerId);',
  '});',
  'sheet.addEventListener("pointermove", e => {',
  '  if (!drag) return;',
  '  const now = performance.now();',
  '  drag.vel = drag.vel * 0.6 + (drag.lastY - e.clientY) / Math.max(1, now - drag.t) * 1000 * 0.4;',
  '  drag.lastY = e.clientY; drag.t = now;',
  '  h = Math.max(0, drag.h0 + drag.y - e.clientY); draw(h);',
  '});',
  'sheet.addEventListener("pointerup", () => {',
  '  const vel = performance.now() - drag.t > 90 ? 0 : drag.vel; drag = null;',
  '  const proj = h + vel * 0.18; // where a flick would carry it',
  '  target = proj < D.peek * 0.55 ? 0 : [D.peek, D.half, D.full]',
  '    .reduce((a, b) => Math.abs(b - proj) < Math.abs(a - proj) ? b : a);',
  '  v = vel; raf = requestAnimationFrame(settle); // the spring starts at the release speed',
  '});',
  '// a damped spring in fixed 120 Hz steps: the same feel at 60 or 144 Hz',
  'let raf = 0, last = 0, acc = 0; const DT = 1 / 120, k = 420, c = 2 * Math.sqrt(k) * 0.82;',
  'function settle(t) {',
  '  acc += last ? Math.min(0.05, (t - last) / 1000) : DT; last = t;',
  '  while (acc >= DT) {',
  '    acc -= DT; v += (k * (target - h) - c * v) * DT; h += v * DT;',
  '    if (h < 0) { h = 0; v = 0; } // lands on the edge, no bounce below it',
  '  }',
  '  draw(h);',
  '  if (Math.abs(target - h) > 0.3 || Math.abs(v) > 4) raf = requestAnimationFrame(settle);',
  '  else { h = target; draw(h); last = 0; }',
  '}',
  '// above full height it stretches less and less (rubber band)',
  'function draw(y) {',
  '  const d = H - D.full, over = Math.max(0, y - D.full);',
  '  if (over) y = D.full + (1 - 1 / (over * 0.55 / d + 1)) * d;',
  '  sheet.style.setProperty("--h", y + "px");',
  '}'
].join('\n');

demos['swipe-actions'] = function (st, x) {
  var POOL = [['Ingrid', 'Lunch on Friday?', '#ff9ecf'], ['GitHub', 'Your PR was approved', '#c8ff2e'], ['Lars', 'Photos from the trip', '#ffd23a'], ['Canvas', 'New grade posted', '#3de0ff'], ['Mia', 'Can you call me back?', '#9a7bff']];
  var I = {
    read: '<svg viewBox="0 0 24 24"><path d="M4 7l8 6 8-6"/><rect x="3" y="5" width="18" height="14" rx="2"/></svg>',
    arch: '<svg viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="5" rx="1"/><path d="M5 9v10h14V9M10 13h4"/></svg>',
    del: '<svg viewBox="0 0 24 24"><path d="M4 7h16M10 7V4h4v3M6 7l1 13h10l1-13"/></svg>'
  };
  st.innerHTML = '<div class="swa"><div class="swa-w"><ul class="swa-list"></ul><p class="swa-hint">Drag a row left or right</p></div></div>';
  var root = $('.swa', st), list = $('.swa-list', st), next = 0, open = null, drag = null, timers = [];
  function later(fn, ms) { timers.push(setTimeout(fn, ms)); }
  x.offs.push(function () { timers.forEach(clearTimeout); });
  function make(isNew) {
    var d = POOL[next++ % POOL.length];
    var row = el('<li class="swa-row' + (isNew ? ' new' : '') + '">' +
      '<div class="swa-acts l"><button type="button" class="swa-act read" tabindex="-1">' + I.read + '<span>Read</span></button></div>' +
      '<div class="swa-acts r"><button type="button" class="swa-act arch" tabindex="-1">' + I.arch + 'Archive</button>' +
      '<button type="button" class="swa-act del" tabindex="-1">' + I.del + 'Delete</button></div>' +
      '<div class="swa-face" tabindex="0" aria-label="' + d[0] + ': ' + d[1] + '. Arrow keys reveal actions">' +
      '<span class="swa-av" style="background:' + d[2] + '">' + d[0][0] + '</span>' +
      '<span class="swa-txt"><b>' + d[0] + '</b><span>' + d[1] + '</span></span><i class="swa-unread"></i></div></li>');
    x.on(row, 'animationend', function () { row.classList.remove('new'); });
    return row;
  }
  for (var k = 0; k < 3; k++) list.appendChild(make(false));
  var RW = 128, LW = 64;   // widths of the right (two buttons) and left (one button) action layers
  function setX(row, px, anim) {
    row.classList.toggle('anim', !!anim);
    row.style.setProperty('--swa-x', px + 'px');
    row.style.setProperty('--swa-r', clamp(-px / RW, 0, 1).toFixed(3));
    row._x = px;
    clearTimeout(row._hide);
    if (px === 0) row._hide = setTimeout(function () { if (!row._x) row.classList.remove('xl', 'xr'); }, anim ? 380 : 0);   // hide the layers once it has slid shut
    else { row.classList.toggle('xl', px > 0); row.classList.toggle('xr', px < 0); }
    [].forEach.call(row.querySelectorAll('.swa-act'), function (b) {
      b.tabIndex = (b.parentNode.classList.contains('r') ? px < 0 : px > 0) ? 0 : -1;
    });
  }
  function close(row) { if (row) { setX(row, 0, true); row.classList.remove('full'); if (open === row) open = null; } }
  function remove(row) {   // the row collapses, then a new message slides in at the bottom so the list never runs out
    if (open === row) open = null;
    row.classList.add('gone');
    later(function () { var f = row.contains(document.activeElement); row.remove(); var n = make(true); list.appendChild(n); setX(n, 0, false); if (f) $('.swa-face', list).focus({ preventScroll: true }); }, RM ? 30 : 320);
  }
  x.on(list, 'pointerdown', function (e) {
    var face = e.target.closest('.swa-face'); if (!face || e.button > 0) return;
    var row = face.parentNode;
    if (open && open !== row) close(open);
    drag = { row: row, face: face, x0: e.clientX, y0: e.clientY, base: row._x || 0, axis: null, id: e.pointerId, w: row.clientWidth, s: [{ t: e.timeStamp, x: e.clientX }] };
  });
  x.on(list, 'pointermove', function (e) {
    if (!drag || e.pointerId !== drag.id) return;
    var dx = e.clientX - drag.x0, dy = e.clientY - drag.y0;
    if (!drag.axis) {   // decide once: sideways is ours, up and down stays the page's
      if (Math.abs(dx) < 6 && Math.abs(dy) < 6) return;
      drag.axis = Math.abs(dx) > Math.abs(dy) ? 'x' : 'y';
      if (drag.axis === 'y') { drag = null; return; }
      try { drag.face.setPointerCapture(e.pointerId); } catch (err) {}
      drag.row.classList.add('drag'); root.classList.add('used');
    }
    var now = e.timeStamp; drag.s.push({ t: now, x: e.clientX }); while (drag.s.length > 2 && now - drag.s[0].t > 100) drag.s.shift();   // the last 100 ms, for the release speed
    var px = drag.base + dx;
    if (px > LW) px = LW + (px - LW) * 0.35;                 // resistance past the Read button
    if (px < -RW) px = -RW - (-RW - px) * 0.7;               // lighter resistance on the left, so a long swipe can reach delete
    drag.row.classList.toggle('full', px < -drag.w * 0.62);  // past 62 % the Delete button takes the whole row
    setX(drag.row, px, false);
  });
  function end(e) {
    if (!drag || e.pointerId !== drag.id) return;
    var d = drag; drag = null;
    if (!d.axis) return;
    d.row.classList.remove('drag');
    var px = d.row._x || 0;
    if (d.row.classList.contains('full')) { setX(d.row, -d.w, true); remove(d.row); return; }
    /* momentum: decide on where the row would be 0.12 s later at the release speed, so a short fast flick opens
       (or shuts an open row) like a long slow drag; a finger that stopped for 60 ms has no speed */
    var sm = d.s, a = sm[0], z = sm[sm.length - 1], dt = (z.t - a.t) / 1000, vx = 0;
    if (e.type === 'pointerup' && dt > 0.01 && e.timeStamp - z.t < 60) vx = clamp((z.x - a.x) / dt, -3000, 3000);
    var proj = px + vx * 0.12;
    if (d.base && px * d.base > 0 && proj * d.base < 0) proj = 0;   // a flick back on an open row shuts it, it does not open the other side
    if (proj < -RW * 0.4) { setX(d.row, -RW, true); open = d.row; }
    else if (proj > LW * 0.55) { setX(d.row, LW, true); open = d.row; }
    else close(d.row);
  }
  x.on(list, 'pointerup', end); x.on(list, 'pointercancel', end);
  x.on(list, 'click', function (e) {
    var b = e.target.closest('.swa-act'); if (!b) return;
    var row = b.closest('.swa-row');
    if (b.classList.contains('read')) { row.classList.toggle('isread'); close(row); $('.swa-face', row).focus({ preventScroll: true }); }
    else remove(row);
  });
  x.on(list, 'keydown', function (e) {
    var face = e.target.closest('.swa-face'); if (!face) return;
    var row = face.parentNode, k = e.key;
    if (k === 'ArrowLeft' || k === 'ArrowRight') {
      var left = k === 'ArrowLeft';
      if (open && open !== row) close(open);
      if (left ? (row._x || 0) > 0 : (row._x || 0) < 0) close(row); else { setX(row, left ? -RW : LW, true); open = row; }
      root.classList.add('used');
    } else if (k === 'Escape' && open === row) close(row);   // Esc shuts the row first; a second Esc closes the dialog
    else return;
    e.preventDefault(); e.stopPropagation();
  });
  x.on(document, 'pointerdown', function (e) { if (open && !root.contains(e.target)) close(open); });
  [].forEach.call(list.children, function (r) { setX(r, 0, false); });
  if (!RM) later(function () {   // one small nudge shows that the rows move
    var r = list.firstElementChild;
    if (root.classList.contains('used') || !r) return;
    setX(r, -70, true); later(function () { if (open !== r) setX(r, 0, true); }, 650);
  }, 900);
};
CODE['swipe-actions'] = [
  '<li class="row">',
  '  <div class="acts"><button class="archive">Archive</button><button class="delete">Delete</button></div>',
  '  <div class="face">Ingrid: Lunch on Friday?</div>',
  '</li>',
  '',
  '.row { position: relative; height: 56px; overflow: hidden; }',
  '.acts { position: absolute; top: 0; right: 0; bottom: 0; display: flex; } /* under the face */',
  '.face { position: absolute; inset: 0; background: #17171c; touch-action: pan-y;',
  '  transform: translateX(var(--x, 0px)); }',
  '.row.anim .face { transition: transform .35s cubic-bezier(.16, 1, .3, 1); }',
  '',
  'const W = 128; // width of the action buttons',
  'let x = 0, drag = null;',
  'face.addEventListener("pointerdown", e => {',
  '  drag = { x0: e.clientX, y0: e.clientY, base: x, axis: null, s: [{ t: e.timeStamp, x: e.clientX }] };',
  '});',
  'face.addEventListener("pointermove", e => {',
  '  if (!drag) return;',
  '  const dx = e.clientX - drag.x0, dy = e.clientY - drag.y0;',
  '  if (!drag.axis) { // sideways is ours, up and down still scrolls the page',
  '    if (Math.hypot(dx, dy) < 6) return;',
  '    drag.axis = Math.abs(dx) > Math.abs(dy) ? "x" : "y";',
  '    if (drag.axis === "y") return (drag = null);',
  '    face.setPointerCapture(e.pointerId);',
  '  }',
  '  const now = e.timeStamp; drag.s.push({ t: now, x: e.clientX });    // samples of the last 100 ms',
  '  while (drag.s.length > 2 && now - drag.s[0].t > 100) drag.s.shift();',
  '  let p = Math.min(0, drag.base + dx);',
  '  if (p < -W) p = -W - (-W - p) * 0.7; // resistance past the buttons',
  '  set(p, false);',
  '});',
  'face.addEventListener("pointerup", e => {',
  '  if (!drag) return; const s = drag.s, a = s[0], z = s[s.length - 1]; drag = null;',
  '  const dt = (z.t - a.t) / 1000;                 // release speed; 0 if the finger stopped for 60 ms',
  '  const vx = dt > 0.01 && e.timeStamp - z.t < 60 ? (z.x - a.x) / dt : 0;',
  '  const proj = x + vx * 0.12;                      // where a flick would carry it',
  '  if (x < -row.clientWidth * 0.62) remove(row); // a long swipe deletes',
  '  else set(proj < -W * 0.4 ? -W : 0, true);      // snap open or shut',
  '});',
  'function set(p, anim) { x = p; row.classList.toggle("anim", anim); row.style.setProperty("--x", p + "px"); }'
].join('\n');

demos['typing-indicator'] = function (st, x) {
  st.innerHTML = '<div class="tyi"><div class="tyi-chat"><div class="tyi-head"><span class="tyi-av">H</span><span class="tyi-name">Hugo</span><span class="tyi-st">online</span></div>' +
    '<div class="tyi-log"></div></div></div>';
  var root = $('.tyi', st), log = $('.tyi-log', st), stat = $('.tyi-st', st);
  var SCRIPT = [['me', 'Are we still on for tonight?', 900], ['typing', 1900], ['them', 'Yes! 7 at the usual place', 1300], ['me', 'Perfect, see you there', 700], ['typing', 1500], ['them', 'See you!', 2400], ['clear', 500]];
  var step = 0, left = 300, lastT = 0, dots = null;
  n28Pause(st, x, root);
  function add(cls, html) {
    var m = el('<div class="tyi-m ' + cls + '">' + html + '</div>');
    log.appendChild(m);
    while (log.children.length > 4) log.removeChild(log.firstChild);
    return m;
  }
  function run() {
    var s = SCRIPT[step];
    if (dots) { dots.remove(); dots = null; stat.textContent = 'online'; stat.classList.remove('ty'); }   // the dots give way to the real message
    if (s[0] === 'typing') {
      dots = add('them tyi-ty', '<span class="tyi-dots" role="img" aria-label="Hugo is typing"><i></i><i></i><i></i></span>');
      stat.textContent = 'typing...'; stat.classList.add('ty'); left = s[1];
    } else if (s[0] === 'clear') {
      [].forEach.call(log.children, function (c) { c.classList.add('out'); });
      left = s[1]; mx4Later(x, function () { log.innerHTML = ''; }, 260);
    } else { add(s[0], s[1]); left = s[2]; }
    step = (step + 1) % SCRIPT.length;
  }
  x.loop(function (t) {   // the frame loop only runs while the tile is on screen, so the script pauses with it
    var dt = lastT && t - lastT < 200 ? t - lastT : 16; lastT = t;
    if ((left -= dt) <= 0) run();
  });
};
CODE['typing-indicator'] = [
  '<div class="bubble" role="img" aria-label="Hugo is typing">',
  '  <span class="dots"><i></i><i></i><i></i></span>',
  '</div>',
  '',
  '.bubble { display: inline-flex; padding: 9px 12px; border-radius: 16px 16px 16px 5px; background: #23222b; }',
  '.dots { display: inline-flex; gap: 4px; }',
  '.dots i { width: 7px; height: 7px; border-radius: 50%; background: #a9a8b2;',
  '  animation: bounce 1.2s ease-in-out infinite; }',
  '.dots i:nth-child(2) { animation-delay: .15s; } /* each dot starts a little later */',
  '.dots i:nth-child(3) { animation-delay: .3s; }',
  '@keyframes bounce {',
  '  0%, 60%, 100% { transform: translateY(0); opacity: .45; }',
  '  30% { transform: translateY(-5px); opacity: 1; }',
  '}',
  '@media (prefers-reduced-motion: reduce) { /* fade only, no bounce */',
  '  .dots i { animation-name: fade; }',
  '  @keyframes fade { 0%, 60%, 100% { opacity: .35; } 30% { opacity: 1; } }',
  '}'
].join('\n');

demos['password-strength-meter'] = function (st, x) {
  var id = ESS3.id('psm');
  st.innerHTML = '<div class="psm"><div class="psm-box"><label class="psm-lab" for="' + id + '">Create password</label>' +
    '<div class="psm-f"><input class="psm-in" id="' + id + '" type="password" placeholder="Type a password" autocomplete="new-password" spellcheck="false">' +
    '<button class="psm-eye" type="button" aria-label="Show password" aria-pressed="false"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/><path class="psm-sl" d="M4 4l16 16"/></svg></button></div>' +
    '<div class="psm-bar" aria-hidden="true"><i></i><i></i><i></i><i></i></div>' +
    '<div class="psm-meta" aria-live="polite"><span class="psm-word">Start typing</span><span class="psm-tip"></span></div>' +
    '<ul class="psm-rules"><li data-r="len">8+ characters</li><li data-r="case">Upper and lower</li><li data-r="num">A number</li><li data-r="sym">A symbol</li></ul></div></div>';
  var root = $('.psm', st), inp = $('.psm-in', st), eye = $('.psm-eye', st), segs = st.querySelectorAll('.psm-bar i'), word = $('.psm-word', st), tip = $('.psm-tip', st), rules = {};
  [].forEach.call(st.querySelectorAll('.psm-rules li'), function (li) { rules[li.dataset.r] = li; });
  var LEVELS = [
    { w: 'Too weak', c: '#ff4f5e', t: 'Add more characters' },
    { w: 'Weak', c: '#ff7a3d', t: 'Mix in numbers or symbols' },
    { w: 'Fair', c: '#ffd23a', t: 'Longer is stronger' },
    { w: 'Good', c: '#c8ff2e', t: 'Almost there' },
    { w: 'Strong', c: '#4dffb0', t: 'Great password' }
  ];
  var COMMON = /^(password|passord|qwerty|123456|letmein|admin|welcome|iloveyou|abc123)/i;
  function score(p) {   // a rough entropy guess: length times the bits per character of the sets in use
    var r = { len: p.length >= 8, case: /[a-z]/.test(p) && /[A-Z]/.test(p), num: /\d/.test(p), sym: /[^A-Za-z0-9]/.test(p) };
    var pool = (/[a-z]/.test(p) ? 26 : 0) + (/[A-Z]/.test(p) ? 26 : 0) + (r.num ? 10 : 0) + (r.sym ? 32 : 0);
    var uniq = {}, n = 0; p.split('').forEach(function (ch) { if (!uniq[ch]) { uniq[ch] = 1; n++; } });
    var bits = Math.min(p.length, n * 2) * Math.log2(Math.max(pool, 1));   // repeats count for little
    var common = COMMON.test(p) || /^(.)\1+$/.test(p);
    if (common) bits = Math.min(bits, 18);
    return { s: bits < 28 ? 0 : bits < 40 ? 1 : bits < 56 ? 2 : bits < 72 ? 3 : 4, r: r, common: common };
  }
  function update() {
    var p = inp.value, res = score(p);
    root.classList.toggle('psm-empty', !p);
    Object.keys(rules).forEach(function (k) { rules[k].classList.toggle('ok', !!p && res.r[k]); });
    if (!p) {
      root.style.setProperty('--psm-c', '#3a3943');
      [].forEach.call(segs, function (s) { s.classList.remove('on'); });
      word.textContent = 'Start typing'; tip.textContent = ''; return;
    }
    var L = LEVELS[res.s];
    root.style.setProperty('--psm-c', L.c);
    [].forEach.call(segs, function (s, i) { s.classList.toggle('on', i < Math.max(1, res.s)); });
    word.textContent = L.w; tip.textContent = res.common ? 'Too common, pick something else' : L.t;
  }
  x.on(inp, 'input', update);
  x.on(inp, 'keydown', function (e) { if (e.key === 'Escape') inp.blur(); });   // Esc leaves the field first; a second Esc closes the dialog
  x.on(eye, 'click', function () {
    var show = inp.type === 'password';
    inp.type = show ? 'text' : 'password';
    eye.setAttribute('aria-pressed', show); eye.setAttribute('aria-label', show ? 'Hide password' : 'Show password');
  });
  update();
};
CODE['password-strength-meter'] = [
  '<input id="pw" type="password" autocomplete="new-password">',
  '<button id="eye" aria-pressed="false" aria-label="Show password">eye</button>',
  '<div class="bar"><i></i><i></i><i></i><i></i></div>',
  '<span class="word"></span>',
  '',
  '.bar { display: grid; grid-template-columns: repeat(4, 1fr); gap: 5px; height: 6px; }',
  '.bar i { position: relative; border-radius: 3px; background: #26252d; overflow: hidden; }',
  '.bar i::after { content: ""; position: absolute; inset: 0; background: var(--c);',
  '  transform: scaleX(0); transform-origin: left;',
  '  transition: transform .4s cubic-bezier(.16, 1, .3, 1), background-color .3s; }',
  '.bar i.on::after { transform: scaleX(1); }',
  '.word { color: var(--c); }',
  '',
  'const LEVELS = [["Too weak", "#ff4f5e"], ["Weak", "#ff7a3d"], ["Fair", "#ffd23a"],',
  '  ["Good", "#c8ff2e"], ["Strong", "#4dffb0"]];',
  'function score(p) { // rough entropy: length x bits per character of the sets in use',
  '  const pool = (/[a-z]/.test(p) ? 26 : 0) + (/[A-Z]/.test(p) ? 26 : 0) +',
  '    (/\\d/.test(p) ? 10 : 0) + (/[^A-Za-z0-9]/.test(p) ? 32 : 0);',
  '  const bits = Math.min(p.length, new Set(p).size * 2) * Math.log2(Math.max(pool, 1));',
  '  return bits < 28 ? 0 : bits < 40 ? 1 : bits < 56 ? 2 : bits < 72 ? 3 : 4;',
  '}',
  'pw.addEventListener("input", () => {',
  '  const s = score(pw.value), [name, color] = LEVELS[s];',
  '  box.style.setProperty("--c", color);',
  '  bar.querySelectorAll("i").forEach((seg, i) => seg.classList.toggle("on", pw.value && i < Math.max(1, s)));',
  '  word.textContent = pw.value ? name : "";',
  '});',
  'eye.addEventListener("click", () => {',
  '  const show = pw.type === "password";',
  '  pw.type = show ? "text" : "password";',
  '  eye.setAttribute("aria-pressed", show);',
  '});'
].join('\n');

demos['border-beam'] = function (st, x) {
  st.innerHTML = '<div class="bbm"><div class="bbm-card">' +
    '<div class="bbm-ring bbm-glow" aria-hidden="true"><i class="bbm-beam"></i><i class="bbm-beam b2"></i></div><div class="bbm-ring" aria-hidden="true"><i class="bbm-beam"></i><i class="bbm-beam b2"></i></div>' +
    '<div class="bbm-tag">Pro</div><div class="bbm-price">129 kr<span>/mo</span></div><p class="bbm-text">Everything in Free, plus unlimited projects.</p>' +
    '<button class="bbm-btn" type="button"><span class="bbm-ring sm" aria-hidden="true"><i class="bbm-beam"></i></span>Get started</button></div></div>';
  n28Pause(st, x, $('.bbm', st));
};
CODE['border-beam'] = [
  '<div class="card">',
  '  <div class="ring"><i class="beam"></i></div>',
  '  <!-- content -->',
  '</div>',
  '',
  '.card { position: relative; border-radius: 18px; }',
  '/* a 2px frame: the mask cuts out the middle, so only the edge shows */',
  '.ring { position: absolute; inset: 0; border-radius: inherit; padding: 2px; pointer-events: none;',
  '  -webkit-mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0);',
  '  -webkit-mask-composite: xor;',
  '  mask: linear-gradient(#000 0 0) content-box exclude, linear-gradient(#000 0 0); }',
  '/* the beam: a soft streak that rides the rounded edge of the box */',
  '.beam { position: absolute; top: 0; left: 0; width: 140px; height: 40px; border-radius: 50%;',
  '  background: linear-gradient(90deg, transparent, #c8ff2e73 30%, #c8ff2e 75%, #fff);',
  '  offset-path: rect(0 100% 100% 0 round 18px); offset-anchor: 100% 50%; offset-rotate: auto;',
  '  animation: run 5s linear infinite; }',
  '@keyframes run { to { offset-distance: 100%; } }',
  '@media (prefers-reduced-motion: reduce) { .beam { animation: none; offset-distance: 30%; } }'
].join('\n');

demos['animated-beam'] = function (st, x) {
  var g = ESS3.id('abg'), f = ESS3.id('abf'), A = 'M62 60 C120 60 120 130 180 130', B = 'M62 130 L180 130', C = 'M62 200 C120 200 120 130 180 130', O = 'M180 130 L298 130';
  function pulse(d, delay, cls) { return '<path pathLength="100" stroke="url(#' + g + ')"' + (cls ? ' class="' + cls + '"' : '') + ' style="--d:' + delay + 's" d="' + d + '"/>'; }
  st.innerHTML = '<div class="abm"><svg class="abm-svg" viewBox="0 0 360 260" preserveAspectRatio="xMidYMid meet" role="img" aria-label="Three apps send data through a hub to a user">' +
    '<defs><linearGradient id="' + g + '" gradientUnits="userSpaceOnUse" x1="62" y1="0" x2="298" y2="0"><stop offset="0" stop-color="#ffaa40"/><stop offset=".5" stop-color="#ff5fa0"/><stop offset="1" stop-color="#9c40ff"/></linearGradient>' +
    '<filter id="' + f + '" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="2.2" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>' +
    '<g class="abm-tr"><path d="' + A + '"/><path d="' + B + '"/><path d="' + C + '"/><path d="' + O + '"/></g>' +
    '<g class="abm-pu" filter="url(#' + f + ')">' + pulse(A, 0) + pulse(B, -.7) + pulse(C, -1.4) + pulse(O, -.35) + pulse(O, -1.4) + '</g>' +
    '<g class="abm-n"><circle cx="62" cy="60" r="20"/><path class="abm-ic" d="M53 55 h18 v12 h-18z M53 55 l9 7 l9 -7"/></g>' +
    '<g class="abm-n"><circle cx="62" cy="130" r="20"/><path class="abm-ic" d="M54 126 a8 8 0 0 1 16 0 a5 5 0 0 1 -1 10 h-14 a5 5 0 0 1 -1 -10z"/></g>' +
    '<g class="abm-n"><circle cx="62" cy="200" r="20"/><path class="abm-ic" d="M54 192 h16 v16 h-16z M54 198 h16 M60 192 v16"/></g>' +
    '<g class="abm-n hub"><circle cx="180" cy="130" r="28"/><path class="abm-ic" d="M180 116 l12 7 v14 l-12 7 l-12 -7 v-14z M180 130 l12 -7 M180 130 l-12 -7 M180 130 v14"/></g>' +
    '<g class="abm-n"><circle cx="298" cy="130" r="20"/><path class="abm-ic" d="M298 121 a5 5 0 1 1 0.01 0 M288 140 a10 7 0 0 1 20 0"/></g>' +
    '<text x="62" y="236" class="abm-l">Apps</text><text x="180" y="176" class="abm-l">Hub</text><text x="298" y="166" class="abm-l">You</text></svg></div>';
  n28Pause(st, x, $('.abm', st));
};
CODE['animated-beam'] = [
  '<svg viewBox="0 0 360 260">',
  '  <defs><linearGradient id="beam" gradientUnits="userSpaceOnUse" x1="62" x2="298" y1="0" y2="0">',
  '    <stop offset="0" stop-color="#ffaa40"/><stop offset=".5" stop-color="#ff5fa0"/><stop offset="1" stop-color="#9c40ff"/>',
  '  </linearGradient></defs>',
  '  <path class="track" d="M62 60 C120 60 120 130 180 130"/>',
  '  <!-- the same curve again, as the moving pulse -->',
  '  <path class="pulse" pathLength="100" stroke="url(#beam)" d="M62 60 C120 60 120 130 180 130"/>',
  '</svg>',
  '',
  '.track { fill: none; stroke: #ffffff1a; stroke-width: 2; }',
  '/* pathLength="100" makes the dash numbers percent of the curve, whatever its real length */',
  '.pulse { fill: none; stroke-width: 3; stroke-linecap: round;',
  '  stroke-dasharray: 34 200;  /* one 34 % dash, then a long gap */',
  '  animation: flow 2.1s linear infinite; }',
  '@keyframes flow { from { stroke-dashoffset: 34; } to { stroke-dashoffset: -100; } }',
  '@media (prefers-reduced-motion: reduce) { .pulse { animation: none; stroke-dasharray: none; stroke-opacity: .6; } }'
].join('\n');

demos['aurora-background'] = function (st, x) {
  st.innerHTML = '<div class="aur"><div class="aur-sky" aria-hidden="true"><div class="aur-band"></div><div class="aur-band b2"></div></div>' +
    '<div class="aur-copy"><div class="aur-title">Northern lights</div><div class="aur-sub">Soft bands drift behind your hero</div></div></div>';
  n28Pause(st, x, $('.aur', st));
};
CODE['aurora-background'] = [
  '<section class="hero"><div class="sky"><div class="band"></div></div><h1>Northern lights</h1></section>',
  '',
  '.hero { position: relative; overflow: hidden; background: #0b0c10; }',
  '/* fade the light out toward the edges */',
  '.sky { position: absolute; inset: -20%;',
  '  mask-image: radial-gradient(ellipse 80% 70% at 60% 15%, #000 15%, transparent 75%); }',
  '.band { position: absolute; inset: 0; filter: blur(14px) saturate(1.5);',
  '  /* dark stripes over colour stripes: the gaps between the dark ones become the bands */',
  '  background-image:',
  '    repeating-linear-gradient(100deg, #0b0c10 0%, #0b0c10 7%, transparent 10%, transparent 12%, #0b0c10 16%),',
  '    repeating-linear-gradient(100deg, #2bffb0 10%, #3de0ff 15%, #7b8bff 20%, #c084fc 25%, #2bd3a0 30%);',
  '  background-size: 300% 200%, 200% 100%;',
  '  animation: drift 22s linear infinite; }',
  '@keyframes drift { from { background-position: 50% 50%, 50% 50%; } to { background-position: 350% 50%, 350% 50%; } }',
  '@media (prefers-reduced-motion: reduce) { .band { animation: none; } }'
].join('\n');
/* ===== new 28: glitch text, neon text glow, CRT scanlines, Dynamic Island morph, wheel picker, rubber-band overscroll, swipeable card stack ===== */
/* calls fn(true or false) when the tile comes on or goes off screen; the observer goes with the demo */
function n28Vis(st, x, fn) {
  if (!('IntersectionObserver' in window)) { fn(true); return; }
  var io = new IntersectionObserver(function (e) { fn(e[0].isIntersecting); }, { rootMargin: '80px' });
  io.observe(st); x.offs.push(function () { io.disconnect(); });
}

demos['glitch-text'] = function (st, x) {
  st.innerHTML = '<div class="glt"><div class="glt-scan" aria-hidden="true"></div><div class="glt-word" data-text="SIGNAL LOST">SIGNAL LOST</div></div>';
  var root = $('.glt', st), t = 0;
  function hot(ms) { root.classList.add('hot'); clearTimeout(t); if (ms) t = setTimeout(function () { root.classList.remove('hot'); }, ms); }
  x.on(root, 'pointerenter', function (e) { if (e.pointerType === 'mouse') hot(0); });
  x.on(root, 'pointerleave', function (e) { if (e.pointerType === 'mouse') root.classList.remove('hot'); });
  x.on(root, 'click', function () { hot(1400); });   // a tap gives a short full glitch
  x.offs.push(function () { clearTimeout(t); });
  n28Pause(st, x, root);
};
CODE['glitch-text'] = [
  '<h1 class="glitch" data-text="SIGNAL LOST">SIGNAL LOST</h1>',
  '',
  '.glitch { position: relative; font: 800 44px/1 ui-monospace, monospace; animation: shake 3s steps(1) infinite; }',
  '/* two copies of the text from data-text, one red and one cyan */',
  '.glitch::before, .glitch::after { content: attr(data-text); position: absolute; inset: 0;',
  '  mix-blend-mode: screen; pointer-events: none; }',
  '.glitch::before { color: #ff2e5b; transform: translateX(-2px); animation: slice-a 3s steps(1) infinite; }',
  '.glitch::after { color: #2ef2ff; transform: translateX(2px); animation: slice-b 3s steps(1) infinite; }',
  '/* steps(1): each keyframe jumps, no easing. Calm for 70 %, then a burst of slices */',
  '@keyframes slice-a {',
  '  0% { clip-path: inset(0); transform: translateX(-2px); }',
  '  70% { clip-path: inset(10% 0 70% 0); transform: translate(-7px, -1px); }',
  '  74% { clip-path: inset(55% 0 20% 0); transform: translate(6px, 1px); }',
  '  78% { clip-path: inset(30% 0 50% 0); transform: translate(-4px, 0); }',
  '  82% { clip-path: inset(80% 0 2% 0); transform: translate(8px, -1px); }',
  '  86% { clip-path: inset(0); transform: translateX(-2px); }',
  '}',
  '@keyframes slice-b { /* other slices, the opposite shifts */',
  '  0% { clip-path: inset(0); transform: translateX(2px); }',
  '  70% { clip-path: inset(65% 0 10% 0); transform: translate(7px, 1px); }',
  '  74% { clip-path: inset(15% 0 60% 0); transform: translate(-6px, 0); }',
  '  78% { clip-path: inset(45% 0 35% 0); transform: translate(5px, -1px); }',
  '  82% { clip-path: inset(5% 0 85% 0); transform: translate(-8px, 1px); }',
  '  86% { clip-path: inset(0); transform: translateX(2px); }',
  '}',
  '@keyframes shake { 0%, 84% { transform: none; } 72% { transform: translate(2px, 0) skewX(-6deg); }',
  '  76% { transform: translate(-2px, 1px); } 80% { transform: translate(1px, -1px) skewX(4deg); } }',
  '@media (prefers-reduced-motion: reduce) { .glitch, .glitch::before, .glitch::after { animation: none; } }'
].join('\n');

demos['neon-text-glow'] = function (st, x) {
  st.innerHTML = '<div class="nen on"><button class="nen-sign" type="button" aria-pressed="true" aria-label="Neon sign, click to switch it on or off">' +
    '<span class="nen-l1">Open</span><span class="nen-l2">late <span class="nen-fl">n</span>ight</span></button></div>';
  var root = $('.nen', st), sign = $('.nen-sign', st), t = 0;
  x.on(sign, 'click', function () {
    var on = !root.classList.contains('on');
    root.classList.toggle('on', on);
    sign.setAttribute('aria-pressed', on ? 'true' : 'false');
    root.classList.remove('boot'); clearTimeout(t);
    if (on) { void root.offsetWidth; root.classList.add('boot'); t = setTimeout(function () { root.classList.remove('boot'); }, 950); }   // the tube stutters on
  });
  x.offs.push(function () { clearTimeout(t); });
  n28Pause(st, x, root);
};
CODE['neon-text-glow'] = [
  '<h1 class="neon">Open</h1>',
  '',
  '/* a white-hot core, then wider and wider halos of the tube colour */',
  '.neon { color: #fff0fa;',
  '  text-shadow: 0 0 2px #fff, 0 0 6px #ff4fd8, 0 0 14px #ff3cb4,',
  '    0 0 28px #ff2e9b, 0 0 52px #ff2e9b, 0 0 80px #ff2e9b;',
  '  animation: hum 4s ease-in-out infinite; }',
  '.neon.off { color: #3a2a35; text-shadow: none; animation: none; }',
  '@keyframes hum { 50% { opacity: .92; } }',
  '/* one letter with a loose contact: steps(1) makes it blink off and on */',
  '.neon .flicker { animation: flick 5s steps(1) infinite; }',
  '@keyframes flick { 62%, 65%, 88% { opacity: .2; text-shadow: none; } 0%, 63%, 66%, 89% { opacity: 1; } }',
  '@media (prefers-reduced-motion: reduce) { .neon, .neon .flicker { animation: none; } }'
].join('\n');

demos['crt-scanlines'] = function (st, x) {
  st.innerHTML = '<div class="crt"><div class="crt-bez"><button class="crt-scr" type="button" aria-label="Old monitor. Click to change the phosphor colour">' +
    '<span class="crt-gl"><span class="crt-out"></span><span class="crt-cur">&#9608;</span></span>' +
    '<span class="crt-roll" aria-hidden="true"></span><span class="crt-lines" aria-hidden="true"></span><span class="crt-vig" aria-hidden="true"></span></button></div>' +
    '<div class="crt-cap">phosphor <b class="crt-name">P1 green</b></div></div>';
  var root = $('.crt', st), scr = $('.crt-scr', st), out = $('.crt-out', st), name = $('.crt-name', st);
  var TEXT = 'LEXICON BIOS v1.02\nMEMORY TEST  640K OK\n\n> RUN SCANLINES.EXE\nHELLO, WORLD.\n> ';
  var PH = [['green', 'P1 green'], ['amber', 'P3 amber'], ['white', 'P4 white']], ph = 0, i = 0, timer = 0, vis = true;
  function step() {   // types one character, then holds the full screen and starts again
    timer = 0;
    if (!vis) return;
    if (i <= TEXT.length) {
      out.textContent = TEXT.slice(0, i);
      var ch = TEXT.charAt(i - 1); i++;
      timer = setTimeout(step, ch === '\n' ? 260 : 38 + Math.random() * 55);
    } else timer = setTimeout(function () { i = 0; step(); }, 2600);
  }
  x.on(scr, 'click', function () {
    ph = (ph + 1) % PH.length;
    if (PH[ph][0] === 'green') root.removeAttribute('data-ph'); else root.setAttribute('data-ph', PH[ph][0]);
    name.textContent = PH[ph][1];
    scr.classList.remove('zap'); void scr.offsetWidth; scr.classList.add('zap');   // the picture collapses to a line and springs open
  });
  x.on(scr, 'animationend', function (e) { if (e.animationName === 'crt-on') scr.classList.remove('zap'); });   // then flicker and jitter take over again
  x.offs.push(function () { clearTimeout(timer); });
  n28Pause(st, x, root);
  if (RM) { out.textContent = TEXT; return; }   // reduced motion: the whole text at once, no typing loop
  n28Vis(st, x, function (v) { vis = v; if (v) { if (!timer) step(); } else if (timer) { clearTimeout(timer); timer = 0; } });
};
CODE['crt-scanlines'] = [
  '<div class="screen"><div class="text">HELLO, WORLD.</div><i class="lines"></i><i class="vignette"></i></div>',
  '',
  '.screen { position: relative; overflow: hidden; border-radius: 26px / 34px; --ph: 125, 255, 160;',
  '  background: radial-gradient(ellipse at 50% 45%, #0b1f12, #020604 85%);',
  '  box-shadow: inset 0 0 28px #000e, 0 0 18px rgba(var(--ph), .12); }',
  '/* phosphor glow plus a slight red and blue fringe, and a faint flicker */',
  '.text { color: rgb(var(--ph)); font: 600 13px/1.45 ui-monospace, monospace;',
  '  text-shadow: 0 0 5px rgba(var(--ph), .75), 0 0 14px rgba(var(--ph), .35),',
  '    1.2px 0 0 #ff285a73, -1.2px 0 0 #28aaff73;',
  '  animation: flicker 3.2s steps(1) infinite; }',
  '/* the scanlines: 1 px dark, 2 px clear, repeated down the screen */',
  '.lines { position: absolute; inset: 0; pointer-events: none; mix-blend-mode: multiply;',
  '  background: repeating-linear-gradient(to bottom, #00000080 0 1px, transparent 1px 3px); }',
  '/* darker toward the curved edges, like a tube */',
  '.vignette { position: absolute; inset: 0; pointer-events: none; border-radius: inherit;',
  '  background: radial-gradient(ellipse, transparent 55%, #0008 85%, #000e 100%); }',
  '@keyframes flicker { 31% { opacity: .93; } 0%, 32%, 65%, 89% { opacity: 1; } 64% { opacity: .96; } 88% { opacity: .9; } }',
  '@media (prefers-reduced-motion: reduce) { .text { animation: none; } }'
].join('\n');

demos['dynamic-island-morph'] = function (st, x) {
  st.innerHTML = '<div class="dyi" data-state="idle"><div class="dyi-wall" aria-hidden="true">' +
    '<div class="dyi-sb"><span class="dyi-ic"><i></i><i></i><i></i><b></b></span></div>' +
    '<div class="dyi-clock">9:41</div><div class="dyi-date">Saturday 5 December</div></div>' +
    '<button class="dyi-is" type="button" aria-label="Dynamic Island. Click to expand or collapse">' +
    '<span class="dyi-c dyi-music"><span class="dyi-art"></span><span class="dyi-eq"><i></i><i></i><i></i><i></i></span></span>' +
    '<span class="dyi-c dyi-timer"><span class="dyi-tmi"></span><span class="dyi-tmt">12:04</span></span>' +
    '<span class="dyi-c dyi-full"><span class="dyi-row"><span class="dyi-art big"></span><span class="dyi-meta"><b>Midnight City</b><small>M83</small></span>' +
    '<span class="dyi-eq lg"><i></i><i></i><i></i><i></i></span></span><span class="dyi-bar"><span class="dyi-fill"></span></span>' +
    '<span class="dyi-ctl"><i class="prev"></i><i class="pause"></i><i class="next"></i></span></span></button>' +
    '<div class="dyi-cap"><span class="dyi-st">idle</span></div></div>';
  var root = $('.dyi', st), island = $('.dyi-is', st), stEl = $('.dyi-st', st), tmT = $('.dyi-tmt', st), tmIc = $('.dyi-tmi', st), fill = $('.dyi-fill', st);
  var NAMES = { idle: 'idle', music: 'compact', timer: 'compact', full: 'expanded' };
  // the tour: idle, compact music, expanded, back to compact, idle, compact timer
  var TOUR = [['idle', 1400], ['music', 1800], ['full', 2600], ['music', 1300], ['idle', 1200], ['timer', 2200]];
  var k = 0, tourT = 0, tickT = 0, vis = true, userUntil = 0, compact = 'music', secs = 724, prog = 38;
  function set(s) {
    root.setAttribute('data-state', s);
    stEl.textContent = NAMES[s];
    if (s === 'music' || s === 'timer') compact = s;
  }
  function tour() {
    clearTimeout(tourT); tourT = 0;
    if (!vis || RM) return;
    var wait = userUntil - Date.now();
    if (wait > 0) { tourT = setTimeout(tour, wait); return; }
    var s = TOUR[k % TOUR.length]; k++;
    set(s[0]);
    tourT = setTimeout(tour, s[1]);
  }
  function tick() {   // the timer counts down and the song plays on, once a second
    clearTimeout(tickT); tickT = 0;
    if (!vis) return;
    secs = secs > 0 ? secs - 1 : 900;
    tmT.textContent = Math.floor(secs / 60) + ':' + ('0' + secs % 60).slice(-2);
    tmIc.style.setProperty('--p', Math.round(secs / 900 * 100) + '%');
    prog = prog >= 100 ? 0 : prog + .6;
    fill.style.width = prog + '%';
    tickT = setTimeout(tick, 1000);
  }
  x.on(island, 'click', function () {
    var s = root.getAttribute('data-state');
    set(s === 'full' ? compact : s === 'idle' ? compact : 'full');
    userUntil = Date.now() + 6000; k = 0;   // you drive for a while, then the tour goes on
    if (!RM) tour();
  });
  x.offs.push(function () { clearTimeout(tourT); clearTimeout(tickT); });
  n28Pause(st, x, root);
  n28Vis(st, x, function (v) {
    vis = v;
    if (v) { tour(); tick(); } else { clearTimeout(tourT); clearTimeout(tickT); tourT = tickT = 0; }
  });
};
CODE['dynamic-island-morph'] = [
  '<button class="island" data-state="idle">',
  '  <span class="c compact"><!-- album art, equaliser --></span>',
  '  <span class="c full"><!-- title, progress, controls --></span>',
  '</button>',
  '',
  '/* an overshooting curve gives the springy settle */',
  '.island { --spring: cubic-bezier(.3, 1.45, .45, 1); position: absolute; left: 50%; top: 9px;',
  '  translate: -50% 0; width: 92px; height: 26px; border-radius: 13px; background: #000; overflow: hidden;',
  '  transition: width .6s var(--spring), height .6s var(--spring), border-radius .6s var(--spring); }',
  '.island[data-state="compact"] { width: 140px; height: 30px; border-radius: 15px; }',
  '.island[data-state="full"] { width: 310px; height: 132px; border-radius: 36px; }',
  '/* content leaves fast and blurred, then the new content fades in after the shape has grown */',
  '.c { position: absolute; inset: 0; opacity: 0; filter: blur(6px); scale: .92;',
  '  transition: opacity .22s, filter .22s, scale .3s; }',
  '.island[data-state="compact"] .compact, .island[data-state="full"] .full { opacity: 1; filter: none; scale: 1;',
  '  transition: opacity .3s .16s, filter .3s .16s, scale .5s .12s var(--spring); }',
  '',
  'island.addEventListener("click", () => {',
  '  island.dataset.state = island.dataset.state === "full" ? "compact" : "full";',
  '});'
].join('\n');

demos['wheel-picker'] = function (st, x) {
  st.innerHTML = '<div class="whp"><div class="whp-head"><span class="whp-lbl">Alarm</span><span class="whp-val">7:30 AM</span></div>' +
    '<div class="whp-wheel"><div class="whp-band" aria-hidden="true"></div>' +
    '<div class="whp-col" data-k="h" tabindex="0" aria-label="Hour, arrow up and down change it"></div><div class="whp-sep" aria-hidden="true">:</div>' +
    '<div class="whp-col" data-k="m" tabindex="0" aria-label="Minute, arrow up and down change it"></div>' +
    '<div class="whp-col" data-k="p" tabindex="0" aria-label="AM or PM, arrow up and down change it"></div></div></div>';
  var IH = 34, STEP = 21, R = IH / (STEP * Math.PI / 180), val = $('.whp-val', st);
  var DATA = { h: [], m: [], p: ['AM', 'PM'] }, i;
  for (i = 1; i <= 12; i++) DATA.h.push(String(i));
  for (i = 0; i < 60; i += 5) DATA.m.push(('0' + i).slice(-2));
  var START = { h: 6, m: 6, p: 0 };   // 7:30 AM
  var cols = [].slice.call(st.querySelectorAll('.whp-col')), vis = true, raf = 0, auto = 0, touched = false, PAD = 73;
  function idx(c) { return clamp(Math.round(c.scrollTop / IH), 0, c.items.length - 1); }
  function user() { touched = true; if (auto) { clearTimeout(auto); auto = 0; } }   // the demo spin stops once you take over, so your time stays
  function stopGlide(c) { if (c.gl) { cancelAnimationFrame(c.gl); c.gl = 0; c.classList.remove('drag'); } }
  // momentum: position(t) = target - A * exp(-t / TAU). It starts at the throw speed and eases out onto a row,
  // a function of time only, so it looks the same at any refresh rate (like iOS)
  var TAU = 300;
  function glide(c, v, toIndex) {
    stopGlide(c);
    var from = c.scrollTop, n = c.items.length;
    var t = toIndex == null ? Math.round((from + v * TAU) / IH) : toIndex;
    t = clamp(t, 0, n - 1) * IH;
    var A = t - from, t0 = performance.now(), tau = toIndex != null ? 110 : Math.abs(v) < .15 ? 170 : TAU;   // a key step or a let-go without a throw just settles
    if (toIndex == null && Math.abs(v) >= .15 && A * v > 0) tau = clamp(A / v, 80, TAU);   // a throw stopped by the list end keeps its speed and stops sooner
    if (RM || Math.abs(A) < .5) { c.scrollTop = t; c.classList.remove('drag'); return; }
    c.classList.add('drag');
    var t1 = 0, r1 = 0, TAIL = 90;   // the last 8 px ease out on a short 90 ms curve, so the row lands instead of crawling in
    (function go(now) {
      var r = t1 ? r1 * Math.exp(-Math.max(0, now - t1) / TAIL) : A * Math.exp(-Math.max(0, now - t0) / tau);
      if (!t1 && tau > TAIL && Math.abs(r) < 8) { t1 = now; r1 = r; }
      if (Math.abs(r) < .4) { c.scrollTop = t; c.classList.remove('drag'); c.gl = 0; return; }
      c.scrollTop = t - r;
      c.gl = requestAnimationFrame(go);
    })(t0);
  }
  function paint() { if (!raf) raf = requestAnimationFrame(draw); }
  function draw() {   // each row sits on a drum: its angle from the centre row, minus the flat layout offset
    raf = 0;
    cols.forEach(function (c) {
      var mid = c.scrollTop + c.clientHeight / 2;
      c.items.forEach(function (it, n) {
        var d = (PAD + n * IH + IH / 2 - mid) / IH;   // rows from the centre
        var th = clamp(d * STEP, -88, 88) * Math.PI / 180;
        var y = R * Math.sin(th) - d * IH, z = R * (Math.cos(th) - 1);
        it.style.transform = 'translateY(' + y.toFixed(2) + 'px) translateZ(' + z.toFixed(2) + 'px) rotateX(' + (-th * 180 / Math.PI).toFixed(2) + 'deg)';
        it.style.opacity = Math.abs(d) > 4.2 ? 0 : Math.max(.15, 1 - Math.abs(d) * .26).toFixed(3);
        it.style.color = Math.abs(d) < .5 ? '#fff' : '#a6a6ae';
      });
    });
    val.textContent = DATA.h[idx(cols[0])] + ':' + DATA.m[idx(cols[1])] + ' ' + DATA.p[idx(cols[2])];
  }
  function fit() {   // the centre row sits in the middle at any height
    var h = cols[0].clientHeight; if (!h) return;
    PAD = (h - IH) / 2;
    cols.forEach(function (c) { var at = c.at != null ? c.at : idx(c); c.style.padding = PAD + 'px 0'; c.scrollTop = at * IH; c.at = null; });
    draw();
  }
  cols.forEach(function (c) {
    var k = c.dataset.k;
    c.innerHTML = DATA[k].map(function (v) { return '<div class="whp-it"><span>' + v + '</span></div>'; }).join('');
    c.items = [].slice.call(c.children).map(function (d) { return d.firstChild; });   // the inner span turns, so the snap points stay put
    c.at = START[k];
    x.scrollArea(c);   // the page keeps the wheel until the tile is engaged
    x.on(c, 'scroll', paint, { passive: true });
    x.on(c, 'wheel', function () { if (x.engaged()) { user(); stopGlide(c); } }, { passive: true });
    x.on(c, 'touchstart', function () { if (x.engaged()) { user(); stopGlide(c); } }, { passive: true });
    x.on(c, 'keydown', function (e) {
      var d = e.key === 'ArrowDown' ? 1 : e.key === 'ArrowUp' ? -1 : 0;
      if (!d) return;
      e.preventDefault(); e.stopPropagation(); user(); stopGlide(c);
      glide(c, 0, idx(c) + d);
    });
    // mouse drag: snapping is off while dragging and gliding; the column then coasts with the throw speed
    x.on(c, 'pointerdown', function (e) {
      if (e.pointerType !== 'mouse' || e.button !== 0) return;
      user(); stopGlide(c);
      var y0 = e.clientY, s0 = c.scrollTop, smp = [{ t: performance.now(), y: e.clientY }];
      c.classList.add('drag');
      try { c.setPointerCapture(e.pointerId); } catch (err) {}
      function mv(ev) {
        var now = performance.now();
        smp.push({ t: now, y: ev.clientY }); while (smp.length > 2 && now - smp[0].t > 100) smp.shift();   // the last 100 ms
        c.scrollTop = s0 + (y0 - ev.clientY);
      }
      function up(ev) {
        c.removeEventListener('pointermove', mv); c.removeEventListener('pointerup', up); c.removeEventListener('pointercancel', up);
        var a = smp[0], z = smp[smp.length - 1], dt = z.t - a.t, v = 0;   // px per ms
        if (ev.type === 'pointerup' && dt > 12 && performance.now() - z.t < 60) v = (a.y - z.y) / dt;
        glide(c, v, null);
      }
      c.addEventListener('pointermove', mv); c.addEventListener('pointerup', up); c.addEventListener('pointercancel', up);
    });
  });
  function spin() {   // the demo: now and then one column is flicked to a new value
    auto = 0;
    if (!vis || touched) return;
    var c = cols[Math.random() < .45 ? 0 : Math.random() < .75 ? 1 : 2], n = c.items.length, cur = idx(c), t;
    do { t = Math.floor(Math.random() * n); } while (n > 2 && Math.abs(t - cur) < 2);
    if (n === 2) t = 1 - cur;
    glide(c, 0, t);
    auto = setTimeout(spin, 1700);
  }
  x.offs.push(function () { clearTimeout(auto); cancelAnimationFrame(raf); cols.forEach(stopGlide); });
  if ('ResizeObserver' in window) { var ro = new ResizeObserver(fit); ro.observe(cols[0]); x.offs.push(function () { ro.disconnect(); }); }
  fit();
  if (RM) return;   // reduced motion: no demo spin, the picker still works by hand
  n28Vis(st, x, function (v) {
    vis = v;
    if (v && !auto && !touched) auto = setTimeout(spin, 900);
    if (!v && auto) { clearTimeout(auto); auto = 0; }
  });
};
CODE['wheel-picker'] = [
  '<div class="col"><div class="it"><span>1</span></div><!-- one row per value --></div>',
  '',
  '.col { height: 180px; overflow-y: scroll; scroll-snap-type: y mandatory; perspective: 420px;',
  '  padding: 73px 0; scrollbar-width: none; } /* (180 - 34) / 2: the first row can reach the middle */',
  '.it { height: 34px; scroll-snap-align: center; }',
  '/* fade the top and bottom like the curve of a drum */',
  '.wheel { mask: linear-gradient(transparent, #000 26%, #000 74%, transparent); }',
  '',
  'const IH = 34, STEP = 21, R = IH / (STEP * Math.PI / 180); // drum radius: one row = 21 degrees',
  'col.addEventListener("scroll", () => requestAnimationFrame(draw), { passive: true });',
  'function draw() {',
  '  const mid = col.scrollTop + col.clientHeight / 2;',
  '  col.querySelectorAll(".it span").forEach((s, n) => {',
  '    const d = (73 + n * IH + IH / 2 - mid) / IH; // rows from the centre',
  '    const th = Math.max(-88, Math.min(88, d * STEP)) * Math.PI / 180;',
  '    // put the row on the drum, then take away its flat position',
  '    const y = R * Math.sin(th) - d * IH, z = R * (Math.cos(th) - 1);',
  '    s.style.transform = `translateY(${y}px) translateZ(${z}px) rotateX(${-th}rad)`;',
  '    s.style.opacity = Math.max(.15, 1 - Math.abs(d) * .26);',
  '  });',
  '}',
  '// a mouse throw: coast with exp(-t / 300 ms) from the release speed to the row it would reach,',
  '// then ease the last 8 px on a short 90 ms curve so the row lands instead of crawling in',
  'function glide(v) {',
  '  const from = col.scrollTop, to = Math.round((from + v * 300) / IH) * IH, A = to - from, t0 = performance.now();',
  '  let t1 = 0, r1 = 0;',
  '  (function go(now) {',
  '    const r = t1 ? r1 * Math.exp(-(now - t1) / 90) : A * Math.exp(-(now - t0) / 300);',
  '    if (!t1 && Math.abs(r) < 8) { t1 = now; r1 = r; }',
  '    col.scrollTop = to - r;',
  '    if (Math.abs(r) > .4) requestAnimationFrame(go);',
  '  })(t0);',
  '}'
].join('\n');

demos['rubber-band-overscroll'] = function (st, x) {
  var PEOPLE = [['Ada', '#ff7a3d'], ['Linus', '#3de0ff'], ['Grace', '#c8ff2e'], ['Alan', '#ff4fa3'], ['Margaret', '#9a7bff'], ['Dennis', '#ffd23a'], ['Barbara', '#4dffb0'], ['Ken', '#ff9ecf'], ['Radia', '#3de0ff'], ['Bjarne', '#ffd23a'], ['Hedy', '#ff7a3d'], ['Tim', '#c8ff2e'], ['Edsger', '#9a7bff'], ['Frances', '#ff4fa3'], ['Guido', '#4dffb0'], ['Joan', '#3de0ff']];
  st.innerHTML = '<div class="rbo"><div class="rbo-ph"><div class="rbo-bar"><b>Inbox</b><span class="rbo-meter" aria-hidden="true"><i></i></span></div>' +
    '<div class="rbo-vp"><div class="rbo-list">' + PEOPLE.map(function (p, i) {
      return '<div class="rbo-row"><span class="rbo-av" style="background:' + p[1] + '">' + p[0][0] + '</span><span class="rbo-tx"><b>' + p[0] + '</b><span style="width:' + (50 + (i * 37) % 45) + '%"></span></span><span class="rbo-tm">' + (9 + i) % 24 + ':0' + (i % 6) + '</span></div>';
    }).join('') + '</div><span class="rbo-fin" aria-hidden="true"></span></div></div></div>';
  var vp = $('.rbo-vp', st), list = $('.rbo-list', st), finger = $('.rbo-fin', st), meter = $('.rbo-meter i', st);
  x.dragArea(vp);   // touch-action:none: a finger drags the list only after a tap, before that a swipe scrolls the page
  var C = .55;   // Apple's rubber-band constant
  var s = 0, v = 0, drag = null, raf = 0, last = 0, vis = true, idleUntil = 0, H = 1, max = 0;   // s: the shown offset, may sit outside 0..max
  function measure() { H = vp.clientHeight || 1; max = Math.max(0, list.offsetHeight - H); }
  function band(d) { return (1 - 1 / (d * C / H + 1)) * H; }   // overscroll d shown as a damped distance
  function unband(y) { y = Math.min(y, H * .98); return (H / C) * (y / (H - y)); }
  function rawFromShown(y) { return y < 0 ? -unband(-y) : y > max ? max + unband(y - max) : y; }
  function shownFromRaw(r) { return r < 0 ? -band(-r) : r > max ? max + band(r - max) : r; }
  function render(y) {
    if (y == null) y = s;
    list.style.transform = 'translate3d(0,' + (-y).toFixed(2) + 'px,0)';
    var over = y < 0 ? -y : y > max ? y - max : 0;
    meter.style.width = Math.min(100, over / (H * .45) * 100) + '%';
  }
  // after release, in fixed 120 Hz steps so it feels the same at 60 and 144 Hz:
  // iOS-style friction inside the bounds (speed x 0.998 per ms), a damped spring outside them
  var DT = 1 / 120, acc = 0;
  function phys(dt) {
    if (s < 0 || s > max) {
      var b = s < 0 ? 0 : max, k = 170, c = 2 * Math.sqrt(k) * .95;
      v += (-k * (s - b) - c * v) * dt; s += v * dt;
      if (Math.abs(s - b) < .3 && Math.abs(v) < 8) { s = b; v = 0; }
    } else {
      v *= Math.pow(.998, dt * 1000); s += v * dt;
      if (Math.abs(v) < 6) v = 0;
    }
  }
  function frame(t) {
    raf = 0;
    if (!vis) return;
    var d = last ? Math.min(.05, (t - last) / 1000) : DT; last = t;
    if (!drag) {
      acc += d;
      var s0 = s;
      while (acc >= DT) { s0 = s; phys(DT); acc -= DT; }
      render(s0 + (s - s0) * (acc / DT));   // drawn between the last two steps: smooth at any refresh rate
      if (v === 0 && s >= 0 && s <= max) { last = 0; acc = 0; return; }
    }
    raf = requestAnimationFrame(frame);
  }
  function kick() { if (!raf && vis) { last = 0; raf = requestAnimationFrame(frame); } }
  // one drag, shared by the pointer and the demo finger. The release speed is the speed of what you see, from the
  // last 100 ms: past the edge the list moves slower than the finger, so a flick while stretched carries less, as on iOS
  function down(y) { measure(); drag = { y0: y, r0: rawFromShown(s), smp: [{ t: performance.now(), s: s }] }; v = 0; acc = 0; }
  function move(y) {
    if (!drag) return;
    var now = performance.now(), m = drag.smp;
    s = shownFromRaw(drag.r0 + (drag.y0 - y));
    m.push({ t: now, s: s }); while (m.length > 2 && now - m[0].t > 100) m.shift();
    render();
  }
  function up(cancel) {
    if (!drag) return;
    var m = drag.smp, a = m[0], z = m[m.length - 1], dt = (z.t - a.t) / 1000;
    v = cancel || performance.now() - z.t > 80 || dt < .012 ? 0 : (z.s - a.s) / dt;   // held still, or the page took the swipe: no fling
    drag = null;
    if (RM) { v = 0; s = clamp(s, 0, max); render(); return; }   // reduced motion: no glide and no bounce, it just lets go
    kick();
  }
  x.on(vp, 'pointerdown', function (e) {
    if (e.button > 0) return;
    stopAuto(); idleUntil = Date.now() + 5000;
    try { vp.setPointerCapture(e.pointerId); } catch (err) {}
    vp.classList.add('grab');
    down(e.clientY);
  });
  x.on(vp, 'pointermove', function (e) { if (drag && !drag.auto) move(e.clientY); });
  function release(e) { if (drag && !drag.auto) { vp.classList.remove('grab'); idleUntil = Date.now() + 5000; up(e.type === 'pointercancel'); } }
  x.on(vp, 'pointerup', release); x.on(vp, 'pointercancel', release);
  // the demo: a ghost finger pulls past the top, flings to the end, stretches the bottom, flings back, and again
  var auto = null, autoT = 0;
  function ease(p) { return p < .5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2; }
  function gesture(from, to, ms, lin, done) {
    var base = vp.getBoundingClientRect().top, t0 = performance.now();
    finger.style.top = from + 'px'; finger.classList.add('on');
    down(base + from); drag.auto = true;
    (function go() {
      if (!auto) return;
      var p = Math.min(1, (performance.now() - t0) / ms), y = from + (to - from) * (lin ? p : ease(p));
      finger.style.top = y + 'px';
      move(base + y);
      if (p < 1) auto.raf = requestAnimationFrame(go);
      else { finger.classList.remove('on'); up(); auto.t = setTimeout(done, 0); }
    })();
  }
  function wait(ms, fn) { return function () { if (auto) auto.t = setTimeout(fn, ms); }; }
  function runAuto() {
    autoT = 0;
    if (!vis || RM) return;
    var left = idleUntil - Date.now();
    if (left > 0 || drag) { autoT = setTimeout(runAuto, Math.max(300, left)); return; }
    measure();
    auto = {};
    var h = H, i = 0, steps = [
      function (n) { gesture(h * .2, h * .95, 1100, false, n); },   // pull down past the top
      function (n) { gesture(h * .92, h * .15, 90, true, n); },     // a fast flick to the end: it overshoots and bounces
      function (n) { gesture(h * .85, h * .1, 1100, false, n); },   // stretch past the bottom
      function (n) { gesture(h * .08, h * .85, 90, true, n); }      // flick back to the top
    ];
    (function next() {
      if (!auto) return;
      if (i >= steps.length) { auto = null; autoT = setTimeout(runAuto, 1400); return; }
      steps[i++](wait(1500, next));
    })();
  }
  function stopAuto() {
    if (auto) { cancelAnimationFrame(auto.raf); clearTimeout(auto.t); auto = null; }
    if (drag && drag.auto) { drag = null; kick(); }
    finger.classList.remove('on');
    clearTimeout(autoT); autoT = 0;
  }
  x.offs.push(function () { stopAuto(); cancelAnimationFrame(raf); raf = 0; });
  if ('ResizeObserver' in window) { var ro = new ResizeObserver(function () { measure(); render(); }); ro.observe(vp); x.offs.push(function () { ro.disconnect(); }); }
  measure(); render();
  n28Vis(st, x, function (on) {
    vis = on;
    if (on) { kick(); if (!autoT && !auto) autoT = setTimeout(runAuto, 700); }
    else { stopAuto(); if (raf) { cancelAnimationFrame(raf); raf = 0; } }
  });
};
CODE['rubber-band-overscroll'] = [
  '<div class="view"><div class="list"><!-- rows --></div></div>',
  '',
  '.view { position: relative; overflow: hidden; touch-action: none; }',
  '.list { position: absolute; left: 0; right: 0; top: 0; }',
  '',
  'const C = 0.55; // the rubber-band constant iOS uses',
  'const H = view.clientHeight, max = Math.max(0, list.offsetHeight - H);',
  '// past an edge, a pull of d px shows as less and less: never more than H',
  'const band = d => (1 - 1 / (d * C / H + 1)) * H;',
  'const unband = y => (H / C) * (Math.min(y, H * .98) / (H - Math.min(y, H * .98)));',
  'const shown = r => r < 0 ? -band(-r) : r > max ? max + band(r - max) : r;',
  'const raw = y => y < 0 ? -unband(-y) : y > max ? max + unband(y - max) : y;',
  'const RM = matchMedia("(prefers-reduced-motion: reduce)").matches;',
  '',
  'let s = 0, v = 0, drag = null, raf = 0, last = 0, acc = 0; // s: what you see, may sit past 0 or max',
  'view.addEventListener("pointerdown", e => {',
  '  cancelAnimationFrame(raf); v = 0;',
  '  drag = { y0: e.clientY, r0: raw(s), smp: [{ t: performance.now(), s }] };',
  '  view.setPointerCapture(e.pointerId);',
  '});',
  'view.addEventListener("pointermove", e => {',
  '  if (!drag) return;',
  '  const now = performance.now();',
  '  s = shown(drag.r0 + drag.y0 - e.clientY);',
  '  drag.smp.push({ t: now, s });',
  '  while (drag.smp.length > 2 && now - drag.smp[0].t > 100) drag.smp.shift(); // keep the last 100 ms',
  '  draw(s);',
  '});',
  'view.addEventListener("pointerup", () => {',
  '  const a = drag.smp[0], z = drag.smp.at(-1), dt = (z.t - a.t) / 1000;',
  '  // the speed of what you see: past an edge a flick carries less, as on iOS',
  '  v = performance.now() - z.t > 80 || dt < .012 ? 0 : (z.s - a.s) / dt;',
  '  drag = null;',
  '  if (RM) { v = 0; s = Math.min(max, Math.max(0, s)); draw(s); return; }',
  '  last = 0; acc = 0; raf = requestAnimationFrame(frame);',
  '});',
  '// fixed 120 Hz steps: iOS friction inside the list, a damped spring past either end',
  'const DT = 1 / 120;',
  'function frame(t) {',
  '  acc += last ? Math.min(.05, (t - last) / 1000) : DT; last = t;',
  '  while (acc >= DT) {',
  '    acc -= DT;',
  '    if (s < 0 || s > max) {',
  '      const b = s < 0 ? 0 : max, k = 170, c = 2 * Math.sqrt(k) * .95;',
  '      v += (-k * (s - b) - c * v) * DT; s += v * DT;',
  '      if (Math.abs(s - b) < .3 && Math.abs(v) < 8) { s = b; v = 0; }',
  '    } else {',
  '      v *= Math.pow(.998, DT * 1000); s += v * DT;',
  '      if (Math.abs(v) < 6) v = 0;',
  '    }',
  '  }',
  '  draw(s);',
  '  if (v || s < 0 || s > max) raf = requestAnimationFrame(frame);',
  '}',
  'function draw(y) { list.style.transform = `translateY(${-y}px)`; }'
].join('\n');

demos['swipeable-card-stack'] = function (st, x) {
  var CARDS = [
    ['Lofoten', 'Norway, 2 nights', '#1d3b6e', '#6fb3ff', '#ffd9a0', '#0e2440'],
    ['Kyoto', 'Japan, 5 nights', '#5a1d3a', '#ff7aa8', '#ffe3a0', '#2a0f22'],
    ['Lisbon', 'Portugal, 3 nights', '#6a3a12', '#ffb35c', '#fff1c4', '#3a1c08'],
    ['Reykjavik', 'Iceland, 4 nights', '#173d3a', '#4dffb0', '#e8fff5', '#0b2220'],
    ['Marrakech', 'Morocco, 3 nights', '#5c2410', '#ff7a3d', '#ffe0b0', '#2e1006']
  ];
  st.innerHTML = '<div class="scs"><div class="scs-deck" aria-label="Card stack. Drag the top card left or right, or use the buttons"></div>' +
    '<div class="scs-btns"><button type="button" class="scs-b nope" aria-label="Dismiss"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button>' +
    '<button type="button" class="scs-b like" aria-label="Like"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/></svg></button></div></div>';
  var root = $('.scs', st), deck = $('.scs-deck', st);
  var order = CARDS.map(function (c) {   // order[0] is the top card
    var e = el('<div class="scs-card"><div class="scs-art" style="background:linear-gradient(170deg,' + c[3] + ',' + c[2] + ' 70%)">' +
      '<span class="scs-sun" style="background:radial-gradient(circle,' + c[4] + ',' + c[3] + ' 70%,transparent 72%)"></span>' +
      '<span class="scs-hill" style="background:' + c[5] + '"></span></div>' +
      '<span class="scs-stamp yes">LIKE</span><span class="scs-stamp no">NOPE</span><div class="scs-cap"><b>' + c[0] + '</b><small>' + c[1] + '</small></div></div>');
    e.yes = $('.yes', e); e.no = $('.no', e);
    deck.appendChild(e); return e;
  });
  var busy = false, idleUntil = 0, autoT = 0, vis = true, dir = 1, tilt = 1;   // tilt -1: held in the bottom half, it turns the other way, like a card pivoting under the finger
  function layout(pull) {   // pull 0..1: how far the top card is on its way out, so the next one rises to meet it
    order.forEach(function (c, i) {
      c.style.zIndex = 10 - i;
      if (i === 0) return;
      var k = Math.min(Math.max(0, i - pull), 2);
      c.style.transform = 'translateY(calc(' + (k * 13) + 'px + ' + (k * 3) + '%)) scale(' + (1 - k * .06) + ')';   // the 3 % undoes the shrink at the bottom edge, so each card peeks out 13 px
      c.style.opacity = i > 2 ? 0 : 1;
      c.style.filter = 'brightness(' + (1 - k * .12) + ')';
    });
  }
  function pose(c, px, py) {
    c.style.transform = 'translate(' + px.toFixed(2) + 'px,' + py.toFixed(2) + 'px) rotate(' + (px * .08 * tilt).toFixed(2) + 'deg)';
    c.yes.style.opacity = clamp(px / 70, 0, 1);
    c.no.style.opacity = clamp(-px / 70, 0, 1);
  }
  function setTr(on) { var t = on ? (RM ? 'none' : 'filter .35s, opacity .3s') : 'none'; order.forEach(function (c) { c.style.transition = t; }); }
  // physics in fixed 120 Hz steps, so a throw looks the same at 60 and 144 Hz.
  // 'spring': a slightly bouncy spring pulls the card home, starting from the release speed;
  // 'fly': the card keeps the throw speed (with a floor) until it is off the tile, then goes to the back
  var DT = 1 / 120, K = 260, ZETA = .62, ph = null, praf = 0, plast = 0, pacc = 0;
  function sim(t) {
    praf = 0;
    var d = plast ? Math.min(.05, (t - plast) / 1000) : DT; plast = t; pacc += d;
    while (ph && pacc >= DT) { ph.ox = ph.x; ph.oy = ph.y; integrate(ph, DT); pacc -= DT; }
    if (ph) {   // drawn between the last two steps
      var a = pacc / DT, px = ph.ox + (ph.x - ph.ox) * a, py = ph.oy + (ph.y - ph.oy) * a;
      pose(ph.c, px, py); layout(Math.min(1, Math.abs(px) / 120)); praf = requestAnimationFrame(sim);
    }
  }
  function integrate(p, dt) {
    if (p.mode === 'spring') {
      var c = 2 * Math.sqrt(K) * ZETA;
      p.vx += (-K * p.x - c * p.vx) * dt; p.vy += (-K * p.y - c * p.vy) * dt;
      p.x += p.vx * dt; p.y += p.vy * dt;
      if (Math.abs(p.x) < .25 && Math.abs(p.y) < .25 && Math.abs(p.vx) < 4 && Math.abs(p.vy) < 4) { ph = null; pose(p.c, 0, 0); layout(0); busy = false; }
    } else {
      if (p.vx * p.side < p.vt) p.vx = p.side * Math.min(p.vt, p.vx * p.side + 7000 * dt);   // a slow card picks up speed like a toss
      p.x += p.vx * dt; p.y += p.vy * dt;
      if (Math.abs(p.x) > root.clientWidth / 2 + 240) { ph = null; recycle(p.c); }
    }
  }
  function startSim(p) { p.ox = p.x; p.oy = p.y; ph = p; busy = true; if (!praf) { plast = 0; pacc = 0; praf = requestAnimationFrame(sim); } }
  function recycle(c) {   // the card goes to the back of the deck, so the stack never runs out
    order.push(order.shift());
    c.style.transition = 'none'; c.style.opacity = 0;
    tilt = 1; pose(c, 0, 0); c.yes.style.opacity = c.no.style.opacity = 0;
    layout(0);
    void c.offsetWidth;
    setTr(true);
    busy = false;
  }
  var rmT = 0;
  function fly(c, side, px, py, vx, vy) {
    if (RM) { busy = true; c.style.transition = 'opacity .2s'; c.style.opacity = 0; rmT = setTimeout(function () { recycle(c); }, 220); return; }
    vx = vx * side > 0 ? vx : 0;   // keep the throw speed; a gentle push speeds up to a confident toss
    startSim({ c: c, mode: 'fly', side: side, vt: Math.max(1100, Math.abs(vx)), x: px || 0, y: py || 0, vx: vx, vy: clamp(vy || 0, -700, 700) });
  }
  function home(c, px, py, vx, vy) {
    if (RM) { pose(c, 0, 0); layout(0); return; }
    startSim({ c: c, mode: 'spring', x: px, y: py, vx: vx, vy: vy });
  }
  // drag: the speed comes from the last 100 ms of pointer samples, and is zero if the pointer stopped
  var drag = null;
  x.on(deck, 'pointerdown', function (e) {
    var c = order[0];
    if (e.button > 0 || !c.contains(e.target)) return;
    if (ph && ph.mode === 'fly') return;
    stopAuto();
    var px = ph ? ph.x : 0, py = ph ? ph.y : 0; ph = null; busy = false;   // catch a card that is still springing home
    var r = c.getBoundingClientRect();
    if (!px && !py) tilt = e.clientY < r.top + r.height / 2 ? 1 : -1;
    try { c.setPointerCapture(e.pointerId); } catch (err) {}
    c.classList.add('grab'); setTr(false);
    drag = { c: c, x0: e.clientX - px, y0: e.clientY - py, x: px, y: py, s: [{ t: performance.now(), x: e.clientX, y: e.clientY }] };
  });
  x.on(deck, 'pointermove', function (e) {
    if (!drag) return;
    var now = performance.now(), s = drag.s;
    s.push({ t: now, x: e.clientX, y: e.clientY });
    while (s.length > 2 && now - s[0].t > 100) s.shift();
    drag.x = e.clientX - drag.x0; drag.y = e.clientY - drag.y0;
    pose(drag.c, drag.x, drag.y);
    layout(Math.min(1, Math.abs(drag.x) / 120));
  });
  function velocity(d) {
    var s = d.s, a = s[0], b = s[s.length - 1], dt = (b.t - a.t) / 1000;
    if (performance.now() - b.t > 60 || dt < .012) return { x: 0, y: 0 };
    return { x: (b.x - a.x) / dt, y: (b.y - a.y) / dt };
  }
  function end(e) {
    if (!drag) return;
    var d = drag; drag = null;
    d.c.classList.remove('grab');
    idleUntil = Date.now() + 6000; schedule();
    if (e.type === 'pointercancel') { home(d.c, d.x, d.y, 0, 0); return; }   // the page took the swipe: back home, no throw
    var v = velocity(d), proj = d.x + v.x * .16;   // where the throw would carry it
    if (Math.abs(proj) > 110) fly(d.c, proj > 0 ? 1 : -1, d.x, d.y, v.x, v.y);
    else home(d.c, d.x, d.y, v.x, v.y);   // not far enough: spring back from the release speed
  }
  x.on(deck, 'pointerup', end); x.on(deck, 'pointercancel', end);
  function btn(side) { if (!busy && !drag) { stopAuto(); idleUntil = Date.now() + 6000; schedule(); tilt = 1; fly(order[0], side, 0, 0, 0, -60); } }
  x.on($('.like', st), 'click', function () { btn(1); });
  x.on($('.nope', st), 'click', function () { btn(-1); });
  // the demo: the top card leans out, then is thrown away, alternating sides
  var anim = 0;
  function demo() {
    autoT = 0;
    if (!vis || RM) return;
    var left = idleUntil - Date.now();
    if (left > 0 || drag || busy) { autoT = setTimeout(demo, Math.max(400, left)); return; }
    var c = order[0], t0 = performance.now(), side = dir; dir = -dir;
    setTr(false); tilt = 1;
    (function go() {
      anim = 0;
      if (!vis || drag) { pose(c, 0, 0); layout(0); return; }
      var p = Math.min(1, (performance.now() - t0) / 600), q = p * p, px = side * 80 * q;   // the lean speeds up, then hands its speed to the throw
      pose(c, px, -4 * q); layout(q * .8);
      if (p < 1) anim = requestAnimationFrame(go);
      else { fly(c, side, px, -4 * q, side * 267, -60); autoT = setTimeout(demo, 1900); }
    })();
  }
  function stopAuto() { if (anim) { cancelAnimationFrame(anim); anim = 0; if (!busy) { pose(order[0], 0, 0); layout(0); } } clearTimeout(autoT); autoT = 0; }
  function schedule() { if (!autoT && !RM && vis) autoT = setTimeout(demo, Math.max(1200, idleUntil - Date.now())); }
  x.offs.push(function () { stopAuto(); cancelAnimationFrame(praf); clearTimeout(rmT); });
  layout(0);
  n28Vis(st, x, function (v) { vis = v; if (v) schedule(); else stopAuto(); });
};
CODE['swipeable-card-stack'] = [
  '.card { touch-action: pan-y; } /* a sideways drag is the card, an up-down swipe still scrolls the page */',
  '',
  'let card = deck.lastElementChild, drag = null; // the top card is the last child',
  'deck.addEventListener("pointerdown", e => {',
  '  if (!card.contains(e.target)) return;',
  '  drag = { x0: e.clientX, y0: e.clientY, x: 0, y: 0, smp: [] };',
  '  card.setPointerCapture(e.pointerId);',
  '});',
  'deck.addEventListener("pointermove", e => {',
  '  if (!drag) return;',
  '  const now = performance.now();',
  '  drag.x = e.clientX - drag.x0; drag.y = e.clientY - drag.y0;',
  '  drag.smp.push({ t: now, x: e.clientX, y: e.clientY });',
  '  while (drag.smp.length > 2 && now - drag.smp[0].t > 100) drag.smp.shift(); // keep the last 100 ms',
  '  pose(drag.x, drag.y);',
  '});',
  'deck.addEventListener("pointerup", () => {',
  '  if (!drag) return;',
  '  const a = drag.smp[0], z = drag.smp.at(-1), dt = z ? (z.t - a.t) / 1000 : 0;',
  '  const moving = z && performance.now() - z.t < 60 && dt > .012; // no throw if the pointer had stopped',
  '  const p = { x: drag.x, y: drag.y, vx: moving ? (z.x - a.x) / dt : 0, vy: moving ? (z.y - a.y) / dt : 0 };',
  '  const proj = p.x + p.vx * .16; // where the throw would carry it',
  '  p.fly = Math.abs(proj) > 110 ? Math.sign(proj) : 0; // far enough: off it goes, if not it springs home',
  '  drag = null; last = 0; acc = 0;',
  '  requestAnimationFrame(t => frame(t, p));',
  '});',
  'function pose(x, y) {',
  '  card.style.transform = `translate(${x}px, ${y}px) rotate(${x * .08}deg)`;',
  '  card.querySelector(".like").style.opacity = Math.min(1, Math.max(0, x / 70));',
  '}',
  '// fixed 120 Hz steps: a damped spring home from the release speed, or a throw that keeps its speed',
  'const DT = 1 / 120, K = 260, C = 2 * Math.sqrt(K) * .62;',
  'let last = 0, acc = 0;',
  'function frame(t, p) {',
  '  acc += last ? Math.min(.05, (t - last) / 1000) : DT; last = t;',
  '  while (acc >= DT) {',
  '    acc -= DT;',
  '    if (p.fly) { if (p.vx * p.fly < 1100) p.vx = p.fly * Math.min(1100, p.vx * p.fly + 7000 * DT); } // a soft push speeds up to a toss',
  '    else { p.vx += (-K * p.x - C * p.vx) * DT; p.vy += (-K * p.y - C * p.vy) * DT; }',
  '    p.x += p.vx * DT; p.y += p.vy * DT;',
  '  }',
  '  pose(p.x, p.y);',
  '  if (p.fly && Math.abs(p.x) > innerWidth) { pose(0, 0); deck.prepend(card); card = deck.lastElementChild; return; } // to the back',
  '  if (!p.fly && Math.hypot(p.x, p.y) < .25 && Math.hypot(p.vx, p.vy) < 4) { pose(0, 0); return; }',
  '  requestAnimationFrame(t2 => frame(t2, p));',
  '}'
].join('\n');
/* ===== new 28: retro grid, cloud shader, procedural flame, verlet rope, boids flocking, falling sand, reaction-diffusion ===== */
demos['retro-grid'] = function (st, x) {
  st.innerHTML = '<div class="rgd" role="img" aria-label="A neon grid floor runs toward a striped sunset sun. Move the pointer to steer.">' +
    '<div class="rgd-sky" aria-hidden="true"><span class="rgd-stars"></span><span class="rgd-sun"></span><span class="rgd-hills"></span></div>' +
    '<div class="rgd-floor" aria-hidden="true"><div class="rgd-plane"><div class="rgd-lines"></div></div></div>' +
    '<div class="rgd-glow" aria-hidden="true"></div><div class="rgd-title" aria-hidden="true">NIGHT DRIVE</div></div>';
  var root = $('.rgd', st), cur = 50, target = 50;
  // steering: the vanishing point eases toward the pointer, and the sun drifts the other way
  x.on(root, 'pointermove', function (e) { var r = root.getBoundingClientRect(); target = 50 + ((e.clientX - r.left) / r.width - .5) * 70; });
  x.on(root, 'pointerleave', function () { target = 50; });
  x.loop(function () {
    if (Math.abs(target - cur) < .05) return;
    cur += (target - cur) * (RM ? 1 : .08);
    root.style.setProperty('--px', cur.toFixed(2) + '%');
    root.style.setProperty('--sx', (50 - (cur - 50) * .35).toFixed(2) + '%');
  });
  n28Pause(st, x, root);
};
CODE['retro-grid'] = [
  '<div class="retro">',
  '  <div class="sky"><span class="sun"></span></div>',
  '  <div class="floor"><div class="plane"><div class="lines"></div></div></div>',
  '</div>',
  '',
  '.retro { position: relative; height: 320px; overflow: hidden; background: #0f0f12; --hz: 52%; }',
  '.sky { position: absolute; inset: 0 0 auto; height: var(--hz); overflow: hidden;',
  '  background: linear-gradient(#0f0f12, #1a0f2e 45%, #4a1450 80%, #ff3d8b); }',
  '/* a striped sun: a gradient disc with a stepped mask cutting the gaps */',
  '.sun { position: absolute; left: 50%; bottom: -34px; width: 116px; aspect-ratio: 1; translate: -50% 0; border-radius: 50%;',
  '  background: linear-gradient(#ffe66d, #ff9a3d 45%, #ff2d8b 85%);',
  '  mask: linear-gradient(#000 48%, transparent 48% 53%, #000 53% 60%, transparent 60% 66%, #000 66% 72%, transparent 72% 79%, #000 79%); }',
  '/* the floor: a big grid plane laid back with rotateX, seen through a low perspective */',
  '.floor { position: absolute; inset: var(--hz) 0 0; perspective: 200px; overflow: hidden; }',
  '.plane { position: absolute; left: -150%; right: -150%; top: 0; height: 300%;',
  '  transform-origin: 50% 0; transform: rotateX(78deg); overflow: hidden;',
  '  mask: linear-gradient(transparent, #000 22%); }   /* fades into the horizon */',
  '.lines { position: absolute; inset: -26px 0 0;',
  '  background-image: linear-gradient(to right, #ff3dc8 1.2px, transparent 1.2px),',
  '    linear-gradient(to bottom, #3de0ff 1.2px, transparent 1.2px);',
  '  background-size: 26px 26px; animation: run .55s linear infinite; }',
  '/* moving by exactly one cell and jumping back makes an endless loop */',
  '@keyframes run { to { transform: translateY(26px); } }',
  '@media (prefers-reduced-motion: reduce) { .lines { animation: none; } }',
  '',
  '// optional steering: move the vanishing point with the pointer',
  'retro.addEventListener("pointermove", e => {',
  '  const r = retro.getBoundingClientRect();',
  '  floor.style.perspectiveOrigin = 50 + ((e.clientX - r.left) / r.width - 0.5) * 70 + "% 0";',
  '});'
].join('\n');

/* ---------- surface: cloud shader (WebGL2 through adv1Gl) ---------- */
var CLD_FS = [
  '#version 300 es',
  'precision highp float;',
  'uniform vec2 uR; uniform float uT, uStar; uniform vec3 uTop, uBot, uLit, uSh, uSun;',
  'out vec4 o;',
  'float h(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }',
  'float n(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f);',
  '  return mix(mix(h(i), h(i + vec2(1., 0.)), f.x), mix(h(i + vec2(0., 1.)), h(i + 1.), f.x), f.y); }',
  'float fbm(vec2 p) { float v = 0., a = .5; mat2 m = mat2(1.6, 1.2, -1.2, 1.6);',
  '  for (int i = 0; i < 5; i++) { v += a * n(p); p = m * p; a *= .5; } return v; }',
  'float dens(vec2 p, float t) { vec2 w = vec2(fbm(p * .7 + vec2(t * .05, 0.)), fbm(p * .7 + 4.3)); return fbm(p + w * .9 + vec2(-t * .12, t * .015)); }',
  'void main() {',
  '  vec2 uv = gl_FragCoord.xy / uR;',
  '  vec2 p = gl_FragCoord.xy / uR.y;',
  '  vec3 sky = mix(uBot, uTop, pow(uv.y, .8));',
  '  vec2 sp = vec2(.78 * uR.x / uR.y, .62);',
  '  float sd = length(p - sp);',
  '  sky += uSun * (exp(-sd * 9.) * .7 + exp(-sd * 2.5) * .25);',
  '  vec2 sg = floor(uv * vec2(uR.x / uR.y, 1.) * 260.);',
  '  float st = step(.997, h(sg)) * (.5 + .5 * sin(uT * 2. + h(sg + 3.) * 40.));',
  '  sky += uStar * st * smoothstep(.2, .8, uv.y);',
  '  vec3 col = sky;',
  '  for (int L = 0; L < 2; L++) {',
  '    float fl = float(L);',
  '    float sc = 2.2 - fl * .8;',
  '    vec2 q = p * sc * vec2(1., 1.6) + vec2(fl * 7.3, 0.);',
  '    float t = uT * (.6 + fl * .7);',
  '    float d = dens(q, t);',
  '    float d2 = dens(q + normalize(sp - p) * .12, t);',
  '    float cov = mix(.5, .44, fl) + .08 * (1. - uv.y);',
  '    float a = smoothstep(cov, cov + .22, d);',
  '    float lit = clamp(.55 + (d - d2) * 5., 0., 1.);',
  '    vec3 cc = mix(uSh, uLit, lit);',
  '    cc += uSun * pow(clamp(1. - a, 0., 1.), 3.) * a * exp(-sd * 2.) * 1.2;',
  '    col = mix(col, cc, a * (.82 + fl * .18));',
  '  }',
  '  col *= 1. - .25 * pow(length(uv - .5) * 1.3, 2.);',
  '  o = vec4(pow(col, vec3(.95)), 1.);',
  '}'
].join('\n');
var CLD_PAL = [
  { top: [.16, .4, .82], bot: [.62, .8, .97], lit: [1, 1, 1], sh: [.6, .67, .8], sun: [1, .95, .8], star: 0 },
  { top: [.16, .12, .36], bot: [1, .55, .4], lit: [1, .82, .68], sh: [.4, .24, .42], sun: [1, .6, .3], star: .15 },
  { top: [.015, .02, .06], bot: [.07, .09, .2], lit: [.5, .56, .74], sh: [.07, .08, .15], sun: [.35, .4, .6], star: 1 }
];
demos['cloud-shader'] = function (st, x) {
  st.innerHTML = '<div class="cld"><p class="cld-fb">WebGL2 is off here, so the clouds cannot be drawn.</p>' +
    '<div class="cld-bar" role="group" aria-label="Sky controls">' +
    '<button type="button" class="cld-p" data-p="0" aria-pressed="false">Day</button>' +
    '<button type="button" class="cld-p" data-p="1" aria-pressed="true">Dusk</button>' +
    '<button type="button" class="cld-p" data-p="2" aria-pressed="false">Night</button>' +
    '<button type="button" class="cld-s" aria-label="Change wind speed">Wind <b>1x</b></button></div></div>';
  var host = $('.cld', st), pb = [].slice.call(st.querySelectorAll('.cld-p')), sb = $('.cld-s', st);
  var cur = JSON.parse(JSON.stringify(CLD_PAL[1])), tgt = CLD_PAL[1], T = 12, speeds = [1, 2.5, .4], si = 0, q = 1, moved = true;
  pb.forEach(function (b) {
    x.on(b, 'click', function () {
      tgt = CLD_PAL[+b.getAttribute('data-p')]; moved = true;
      pb.forEach(function (o) { o.setAttribute('aria-pressed', o === b ? 'true' : 'false'); });
    });
  });
  x.on(sb, 'click', function () { si = (si + 1) % speeds.length; $('b', sb).textContent = speeds[si] + 'x'; });
  function lerpPal(k) {
    var d = 0;
    ['top', 'bot', 'lit', 'sh', 'sun'].forEach(function (key) { for (var i = 0; i < 3; i++) { var v = (tgt[key][i] - cur[key][i]) * k; cur[key][i] += v; d += Math.abs(v); } });
    var s = (tgt.star - cur.star) * k; cur.star += s;
    return d + Math.abs(s) > 1e-4;
  }
  adv1Gl(x, host, {
    cls: 'cld',
    size: function (w, h) { return adv1Size(w, h, q); },
    slow: function (r) { if (q <= .3) return false; q = adv1Step(q, r); return true; },
    build: function (gl) { return { p: adv1Prog(gl, CLD_FS) }; },
    setup: function (gl, P) {
      var p = P.p, cv = gl.canvas;
      return { draw: function () {
        gl.viewport(0, 0, cv.width, cv.height); gl.useProgram(p);
        gl.uniform2f(p.U.uR, cv.width, cv.height); gl.uniform1f(p.U.uT, T); gl.uniform1f(p.U.uStar, cur.star);
        gl.uniform3fv(p.U.uTop, cur.top); gl.uniform3fv(p.U.uBot, cur.bot); gl.uniform3fv(p.U.uLit, cur.lit); gl.uniform3fv(p.U.uSh, cur.sh); gl.uniform3fv(p.U.uSun, cur.sun);
        gl.drawArrays(gl.TRIANGLES, 0, 3);
      } };
    },
    tick: function (dt) {
      var ch = moved; moved = false;
      if (RM) return lerpPal(1) || ch;   // reduced motion: a still sky that jumps to the chosen colours
      T += dt * speeds[si]; lerpPal(1 - Math.exp(-dt * 3));
      return true;
    }
  });
};
CODE['cloud-shader'] = [
  '// WebGL2 fragment shader on one full-screen triangle. No textures: the clouds are fractal noise (fBm).',
  'float fbm(vec2 p) {                                   // 5 octaves, each turned and twice as fine',
  '  float v = 0., a = .5; mat2 m = mat2(1.6, 1.2, -1.2, 1.6);',
  '  for (int i = 0; i < 5; i++) { v += a * noise(p); p = m * p; a *= .5; }',
  '  return v;',
  '}',
  'float density(vec2 p, float t) {                       // domain warp: noise bends the noise, so it billows',
  '  vec2 w = vec2(fbm(p * .7 + vec2(t * .05, 0.)), fbm(p * .7 + 4.3));',
  '  return fbm(p + w * .9 + vec2(-t * .12, t * .015));    // and the whole field drifts with the wind',
  '}',
  'void main() {',
  '  vec2 uv = gl_FragCoord.xy / uR, p = gl_FragCoord.xy / uR.y;',
  '  vec3 col = mix(uBottom, uTop, pow(uv.y, .8));         // sky gradient',
  '  for (int L = 0; L < 2; L++) {                         // a far and a near layer, the near one faster',
  '    float fl = float(L), t = uTime * (.6 + fl * .7);',
  '    vec2 q = p * (2.2 - fl * .8) * vec2(1., 1.6) + fl * 7.3;',
  '    float d = density(q, t);',
  '    float d2 = density(q + normalize(uSunPos - p) * .12, t);  // one step toward the sun',
  '    float a = smoothstep(.5, .72, d);                     // coverage: where the clouds are',
  '    float lit = clamp(.55 + (d - d2) * 5., 0., 1.);       // thinner toward the sun = lit side',
  '    col = mix(col, mix(uShadow, uLit, lit), a);',
  '  }',
  '  o = vec4(col, 1.);',
  '}',
  '',
  '// JS: advance uTime by dt * wind each frame; ease the colour uniforms toward a preset for day, dusk or night'
].join('\n');

/* ---------- surface: procedural flame (WebGL2 through adv1Gl) ---------- */
var PFL_FS = [
  '#version 300 es',
  'precision highp float;',
  'uniform vec2 uR; uniform float uT, uHeat, uMx;',
  'out vec4 o;',
  'float h(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }',
  'float n(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f);',
  '  return mix(mix(h(i), h(i + vec2(1., 0.)), f.x), mix(h(i + vec2(0., 1.)), h(i + 1.), f.x), f.y); }',
  'float fbm(vec2 p) { float v = 0., a = .5; for (int i = 0; i < 5; i++) { v += a * n(p); p = p * 2.03 + 1.7; a *= .5; } return v; }',
  'vec3 ramp(float t) {',
  '  vec3 c = mix(vec3(0.), vec3(.55, .05, .02), smoothstep(.0, .25, t));',
  '  c = mix(c, vec3(1., .38, .05), smoothstep(.2, .5, t));',
  '  c = mix(c, vec3(1., .78, .28), smoothstep(.45, .75, t));',
  '  return mix(c, vec3(1., .97, .85), smoothstep(.75, 1., t)); }',
  'void main() {',
  '  vec2 uv = gl_FragCoord.xy / uR;',
  '  float asp = uR.x / uR.y;',
  '  vec2 p = vec2(uv.x * asp, uv.y);',
  '  float t = uT;',
  '  float lean = (uMx - .5) * .5 * uv.y;',
  '  vec2 q = vec2((p.x - lean) * 3.2, p.y * 2.4 - t * 1.9);',
  '  q.x += (fbm(q * .6 + vec2(0., t * .3)) - .5) * 1.4;',
  '  float nz = fbm(q);',
  '  float nz2 = fbm(q * 2.1 + 5.2 - vec2(0., t));',
  '  float bump = .75 + .25 * sin(uv.x * 9. + t * 1.3) * sin(uv.x * 4.3 - t * .7);',
  '  float top = (.34 + .26 * uHeat) * bump;',
  '  float f = 1. - (uv.y + abs(nz2 - .5) * .2) / top;',
  '  f += (nz - .5) * 1.25;',
  '  f = clamp(f, 0., 1.);',
  '  float fl = pow(f, 1.4) * (.92 + .18 * uHeat);',
  '  vec3 col = ramp(clamp(fl, 0., 1.));',
  '  col += vec3(1., .35, .06) * exp(-uv.y * 5.5) * (.18 + .22 * uHeat);',
  '  vec2 eg = vec2(p.x * 18., p.y * 9. - t * 3.2 * (1. + uHeat * .5));',
  '  eg.x += sin(eg.y * .7 + t) * .6;',
  '  vec2 ei = floor(eg), ef = fract(eg) - .5;',
  '  float er = h(ei);',
  '  float em = step(.93 - uHeat * .04, er) * (1. - smoothstep(.04, .13, length(ef + (vec2(h(ei + 2.), h(ei + 5.)) - .5) * .6)));',
  '  em *= smoothstep(.85, .2, uv.y) * smoothstep(top * .6, top * 1.1, uv.y);',
  '  col += vec3(1., .6, .2) * em * 1.3;',
  '  col = max(col, vec3(.059, .059, .071));',
  '  o = vec4(col, 1.);',
  '}'
].join('\n');
demos['procedural-flame'] = function (st, x) {
  st.innerHTML = '<div class="pfl" role="img" aria-label="A band of fire burns under a heading. Hover or hold to stoke it.">' +
    '<div class="pfl-fb" aria-hidden="true"></div>' +
    '<div class="pfl-copy" aria-hidden="true"><span class="pfl-k">No image file. Just noise.</span><p class="pfl-h">Burn bright</p></div></div>';
  var host = $('.pfl', st), T = RM ? 3.3 : 0, heat = .35, hover = false, down = false, mx = .5, mxT = .5, q = 1, moved = true, shown = -1;
  function at(e) { var b = host.getBoundingClientRect(); mxT = clamp((e.clientX - b.left) / b.width, 0, 1); moved = true; }
  x.on(host, 'pointerenter', function (e) { if (e.pointerType === 'mouse') { hover = true; at(e); } });
  x.on(host, 'pointermove', function (e) { if (e.pointerType === 'mouse' || down) { hover = true; at(e); } });
  x.on(host, 'pointerdown', function (e) { down = true; hover = true; at(e); });
  x.on(host, 'pointerup', function (e) { down = false; if (e.pointerType !== 'mouse') { hover = false; mxT = .5; } moved = true; });
  x.on(host, 'pointercancel', function () { down = false; hover = false; mxT = .5; moved = true; });   // the page took the finger: calm down
  x.on(host, 'pointerleave', function () { hover = false; down = false; mxT = .5; moved = true; });
  adv1Gl(x, host, {
    cls: 'pfl',
    size: function (w, h) { return adv1Size(w, h, q); },
    slow: function (r) { if (q <= .3) return false; q = adv1Step(q, r); return true; },
    build: function (gl) { return { p: adv1Prog(gl, PFL_FS) }; },
    setup: function (gl, P) {
      var p = P.p, cv = gl.canvas;
      return { draw: function () {
        gl.viewport(0, 0, cv.width, cv.height); gl.useProgram(p);
        gl.uniform2f(p.U.uR, cv.width, cv.height); gl.uniform1f(p.U.uT, T); gl.uniform1f(p.U.uHeat, heat); gl.uniform1f(p.U.uMx, mx);
        gl.drawArrays(gl.TRIANGLES, 0, 3);
      } };
    },
    tick: function (dt) {
      var ht = down ? 1 : hover ? .8 : .35, ch = moved; moved = false;
      if (RM) { heat = ht; mx = mxT; }
      else {
        T += dt; ch = true;
        heat += (ht - heat) * (1 - Math.exp(-dt * (ht > heat ? 4 : 1.5)));   // flares up fast, dies down slowly
        mx += (mxT - mx) * (1 - Math.exp(-dt * 3));
      }
      if (Math.abs(heat - shown) > .002) { shown = heat; host.style.setProperty('--pfl-heat', heat.toFixed(3)); }   // the title glows with the fire
      return ch;
    }
  });
};
CODE['procedural-flame'] = [
  '// WebGL2 fragment shader on one full-screen triangle: fire from noise, no image.',
  'vec3 ramp(float t) {                                   // black, deep red, orange, yellow, white-hot',
  '  vec3 c = mix(vec3(0.), vec3(.55, .05, .02), smoothstep(0., .25, t));',
  '  c = mix(c, vec3(1., .38, .05), smoothstep(.2, .5, t));',
  '  c = mix(c, vec3(1., .78, .28), smoothstep(.45, .75, t));',
  '  return mix(c, vec3(1., .97, .85), smoothstep(.75, 1., t));',
  '}',
  'void main() {',
  '  vec2 uv = gl_FragCoord.xy / uR, p = vec2(uv.x * uR.x / uR.y, uv.y);',
  '  vec2 q = vec2(p.x * 3.2, p.y * 2.4 - uTime * 1.9);     // noise space scrolls up: the fire rises',
  '  q.x += (fbm(q * .6 + vec2(0., uTime * .3)) - .5) * 1.4; // warp sideways so tongues sway',
  '  float top = .34 + .26 * uHeat;                        // flame height, more when stoked',
  '  float f = 1. - uv.y / top;                            // 1 at the bottom edge, 0 at the top',
  '  f += (fbm(q) - .5) * 1.25;                             // noise breaks the edge into tongues',
  '  f = pow(clamp(f, 0., 1.), 1.4);',
  '  vec3 col = ramp(f);',
  '  col += vec3(1., .35, .06) * exp(-uv.y * 5.5) * .3;     // warm glow along the base',
  '  o = vec4(col, 1.);',
  '}',
  '',
  '// JS: uHeat eases toward 1 while held, .8 on hover and .35 at rest (fast up, slow down)',
  'heat += (target - heat) * (1 - Math.exp(-dt * (target > heat ? 4 : 1.5)));'
].join('\n');

/* ---------- cursor: verlet rope ---------- */
demos['verlet-rope'] = function (st, x) {
  st.innerHTML = '<div class="vrp" role="img" aria-label="A rope hangs from a pin. Grab the ball or the rope, swing it and let go."><span class="vrp-hit" aria-hidden="true"></span></div>';
  var root = $('.vrp', st), hit = x.dragArea($('.vrp-hit', st)), cv = null, g = null;   // the ball grip: a finger drags it only after a tap on the tile
  /* units: px and seconds. Fixed 240 Hz steps, so the rope moves the same at 60, 120 or 144 Hz */
  var DT = 1 / 240, ITER = 24, N = 26, BALLM = 16, BALL = 10;   /* the ball weighs about as much as the 24 free links, so a throw carries */
  var KLINK = 0.55, KBALL = 0.16;  /* air drag per second: thin links feel the air more than the heavy ball */
  var WIND = 330, SWAY = 1.4;      /* breeze strength in px/s; its slow sway in rope lengths per second, so it swings the same at any size */
  var w = 0, h = 0, P = [], seg = 8, ax = 0, ay = 22, GRAV = 2000;
  var simT = 0, acc = 0, lastT = 0, drag = null, calm = false, relT = -99, Q = [];

  function build() {
    ax = w / 2; ay = 22;
    var L = Math.min(h * 0.68, h - ay - 26); seg = L / (N - 1);
    GRAV = L * Math.pow(2 * Math.PI / 1.9, 2);  /* the rope swings with a period of about 2 s at any tile size */
    /* start slack and off to one side, curling down: it falls, whips and swings, then the breeze keeps it alive */
    P = []; var px = ax, py = ay;
    for (var i = 0; i < N; i++) {
      if (i) { var u = (i - 1) / (N - 2), a = 0.05 + 1.35 * u * u; px -= Math.cos(a) * seg; py += Math.sin(a) * seg; }
      P.push({ x: px, y: py, px: px, py: py, im: i === 0 ? 0 : i === N - 1 ? 1 / BALLM : 1, k: i === N - 1 ? KBALL : KLINK });
    }
    simT = 0; acc = 0;
  }
  /* a breeze that changes with time and height: slow gusts plus a ripple that travels down the rope. On top, a soft
     sway close to the rope's own swing (about 2 s) that rises and falls a little over about 27 s: it keeps the idle
     swing going with no sudden kicks */
  function wind(t, y) {
    if (calm || RM) return 0;
    var gust = 0.55 + 0.45 * Math.sin(t * 0.41) * Math.sin(t * 0.17 + 1.3);
    var v = WIND * gust * (0.7 * Math.sin(t * 0.83 + 0.6) + 0.3 * Math.sin(t * 2.7 - y * 0.035));
    var fade = clamp((t - relT - 8) / 6, 0, 1);   /* after a release the sway waits 8 s and fades in, so it never adds to a throw */
    return v + fade * SWAY * seg * (N - 1) * (0.85 + 0.15 * Math.sin(t * 0.23)) * Math.sin(t * 3.1);
  }
  function step(dt) {
    simT += dt;
    var d2 = dt * dt, i, p;
    if (drag) { /* the held point follows the finger through a short smoothing, so its own motion is the throw speed */
      p = P[drag.i]; var f = 1 - Math.exp(-dt * 55);
      p.px = p.x; p.py = p.y; p.x += (drag.x - p.x) * f; p.y += (drag.y - p.y) * f;
    }
    for (i = 1; i < N; i++) {
      p = P[i]; if (drag && drag.i === i) continue;
      var k = calm ? 9 : p.k, e = Math.exp(-k * dt);
      /* velocity relaxes toward the moving air (drag), gravity pulls down */
      var vx = (p.x - p.px) * e + wind(simT, p.y) * dt * (1 - e), vy = (p.y - p.py) * e + GRAV * d2;
      var sp = Math.sqrt(vx * vx + vy * vy), cap = 3200 * dt; if (sp > cap) { vx *= cap / sp; vy *= cap / sp; }
      p.px = p.x; p.py = p.y; p.x += vx; p.y += vy;
    }
    for (var it = 0; it < ITER; it++) { /* distance constraints, alternating direction so no end is favoured */
      var fw = it % 2 === 0;
      for (var n = 0; n < N - 1; n++) {
        var j = fw ? n : N - 2 - n, a = P[j], b = P[j + 1];
        var wa = (drag && drag.i === j) ? 0 : a.im, wb = (drag && drag.i === j + 1) ? 0 : b.im, ws = wa + wb;
        if (!ws) continue;
        var dx = b.x - a.x, dy = b.y - a.y, dd = Math.sqrt(dx * dx + dy * dy) || 0.0001;
        var c = (dd - seg) / (dd * ws);
        a.x += dx * c * wa; a.y += dy * c * wa; b.x -= dx * c * wb; b.y -= dy * c * wb;
      }
    }
    for (i = 1; i < N; i++) { /* walls and floor: stop, with a little friction along the surface; the ball bounces off the sides and the top */
      p = P[i]; var r = i === N - 1 ? BALL : 2, bo = i === N - 1 ? 0.45 : 0, v0;
      if (p.y > h - r) { p.y = h - r; p.px = p.x - (p.x - p.px) * 0.7; }
      if (p.y < r) { v0 = p.y - p.py; p.y = r; p.px = p.x - (p.x - p.px) * 0.8; p.py = r + v0 * bo; }
      if (p.x < r) { v0 = p.x - p.px; p.x = r; p.py = p.y - (p.y - p.py) * 0.8; p.px = r + v0 * bo; }
      if (p.x > w - r) { v0 = p.x - p.px; p.x = w - r; p.py = p.y - (p.y - p.py) * 0.8; p.px = w - r + v0 * bo; }
    }
  }
  function path(ox, oy) { /* a smooth curve through the points: quadratic segments between midpoints */
    g.beginPath(); g.moveTo(Q[0].x + ox, Q[0].y + oy);
    for (var i = 1; i < N - 1; i++) { var mx = (Q[i].x + Q[i + 1].x) / 2, my = (Q[i].y + Q[i + 1].y) / 2; g.quadraticCurveTo(Q[i].x + ox, Q[i].y + oy, mx + ox, my + oy); }
    g.lineTo(Q[N - 1].x + ox, Q[N - 1].y + oy);
  }
  function draw(al) { /* al: how far between the last two steps to draw, so motion is smooth at any refresh rate */
    if (!P.length) return;
    for (var i = 0; i < N; i++) { var p = P[i]; Q[i] = { x: p.px + (p.x - p.px) * al, y: p.py + (p.y - p.py) * al }; }
    g.fillStyle = '#0f0f12'; g.fillRect(0, 0, w, h);
    g.fillStyle = 'rgba(237,237,236,0.10)'; g.fillRect(ax - 40, ay - 10, 80, 3);
    g.lineCap = 'round'; g.lineJoin = 'round';
    g.strokeStyle = 'rgba(0,0,0,0.5)'; g.lineWidth = 5; path(3, 5); g.stroke();
    var grd = g.createLinearGradient(0, ay, 0, ay + seg * (N - 1));
    grd.addColorStop(0, '#9a7bff'); grd.addColorStop(1, '#3de0ff');
    g.strokeStyle = grd; g.lineWidth = 3.6; path(0, 0); g.stroke();
    g.strokeStyle = 'rgba(255,255,255,0.28)'; g.lineWidth = 1; path(-0.7, -0.7); g.stroke();
    g.fillStyle = '#ededec'; g.beginPath(); g.arc(ax, ay, 4, 0, 6.283); g.fill();
    var e = Q[N - 1];
    g.fillStyle = 'rgba(0,0,0,0.45)'; g.beginPath(); g.arc(e.x + 3, e.y + 5, BALL, 0, 6.283); g.fill();
    var bg = g.createRadialGradient(e.x - 3, e.y - 3, 1, e.x, e.y, BALL);
    bg.addColorStop(0, '#ffffff'); bg.addColorStop(0.35, '#c8ff2e'); bg.addColorStop(1, '#5c8a00');
    g.fillStyle = bg; g.beginPath(); g.arc(e.x, e.y, BALL, 0, 6.283); g.fill();
    hit.style.transform = 'translate(' + (e.x - 24) + 'px,' + (e.y - 24) + 'px)';
    if (drag) { var q = Q[drag.i]; g.strokeStyle = 'rgba(200,255,46,0.45)'; g.lineWidth = 2; g.beginPath(); g.arc(q.x, q.y, 15, 0, 6.283); g.stroke(); }
  }
  function rest() { /* reduced motion: settle straight to rest without swinging */
    calm = true; for (var i = 0; i < 1200; i++) step(DT); calm = false;
    for (var j = 0; j < N; j++) { P[j].px = P[j].x; P[j].py = P[j].y; } draw(1);
  }
  var o = x.canvas(root, function (c) {   // x.canvas sizes it right away, before it returns
    var sized = Math.abs(c.w - w) >= 1 || Math.abs(c.h - h) >= 1;
    g = c.g; w = c.w; h = c.h; if (sized) build();
    if (RM && sized) rest(); else draw(1);   // the canvas was cleared by the resize: paint it again
  });
  cv = o.c; cv.className = 'vrp-cv';
  x.loop(function (t) {
    if (!P.length || (RM && !drag)) { lastT = 0; return; }   // not sized yet, or reduced motion at rest
    var d = lastT ? (t - lastT) / 1000 : DT; lastT = t;
    acc += Math.min(0.05, Math.max(0, d));
    var n = 0; while (acc >= DT && n < 15) { step(DT); acc -= DT; n++; }
    if (n === 15) acc = 0;
    draw(acc / DT);
  });

  function local(e) { var r = root.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; }
  x.on(root, 'pointerdown', function (e) {
    if (e.button) return;
    var m = local(e), best = -1, bd = 1e9;
    for (var i = 1; i < N; i++) { var dx = P[i].x - m.x, dy = P[i].y - m.y, d = dx * dx + dy * dy - (i === N - 1 ? 400 : 0); if (d < bd) { bd = d; best = i; } }
    if (best < 0 || bd > 34 * 34) return;
    drag = { i: best, x: m.x, y: m.y, id: e.pointerId, s: [{ t: performance.now(), x: m.x, y: m.y }] }; root.classList.add('vrp-grab');
    try { root.setPointerCapture(e.pointerId); } catch (er) {}
  });
  x.on(root, 'pointermove', function (e) {
    if (!drag || e.pointerId !== drag.id) return;
    var m = local(e), px = clamp(m.x, 4, w - 4), py = clamp(m.y, 4, h - 4);
    var dx = px - ax, dy = py - ay, d = Math.sqrt(dx * dx + dy * dy), reach = drag.i * seg; /* a rope does not stretch: the held point stays within reach of the pin */
    if (d > reach) { px = ax + dx / d * reach; py = ay + dy / d * reach; }
    drag.x = px; drag.y = py;
    var now = performance.now(); drag.s.push({ t: now, x: px, y: py }); while (drag.s.length > 2 && now - drag.s[0].t > 80) drag.s.shift();
  });
  function end(e) {
    if (!drag || e.pointerId !== drag.id) return;
    /* fling: the held point leaves with the finger's speed over the last 80 ms (zero if the finger had stopped,
       or if the page took the touch) */
    var sm = drag.s, a = sm[0], z = sm[sm.length - 1], dt = (z.t - a.t) / 1000, p = P[drag.i];
    var vx = 0, vy = 0; if (e.type === 'pointerup' && dt > 0.012 && performance.now() - z.t < 60) { vx = (z.x - a.x) / dt; vy = (z.y - a.y) / dt; }
    var sp = Math.sqrt(vx * vx + vy * vy); if (sp > 3000) { vx *= 3000 / sp; vy *= 3000 / sp; }
    p.px = p.x - vx * DT; p.py = p.y - vy * DT;
    drag = null; relT = simT; root.classList.remove('vrp-grab');
    if (RM) rest();
  }
  x.on(root, 'pointerup', end); x.on(root, 'pointercancel', end); x.on(root, 'lostpointercapture', end);
};
CODE['verlet-rope'] = [
  '// Verlet: each point stores where it is and where it was; the difference is its speed.',
  'const pinX = 160, pinY = 20, GRAVITY = 2000; let held = null; // held: the point under the finger',
  'const N = 26, seg = 8, ITER = 24, DT = 1 / 240;     // fixed steps: same feel at 60 or 144 Hz',
  'const pts = Array.from({ length: N }, (_, i) => ({ x: pinX, y: pinY + i * seg, px: pinX, py: pinY + i * seg,',
  '  w: i === 0 ? 0 : i === N - 1 ? 1 / 16 : 1 }));    // w = 1 / mass: the pin never moves, the end ball is heavy',
  'function step(dt) {',
  '  for (const p of pts) {',
  '    if (!p.w || p === held) continue;',
  '    const k = Math.exp(-0.55 * dt);                   // air drag',
  '    const vx = (p.x - p.px) * k, vy = (p.y - p.py) * k + GRAVITY * dt * dt;',
  '    p.px = p.x; p.py = p.y; p.x += vx; p.y += vy;',
  '  }',
  '  for (let it = 0; it < ITER; it++)                     // pull each link back to its length',
  '    for (let i = 0; i < N - 1; i++) {',
  '      const a = pts[i], b = pts[i + 1], wa = a === held ? 0 : a.w, wb = b === held ? 0 : b.w;',
  '      if (!(wa + wb)) continue;',
  '      const dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy);',
  '      const c = (d - seg) / (d * (wa + wb));             // the lighter point moves more',
  '      a.x += dx * c * wa; a.y += dy * c * wa; b.x -= dx * c * wb; b.y -= dy * c * wb;',
  '    }',
  '}',
  'let acc = 0, last = 0;',
  'function frame(t) {',
  '  acc += Math.min(0.05, (t - (last || t)) / 1000); last = t;',
  '  while (acc >= DT) { step(DT); acc -= DT; }',
  '  draw();                                               // a quadratic curve through the points',
  '  requestAnimationFrame(frame);',
  '}',
  '// throw: on release, set p.px = p.x - vx * DT from the pointer speed over the last 80 ms'
].join('\n');

/* ---------- motion: boids flocking ---------- */
demos['boids-flocking'] = function (st, x) {
  st.innerHTML = '<div class="bfk" role="img" aria-label="A flock of small arrows flies together and turns away from the pointer"></div>';
  var root = $('.bfk', st), w = 0, h = 0, g = null, N = 90, B = [], ptr = null, acc = 0, lastT = 0;
  var VIEW = 46, SEP = 21, MAXV = 2.1, MINV = 1.1;
  function seed() {
    B = [];
    for (var i = 0; i < N; i++) {
      var a = Math.random() * 6.283;
      B.push({ x: Math.random() * w, y: Math.random() * h, vx: Math.cos(a) * 1.6, vy: Math.sin(a) * 1.6, hue: 175 + Math.random() * 60 });
    }
  }
  function step(dt) {
    for (var i = 0; i < B.length; i++) {
      var b = B[i], ax = 0, ay = 0, cx = 0, cy = 0, sx = 0, sy = 0, n = 0;
      var bs = Math.sqrt(b.vx * b.vx + b.vy * b.vy);
      for (var j = 0; j < B.length; j++) {
        if (i === j) continue;
        var o = B[j], dx = o.x - b.x, dy = o.y - b.y, d2 = dx * dx + dy * dy;
        if (d2 > VIEW * VIEW) continue;
        var d = Math.sqrt(d2);
        if (d2 < SEP * SEP && d2 > 0) { sx -= dx / d * (SEP - d) / SEP; sy -= dy / d * (SEP - d) / SEP; }   /* too close: move away, even from a bird behind */
        if (dx * b.vx + dy * b.vy < -0.6 * d * bs) continue;   /* a blind spot behind: only birds ahead and to the side lead */
        n++; ax += o.vx; ay += o.vy; cx += o.x; cy += o.y;
      }
      var fx = 0, fy = 0;
      if (n) {
        fx += (ax / n - b.vx) * 0.03; fy += (ay / n - b.vy) * 0.03;     /* alignment */
        fx += (cx / n - b.x) * 0.0004; fy += (cy / n - b.y) * 0.0004;     /* cohesion, weak, so the flock can split and merge */
      }
      b.wa = (b.wa || 0) + (Math.random() - .5) * 0.4;                 /* wander: each bird has its own slowly turning whim */
      fx += Math.cos(b.wa) * 0.04; fy += Math.sin(b.wa) * 0.04;
      if (ptr) { /* flee the pointer */
        var px = b.x - ptr.x, py = b.y - ptr.y, pd = Math.sqrt(px * px + py * py), R = 70;
        if (pd < R && pd > 0.1) { var k = (R - pd) / R; fx += px / pd * k * 0.9; fy += py / pd * k * 0.9; }
      }
      var fm = Math.sqrt(fx * fx + fy * fy), FMAX = ptr ? 0.32 : 0.16; /* a bird can only turn so hard */
      if (fm > FMAX) { fx *= FMAX / fm; fy *= FMAX / fm; }
      fx += sx * 0.6; fy += sy * 0.6;   /* separation and the walls come after the cap, so they always win */
      var m = 56; /* soft walls: steer back before the edge, harder the closer it gets */
      if (b.x < m) fx += (m - b.x) * 0.006; if (b.x > w - m) fx -= (b.x - w + m) * 0.006;
      if (b.y < m) fy += (m - b.y) * 0.006; if (b.y > h - m) fy -= (b.y - h + m) * 0.006;
      b.vx += fx * dt; b.vy += fy * dt;
      var sp = Math.sqrt(b.vx * b.vx + b.vy * b.vy);
      if (sp > MAXV) { b.vx *= MAXV / sp; b.vy *= MAXV / sp; } else if (sp < MINV && sp > 0) { b.vx *= MINV / sp; b.vy *= MINV / sp; }
    }
    for (var q = 0; q < B.length; q++) {
      var c = B[q]; c.x += c.vx * dt; c.y += c.vy * dt;
      if (c.x < 2) { c.x = 2; c.vx = Math.abs(c.vx); } if (c.x > w - 2) { c.x = w - 2; c.vx = -Math.abs(c.vx); }   /* a last guard: never leave the box, never jump across */
      if (c.y < 2) { c.y = 2; c.vy = Math.abs(c.vy); } if (c.y > h - 2) { c.y = h - 2; c.vy = -Math.abs(c.vy); }
    }
  }
  function draw(trail, ah) { /* ah: fraction of a step to draw ahead, so motion is smooth between fixed steps */
    ah = ah || 0; /* trail: how much of the old frame to wipe, scaled by frame time so trails match at any refresh rate */
    g.fillStyle = trail ? 'rgba(15,15,18,' + trail.toFixed(3) + ')' : '#0f0f12'; g.fillRect(0, 0, w, h);
    if (ptr) {
      var gr = g.createRadialGradient(ptr.x, ptr.y, 0, ptr.x, ptr.y, 70);
      gr.addColorStop(0, 'rgba(255,122,61,0.10)'); gr.addColorStop(1, 'rgba(255,122,61,0)');
      g.fillStyle = gr; g.beginPath(); g.arc(ptr.x, ptr.y, 70, 0, 6.283); g.fill();
    }
    for (var i = 0; i < B.length; i++) {
      var b = B[i], a = Math.atan2(b.vy, b.vx), ca = Math.cos(a), sa = Math.sin(a), L = 6.5, W = 2.6, bx = b.x + b.vx * ah, by = b.y + b.vy * ah;
      g.fillStyle = 'hsl(' + b.hue + ',85%,68%)';
      g.beginPath();
      g.moveTo(bx + ca * L, by + sa * L);
      g.lineTo(bx - ca * L * 0.6 - sa * W, by - sa * L * 0.6 + ca * W);
      g.lineTo(bx - ca * L * 0.6 + sa * W, by - sa * L * 0.6 - ca * W);
      g.closePath(); g.fill();
    }
  }
  x.canvas(root, function (c) {   // x.canvas sizes it right away, before it returns
    var first = !w; g = c.g; w = c.w; h = c.h; var n = w < 320 ? 70 : 90;
    if (first || n !== N) { N = n; seed(); if (RM) for (var k = 0; k < 120; k++) step(1); }
    draw(false);
  });
  x.pointer(root, {
    move: function (px, py) { ptr = { x: px, y: py }; if (RM) { for (var k = 0; k < 4; k++) step(1); draw(false); } }, /* reduced motion: a small nudge per move, no loop */
    leave: function () { ptr = null; if (RM) draw(false); }
  });
  x.on(root, 'pointercancel', function () { ptr = null; });
  /* fixed steps of 1/60 s, so the flock flies the same at 60 and 144 Hz */
  x.loop(function (t) {
    if (RM || !w) return;
    var d = lastT && t - lastT < 400 ? Math.min(0.05, (t - lastT) / 1000) : 1 / 60; lastT = t;
    acc += d * 60; while (acc >= 1) { step(1); acc -= 1; }
    draw(1 - Math.pow(1 - 0.28, d * 60), acc);
  });
};
CODE['boids-flocking'] = [
  '// Each boid looks at the others within VIEW px (not behind it) and steers by three rules.',
  'const VIEW = 46, SEP = 21, MIN = 1.1, MAX = 2.1, M = 56; // px, px, px per step, px per step, wall margin',
  'const W = canvas.width, H = canvas.height;                 // the box, in px',
  'let pointer = null;                                          // { x, y } while the pointer is over the box',
  'const boids = Array.from({ length: 90 }, () => ({ x: Math.random() * W, y: Math.random() * H, vx: 1.6, vy: 0, wa: 0 }));',
  'function step() {',
  '  for (const b of boids) {',
  '    let ax = 0, ay = 0, cx = 0, cy = 0, sx = 0, sy = 0, n = 0;',
  '    const bs = Math.hypot(b.vx, b.vy);',
  '    for (const o of boids) {',
  '      if (o === b) continue;',
  '      const dx = o.x - b.x, dy = o.y - b.y, d = Math.hypot(dx, dy);',
  '      if (d > VIEW) continue;',
  '      if (d < SEP && d > 0) { sx -= dx / d * (SEP - d) / SEP; sy -= dy / d * (SEP - d) / SEP; }',
  '      if (dx * b.vx + dy * b.vy < -0.6 * d * bs) continue;   // blind spot behind',
  '      n++; ax += o.vx; ay += o.vy; cx += o.x; cy += o.y;',
  '    }',
  '    let fx = 0, fy = 0;',
  '    if (n) {',
  '      fx += (ax / n - b.vx) * 0.03;  fy += (ay / n - b.vy) * 0.03;   // alignment: fly like the neighbours',
  '      fx += (cx / n - b.x) * 0.0004; fy += (cy / n - b.y) * 0.0004; // cohesion: a weak pull to their centre',
  '    }',
  '    b.wa += (Math.random() - 0.5) * 0.4;                         // wander: a slowly turning whim',
  '    fx += Math.cos(b.wa) * 0.04; fy += Math.sin(b.wa) * 0.04;',
  '    if (pointer) { /* flee: push away from the pointer, harder when close */ }',
  '    const f = Math.hypot(fx, fy);                                 // a bird can only turn so hard',
  '    if (f > 0.16) { fx *= 0.16 / f; fy *= 0.16 / f; }',
  '    fx += sx * 0.6; fy += sy * 0.6;                               // separation after the cap: never crowd',
  '    if (b.x < M) fx += (M - b.x) * 0.006; if (b.x > W - M) fx -= (b.x - W + M) * 0.006; // soft walls',
  '    if (b.y < M) fy += (M - b.y) * 0.006; if (b.y > H - M) fy -= (b.y - H + M) * 0.006;',
  '    b.vx += fx; b.vy += fy;',
  '    const s = Math.hypot(b.vx, b.vy);                             // keep the speed between MIN and MAX',
  '    const k = s > MAX ? MAX / s : s < MIN ? MIN / s : 1; b.vx *= k; b.vy *= k;',
  '  }',
  '  for (const b of boids) { b.x += b.vx; b.y += b.vy; }           // move all at once, after steering',
  '}',
  '// draw each one as a small triangle turned by Math.atan2(b.vy, b.vx);',
  '// fill the canvas with a see-through dark colour each frame for short trails'
].join('\n');

/* ---------- motion: falling sand ---------- */
demos['falling-sand'] = function (st, x) {
  st.innerHTML = '<div class="fsd"><div class="fsd-glass"><canvas role="img" aria-label="Sand falling through an hourglass. Hold on the glass to pour more."></canvas></div>' +
    '<span class="fsd-n" aria-hidden="true"><b>0</b><span class="fsd-l">grains</span><i class="fsd-full" hidden>full</i></span></div>';
  var root = $('.fsd', st), glass = x.dragArea($('.fsd-glass', st)), cv = $('canvas', st), ctx = cv.getContext('2d');
  var nOut = $('.fsd-n b', st), fullOut = $('.fsd-full', st), lblOut = $('.fsd-l', st);
  var C = 64, R = 96, EMPTY = 0, WALL = 1, CAP = 255;
  cv.width = C; cv.height = R;
  var g = new Uint8Array(C * R), inside = new Uint8Array(C * R), img = ctx.createImageData(C, R);
  var PAL = [
    [[232, 192, 122], [217, 169, 95], [240, 207, 143], [201, 149, 78]],
    [[200, 255, 46], [168, 222, 30], [218, 255, 120], [150, 200, 20]],
    [[255, 79, 163], [235, 60, 140], [255, 130, 190], [210, 50, 120]],
    [[61, 224, 255], [40, 190, 230], [130, 236, 255], [30, 160, 210]],
    [[160, 130, 255], [130, 100, 240], [190, 170, 255], [110, 80, 220]]
  ];
  var neck = 0.6, maxW = 27, cy = (R - 1) / 2, capacity = 0, yy, xx;
  function halfW(y) { /* the glass outline: half width per row, -1 outside the bulbs */
    var v = Math.abs(y - cy) / (cy - 3);
    if (v > 1) return -1;
    var u = Math.min(1, v * 1.2), hw = neck + (maxW - neck) * (u < .8 ? u : .8 + .2 * Math.sin((u - .8) / .2 * Math.PI / 2));
    if (v > .82) hw *= Math.sqrt(Math.max(0, 1 - Math.pow((v - .82) / .18, 2)));
    return hw;
  }
  for (yy = 0; yy < R; yy++) {
    var hw = halfW(yy);
    for (xx = 0; xx < C; xx++) {
      var ii = yy * C + xx;
      if (yy < 3 || yy >= R - 3) { g[ii] = CAP; continue; }
      if (hw >= 0 && Math.abs(xx - (C - 1) / 2) <= hw) { inside[ii] = 1; g[ii] = EMPTY; if (yy < cy) capacity++; }
      else g[ii] = WALL;
    }
  }
  var limit = Math.floor(capacity * .9), count = 0, pourCol = 0, startN = Math.floor(capacity * .72);
  function fillTop(n) {
    for (var y = Math.floor(cy) - 1; y >= 3 && n > 0; y--) for (var x2 = 0; x2 < C && n > 0; x2++) { var i = y * C + x2; if (inside[i] && g[i] === EMPTY) { g[i] = 2 + ((Math.random() * 4) | 0); n--; count++; } }
  }
  fillTop(startN);
  var moved = 1, flipping = false, flipT = 0, still = 0;
  /* each grain keeps a fall speed (cells per step) that grows with gravity, so the stream through the neck
     speeds up as it falls; a grain that lands loses its speed and then slides off sideways like sand */
  var vel = new Float32Array(C * R), GS = .09, VMAX = 4;
  function step() {
    moved = 0;
    for (var y = R - 2; y >= 0; y--) {   // bottom up, so a grain moves at most once per step
      var ltr = Math.random() < .5;      // alternate the sweep direction, or piles lean one way
      for (var k = 0; k < C; k++) {
        var x2 = ltr ? k : C - 1 - k, i = y * C + x2, v = g[i];
        if (v < 2 || v === CAP) continue;
        var b = i + C;
        if (g[b] === EMPTY) {
          var sp = Math.min(VMAX, vel[i] + GS), n = Math.max(1, sp | 0), j = i;
          while (n-- > 0 && j + C < C * R && g[j + C] === EMPTY) j += C;
          g[j] = v; vel[j] = j + C < C * R && g[j + C] === EMPTY ? sp : sp * .4; g[i] = EMPTY; vel[i] = 0; moved++; continue;
        }
        vel[i] = 0;
        var d = Math.random() < .5 ? -1 : 1;
        if (x2 + d >= 0 && x2 + d < C && g[b + d] === EMPTY) { g[b + d] = v; vel[b + d] = 0; g[i] = EMPTY; moved++; continue; }
        if (x2 - d >= 0 && x2 - d < C && g[b - d] === EMPTY) { g[b - d] = v; vel[b - d] = 0; g[i] = EMPTY; moved++; }
      }
    }
  }
  function topCount() { var n = 0; for (var i = 0; i < C * Math.floor(cy); i++) if (g[i] >= 2 && g[i] !== CAP) n++; return n; }
  function paint() {
    var d = img.data;
    for (var i = 0; i < C * R; i++) {
      var v = g[i], o = i * 4, x2 = i % C, y = (i / C) | 0;
      if (v === EMPTY) { d[o] = 255; d[o + 1] = 255; d[o + 2] = 255; d[o + 3] = 10 + (x2 % 64 < 20 && x2 > 14 ? 8 : 0); }
      else if (v === WALL) {
        var edge = (x2 > 0 && inside[i - 1]) || (x2 < C - 1 && inside[i + 1]) || (y > 0 && inside[i - C]) || (y < R - 1 && inside[i + C]);
        if (edge) { d[o] = 205; d[o + 1] = 220; d[o + 2] = 255; d[o + 3] = 120; } else d[o + 3] = 0;
      }
      else if (v === CAP) { var t = (y === 2 || y === R - 3) ? 70 : 48; d[o] = t; d[o + 1] = t - 4; d[o + 2] = t + 10; d[o + 3] = 255; }
      else { var c = PAL[((v - 2) >> 2) % PAL.length][(v - 2) & 3]; d[o] = c[0]; d[o + 1] = c[1]; d[o + 2] = c[2]; d[o + 3] = 255; }
    }
    ctx.putImageData(img, 0, 0);
    nOut.textContent = count.toLocaleString('en-US'); fullOut.hidden = count < limit; lblOut.hidden = !fullOut.hidden;
  }
  var pointer = null;
  function pour() {
    if (!pointer || flipping) return;
    var b = cv.getBoundingClientRect();
    var px = Math.floor((pointer.x - b.left) / b.width * C), py = Math.floor((pointer.y - b.top) / b.height * R);
    for (var dy = -2; dy <= 2; dy++) for (var dx = -2; dx <= 2; dx++) {
      if (count >= limit) return;
      var x2 = px + dx, y = py + dy; if (x2 < 0 || y < 0 || x2 >= C || y >= R) continue;
      var i = y * C + x2;
      if (inside[i] && g[i] === EMPTY && Math.random() < .35) { g[i] = 2 + pourCol * 4 + ((Math.random() * 4) | 0); count++; }
    }
  }
  function flip() { /* the top ran empty: turn the glass over, then swap the grid end for end and trim the extra grains */
    flipping = true;
    glass.style.transform = 'rotate(180deg)';
    flipT = setTimeout(function () {
      for (var a = 0, z = C * R - 1; a < z; a++, z--) { var t = g[a]; g[a] = g[z]; g[z] = t; }
      vel.fill(0);
      for (var e = 0; e < C * R && count > startN; e++) if (g[e] >= 2 && g[e] !== CAP) { g[e] = EMPTY; count--; }
      glass.classList.add('fsd-snap'); glass.style.transform = '';
      paint(); void glass.offsetWidth; glass.classList.remove('fsd-snap');
      flipping = false; still = 0; moved = 1;
    }, 950);
  }
  x.offs.push(function () { clearTimeout(flipT); });
  var last = 0, acc = 0;
  x.loop(function (now) {
    if (RM && !pointer && !moved) { last = 0; return; }   // reduced motion: runs only while sand moves, never flips by itself
    var dt = last && now - last < 400 ? Math.min(.05, (now - last) / 1000) : .016; last = now;
    if (flipping) return;
    pour();
    acc += dt * 60;
    var n = 0; while (acc >= 1 && n < 3) { step(); acc--; n++; }   // 60 steps a second at any refresh rate
    if (acc > 3) acc = 0;
    if (!RM) {
      still = moved === 0 ? still + dt : 0;
      if (still > 1.5 && !pointer && topCount() === 0) flip();   // a calm beat on the full bottom before it turns
    }
    paint();
  });
  x.on(glass, 'pointerdown', function (e) {
    if (e.button) return;
    pointer = { x: e.clientX, y: e.clientY, id: e.pointerId }; pourCol = 1 + (pourCol % (PAL.length - 1));   // each pour gets the next colour
    try { glass.setPointerCapture(e.pointerId); } catch (err) {}
  });
  x.on(glass, 'pointermove', function (e) { if (pointer && e.pointerId === pointer.id) { pointer.x = e.clientX; pointer.y = e.clientY; } });
  function release() { pointer = null; moved = 1; }
  x.on(glass, 'pointerup', release); x.on(glass, 'pointercancel', release); x.on(glass, 'lostpointercapture', release);
  if (RM) { for (var s = 0; s < 160; s++) step(); }
  paint();
};
CODE['falling-sand'] = [
  '// A grid of cells: 0 empty, 1 wall, 2+ sand (the value also picks a colour).',
  'const COLS = 64, ROWS = 96, grid = new Uint8Array(COLS * ROWS);',
  '// Each step sweeps from the bottom row up, so a grain moves at most once.',
  'function step() {',
  '  for (let y = ROWS - 2; y >= 0; y--) {',
  '    const ltr = Math.random() < 0.5;                // alternate the sweep, or piles lean one way',
  '    for (let k = 0; k < COLS; k++) {',
  '      const x = ltr ? k : COLS - 1 - k, i = y * COLS + x;',
  '      if (grid[i] < 2) continue;                       // only sand moves',
  '      const below = i + COLS, d = Math.random() < 0.5 ? -1 : 1;',
  '      if (grid[below] === 0) move(i, below);           // fall straight down',
  '      else if (grid[below + d] === 0) move(i, below + d);   // or slide off a pile, random side first',
  '      else if (grid[below - d] === 0) move(i, below - d);',
  '    }',
  '  }',
  '}',
  'function move(a, b) { grid[b] = grid[a]; grid[a] = 0; }',
  '// Extra: a falling grain keeps a speed (vel += 0.09 per step, up to 4 cells), so the stream speeds up.',
  '// Draw: one canvas pixel per cell through putImageData, scaled up with image-rendering: pixelated.',
  '// Hourglass: walls outside a waist-shaped outline. When the top is empty, rotate the glass 180deg with CSS,',
  '// then reverse the array (grid.reverse()) and drop the rotation in the same frame.'
].join('\n');

/* ---------- motion: reaction-diffusion ---------- */
demos['reaction-diffusion'] = function (st, x) {
  st.innerHTML = '<div class="rdf"><canvas class="rdf-cv" role="img" aria-label="Coral-like pattern that grows by itself. Drag to cut paths through it."></canvas>' +
    '<button type="button" class="rdf-btn">Restart</button></div>';
  var root = $('.rdf', st), cv = x.dragArea($('.rdf-cv', st)), g = cv.getContext('2d'), btn = $('.rdf-btn', st);
  var GW = 240, GH = 174, S = 0, U, V, U2, V2, img, D;
  function alloc() { /* the grid is 240 cells wide; its height follows the tile shape */
    var rw = root.clientWidth || 360, rh = root.clientHeight || 260;
    var gh = clamp(Math.round(GW * rh / rw), 120, 220);
    if (S && gh === GH) return false;
    GH = gh; S = GW * GH; cv.width = GW; cv.height = GH;
    U = new Float32Array(S); V = new Float32Array(S); U2 = new Float32Array(S); V2 = new Float32Array(S);
    img = g.createImageData(GW, GH); D = img.data;
    for (var p = 0; p < S; p++) D[p * 4 + 3] = 255;
    return true;
  }
  var F = 0.0545, K = 0.062, DU = 0.7, DV = 0.35, ITERS = 14;
  var paint = null, born = 0, fading = false, fadeT = 0, now = performance.now(), lastT = 0;
  /* colour ramp: ink -> violet -> cyan -> cream */
  var LUT = new Uint8ClampedArray(256 * 3), stops = [[0, 15, 15, 18], [0.35, 60, 36, 107], [0.7, 61, 224, 255], [1, 237, 237, 236]];
  for (var i = 0; i < 256; i++) {
    var xv = i / 255, s = 0; while (s < stops.length - 2 && xv > stops[s + 1][0]) s++;
    var a = stops[s], b = stops[s + 1], k = (xv - a[0]) / (b[0] - a[0]);
    for (var c = 0; c < 3; c++) LUT[i * 3 + c] = a[c + 1] + (b[c + 1] - a[c + 1]) * k;
  }
  function dab(cx, cy, r) {
    for (var y = -r; y <= r; y++) for (var x2 = -r; x2 <= r; x2++) {
      if (x2 * x2 + y * y > r * r) continue;
      var j = ((cx + x2 + GW) % GW) + ((cy + y + GH) % GH) * GW;
      U[j] = 0.5; V[j] = 0.25 + Math.random() * 0.02;
    }
  }
  function seed() {
    U.fill(1); V.fill(0);
    for (var n = 0; n < 26; n++) dab(8 + Math.floor(Math.random() * (GW - 16)), 8 + Math.floor(Math.random() * (GH - 16)), 3 + Math.floor(Math.random() * 4));
    born = now;
  }
  /* brush: clear a hole so the stroke shows on a full field, and seed a thin ring so it also grows on an empty one */
  function brush(cx, cy) {
    var R = 8;
    for (var y = -R - 2; y <= R + 2; y++) for (var x2 = -R - 2; x2 <= R + 2; x2++) {
      var d2 = x2 * x2 + y * y; if (d2 > (R + 2) * (R + 2)) continue;
      var j = ((cx + x2 + GW) % GW) + ((cy + y + GH) % GH) * GW;
      if (d2 <= R * R) { U[j] = 1; V[j] = 0; } else if (Math.random() < 0.5) { U[j] = 0.5; V[j] = 0.25; }
    }
  }
  function step() { /* one Gray-Scott step: 9-point Laplacian, wrapping at the edges */
    for (var y = 0; y < GH; y++) {
      var ym = ((y - 1 + GH) % GH) * GW, y0 = y * GW, yp = ((y + 1) % GH) * GW;
      for (var x2 = 0; x2 < GW; x2++) {
        var xm = (x2 - 1 + GW) % GW, xp = (x2 + 1) % GW, i = y0 + x2;
        var u = U[i], v = V[i];
        var lu = 0.2 * (U[y0 + xm] + U[y0 + xp] + U[ym + x2] + U[yp + x2]) + 0.05 * (U[ym + xm] + U[ym + xp] + U[yp + xm] + U[yp + xp]) - u;
        var lv = 0.2 * (V[y0 + xm] + V[y0 + xp] + V[ym + x2] + V[yp + x2]) + 0.05 * (V[ym + xm] + V[ym + xp] + V[yp + xm] + V[yp + xp]) - v;
        var uvv = u * v * v;
        U2[i] = u + DU * lu - uvv + F * (1 - u);
        V2[i] = v + DV * lv + uvv - (K + F) * v;
      }
    }
    var t = U; U = U2; U2 = t; t = V; V = V2; V2 = t;
  }
  function render() {
    for (var i = 0; i < S; i++) {
      var z = clamp((V[i] - 0.03) / 0.36, 0, 1); z = z * z * (3 - 2 * z); var q = (z * 255) | 0, o = i * 4, l = q * 3;
      D[o] = LUT[l]; D[o + 1] = LUT[l + 1]; D[o + 2] = LUT[l + 2];
    }
    g.putImageData(img, 0, 0);
  }
  function restart() {
    if (!S) return;
    if (RM) { seed(); for (var n = 0; n < 1400; n++) step(); render(); return; }
    if (fading) return; fading = true; cv.classList.add('rdf-fade');
    fadeT = setTimeout(function () { seed(); for (var n = 0; n < 220; n++) step(); render(); cv.classList.remove('rdf-fade'); fading = false; }, 600);
  }
  x.offs.push(function () { clearTimeout(fadeT); });
  function boot() { seed(); for (var n = 0; n < (RM ? 1400 : 260); n++) step(); render(); }
  if (root.clientWidth) { alloc(); boot(); }   // a tile not laid out yet waits for its first size, so it boots once
  if ('ResizeObserver' in window) { var ro = new ResizeObserver(function () { if (alloc()) boot(); }); ro.observe(root); x.offs.push(function () { ro.disconnect(); }); }

  x.loop(function (t) {
    var gap = lastT ? t - lastT : 16; lastT = t;
    if (gap > 400) born += gap;   // it was off screen: the clock does not run on, so it never restarts the moment it returns
    now = t;
    if (!S || (RM && !paint)) return;
    if (paint) {
      var lx = paint.lx == null ? paint.x : paint.lx, ly = paint.ly == null ? paint.y : paint.ly, nn = Math.max(1, Math.ceil(Math.hypot(paint.x - lx, paint.y - ly) / 4));
      for (var q = 1; q <= nn; q++) brush(Math.round(lx + (paint.x - lx) * q / nn), Math.round(ly + (paint.y - ly) * q / nn));
      paint.lx = paint.x; paint.ly = paint.y;
    }
    for (var n = 0; n < ITERS; n++) step();
    render();
    if (!paint && !fading && now - born > 26000) restart();   // endless loop: grow for 26 s, then start fresh
  });
  function cell(e) { var r = cv.getBoundingClientRect(); return { x: clamp(Math.floor((e.clientX - r.left) / r.width * GW), 0, GW - 1), y: clamp(Math.floor((e.clientY - r.top) / r.height * GH), 0, GH - 1) }; }
  x.on(cv, 'pointerdown', function (e) {
    if (e.button || !S) return;
    paint = cell(e); paint.id = e.pointerId; born = now;
    try { cv.setPointerCapture(e.pointerId); } catch (er) {}
  });
  x.on(cv, 'pointermove', function (e) {
    if (!paint || e.pointerId !== paint.id) return;
    var c2 = cell(e); paint.x = c2.x; paint.y = c2.y;
  });
  function end(e) {
    if (!paint || e.pointerId !== paint.id) return;
    paint = null; born = now;
    if (RM) { for (var n = 0; n < 200; n++) step(); render(); }
  }
  x.on(cv, 'pointerup', end); x.on(cv, 'pointercancel', end); x.on(cv, 'lostpointercapture', end);
  x.on(btn, 'click', restart);
};
CODE['reaction-diffusion'] = [
  '// Gray-Scott: two chemicals U and V on a grid. V eats U to make more V (u * v * v),',
  '// U is fed in at rate F and V is removed at rate K + F. Both spread out (diffuse), U twice as fast.',
  'const F = 0.0545, K = 0.062, DU = 0.7, DV = 0.35;   // these two numbers pick the pattern: coral',
  'function step() {',
  '  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {',
  '    const i = y * W + x, u = U[i], v = V[i];',
  '    const lu = laplace(U, x, y), lv = laplace(V, x, y);  // 0.2 x the 4 sides + 0.05 x the 4 corners - centre',
  '    const uvv = u * v * v;',
  '    U2[i] = u + DU * lu - uvv + F * (1 - u);',
  '    V2[i] = v + DV * lv + uvv - (K + F) * v;',
  '  }',
  '  [U, U2] = [U2, U]; [V, V2] = [V2, V];                // swap buffers',
  '}',
  '// start: U = 1, V = 0 everywhere, plus a few small dots of V = 0.25',
  '// each frame: 14 steps, then colour each cell from V through a ramp and putImageData',
  '// painting: set U = 1, V = 0 under the pointer to cut a path that grows back'
].join('\n');

/* ===== iOS interactions and SF Symbol effects ===== */
function iosLater(T) { // timers a demo can clear all at once on destroy: T.set(fn, ms), T.clear(id), T.all()
  var ids = [];
  return {
    set: function (fn, ms) { var id = setTimeout(function () { var i = ids.indexOf(id); if (i >= 0) ids.splice(i, 1); fn(); }, ms); ids.push(id); return id; },
    clear: function (id) { clearTimeout(id); var i = ids.indexOf(id); if (i >= 0) ids.splice(i, 1); },
    all: function () { ids.forEach(clearTimeout); ids = []; }
  };
}

/* ---------- jiggle mode: the HMS dashboard wiggle (LayoutGrid.svelte), hold to edit, drag to reorder ---------- */
var JM_G = 'fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"';
var JM_APPS = [
  ['Messages', 'linear-gradient(#67f57d,#0bbd2a)', '<path d="M15 6.5c-5.2 0-9.3 3.4-9.3 7.6 0 2.4 1.3 4.5 3.4 5.9-.2 1.6-1 3-2.2 4 2.3 0 4.2-.9 5.6-2.1.8.2 1.6.3 2.5.3 5.2 0 9.3-3.4 9.3-7.6S20.2 6.5 15 6.5z" fill="#fff"/>'],
  ['Weather', 'linear-gradient(#4aa8ff,#1d5fe0)', '<circle cx="12" cy="12" r="4.4" fill="#ffd23a"/><path d="M11 23.5h10.5a4 4 0 0 0 .3-8 5.5 5.5 0 0 0-10.6 1.4A3.3 3.3 0 0 0 11 23.5z" fill="#fff"/>'],
  ['Music', 'linear-gradient(#ff6b85,#fa2d48)', '<path d="M12 21V8.5l10-2.3V19" ' + JM_G + '/><circle cx="9.6" cy="21" r="2.6" fill="#fff"/><circle cx="19.6" cy="19" r="2.6" fill="#fff"/>'],
  ['Notes', 'linear-gradient(#fff 0 26%,#ffd60a 26% 30%,#fffbe8 30%)', '<path d="M8 15h14M8 19.5h14M8 24h9" stroke="#c9c2a6" stroke-width="1.6" stroke-linecap="round"/>'],
  ['Camera', 'linear-gradient(#e4e4e8,#9c9ca3)', '<rect x="5" y="9" width="20" height="14" rx="3" fill="#3a3a3f"/><circle cx="15" cy="16" r="4.2" fill="#9c9ca3" stroke="#1c1c1e" stroke-width="1.6"/><rect x="11" y="6.5" width="8" height="3.5" rx="1" fill="#3a3a3f"/>'],
  ['Maps', 'linear-gradient(135deg,#9ce59a 0 45%,#f2f0e8 45% 55%,#7ec7ff 55%)', '<path d="M15 6c-3.6 0-6 2.6-6 5.8 0 4.3 6 11.2 6 11.2s6-6.9 6-11.2C21 8.6 18.6 6 15 6z" fill="#ff3b30"/><circle cx="15" cy="12" r="2.2" fill="#fff"/>'],
  ['Photos', '#fff', '<g transform="translate(15 15)"><ellipse rx="3.2" ry="6" cy="-5" fill="#ffb800" opacity=".9"/><ellipse rx="3.2" ry="6" cy="-5" fill="#ff7a00" opacity=".85" transform="rotate(45)"/><ellipse rx="3.2" ry="6" cy="-5" fill="#ff3b6b" opacity=".85" transform="rotate(90)"/><ellipse rx="3.2" ry="6" cy="-5" fill="#c44dff" opacity=".85" transform="rotate(135)"/><ellipse rx="3.2" ry="6" cy="-5" fill="#4f6bff" opacity=".85" transform="rotate(180)"/><ellipse rx="3.2" ry="6" cy="-5" fill="#22b8ff" opacity=".85" transform="rotate(225)"/><ellipse rx="3.2" ry="6" cy="-5" fill="#2dd36f" opacity=".85" transform="rotate(270)"/><ellipse rx="3.2" ry="6" cy="-5" fill="#b8e000" opacity=".85" transform="rotate(315)"/></g>'],
  ['Settings', 'linear-gradient(#a8a8ae,#6c6c72)', '<circle cx="15" cy="15" r="7.2" ' + JM_G.replace('#fff', '#2c2c2e').replace('2.2', '3.4') + ' stroke-dasharray="2.4 2.2"/><circle cx="15" cy="15" r="5.2" fill="#d8d8dc"/><circle cx="15" cy="15" r="2" fill="#6c6c72"/>']
];
/* Same hash as jiggle() in LayoutGrid.svelte: each icon's own start in the wiggle, 0 to 0.99 s in. */
function jmPhase(id) {
  var h = 2166136261;
  for (var i = 0; i < id.length; i++) h = Math.imul(h ^ id.charCodeAt(i), 16777619);
  h = Math.imul(h ^ (h >>> 13), 2246822507) >>> 0;
  return (-(h % 100) / 100).toFixed(2) + 's';
}
demos['jiggle-mode'] = function (st, x) {
  st.innerHTML = '<div class="jm"><div class="jm-bar"><span class="jm-plus" aria-hidden="true">+</span><button type="button" class="jm-btn">Edit</button></div>' +
    '<div class="jm-grid" role="list" aria-label="Home screen"></div><p class="jm-hint">Hold an icon, then drag to rearrange.</p></div>';
  var root = st.firstChild, grid = $('.jm-grid', root), btn = $('.jm-btn', root), hint = $('.jm-hint', root), T = iosLater();
  var HINT_IDLE = 'Hold an icon, then drag to rearrange.', HINT_EDIT = 'Drag to rearrange. Tap a minus to remove.';
  var HOLD_MS = 450, PRESS_MS = 150, SLOP = 8, PICK = 3, DWELL = 180;
  /* Apple-style spring: response 0.35 s, damping ratio 0.8 (unit mass) */
  var RESP = 0.35, DAMP = 0.8, K = Math.pow(2 * Math.PI / RESP, 2), C = 4 * Math.PI * DAMP / RESP;
  var now = function () { return performance.now(); };
  var apps = JM_APPS.map(function (d, i) {
    var a = document.createElement('div');
    a.className = 'jm-app'; a.setAttribute('role', 'listitem'); a.setAttribute('aria-label', d[0]);
    a.style.setProperty('--jiggle-at', jmPhase(d[0]));
    a.style.setProperty('--jm-badge', (i * 0.018).toFixed(3) + 's');
    a.innerHTML = '<div class="jm-wig"><div class="jm-icw"><button type="button" class="jm-del" tabindex="-1" aria-label="Remove ' + d[0] + '"></button>' +
      '<span class="jm-ic" style="background:' + d[1] + '"><svg viewBox="0 0 30 30" aria-hidden="true">' + d[2] + '</svg></span></div><span class="jm-name">' + d[0] + '</span></div>';
    grid.appendChild(a);
    return { el: a, icw: $('.jm-icw', a), nm: $('.jm-name', a), name: d[0], x: 0, y: 0, vx: 0, vy: 0, tx: 0, ty: 0, gone: false, rmT: 0 };
  });
  var order = apps.slice();  // reading order, removed apps keep their place in it
  function shown() { return order.filter(function (a) { return !a.gone; }); }

  /* ---------- layout: 4 x 2 slots that fill the tile ---------- */
  var L = { cell: 80, icon: 56, pitch: 90, top: 0, w: 320, h: 180 };
  function layout() {
    var W = grid.clientWidth, H = grid.clientHeight;
    if (!W || !H) return;
    var cell = W / 4, lab = 20;  // 5 px gap + 15 px label
    var icon = Math.round(Math.max(40, Math.min(62, cell * 0.7, (H - 2 * lab - 12) / 2)));
    var row = icon + lab, gap = Math.max(8, Math.min(26, H - 2 * row - 10));
    L = { cell: cell, icon: icon, pitch: row + gap, top: Math.max(0, (H - 2 * row - gap) / 2) - 2, w: W, h: H };
    root.style.setProperty('--jm-cell', cell + 'px');
    root.style.setProperty('--jm-icon', icon + 'px');
    retarget(true);
  }
  function slot(i) { return [(i % 4) * L.cell, L.top + Math.floor(i / 4) * L.pitch]; }
  function place(a) { a.el.style.transform = 'translate3d(' + a.x.toFixed(2) + 'px,' + a.y.toFixed(2) + 'px,0)'; }
  function snapTo(a) { a.x = a.tx; a.y = a.ty; a.vx = a.vy = 0; place(a); a.settle = false; a.el.classList.remove('jm-settling'); }
  function retarget(snap) {
    shown().forEach(function (a, i) {
      var p = slot(i); a.tx = p[0]; a.ty = p[1];
      if ((snap || RM) && !(drag && drag.a === a)) snapTo(a);
    });
    kick();
  }

  /* ---------- springs: frame-rate independent (fixed 1/240 s substeps), interruptible, keep velocity ---------- */
  var raf = 0, last = 0, inView = true;
  function kick() { if (!raf && inView) { last = 0; raf = requestAnimationFrame(tick); } }
  function step(a, dt) {
    var n = Math.max(1, Math.ceil(dt * 240)), h = dt / n;
    for (var i = 0; i < n; i++) {
      a.vx += (-K * (a.x - a.tx) - C * a.vx) * h; a.x += a.vx * h;
      a.vy += (-K * (a.y - a.ty) - C * a.vy) * h; a.y += a.vy * h;
    }
    if (Math.abs(a.x - a.tx) < 0.05 && Math.abs(a.y - a.ty) < 0.05 && Math.abs(a.vx) < 3 && Math.abs(a.vy) < 3) { snapTo(a); return false; }
    place(a);
    return true;
  }
  function tick(t) {
    raf = 0;
    var dt = last ? Math.min(0.05, (t - last) / 1000) : 1 / 60; last = t;
    var busy = false;
    apps.forEach(function (a) {
      if (drag && drag.a === a) return;
      if (a.settle || a.x !== a.tx || a.y !== a.ty || a.vx || a.vy) busy = step(a, dt) || busy;
    });
    if (drag) { busy = true; dwell(); }
    if (busy) raf = requestAnimationFrame(tick);
  }

  /* ---------- drag: follows the pointer 1:1, others make room after a short dwell ---------- */
  var drag = null, relayout = false;
  function gridPt(cx, cy) { var r = grid.getBoundingClientRect(); return [cx - r.left, cy - r.top]; }
  function lift(a, gx, gy, id, demo) {
    if (drag) drop(false);  // one drag at a time, so no icon is ever left lifted
    a.el.classList.remove('jm-holding', 'jm-settling');
    drag = { a: a, id: id, gx: gx - a.x, gy: gy - a.y, s: [], before: order.slice(), pend: -1, pendT: 0, demo: !!demo };
    a.vx = a.vy = 0;
    a.el.classList.add('jm-lifted'); root.classList.add('jm-dragging');
    sample(gx, gy); kick();
  }
  function follow(gx, gy) {
    var a = drag.a;
    var m = (L.cell - L.icon) / 2;  // the icon sits centred in its cell
    a.x = Math.max(-m - 6, Math.min(L.w - L.cell + m + 6, gx - drag.gx));
    a.y = Math.max(-L.icon * 0.15, Math.min(L.h - L.icon - 6, gy - drag.gy));
    place(a); sample(gx, gy);
  }
  function sample(gx, gy) {
    var t = now(), s = drag.s; s.push([t, gx, gy]);
    while (s.length > 2 && t - s[0][0] > 100) s.shift();
  }
  function releaseV(d) {
    var s = d.s, t = now(); if (s.length < 2) return [0, 0];
    var b = s[s.length - 1]; if (t - b[0] > 60) return [0, 0];
    var a = s[0], dt = (b[0] - a[0]) / 1000; if (dt < 0.008) return [0, 0];
    var cl = function (v) { return Math.max(-2500, Math.min(2500, v)); };
    return [cl((b[1] - a[1]) / dt), cl((b[2] - a[2]) / dt)];
  }
  function hovered() {
    var a = drag.a, cx = a.x + L.cell / 2, cy = a.y + L.icon / 2, n = shown().length, best = -1, bd = 1e9;
    for (var i = 0; i < n; i++) {
      var p = slot(i), d = Math.hypot(p[0] + L.cell / 2 - cx, p[1] + L.icon / 2 - cy);
      if (d < bd) { bd = d; best = i; }
    }
    return best;
  }
  function dwell() {
    var cur = shown().indexOf(drag.a), s = hovered(), t = now();
    if (s < 0 || s === cur) { drag.pend = -1; return; }
    if (s !== drag.pend) { drag.pend = s; drag.pendT = t; return; }
    if (t - drag.pendT >= DWELL) { moveSlot(drag.a, s); drag.pend = -1; }
  }
  function moveSlot(a, to) {
    var vis = shown(), k = 0;
    vis.splice(vis.indexOf(a), 1); vis.splice(to, 0, a);
    order = order.map(function (o) { return o.gone ? o : vis[k++]; });
    retarget(false);
  }
  function drop(cancel) {
    if (!drag) return;
    var d = drag, a = d.a;
    if (!cancel) { var s = hovered(), cur = shown().indexOf(a); if (s >= 0 && s !== cur) moveSlot(a, s); }  // a quick flick still lands where it was let go
    drag = null;
    if (cancel) order = d.before;
    if (!d.demo) lastUser = now();
    var v = releaseV(d); a.vx = v[0]; a.vy = v[1];
    a.el.classList.remove('jm-lifted'); a.el.classList.add('jm-settling'); a.settle = true;
    root.classList.remove('jm-dragging');
    if (d.demo) stopDemoPath();
    retarget(false);
    unlisten();
    if (relayout) { relayout = false; layout(); }
  }

  /* ---------- editing ---------- */
  /* userEditing: the person, not the idle demo, owns edit mode; the demo never touches it then */
  var editing = false, userEditing = false, stopT = 0, lastUser = -1e9;
  function own() { if (editing && !userEditing) { userEditing = true; root.classList.add('jm-user'); } }
  function setEditing(on, user) {
    if (user) lastUser = now();
    if (on && user) { userEditing = true; root.classList.add('jm-user'); }
    if (on === editing) return;
    if (!on) {
      stopHold(); clearPress(); drop(false); unlisten();
      if (userEditing) lastUser = now() + 3000;  // after a real edit session the demo waits 8 s, not 5
      userEditing = false; root.classList.remove('jm-user');
    }
    editing = on;
    T.clear(stopT);
    btn.textContent = on ? 'Done' : 'Edit'; btn.classList.toggle('jm-done', on);
    hint.textContent = on ? HINT_EDIT : HINT_IDLE;
    apps.forEach(function (a) { $('.jm-del', a.el).tabIndex = on ? 0 : -1; a.el.tabIndex = on ? 0 : -1; });
    if (on) {
      if (!RM) apps.forEach(function (a) { a.el.classList.add('jm-run'); });
      void root.offsetWidth;  // start the clocks at amp 0, then ease the amp in
      root.classList.add('jm-editing');
    } else {
      root.classList.remove('jm-editing');
      // the amp eases to zero first (0.25 s), then the clocks stop, so nothing jumps
      stopT = T.set(function () { apps.forEach(function (a) { a.el.classList.remove('jm-run'); }); }, 300);
      restoreAll();
    }
  }
  x.on(btn, 'click', function () { setEditing(!editing, true); });

  function remove(a) {
    if (!editing || a.gone || a.rmT || (drag && drag.a === a)) return;
    a.el.classList.add('jm-gone');
    var opt = { duration: RM ? 120 : 220, easing: 'cubic-bezier(.4,0,.8,.4)', fill: 'forwards' };
    a.icw.animate([{ transform: 'none', opacity: 1 }, { transform: RM ? 'none' : 'scale(.2)', opacity: 0 }], opt);
    a.nm.animate([{ opacity: 1 }, { opacity: 0 }], opt);
    a.rmT = T.set(function () { a.rmT = 0; a.gone = true; a.el.style.visibility = 'hidden'; retarget(false); }, opt.duration);
  }
  function restoreAll() {
    var back = apps.filter(function (a) { return a.gone || a.rmT; });
    if (!back.length) return;
    back.forEach(function (a) {
      T.clear(a.rmT); a.rmT = 0; a.pop = a.gone; a.gone = false;
      a.el.classList.remove('jm-gone'); a.el.style.visibility = '';
      a.icw.getAnimations().forEach(function (n) { n.cancel(); });
      a.nm.getAnimations().forEach(function (n) { n.cancel(); });
    });
    retarget(false);
    back.forEach(function (a, i) {
      if (!a.pop) return;
      snapTo(a);
      if (RM) return;
      var d = { duration: 420, delay: 120 + i * 40, easing: 'cubic-bezier(.34,1.56,.64,1)', fill: 'backwards' };
      a.icw.animate([{ transform: 'scale(.2)', opacity: 0 }, { transform: 'none', opacity: 1 }], d);
      a.nm.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 300, delay: d.delay, fill: 'backwards' });
    });
  }

  /* ---------- pointer input: mouse, pen and touch ---------- */
  var hold = null, press = null, listening = false;
  function listen() {
    if (listening) return; listening = true;
    window.addEventListener('pointermove', onMove); window.addEventListener('pointerup', onUp); window.addEventListener('pointercancel', onCancel);
    window.addEventListener('keydown', onKey, true); window.addEventListener('blur', onBlur);
  }
  function unlisten(force) {
    if (!listening || (!force && (hold || press || (drag && !drag.demo)))) return; listening = false;
    window.removeEventListener('pointermove', onMove); window.removeEventListener('pointerup', onUp); window.removeEventListener('pointercancel', onCancel);
    window.removeEventListener('keydown', onKey, true); window.removeEventListener('blur', onBlur);
  }
  function capture(a, id) { try { a.el.setPointerCapture(id); } catch (_) {} }
  function clearPress() { if (press) { T.clear(press.t); press = null; } }
  function stopHold() {
    if (!hold) return;
    T.clear(hold.t); hold.a.el.classList.remove('jm-holding'); hold = null; unlisten();
  }
  /* held still for 450 ms (HOLD_MS in the dashboard): edit mode starts and the icon is already in the hand */
  function held() {
    var h = hold; if (!h) return;
    hold = null;
    setEditing(true, true);
    var p = gridPt(h.cx, h.cy);
    lift(h.a, p[0], p[1], h.id);
    capture(h.a, h.id);
  }
  function onMove(e) {
    if (hold && e.pointerId === hold.id) {
      lastUser = now();
      if (Math.hypot(e.clientX - hold.x, e.clientY - hold.y) > SLOP) {
        if (e.pointerType !== 'mouse') return stopHold();  // a finger that moves is scrolling the page
        // a mouse has no scroll to protect: press and drag picks the icon up at once
        var h = hold; T.clear(h.t); hold = null;
        setEditing(true, true);
        var q = gridPt(h.x, h.y); lift(h.a, q[0], q[1], h.id); capture(h.a, h.id);
      } else { hold.cx = e.clientX; hold.cy = e.clientY; return; }
    }
    if (press && e.pointerId === press.id) {
      lastUser = now();
      if (Math.hypot(e.clientX - press.x, e.clientY - press.y) < PICK) return;
      var pa = press.a, p0 = gridPt(press.x, press.y); clearPress();
      lift(pa, p0[0], p0[1], e.pointerId);
    }
    if (drag && !drag.demo && e.pointerId === drag.id) {
      lastUser = now();
      if (e.pointerType === 'mouse' && e.buttons === 0) return drop(false);
      var p = gridPt(e.clientX, e.clientY); follow(p[0], p[1]);
    }
  }
  function onUp(e) {
    if ((hold && e.pointerId === hold.id) || (press && e.pointerId === press.id) || (drag && !drag.demo && e.pointerId === drag.id)) lastUser = now();
    if (hold && e.pointerId === hold.id) stopHold();
    if (press && e.pointerId === press.id) { clearPress(); unlisten(); }
    if (drag && !drag.demo && e.pointerId === drag.id) drop(false);
  }
  function onCancel(e) { onUp(e); }
  function onBlur() { stopHold(); clearPress(); if (drag && !drag.demo) drop(true); unlisten(); }
  function onKey(e) { if (e.key === 'Escape' && drag && !drag.demo) { e.preventDefault(); e.stopPropagation(); drop(true); } } // Esc puts the icon back, and keeps the dialog open

  apps.forEach(function (a) {
    x.on(a.el, 'contextmenu', function (e) { e.preventDefault(); });
    x.on($('.jm-del', a.el), 'click', function (e) { e.stopPropagation(); lastUser = now(); remove(a); });
    x.on(a.el, 'pointerdown', function (e) {
      lastUser = now();
      if (e.button !== 0 || hold || press || (drag && !drag.demo) || a.gone || a.rmT || e.target.closest('.jm-del')) return;
      if (drag) drop(false);  // a running demo drag lets go
      if (!editing) {
        hold = { a: a, id: e.pointerId, x: e.clientX, y: e.clientY, cx: e.clientX, cy: e.clientY, t: T.set(held, HOLD_MS) };
        a.el.classList.add('jm-holding');
      } else {
        // in edit mode the icon lifts as soon as it moves, or after a short still press, as on the phone
        press = { a: a, id: e.pointerId, x: e.clientX, y: e.clientY };
        press.t = T.set(function () { var pr = press; if (!pr || pr.a !== a || drag) return; press = null; var q = gridPt(pr.x, pr.y); lift(a, q[0], q[1], pr.id); }, PRESS_MS);
        capture(a, e.pointerId);
      }
      listen();
    });
    /* outside edit mode the page still scrolls from a tile; once an icon is in the hand the finger drags it instead */
    x.on(a.el, 'touchmove', function (e) { if (((drag && !drag.demo) || press || userEditing) && e.cancelable) e.preventDefault(); }, { passive: false });
    /* keyboard: in edit mode an app takes focus and the arrow keys move it one slot */
    x.on(a.el, 'keydown', function (e) {
      if (!editing || drag || a.gone || a.rmT || e.target !== a.el) return;
      var d = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -4, ArrowDown: 4 }[e.key]; if (!d) return;
      e.preventDefault();
      var n = shown().length, i = shown().indexOf(a), to = i + d;
      if (to < 0 || to >= n) return;
      moveSlot(a, to);
    });
  });
  /* tap on empty space ends editing, as on the phone */
  x.on(root, 'click', function (e) { if (editing && !drag && !e.target.closest('.jm-app, .jm-btn')) setEditing(false, true); });
  x.on(root, 'keydown', function (e) { if (e.key === 'Escape' && editing && !drag) { e.preventDefault(); e.stopPropagation(); setEditing(false, true); btn.focus({ preventScroll: true }); } });
  /* any touch of the tile stops the demo. If the demo was editing: a finger ends that edit mode (so a swipe that
     starts on an icon scrolls, or becomes a normal hold), a mouse, pen or a tap on a minus takes it over */
  x.on(root, 'pointerdown', function (e) {
    lastUser = now(); resetDemo();
    if (!editing || userEditing || e.target.closest('.jm-btn')) return;
    if (e.pointerType === 'touch' && !e.target.closest('.jm-del')) setEditing(false); else own();
  }, true);
  x.on(root, 'keydown', function () { lastUser = now(); resetDemo(); own(); }, true);

  /* ---------- auto-demo when idle: hold, lift, drag across the grid, drop, remove one, Done ---------- */
  var demoStep = 0, demoT = 0, demoA = null, demoRaf = 0, demoFrom = 1, demoTo = 6;
  function center(i) { var p = slot(i); return [p[0] + L.cell / 2, p[1] + L.icon / 2]; }
  function stopDemoPath() { cancelAnimationFrame(demoRaf); demoRaf = 0; }
  function demoPath(ms) {
    var a = center(demoFrom), b = center(demoTo), t0 = now();
    (function f() {
      if (!drag || !drag.demo) return;
      var k = Math.min(1, (now() - t0) / ms), e = k < .5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2;
      var up = Math.sin(Math.PI * e) * L.icon * 0.35;
      follow(a[0] + (b[0] - a[0]) * e, a[1] + (b[1] - a[1]) * e - up);
      if (k < 1) demoRaf = requestAnimationFrame(f);
    })();
  }
  function resetDemo() {
    if (demoA) demoA.el.classList.remove('jm-holding');
    if (drag && drag.demo) drop(false);
    demoStep = 0;
  }
  /* the demo runs only when nobody is using the tile: no hold, press or drag, no edit mode of their own, 5 s idle */
  function demo() {
    demoT = 0;
    if (!inView) return;
    if (hold || press || (drag && !drag.demo) || userEditing || now() - lastUser < 5000) {
      if (demoStep) { resetDemo(); if (editing && !userEditing) setEditing(false); }
      return schedule(1200);
    }
    var steps = [
      function () {
        if (editing) { setEditing(false); return -1; }
        var n = shown().length; if (n < 2) return -1;
        demoFrom = Math.min(demoFrom, n - 1); demoTo = Math.min(demoTo, n - 1);
        if (demoFrom === demoTo) demoTo = demoFrom ? 0 : n - 1;
        demoA = shown()[demoFrom]; demoA.el.classList.add('jm-holding'); return HOLD_MS;
      },
      function () { if (!demoA || demoA.gone || demoA.rmT) return -1; setEditing(true); var c = center(demoFrom); lift(demoA, c[0], c[1], -1, true); return 260; },
      function () {
        if (!drag || !drag.demo) return -1;
        if (RM) { var c = center(demoTo); follow(c[0], c[1]); return 1420; }  // reduced motion: no glide, it lands in one step
        demoPath(1000); return 1000 + 420;
      },
      function () { if (drag && drag.demo) drop(false); return 1300; },
      function () { var c = shown().filter(function (o) { return o !== demoA; }); if (c.length > 1) remove(c[Math.floor(Math.random() * c.length)]); return 1600; },
      function () { setEditing(false); var t = demoFrom; demoFrom = demoTo; demoTo = t; return 3200; }
    ];
    var wait;
    try { wait = steps[demoStep](); } catch (_) { wait = -1; }
    if (wait < 0) { resetDemo(); if (editing && !userEditing) setEditing(false); return schedule(3000); }
    demoStep = (demoStep + 1) % steps.length;
    schedule(wait);
  }
  function schedule(ms) { T.clear(demoT); demoT = T.set(demo, ms); }

  layout();
  schedule(1400);
  if ('ResizeObserver' in window) { var ro = new ResizeObserver(function () { if (drag) { relayout = true; return; } layout(); }); ro.observe(grid); x.offs.push(function () { ro.disconnect(); }); }
  n28Vis(st, x, function (on) {
    inView = on;
    root.classList.toggle('jm-paused', !on);
    if (!on) {
      if (drag && drag.demo) drop(false);
      cancelAnimationFrame(raf); raf = 0;
      apps.forEach(function (a) { if (!(drag && drag.a === a)) snapTo(a); });
    } else {
      kick();
      if (!demoT) schedule(800);
    }
  });
  x.offs.push(function () { T.all(); hold = press = null; drag = null; unlisten(true); cancelAnimationFrame(raf); raf = 0; stopDemoPath(); });
};
CODE['jiggle-mode'] = [
  '<div class="grid"><div class="app" style="--jiggle-at: -0.37s"><div class="wig"><button class="del"></button><span class="icon"></span></div></div>...</div>',
  '',
  '/* three clocks of about 1/8 s, so the motion never reads as one loop (HMS dashboard values) */',
  '@property --amp { syntax: "<angle>"; inherits: false; initial-value: 0deg; }',
  '@property --shift { syntax: "<length>"; inherits: false; initial-value: 0px; }',
  '.wig { transform-origin: 50% 40%; transition: --amp .25s ease, --shift .25s ease; }',
  '.editing .wig {',
  '  --amp: 1.72deg; --shift: .4px;     /* eases in through the registered properties */',
  '  animation:',
  '    wig-x .134s cubic-bezier(.37, 0, .63, 1) var(--jiggle-at) infinite alternate,',
  '    wig-y .142s cubic-bezier(.37, 0, .63, 1) var(--jiggle-at) infinite alternate,',
  '    wig-r .128s cubic-bezier(.37, 0, .63, 1) var(--jiggle-at) infinite alternate;',
  '  animation-composition: replace, add, replace;',
  '}',
  '@keyframes wig-x { from { translate: calc(var(--shift) * -1) 0; } to { translate: var(--shift) 0; } }',
  '@keyframes wig-y { from { translate: 0 calc(var(--shift) * -1); } to { translate: 0 var(--shift); } }',
  '@keyframes wig-r { from { rotate: calc(var(--amp) * -1); } to { rotate: var(--amp); } }',
  '.editing .lifted .wig { --amp: 0deg; --shift: 0px; scale: 1.13; }  /* still in the hand */',
  '@media (prefers-reduced-motion: reduce) { .editing .wig { animation: none; } }',
  '',
  '// each icon starts at its own point of the wiggle: a hash of its id, 0 to -0.99 s',
  'function jiggleAt(id) {',
  '  let h = 2166136261;',
  '  for (const ch of id) h = Math.imul(h ^ ch.charCodeAt(0), 16777619);',
  '  h = Math.imul(h ^ (h >>> 13), 2246822507) >>> 0;',
  '  return -(h % 100) / 100 + "s";',
  '}',
  '',
  '// hold 450 ms to start editing; moving more than 8 px first cancels (the finger is scrolling)',
  'app.addEventListener("pointerdown", e => {',
  '  const x0 = e.clientX, y0 = e.clientY;',
  '  const t = setTimeout(() => { grid.classList.add("editing"); pickUp(app, e); }, 450);',
  '  const move = m => { if (Math.hypot(m.clientX - x0, m.clientY - y0) > 8) end(); };',
  '  const end = () => { clearTimeout(t); removeEventListener("pointermove", move); removeEventListener("pointerup", end); };',
  '  addEventListener("pointermove", move); addEventListener("pointerup", end);',
  '});',
  '',
  '// while dragging: the icon follows 1:1; after 180 ms over another slot the others',
  '// spring to their new places (response .35 s, damping .8), and the drop lands in the nearest slot'
].join('\n');

/* ---------- SF Symbol effects: bounce, wiggle, variable color ---------- */
/* SF Symbols bounce: no travel, the glyph swells and springs back in place. A velocity kick into an Apple-style
   spring (response .3 s, damping ratio .5, mass 1) peaks near 1.25 after about 60 ms, dips once near .96 and rests
   by about 450 ms. Integrated once at a fixed 1/600 s step and baked into keyframes: the same at any refresh rate. */
var SB_BOUNCE = (function () {
  var w = 2 * Math.PI / .3, k = w * w, c = 2 * .5 * w, p = 0, v = 9.6, dt = 1 / 600, out = [], T = .46;
  for (var i = 0, n = Math.round(T / dt); i <= n; i++) {
    if (i % 10 === 0) out.push({ offset: i / n, transform: 'scale(' + (1 + p).toFixed(4) + ')' });
    v += (-k * p - c * v) * dt; p += v * dt;
  }
  out[out.length - 1].transform = 'scale(1)';
  return out;
})();
demos['symbol-bounce'] = function (st, x) {
  var B = [['#ff375f', 'Like', '<path class="sb-shape" d="M16 27.2S4.2 20.3 4.2 11.9A6.6 6.6 0 0 1 16 8a6.6 6.6 0 0 1 11.8 3.9C27.8 20.3 16 27.2 16 27.2z"/>'],
    ['#ffd60a', 'Favourite', '<path class="sb-shape" d="M16 4.2l3.6 7.4 8.1 1.2-5.9 5.7 1.4 8.1L16 22.8l-7.2 3.8 1.4-8.1-5.9-5.7 8.1-1.2z"/>'],
    ['#0a84ff', 'Save', '<path class="sb-shape" d="M9 4.5h14a1.6 1.6 0 0 1 1.6 1.6v21.1L16 21.6l-8.6 5.6V6.1A1.6 1.6 0 0 1 9 4.5z"/>'],
    ['#30d158', 'Done', '<circle class="sb-shape" cx="16" cy="16" r="11.6"/><path class="sb-tick" d="M10.8 16.4l3.6 3.6 7-7.4"/>']];
  st.innerHTML = '<div class="sb"><div class="sb-card">' + B.map(function (b) {
    return '<button type="button" class="sb-btn" style="--sb-c:' + b[0] + '" aria-pressed="false" aria-label="' + b[1] + '"><svg viewBox="0 0 32 32" aria-hidden="true">' + b[2] + '</svg><span>' + b[1] + '</span></button>';
  }).join('') + '</div><p class="sb-hint">Tap an icon: it bounces once to confirm.</p></div>';
  var btns = [].slice.call(st.querySelectorAll('.sb-btn')), T = iosLater(), lastUser = -1e9, i = 0, timer = 0, vis = true;
  function bounce(b) {
    var svg = $('svg', b);
    svg.getAnimations().forEach(function (a) { a.cancel(); });
    if (RM) { svg.animate([{ opacity: .45 }, { opacity: 1 }], { duration: 200, easing: 'ease-out' }); return; }
    svg.animate(SB_BOUNCE, { duration: 460, easing: 'linear' });
    // layers follow 30 ms late, as SF Symbols do "by layer": the tick inside Done lands a beat after its ring
    var tick = $('.sb-tick', svg);
    if (tick) { tick.getAnimations().forEach(function (a) { a.cancel(); }); tick.animate([{ transform: 'scale(.9)' }, { transform: 'scale(1.06)' }, { transform: 'scale(1)' }], { duration: 260, delay: 30, easing: 'cubic-bezier(.3,.7,.4,1)' }); }
  }
  function toggle(b) { b.setAttribute('aria-pressed', b.getAttribute('aria-pressed') !== 'true'); bounce(b); }
  btns.forEach(function (b) { x.on(b, 'click', function () { lastUser = performance.now(); toggle(b); }); });
  /* idle: tap the icons in turn, so each fills and then empties again */
  function tick() {
    timer = 0;
    if (!vis) return;
    if (performance.now() - lastUser > 4000) { toggle(btns[i % btns.length]); i++; }
    timer = T.set(tick, i % btns.length === 0 ? 2200 : 900);
  }
  n28Vis(st, x, function (on) { vis = on; if (on && !timer) timer = T.set(tick, 700); });
  x.offs.push(T.all);
};
CODE['symbol-bounce'] = [
  '<button class="sym" aria-pressed="false" aria-label="Like"><svg viewBox="0 0 32 32">...</svg></button>',
  '',
  '// bake an Apple-style spring (response .3 s, damping ratio .5) into keyframes once:',
  '// a velocity kick peaks near scale 1.25, dips once to about .96, rests by 450 ms',
  'const BOUNCE = (() => {',
  '  const w = 2 * Math.PI / .3, k = w * w, c = 2 * .5 * w, dt = 1 / 600, n = Math.round(.46 / dt), out = [];',
  '  let x = 0, v = 9.6;',
  '  for (let i = 0; i <= n; i++) {',
  '    if (i % 10 === 0) out.push({ offset: i / n, transform: `scale(${1 + x})` });',
  '    v += (-k * x - c * v) * dt; x += v * dt;',
  '  }',
  '  out.at(-1).transform = "scale(1)";',
  '  return out;',
  '})();',
  '',
  'btn.addEventListener("click", () => {',
  '  btn.setAttribute("aria-pressed", btn.getAttribute("aria-pressed") !== "true");',
  '  const svg = btn.querySelector("svg");',
  '  svg.getAnimations().forEach(a => a.cancel()); // a fast re-tap starts over',
  '  svg.animate(BOUNCE, { duration: 460, easing: "linear" }); // no travel: it swells in place',
  '});'
].join('\n');

/* a decaying rock about the centre, played once; an arrow nudges along its direction instead */
var SW_S = 'cubic-bezier(.37, 0, .63, 1)';
function swRock(a) {
  return [
    { offset: 0, transform: 'rotate(0deg)', easing: 'cubic-bezier(.3, 0, .5, 1)' },
    { offset: .16, transform: 'rotate(' + (-a) + 'deg)', easing: SW_S },
    { offset: .38, transform: 'rotate(' + (a * .83) + 'deg)', easing: SW_S },
    { offset: .58, transform: 'rotate(' + (-a * .5) + 'deg)', easing: SW_S },
    { offset: .78, transform: 'rotate(' + (a * .22) + 'deg)', easing: SW_S },
    { offset: 1, transform: 'rotate(0deg)' }
  ];
}
var SW_NUDGE = [
  { offset: 0, transform: 'translateX(0)', easing: 'cubic-bezier(.3, 0, .5, 1)' },
  { offset: .18, transform: 'translateX(5px)', easing: SW_S },
  { offset: .4, transform: 'translateX(-2.5px)', easing: SW_S },
  { offset: .62, transform: 'translateX(2.5px)', easing: SW_S },
  { offset: .82, transform: 'translateX(-.8px)', easing: SW_S },
  { offset: 1, transform: 'translateX(0)' }
];
demos['symbol-wiggle'] = function (st, x) {
  st.innerHTML = '<div class="sw"><div class="sw-row">' +
    '<button type="button" class="sw-btn" data-kind="mail" aria-label="Mail: new message"><span class="sw-ic"><svg viewBox="0 0 32 32" aria-hidden="true"><g class="sw-g"><rect x="4.5" y="8" width="23" height="16.5" rx="3" fill="#ededec"/><path d="M5.6 9.6L16 17.4l10.4-7.8" fill="none" stroke="#1d1d24" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></g></svg><b class="sw-badge" aria-hidden="true"></b></span><span class="sw-l">Mail</span></button>' +
    '<button type="button" class="sw-btn" data-kind="arrow" aria-label="Forward"><span class="sw-ic"><svg viewBox="0 0 32 32" aria-hidden="true"><g class="sw-g"><path d="M5.5 16h19M17.5 8.5L25 16l-7.5 7.5" fill="none" stroke="#ededec" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></g></svg></span><span class="sw-l">Next</span></button>' +
    '<button type="button" class="sw-btn" data-kind="phone" aria-label="Incoming call"><span class="sw-ic sw-green"><svg viewBox="0 0 32 32" aria-hidden="true"><g class="sw-g"><path d="M10.6 5.5l2.6 4.9c.4.8.2 1.7-.5 2.2l-1.6 1.3c1 2.6 3.2 4.9 5.9 6l1.3-1.6c.5-.7 1.4-.9 2.2-.5l4.9 2.6c.8.4 1.1 1.3.8 2.1l-.8 2c-.6 1.5-2.2 2.4-3.8 2C14.5 25.3 6.7 17.5 5.5 10.4c-.3-1.6.5-3.2 2-3.8l2-.8c.4-.2.8-.3 1.1-.3z" fill="#fff"/></g></svg></span><span class="sw-l">Call</span></button>' +
    '</div><p class="sw-hint">Tap an icon: it wiggles once to catch your eye.</p></div>';
  var btns = [].slice.call(st.querySelectorAll('.sw-btn')), badge = $('.sw-badge', st), T = iosLater();
  var count = 0, lastUser = -1e9, i = 0, timer = 0, vis = true;
  function wiggle(b) {
    var g = $('.sw-g', b), k = b.dataset.kind;
    g.getAnimations().forEach(function (a) { a.cancel(); });
    if (k === 'mail') {
      count = count >= 3 ? 0 : count + 1;   // the fourth tap clears the badge again
      if (count) { badge.textContent = count; badge.classList.add('sw-on'); } else badge.classList.remove('sw-on');
      if (count) { badge.getAnimations().forEach(function (a) { a.cancel(); }); if (!RM && count > 1) badge.animate([{ transform: 'scale(1)' }, { transform: 'scale(1.25)' }, { transform: 'scale(1)' }], { duration: 260, easing: 'cubic-bezier(.3,1.4,.5,1)' }); }
    }
    if (RM) { g.animate([{ opacity: .4 }, { opacity: 1 }], { duration: 220, easing: 'ease-out' }); return; }
    if (k === 'arrow') g.animate(SW_NUDGE, { duration: 560 });
    else g.animate(swRock(12), { duration: 600 });
  }
  btns.forEach(function (b) { x.on(b, 'click', function () { lastUser = performance.now(); wiggle(b); }); });
  function tick() {
    timer = 0;
    if (!vis) return;
    if (performance.now() - lastUser > 4000) { wiggle(btns[i % 3]); i++; }
    timer = T.set(tick, i % 3 === 0 ? 2400 : 1300);
  }
  n28Vis(st, x, function (on) { vis = on; if (on && !timer) timer = T.set(tick, 700); });
  x.offs.push(T.all);
};
CODE['symbol-wiggle'] = [
  '<button class="sym" aria-label="Mail"><svg viewBox="0 0 32 32"><g class="glyph">...</g></svg></button>',
  '',
  '.glyph { transform-box: view-box; transform-origin: 50% 50%; } /* rock about the centre */',
  '',
  '// each swing is smaller than the last, sine eased between them, about 0.6 s in all',
  'const S = "cubic-bezier(.37, 0, .63, 1)";',
  'const rock = a => [0, -a, a * .83, -a * .5, a * .22, 0].map((d, i) =>',
  '  ({ offset: [0, .16, .38, .58, .78, 1][i], transform: `rotate(${d}deg)`, easing: S }));',
  '// a directional symbol nudges along its direction instead',
  'const nudge = [0, 5, -2.5, 2.5, -.8, 0].map((d, i) =>',
  '  ({ offset: [0, .18, .4, .62, .82, 1][i], transform: `translateX(${d}px)`, easing: S }));',
  '',
  'function wiggle(glyph, isArrow) {',
  '  glyph.getAnimations().forEach(a => a.cancel());',
  '  if (matchMedia("(prefers-reduced-motion: reduce)").matches)',
  '    return glyph.animate([{ opacity: .4 }, { opacity: 1 }], 220);',
  '  glyph.animate(isArrow ? nudge : rock(12), isArrow ? 560 : 600);',
  '}',
  '// play it once on a state change, such as a new message arriving'
].join('\n');

demos['variable-color-fill'] = function (st, x) {
  st.innerHTML = '<div class="vc"><div class="vc-seg" role="radiogroup" aria-label="Fill mode"><span class="vc-thumb" aria-hidden="true"></span>' +
    '<button type="button" role="radio" aria-checked="true" data-mode="iterative">Iterative</button><button type="button" role="radio" aria-checked="false" data-mode="cumulative">Cumulative</button></div>' +
    '<div class="vc-cards"><button type="button" class="vc-card vc-wifi" aria-label="Wi-Fi, searching. Tap to connect"><svg viewBox="0 0 40 32" aria-hidden="true">' +
    '<circle class="vc-l" cx="20" cy="26" r="2.9"/><path class="vc-l" d="M14.6 20.6a7.6 7.6 0 0 1 10.8 0"/><path class="vc-l" d="M10.4 16.4a13.6 13.6 0 0 1 19.2 0"/><path class="vc-l" d="M6.2 12.2a19.6 19.6 0 0 1 27.6 0"/></svg>' +
    '<span class="vc-t">Searching</span></button><div class="vc-card vc-vol"><svg viewBox="0 0 40 32" aria-hidden="true">' +
    '<path class="vc-base" d="M5 12.4h4.6L15.8 7v18l-6.2-5.4H5a1.2 1.2 0 0 1-1.2-1.2v-4.8A1.2 1.2 0 0 1 5 12.4z"/><path class="vc-l" d="M20.2 12.6a4.6 4.6 0 0 1 0 6.8"/><path class="vc-l" d="M24.2 9.2a9.6 9.6 0 0 1 0 13.6"/><path class="vc-l" d="M28.2 5.8a14.6 14.6 0 0 1 0 20.4"/></svg>' +
    '<input class="vc-range" type="range" min="0" max="100" value="60" aria-label="Volume"></div></div></div>';
  var root = st.firstChild, seg = $('.vc-seg', root), wifi = $('.vc-wifi', root), wl = [].slice.call(wifi.querySelectorAll('.vc-l'));
  var label = $('.vc-t', wifi), range = $('.vc-range', root), vl = [].slice.call(root.querySelectorAll('.vc-vol .vc-l')), T = iosLater();
  var OFF = .28, mode = 'iterative', connected = false, visible = true, anims = [], lastUser = -1e9;
  /* Searching: one shared clock. Iterative lights one layer at a time, inside out, each fading up fast and down
     slower (1.2 s). Cumulative adds layer after layer, holds all, then clears (1.5 s). */
  function stopLoop() { anims.forEach(function (a) { a.cancel(); }); anims = []; }
  function startLoop() {
    stopLoop();
    if (connected) return;
    if (RM) { wl.forEach(function (l, i) { l.style.opacity = i < 2 ? 1 : OFF; }); return; }
    wl.forEach(function (l) { l.style.opacity = ''; });
    var n = wl.length, D = mode === 'iterative' ? 1200 : 1500;
    wl.forEach(function (l, i) {
      var k;
      if (mode === 'iterative') {
        var s = i / n * .8, p = s + .14, e = s + .42;
        k = [{ offset: 0, opacity: OFF }, { offset: s, opacity: OFF, easing: 'cubic-bezier(.3,0,.2,1)' }, { offset: p, opacity: 1, easing: 'cubic-bezier(.4,0,.6,1)' }, { offset: Math.min(e, .99), opacity: OFF }, { offset: 1, opacity: OFF }];
      } else {
        var on = i / n * .6;
        k = [{ offset: 0, opacity: OFF }, { offset: on, opacity: OFF, easing: 'cubic-bezier(.3,0,.2,1)' }, { offset: on + .08, opacity: 1 }, { offset: .78, opacity: 1, easing: 'cubic-bezier(.4,0,.6,1)' }, { offset: .92, opacity: OFF }, { offset: 1, opacity: OFF }];
      }
      var a = l.animate(k, { duration: D, iterations: Infinity });
      if (!visible) a.pause();
      anims.push(a);
    });
  }
  function setMode(m, user) {
    if (user) lastUser = performance.now();
    if (m === mode) return;
    mode = m;
    seg.classList.toggle('vc-c', m === 'cumulative');
    seg.querySelectorAll('button').forEach(function (b) { b.setAttribute('aria-checked', b.dataset.mode === m ? 'true' : 'false'); });
    if (connected) setConnected(false); else startLoop();
  }
  function setConnected(on) {
    connected = on;
    wifi.classList.toggle('vc-on', on);
    label.textContent = on ? 'Connected' : 'Searching';
    wifi.setAttribute('aria-label', on ? 'Wi-Fi, connected. Tap to search again' : 'Wi-Fi, searching. Tap to connect');
    if (on) { // hand over from the running loop without a jump: freeze each layer where it is, then fade to full
      wl.forEach(function (l) { l.style.opacity = getComputedStyle(l).opacity; });
      stopLoop();
      void wifi.offsetWidth;
      wl.forEach(function (l) { l.style.opacity = ''; });
    } else startLoop();
  }
  x.on(seg, 'click', function (e) { var b = e.target.closest('button'); if (b) setMode(b.dataset.mode, true); });
  x.on(wifi, 'click', function () { lastUser = performance.now(); setConnected(!connected); });
  /* volume: cumulative by value, a layer lights when the level passes its threshold (1/3, 2/3, 3/3) */
  function paint() {
    var v = +range.value / 100;
    range.style.setProperty('--vc-p', range.value + '%');
    vl.forEach(function (l, i) { l.classList.toggle('vc-lit', v > i / vl.length + .001); });
  }
  x.on(range, 'input', function () { lastUser = performance.now(); tween = null; paint(); });
  paint();
  /* idle: the volume glides to a new level now and then; Wi-Fi connects and drops again */
  var tween = null, raf = 0, timer = 0, step = 0, LEVELS = [10, 45, 100, 72, 28, 60];
  function frame(t) {
    raf = 0;
    if (!tween || !visible) return;
    var k = Math.min(1, (t - tween.t0) / tween.d), e = k < .5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2;
    range.value = Math.round(tween.a + (tween.b - tween.a) * e); paint();
    if (k < 1) raf = requestAnimationFrame(frame); else tween = null;
  }
  function glide(to) {
    if (RM) { range.value = to; paint(); return; }
    tween = { a: +range.value, b: to, t0: performance.now(), d: 700 };
    if (!raf) raf = requestAnimationFrame(frame);
  }
  function tick() {
    timer = 0;
    if (!visible) return;
    if (performance.now() - lastUser > 5000 && document.activeElement !== range) {
      glide(LEVELS[step % LEVELS.length]);
      if (step % 6 === 2) setConnected(true);
      if (step % 6 === 4) setConnected(false);
      if (step % 12 === 5) setMode(mode === 'iterative' ? 'cumulative' : 'iterative');
      step++;
    }
    timer = T.set(tick, 1700);
  }
  startLoop();
  n28Vis(st, x, function (on) {
    visible = on;
    anims.forEach(function (a) { if (on) a.play(); else a.pause(); });
    if (on) { if (!timer) timer = T.set(tick, 800); if (tween && !raf) { tween.t0 = performance.now(); tween.a = +range.value; raf = requestAnimationFrame(frame); } }
  });
  x.offs.push(function () { T.all(); stopLoop(); cancelAnimationFrame(raf); raf = 0; });
};
CODE['variable-color-fill'] = [
  '<svg viewBox="0 0 40 32"><!-- one element per layer, inside out -->',
  '  <circle class="layer" cx="20" cy="26" r="2.9"/>',
  '  <path class="layer" d="M14.6 20.6a7.6 7.6 0 0 1 10.8 0"/>',
  '  <path class="layer" d="M10.4 16.4a13.6 13.6 0 0 1 19.2 0"/>',
  '  <path class="layer" d="M6.2 12.2a19.6 19.6 0 0 1 27.6 0"/>',
  '</svg>',
  '',
  '.layer { opacity: .28; } /* iOS draws inactive layers at about 30 % */',
  '.layer.lit { opacity: 1; transition: opacity .18s ease-out; }',
  '',
  '// searching: one shared clock, each layer offset along it',
  'function search(layers, mode) {',
  '  const n = layers.length, OFF = .28;',
  '  return layers.map((l, i) => {',
  '    const s = i / n * (mode === "iterative" ? .8 : .6);',
  '    const k = mode === "iterative"',
  '      ? [{ offset: 0, opacity: OFF }, { offset: s, opacity: OFF }, { offset: s + .14, opacity: 1 },',
  '         { offset: Math.min(s + .42, .99), opacity: OFF }, { offset: 1, opacity: OFF }]  // one at a time',
  '      : [{ offset: 0, opacity: OFF }, { offset: s, opacity: OFF }, { offset: s + .08, opacity: 1 },',
  '         { offset: .78, opacity: 1 }, { offset: .92, opacity: OFF }, { offset: 1, opacity: OFF }]; // build up, hold, clear',
  '    return l.animate(k, { duration: mode === "iterative" ? 1200 : 1500, iterations: Infinity });',
  '  });',
  '}',
  '',
  '// a level: a layer lights once the value passes its share',
  'range.addEventListener("input", () => {',
  '  const v = range.value / 100;',
  '  volLayers.forEach((l, i) => l.classList.toggle("lit", v > i / volLayers.length + .001));',
  '});'
].join('\n');

/* ---------- long-press lift ---------- */
/* Springs set the way Apple sets them: response (seconds per swing) and damping ratio. stiffness = (2 pi / response)^2,
   damping = 4 pi zeta / response, mass 1. Fixed 1/240 s steps, and a retarget keeps the velocity. */
function IosSpring(p) { this.x = p; this.v = 0; this.to = p; this.k = 0; this.c = 0; }
IosSpring.prototype.set = function (to, response, zeta) { this.to = to; this.k = Math.pow(2 * Math.PI / response, 2); this.c = 4 * Math.PI * zeta / response; };
IosSpring.prototype.step = function (dt) { var a = -this.k * (this.x - this.to) - this.c * this.v; this.v += a * dt; this.x += this.v * dt; };
IosSpring.prototype.rest = function () { return Math.abs(this.x - this.to) < 1e-4 && Math.abs(this.v) < 1e-3; };
demos['long-press-lift'] = function (st, x) {
  var PH = [['Dawn', '#ffb36b', '#ff6f91', '#5b2a6e'], ['Fjord', '#8fd3ff', '#3f7fd9', '#1f3b5c'], ['Meadow', '#ffe28a', '#9be15d', '#2f6b3a'],
    ['Night', '#5b4bd6', '#1b1a4a', '#0d0c22'], ['Desert', '#ffd0a1', '#f08a4b', '#8a3b1e'], ['Glacier', '#e8f6ff', '#9fc9e8', '#4a6f8c']];
  st.innerHTML = '<div class="lp"><div class="lp-grid">' + PH.map(function (p) {
    return '<div class="lp-card" tabindex="0" role="button" aria-haspopup="menu" aria-label="Photo: ' + p[0] + '" style="--lp-a:' + p[1] + ';--lp-b:' + p[2] + ';--lp-h:' + p[3] + '"></div>';
  }).join('') + '</div><div class="lp-dim" aria-hidden="true"></div><ul class="lp-menu" role="menu" aria-label="Photo actions">' +
    '<li role="menuitem" tabindex="-1">Copy<svg viewBox="0 0 20 20" aria-hidden="true"><rect x="6.5" y="6.5" width="9" height="10" rx="2"/><path d="M4.5 13V5.5a2 2 0 0 1 2-2H12"/></svg></li>' +
    '<li role="menuitem" tabindex="-1">Share<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M10 12.5V3M6.8 6.2L10 3l3.2 3.2M6.5 9H5.5a1.5 1.5 0 0 0-1.5 1.5v5A1.5 1.5 0 0 0 5.5 17h9a1.5 1.5 0 0 0 1.5-1.5v-5A1.5 1.5 0 0 0 14.5 9h-1"/></svg></li>' +
    '<li role="menuitem" tabindex="-1" class="lp-red">Delete<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M4 5.5h12M8 5.5V4h4v1.5M5.5 5.5l.8 10.2a1.5 1.5 0 0 0 1.5 1.3h4.4a1.5 1.5 0 0 0 1.5-1.3l.8-10.2"/></svg></li>' +
    '</ul><p class="lp-hint">Press and hold a photo.</p></div>';
  var root = st.firstChild, cards = [].slice.call(root.querySelectorAll('.lp-card')), dim = $('.lp-dim', root), menu = $('.lp-menu', root);
  var items = [].slice.call(menu.querySelectorAll('li')), T = iosLater();
  var S = {
    press: [.965, .5, 1],     // slow, critically damped sink while the finger holds (anticipation)
    lift: [1.06, .38, .68],   // the pop up: a short response with a little overshoot
    drop: [1, .34, .86],      // back into the grid
    pIn: [1, .32, 1],         // shadow and dim in
    pOut: [0, .3, 1]          // shadow and dim out
  };
  var HOLD_MS = 350;
  var active = null, scale = new IosSpring(1), p = new IosSpring(0), state = 'idle', holdT = 0, start = null;
  var raf = 0, last = 0, acc = 0, visible = true, lastUser = -1e9, nudge = { x: 0, y: 0 };
  /* like iOS, a preview near an edge slides inward as it lifts, so it never touches the frame */
  function measureNudge(card) {
    if (RM) { nudge.x = nudge.y = 0; return; }
    var R = root.getBoundingClientRect(), c = card.getBoundingClientRect(), m = 10, g = .03;
    var l = c.left - R.left - c.width * g, r = c.right - R.left + c.width * g, t = c.top - R.top - c.height * g - 3, b = c.bottom - R.top + c.height * g;
    nudge.x = l < m ? m - l : r > R.width - m ? R.width - m - r : 0;
    nudge.y = t < m ? m - t + 3 : b > R.height - m ? R.height - m - b : 0;
  }
  function render() {
    if (!active) return;
    var s = RM ? 1 : scale.x, q = Math.max(0, Math.min(1, p.x));
    active.style.transform = RM || (s === 1 && q === 0) ? '' : 'translate(' + (nudge.x * q).toFixed(2) + 'px,' + ((nudge.y - 3) * q).toFixed(2) + 'px) scale(' + s.toFixed(4) + ')';
    active.style.boxShadow = '0 ' + (1 + 17 * q).toFixed(1) + 'px ' + (2 + 38 * q).toFixed(1) + 'px rgba(0,0,0,' + (.3 + .3 * q).toFixed(3) + ')';
    dim.style.opacity = q.toFixed(3);
  }
  function loop(t) {
    raf = 0;
    if (!visible) { last = 0; return; }
    var dt = last ? Math.min(.064, (t - last) / 1000) : 1 / 60;
    last = t; acc += dt;
    var h = 1 / 240;
    while (acc >= h) { scale.step(h); p.step(h); acc -= h; }
    render();
    if (scale.rest() && p.rest()) {
      scale.x = scale.to; scale.v = 0; p.x = p.to; p.v = 0; render(); last = 0; acc = 0;
      if (state === 'idle' && active) { active.classList.remove('lp-up'); active.style.transform = ''; active.style.boxShadow = ''; active = null; }
      return;
    }
    raf = requestAnimationFrame(loop);
  }
  function go() { if (!raf && visible) raf = requestAnimationFrame(loop); }
  function use(card) {
    if (active && active !== card) { active.classList.remove('lp-up'); active.style.transform = ''; active.style.boxShadow = ''; scale.x = 1; scale.v = 0; p.x = 0; p.v = 0; }
    active = card;
  }
  function placeMenu() {
    var R = root.getBoundingClientRect(), c = active.getBoundingClientRect(), mw = menu.offsetWidth, mh = menu.offsetHeight, pad = 8, gap = 8;
    // where the card will sit once lifted (scaled about its centre)
    var cx = c.left - R.left + c.width / 2 + nudge.x, cy = c.top - R.top + c.height / 2 + nudge.y - 3, w = c.width * 1.06, hh = c.height * 1.06;
    var Lf = cx - w / 2, Rt = cx + w / 2, Tp = cy - hh / 2, B = cy + hh / 2, mx, my, ox, oy;
    if (Rt + gap + mw <= R.width - pad) { mx = Rt + gap; my = Tp; ox = 'left'; oy = 'top'; }
    else if (Lf - gap - mw >= pad) { mx = Lf - gap - mw; my = Tp; ox = 'right'; oy = 'top'; }
    else if (B + gap + mh <= R.height - pad) { mx = cx - mw / 2; my = B + gap; ox = 'center'; oy = 'top'; }
    else { mx = cx - mw / 2; my = Tp - gap - mh; ox = 'center'; oy = 'bottom'; }
    mx = Math.max(pad, Math.min(R.width - pad - mw, mx)); my = Math.max(pad, Math.min(R.height - pad - mh, my));
    menu.style.left = mx + 'px'; menu.style.top = my + 'px'; menu.style.transformOrigin = ox + ' ' + oy;
  }
  function press(card) {
    use(card);
    state = 'pressing';
    card.classList.add('lp-up');
    scale.set.apply(scale, S.press);
    go();
    T.clear(holdT);
    holdT = T.set(lift, HOLD_MS);
  }
  function lift() {
    if (state !== 'pressing') return;
    state = 'lifted';
    var tf = active.style.transform; active.style.transform = ''; measureNudge(active); active.style.transform = tf;
    scale.set.apply(scale, S.lift);
    p.set.apply(p, S.pIn);
    placeMenu();
    root.classList.add('lp-open');
    go();
  }
  function release() { // let go before the lift: spring back, nothing else happens
    T.clear(holdT);
    if (state !== 'pressing') return;
    state = 'idle';
    scale.set.apply(scale, S.drop);
    p.set.apply(p, S.pOut);
    go();
  }
  function dismiss(refocus) {
    if (state !== 'lifted') return false;
    state = 'idle';
    root.classList.remove('lp-open');
    scale.set.apply(scale, S.drop);
    p.set.apply(p, S.pOut);
    if (refocus && active) active.focus({ preventScroll: true });
    go();
    return true;
  }
  function stopTrack() { window.removeEventListener('pointermove', onMove); window.removeEventListener('pointerup', onUp); window.removeEventListener('pointercancel', onUp); start = null; }
  function onMove(e) { if (start && e.pointerId === start.id && Math.hypot(e.clientX - start.x, e.clientY - start.y) > 8) { stopTrack(); release(); } } // a finger that moves is scrolling
  function onUp(e) { if (start && e.pointerId === start.id) { stopTrack(); release(); } }
  cards.forEach(function (card) {
    x.on(card, 'pointerdown', function (e) {
      lastUser = performance.now();
      if (e.button !== 0 || state === 'lifted') return;
      stopTrack();
      start = { id: e.pointerId, x: e.clientX, y: e.clientY };
      press(card);
      window.addEventListener('pointermove', onMove); window.addEventListener('pointerup', onUp); window.addEventListener('pointercancel', onUp);
    });
    x.on(card, 'contextmenu', function (e) { // a right click lifts at once
      e.preventDefault(); lastUser = performance.now();
      if (state === 'lifted') return;
      stopTrack(); press(card); T.clear(holdT); lift();
    });
    x.on(card, 'keydown', function (e) {
      if ((e.key === 'Enter' || e.key === ' ') && state !== 'lifted') {
        e.preventDefault(); lastUser = performance.now(); press(card); T.clear(holdT); lift();
        T.set(function () { items[0].focus({ preventScroll: true }); }, 60);
      }
    });
  });
  x.on(dim, 'pointerdown', function () { lastUser = performance.now(); dismiss(false); });
  items.forEach(function (li, i) {
    x.on(li, 'click', function () { lastUser = performance.now(); dismiss(false); });
    x.on(li, 'keydown', function (e) {
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); items[(i + (e.key === 'ArrowDown' ? 1 : items.length - 1)) % items.length].focus(); }
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); dismiss(true); }
    });
  });
  x.on(root, 'keydown', function (e) { if (e.key === 'Escape' && dismiss(true)) { e.preventDefault(); e.stopPropagation(); } }); // Esc closes the menu, not the dialog
  /* idle: a photo is pressed, it lifts, the menu shows, then it settles back */
  var timer = 0, n = 0;
  function tick() {
    timer = 0;
    if (!visible) return;
    if (performance.now() - lastUser > 5000 && state === 'idle') {
      press(cards[[4, 0, 2, 3, 1, 5][n++ % 6]]);
      T.set(function () { if (state === 'lifted' && performance.now() - lastUser > 5000) dismiss(false); }, HOLD_MS + 1700);
    }
    timer = T.set(tick, 4200);
  }
  n28Vis(st, x, function (on) { visible = on; if (on) { go(); if (!timer) timer = T.set(tick, 1200); } });
  x.offs.push(function () { T.all(); stopTrack(); cancelAnimationFrame(raf); raf = 0; });
};
CODE['long-press-lift'] = [
  '<div class="card" tabindex="0" role="button" aria-haspopup="menu"></div>',
  '<div class="dim"></div>',
  '',
  '.dim { position: absolute; inset: 0; background: rgb(8 8 10 / .42); backdrop-filter: blur(9px); opacity: 0; pointer-events: none; }',
  '.card.up { z-index: 3; } /* above the dim layer */',
  '',
  '// Apple-style spring: response (s) and damping ratio; fixed steps, so any refresh rate looks the same',
  'const spring = (x) => ({ x, v: 0, to: x, k: 0, c: 0 });',
  'const set = (s, to, resp, zeta) => { s.to = to; s.k = (2 * Math.PI / resp) ** 2; s.c = 4 * Math.PI * zeta / resp; };',
  'const step = (s, dt) => { s.v += (-s.k * (s.x - s.to) - s.c * s.v) * dt; s.x += s.v * dt; };',
  'const scale = spring(1), lift = spring(0); // lift: 0 flat, 1 shadow and dim at full',
  '',
  'card.addEventListener("pointerdown", e => {',
  '  card.classList.add("up");',
  '  set(scale, .965, .5, 1);                         // anticipation: a slow sink while held',
  '  const t = setTimeout(() => {                    // held 350 ms: it lifts',
  '    set(scale, 1.06, .38, .68); set(lift, 1, .32, 1); openMenu();',
  '  }, 350);',
  '  const cancel = () => { clearTimeout(t); set(scale, 1, .34, .86); set(lift, 0, .3, 1); };',
  '  card.addEventListener("pointerup", cancel, { once: true }); // early release springs back',
  '});',
  '',
  'function frame() {',
  '  for (let i = 0; i < 4; i++) { step(scale, 1 / 240); step(lift, 1 / 240); }',
  '  card.style.transform = `translateY(${-3 * lift.x}px) scale(${scale.x})`;',
  '  card.style.boxShadow = `0 ${1 + 17 * lift.x}px ${2 + 38 * lift.x}px rgb(0 0 0 / ${.3 + .3 * lift.x})`;',
  '  dim.style.opacity = lift.x;',
  '  requestAnimationFrame(frame);',
  '}'
].join('\n');

/* ---------- pull-to-refresh spoke spinner ---------- */
/* Apple-style springs (response, damping ratio), mass 1 */
function iosSp(resp, zeta, p) { return { k: Math.pow(2 * Math.PI / resp, 2), c: 4 * Math.PI * zeta / resp, x: p, v: 0, t: p }; }
function iosStep(s, dt) { if (RM) { s.x = s.t; s.v = 0; return; } s.v += (-s.k * (s.x - s.t) - s.c * s.v) * dt; s.x += s.v * dt; }
function iosStill(s, e) { return Math.abs(s.x - s.t) < e && Math.abs(s.v) < e * 20; }
demos['pull-to-refresh-spoke-spinner'] = function (st, x) {
  st.innerHTML = '<div class="ptr"><div class="ptr-ph"><div class="ptr-bar"><b>Inbox</b><span class="ptr-st">Updated just now</span></div>' +
    '<div class="ptr-vp" aria-label="Message list. Pull down to refresh"><div class="ptr-spin" aria-hidden="true"></div><div class="ptr-list"></div><span class="ptr-fin" aria-hidden="true"></span></div></div>' +
    '<div class="ptr-sr" aria-live="polite"></div></div>';
  var root = st.firstChild, vp = $('.ptr-vp', root), list = $('.ptr-list', root), spin = $('.ptr-spin', root);
  var finger = $('.ptr-fin', root), stamp = $('.ptr-st', root), sr = $('.ptr-sr', root), Tm = iosLater();
  x.dragArea(vp);   // touch-action:none: a finger pulls the list only after a tap, before that a swipe scrolls the page
  var PEOPLE = [['Ada', '#ff7a3d'], ['Linus', '#3de0ff'], ['Grace', '#c8ff2e'], ['Alan', '#ff4fa3'], ['Margaret', '#9a7bff'], ['Dennis', '#ffd23a'], ['Barbara', '#4dffb0'], ['Ken', '#ff9ecf'], ['Radia', '#3de0ff'], ['Edsger', '#ff7a3d']];
  var next = 5, clock = 9 * 60 + 41;
  function rowHtml(p, i, t) {
    return '<div><div class="ptr-in"><span class="ptr-dot"></span><span class="ptr-av" style="background:' + p[1] + '">' + p[0][0] + '</span><span class="ptr-tx"><b>' + p[0] + '</b><span style="width:' + (48 + (i * 37) % 45) + '%"></span></span><span class="ptr-tm">' + t + '</span></div></div>';
  }
  function hm(m) { return Math.floor(m / 60) + ':' + ('0' + m % 60).slice(-2); }
  for (var r = 0; r < 5; r++) { var d = document.createElement('div'); d.className = 'ptr-row'; d.innerHTML = rowHtml(PEOPLE[r], r, hm(clock - 7 - r * 11)); list.appendChild(d); }
  var spokes = [];
  for (var k = 0; k < 12; k++) { var s = document.createElement('i'); s.style.transform = 'rotate(' + k * 30 + 'deg)'; spin.appendChild(s); spokes.push(s); }
  var T = 58;    // pull past this (shown px) and the refresh starts
  var L = 46;    // the list rests this far down while it loads
  var C = .55;   // Apple's rubber-band constant: y = (1 - 1 / (x C / D + 1)) D, about x times .55 at first
  var D = 1;
  var y = iosSp(.4, 1, 0);       // list offset: smooth spring (response .4, no bounce), like a scroll view settling
  var sc = iosSp(.3, .8, 1);     // spinner scale
  var state = 'idle', simT = 0, spinT0 = 0, loadT = 0, endReady = false, drag = null;
  function measure() { D = Math.max(260, vp.clientHeight * 2); }
  function band(v) { return v <= 0 ? 0 : (1 - 1 / (v * C / D + 1)) * D; }
  function unband(v) { v = Math.min(Math.max(0, v), D * .98); return (D / C) * (v / (D - v)); }
  function render() {
    var yy = Math.max(0, y.x);
    list.style.transform = 'translate3d(0,' + yy.toFixed(2) + 'px,0)';
    if (state === 'idle') {
      var n = Math.max(0, Math.min(12, Math.ceil((yy - 10) / (T - 10) * 12)));   // one spoke per step of pull
      for (var i = 0; i < 12; i++) spokes[i].style.opacity = i < n ? .55 : 0;
      spin.style.transform = 'scale(' + (0.86 + 0.14 * Math.min(1, yy / T)).toFixed(3) + ')';
      spin.style.opacity = '1';
    } else {
      var head = Math.floor((simT - spinT0) * 12) % 12;   // 12 discrete steps a second, like UIActivityIndicatorView
      for (var j = 0; j < 12; j++) { var behind = (head - j + 12) % 12; spokes[j].style.opacity = (.22 + .78 * Math.max(0, 1 - behind / 9)).toFixed(3); }
      spin.style.transform = 'scale(' + Math.max(0, sc.x).toFixed(3) + ')';
      spin.style.opacity = Math.max(0, Math.min(1, sc.x * 1.4)).toFixed(3);
    }
  }
  function finish() { // loading done: shrink the spinner, put the list back, add the new mail on top
    state = 'ending'; sc.t = 0; y.t = 0; endReady = false;
    var p = PEOPLE[next % PEOPLE.length], row = document.createElement('div');
    row.className = 'ptr-row ptr-enter ptr-unread'; clock += 1;
    row.innerHTML = rowHtml(p, next, hm(clock)); next++;
    list.insertBefore(row, list.firstChild);
    void row.offsetHeight; row.classList.remove('ptr-enter');
    var rows = list.querySelectorAll('.ptr-row'); if (rows.length > 7) list.removeChild(rows[rows.length - 1]);
    Tm.set(function () { row.classList.remove('ptr-unread'); }, 2600);
    stamp.textContent = '1 new message'; stamp.classList.add('ptr-new');
    Tm.set(function () { stamp.textContent = 'Updated just now'; stamp.classList.remove('ptr-new'); }, 2200);
    sr.textContent = 'Refreshed, 1 new message';
  }
  var DT = 1 / 480, acc = 0, last = 0, raf = 0, vis = true;
  function tick(dt) {
    simT += dt;
    if (!drag) { y.t = state === 'refreshing' ? L : 0; iosStep(y, dt); }
    iosStep(sc, dt);
    if (state === 'refreshing' && simT >= loadT) endReady = true;
    if (state === 'refreshing' && endReady && !drag) finish();
    if (state === 'ending' && sc.x < .02 && Math.abs(y.x) < .4 && Math.abs(y.v) < 8) { state = 'idle'; y.x = 0; y.v = 0; sc.x = sc.t = 1; sc.v = 0; }
  }
  function busy() { return drag || state !== 'idle' || !iosStill(y, .05); }
  function frame(t) {
    raf = 0;
    if (!vis) return;
    var dd = last ? Math.min(.05, (t - last) / 1000) : DT; last = t;
    acc += dd;
    while (acc >= DT) { tick(DT); acc -= DT; }
    render();
    if (busy()) raf = requestAnimationFrame(frame); else { last = 0; acc = 0; }
  }
  function kick() { if (!raf && vis) { last = 0; raf = requestAnimationFrame(frame); } }
  // one drag, shared by the pointer and the ghost finger
  function down(py) { measure(); drag = { y0: py, r0: unband(y.x), smp: [{ t: performance.now(), y: y.x }] }; y.v = 0; kick(); }
  function move(py) {
    if (!drag) return;
    var now = performance.now(), m = drag.smp;
    y.x = band(drag.r0 + (py - drag.y0)); y.t = y.x;
    m.push({ t: now, y: y.x }); while (m.length > 2 && now - m[0].t > 90) m.shift();
    if (state === 'idle' && y.x >= T) {   // threshold crossed while still pulling: start now
      state = 'refreshing'; spinT0 = simT; loadT = simT + 1.5; endReady = false;
      sc.x = 1; sc.v = RM ? 0 : 4; sc.t = 1;   // a small pop, the visual stand-in for the haptic tick
      sr.textContent = 'Refreshing';
    }
  }
  function up() {
    if (!drag) return;
    var m = drag.smp, a = m[0], z = m[m.length - 1], dt = (z.t - a.t) / 1000;
    y.v = performance.now() - z.t > 80 || dt < .012 ? 0 : (z.y - a.y) / dt;   // release speed of what you see
    drag = null; kick();
  }
  var idleUntil = 0, auto = null, autoT = 0;
  x.on(vp, 'pointerdown', function (e) {
    if (e.button > 0) return;
    stopAuto(); idleUntil = Date.now() + 5000;
    try { vp.setPointerCapture(e.pointerId); } catch (err) {}
    vp.classList.add('grab'); down(e.clientY);
  });
  x.on(vp, 'pointermove', function (e) { if (drag && !drag.auto) move(e.clientY); });
  function release() { if (drag && !drag.auto) { vp.classList.remove('grab'); idleUntil = Date.now() + 5000; up(); Tm.clear(autoT); autoT = Tm.set(runAuto, 5200); } }
  x.on(vp, 'pointerup', release); x.on(vp, 'pointercancel', release); x.on(vp, 'lostpointercapture', release);
  // auto-demo: a ghost finger pulls the list just past the threshold, holds a moment, lets go
  function ease(p) { return p < .5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2; }
  function runAuto() {
    autoT = 0;
    if (!vis || RM) return;
    var left = idleUntil - Date.now();
    if (left > 0 || drag || state !== 'idle') { autoT = Tm.set(runAuto, Math.max(400, left)); return; }
    measure();
    var h = vp.clientHeight, base = vp.getBoundingClientRect().top, from = h * .16, to = Math.min(h - 8, from + unband(T) + 22);
    auto = {};
    finger.style.top = from + 'px'; finger.classList.add('on');
    auto.t = Tm.set(function () {
      if (!auto) return;
      down(base + from); drag.auto = true;
      var t0 = performance.now();
      (function go() {
        if (!auto) return;
        var p = Math.min(1, (performance.now() - t0) / 900), py = from + (to - from) * ease(p);
        finger.style.top = py + 'px'; move(base + py);
        if (p < 1) auto.raf = requestAnimationFrame(go);
        else auto.t = Tm.set(function () { if (!auto) return; finger.classList.remove('on'); up(); auto = null; autoT = Tm.set(runAuto, 5200); }, 260);
      })();
    }, 220);
  }
  function stopAuto() {
    if (auto) { cancelAnimationFrame(auto.raf); Tm.clear(auto.t); auto = null; }
    if (drag && drag.auto) up();
    finger.classList.remove('on');
    Tm.clear(autoT); autoT = 0;
  }
  x.offs.push(function () { stopAuto(); Tm.all(); cancelAnimationFrame(raf); raf = 0; });
  if ('ResizeObserver' in window) { var ro = new ResizeObserver(function () { measure(); render(); }); ro.observe(vp); x.offs.push(function () { ro.disconnect(); }); }
  measure(); render();
  n28Vis(st, x, function (on) {
    vis = on;
    if (on) { kick(); if (!autoT && !auto) autoT = Tm.set(runAuto, 900); }
    else { stopAuto(); if (raf) { cancelAnimationFrame(raf); raf = 0; } }
  });
};
CODE['pull-to-refresh-spoke-spinner'] = [
  '<div class="view"><div class="spinner"><!-- 12 <i> spokes --></div><div class="list">...</div></div>',
  '',
  '.view { position: relative; overflow: hidden; touch-action: none; }',
  '.spinner i { position: absolute; width: 2.6px; height: 7.4px; border-radius: 1.3px;',
  '  background: #a1a1a8; transform-origin: 50% 12.4px; } /* rotate(k * 30deg) each */',
  '',
  'const T = 58, LOAD_Y = 46, C = .55;            // threshold, resting offset while loading, rubber band',
  'const D = view.clientHeight * 2;',
  'const band = x => x <= 0 ? 0 : (1 - 1 / (x * C / D + 1)) * D; // about x * .55 at first, then stiffer',
  'let y = 0, state = "idle", y0 = 0;',
  '',
  'view.addEventListener("pointerdown", e => { y0 = e.clientY; view.setPointerCapture(e.pointerId); });',
  'view.addEventListener("pointermove", e => {',
  '  if (!e.buttons) return;',
  '  y = band(e.clientY - y0);',
  '  list.style.transform = `translateY(${y}px)`;',
  '  if (state === "idle") {',
  '    const n = Math.min(12, Math.ceil((y - 10) / (T - 10) * 12)); // one spoke per step of pull',
  '    spokes.forEach((s, i) => s.style.opacity = i < n ? .55 : 0);',
  '    if (y >= T) { state = "refreshing"; load().then(done); }   // crossing the line starts it',
  '  }',
  '});',
  'view.addEventListener("pointerup", () => springTo(state === "refreshing" ? LOAD_Y : 0));',
  '',
  '// while refreshing: 12 steps a second, a fading tail behind the bright spoke',
  'function spinFrame(t) {',
  '  const head = Math.floor(t / 1000 * 12) % 12;',
  '  spokes.forEach((s, j) => s.style.opacity = .22 + .78 * Math.max(0, 1 - ((head - j + 12) % 12) / 9));',
  '}',
  'function done() { state = "idle"; springTo(0); /* shrink the spinner, insert the new rows */ }'
].join('\n');

/* ---------- dock launch bounce ---------- */
demos['dock-launch-bounce'] = function (st, x) {
  var APPS = [['notes', 'Notes', '<rect x="9" y="13" width="22" height="2.4" rx="1.2"/><rect x="9" y="19" width="22" height="2.4" rx="1.2"/><rect x="9" y="25" width="15" height="2.4" rx="1.2"/>'],
    ['music', 'Music', '<path d="M16 27.5V13.2l12-2.7v14.3"/><circle cx="13.2" cy="27.6" r="3.2"/><circle cx="25.2" cy="24.9" r="3.2"/>'],
    ['maps', 'Maps', '<path d="M20 9c-4.4 0-7.6 3.3-7.6 7.4 0 5.4 7.6 13.6 7.6 13.6s7.6-8.2 7.6-13.6C27.6 12.3 24.4 9 20 9z"/><circle cx="20" cy="16.6" r="2.9"/>'],
    ['photos', 'Photos', '<g transform="translate(20 20)"><ellipse rx="3.6" ry="7" cy="-6.4" fill="#ff9f0a"/><ellipse rx="3.6" ry="7" cy="-6.4" fill="#ffd60a" transform="rotate(45)"/><ellipse rx="3.6" ry="7" cy="-6.4" fill="#30d158" transform="rotate(90)"/><ellipse rx="3.6" ry="7" cy="-6.4" fill="#64d2ff" transform="rotate(135)"/><ellipse rx="3.6" ry="7" cy="-6.4" fill="#0a84ff" transform="rotate(180)"/><ellipse rx="3.6" ry="7" cy="-6.4" fill="#bf5af2" transform="rotate(225)"/><ellipse rx="3.6" ry="7" cy="-6.4" fill="#ff375f" transform="rotate(270)"/><ellipse rx="3.6" ry="7" cy="-6.4" fill="#ff453a" transform="rotate(315)"/></g>'],
    ['term', 'Terminal, a slow app', '<path d="M11 15l5.5 4.5L11 24"/><rect x="18.5" y="23" width="9" height="2.4" rx="1.2"/>']];
  st.innerHTML = '<div class="dlb"><div class="dlb-win" aria-hidden="true"><div class="dlb-tb"><i></i><i></i><i></i><span class="dlb-wt">Notes</span></div><div class="dlb-wb"><span></span><span></span><span></span></div></div>' +
    '<div class="dlb-dock" role="toolbar" aria-label="Dock">' + APPS.map(function (a) {
      return '<button class="dlb-app" type="button" data-app="' + a[0] + '" aria-label="' + a[1] + '"><span class="dlb-ic"><svg viewBox="0 0 40 40" aria-hidden="true">' + a[2] + '</svg></span><b class="dlb-run"></b></button>';
    }).join('') + '</div><div class="dlb-sr" aria-live="polite"></div></div>';
  var root = st.firstChild, win = $('.dlb-win', root), wt = $('.dlb-wt', root), sr = $('.dlb-sr', root), Tm = iosLater();
  var NAMES = { notes: 'Notes', music: 'Music', maps: 'Maps', photos: 'Photos', term: 'Terminal' };
  var COLORS = { notes: '#ffd84a', music: '#ff5a72', maps: '#7fc9ff', photos: '#bf5af2', term: '#e6e6e6' };
  var LOAD = { notes: .3, music: .4, maps: 1.2, photos: .35, term: 2.6 };   // seconds until the app is "ready"
  var G = 400;   // px/s^2, set from the icon size in H0(): one hop of half an icon takes about .65 s up and down, the slow Dock beat
  var apps = [].slice.call(root.querySelectorAll('.dlb-app')).map(function (b) {
    return { b: b, ic: $('.dlb-ic', b), id: b.dataset.app, y: 0, vy: 0, air: false, crouch: 0, loading: false, ready: 0, on: false,
      q: iosSp(.22, .42, 0) };   // q: squash (minus) and stretch (plus), a soft jelly spring
  });
  var front = null, ws = iosSp(.42, .82, 0), simT = 0;   // ws: window open amount, a quick spring with a hint of overshoot
  function H0() { var h = apps[0].b.offsetHeight * .5; G = 8 * h / (.65 * .65); return h; }
  function takeoff(a) { var h = H0(); a.vy = Math.sqrt(2 * G * h); a.air = true; a.q.v += .45; }   // nearly rigid: only a hint of stretch
  function launch(a) {
    a.loading = true; a.ready = simT + LOAD[a.id]; a.on = true; a.b.classList.add('on');
    sr.textContent = 'Opening ' + NAMES[a.id];
    if (RM) { a.loading = false; open(a); return; }
    a.crouch = .07; a.q.t = -.03;   // anticipation: sink a little before the first hop
  }
  function open(a) {
    front = a; wt.textContent = NAMES[a.id]; win.style.setProperty('--wc', COLORS[a.id]);
    var r = root.getBoundingClientRect(), ib = a.b.getBoundingClientRect();
    win.style.transformOrigin = (ib.left + ib.width / 2 - r.left - win.offsetLeft) + 'px ' + (ib.top - r.top - win.offsetTop) + 'px';
    ws.t = 1; sr.textContent = NAMES[a.id] + ' is open';
  }
  function quit(a) {
    a.on = false; a.loading = false; a.b.classList.remove('on');
    if (front === a) {
      var other = apps.filter(function (o) { return o.on && !o.loading; })[0];
      ws.t = 0; front = null;
      if (other) Tm.set(function () { if (other.on && !front) { open(other); kick(); } }, 260);
    }
    sr.textContent = NAMES[a.id] + ' quit';
  }
  function tap(a) { if (a.on) { if (!a.loading) quit(a); return; } launch(a); }
  function hop(a, dt) {
    if (a.crouch > 0) { a.crouch -= dt; if (a.crouch <= 0) { a.q.t = 0; takeoff(a); } }
    if (a.loading && simT >= a.ready) { a.loading = false; open(a); }   // done: finish the hop in the air, then settle
    if (a.air) {
      a.vy -= G * dt; a.y += a.vy * dt;
      if (a.y <= 0) {
        var hit = -a.vy; a.y = 0;
        a.q.v -= hit * .0016;               // landing: a squash of only a few percent
        if (a.loading) takeoff(a);          // still loading: hop again at the same height
        else { a.air = false; a.vy = 0; }   // ready: it lands from its last hop and stays down
      }
    }
    iosStep(a.q, dt);
  }
  function tick(dt) { simT += dt; for (var i = 0; i < apps.length; i++) hop(apps[i], dt); iosStep(ws, dt); }
  function busy() {
    if (!iosStill(ws, .002)) return true;
    for (var i = 0; i < apps.length; i++) { var a = apps[i]; if (a.air || a.crouch > 0 || a.loading || !iosStill(a.q, .002)) return true; }
    return false;
  }
  function render() {
    for (var i = 0; i < apps.length; i++) {
      var a = apps[i], q = Math.max(-.3, Math.min(.3, a.q.x));
      a.ic.style.transform = 'translate3d(0,' + (-a.y).toFixed(2) + 'px,0) scale(' + (1 - q * .55).toFixed(4) + ',' + (1 + q).toFixed(4) + ')';
    }
    var o = Math.max(0, ws.x);
    win.style.opacity = Math.min(1, o * 1.6).toFixed(3);
    win.style.transform = 'scale(' + (.2 + .8 * o).toFixed(4) + ')';
  }
  var DT = 1 / 480, acc = 0, last = 0, raf = 0, vis = true;
  function frame(t) {
    raf = 0;
    if (!vis) return;
    var d = last ? Math.min(.05, (t - last) / 1000) : DT; last = t;
    acc += d;
    while (acc >= DT) { tick(DT); acc -= DT; }
    render();
    if (busy()) raf = requestAnimationFrame(frame); else { last = 0; acc = 0; }
  }
  function kick() { if (!raf && vis) { last = 0; raf = requestAnimationFrame(frame); } }
  var idleUntil = 0, autoT = 0, turn = 0;
  apps.forEach(function (a) {
    x.on(a.b, 'pointerdown', function (e) { if (e.button === 0) a.b.classList.add('press'); });
    x.on(a.b, 'pointerup', function () { a.b.classList.remove('press'); });
    x.on(a.b, 'pointerleave', function () { a.b.classList.remove('press'); });
    x.on(a.b, 'click', function () { idleUntil = Date.now() + 6000; tap(a); kick(); arm(6000); });
  });
  // auto-demo: open an app, let it settle, quit it, move on to the next
  function runAuto() {
    autoT = 0;
    if (!vis || RM) return;
    var left = idleUntil - Date.now();
    if (left > 0) { arm(left + 200); return; }
    var running = apps.filter(function (a) { return a.on; });
    if (running.length) { running.forEach(function (a) { if (!a.loading) quit(a); }); kick(); arm(1400); return; }
    var a = apps[[1, 3, 0, 2, 4][turn++ % 5]];
    a.b.classList.add('press'); Tm.set(function () { a.b.classList.remove('press'); }, 140);
    tap(a); kick(); arm(a.id === 'term' ? 5200 : 3400);
  }
  function arm(ms) { Tm.clear(autoT); autoT = Tm.set(runAuto, ms); }
  render();
  x.offs.push(function () { Tm.all(); cancelAnimationFrame(raf); raf = 0; });
  n28Vis(st, x, function (on) {
    vis = on;
    if (on) { kick(); if (!autoT) arm(800); }
    else { Tm.clear(autoT); autoT = 0; if (raf) { cancelAnimationFrame(raf); raf = 0; } }
  });
};
CODE['dock-launch-bounce'] = [
  '<button class="app"><span class="icon">...</span></button>',
  '.icon { display: block; transform-origin: 50% 100%; } /* squash and stretch from the base */',
  '',
  '// gravity hop: half an icon high, about .65 s up and down, the slow Dock beat',
  'const h = app.offsetHeight * .5, G = 8 * h / (.65 * .65), DT = 1 / 480;',
  'let y = 0, vy = 0, air = false, loading = false, sq = 0, sqv = 0;',
  'const takeoff = () => { vy = Math.sqrt(2 * G * h); air = true; sqv += .45; };',
  '',
  'function launch() {',
  '  loading = true; takeoff();',
  '  openApp().then(() => { loading = false; }); // the hop in the air finishes, then it stays down',
  '}',
  'function step(dt) {',
  '  if (air) {',
  '    vy -= G * dt; y += vy * dt;',
  '    if (y <= 0) {',
  '      y = 0; sqv -= -vy * .0016;               // a squash of only a few percent on landing',
  '      if (loading) takeoff(); else air = false; // same height every hop while loading, no decaying bounces',
  '    }',
  '  }',
  '  // a soft spring for squash (minus) and stretch (plus): response .22 s, damping .42',
  '  const k = (2 * Math.PI / .22) ** 2, c = 4 * Math.PI * .42 / .22;',
  '  sqv += (-k * sq - c * sqv) * dt; sq += sqv * dt;',
  '}',
  'let acc = 0, last = 0;',
  '(function frame(t) {',
  '  acc += Math.min(.05, (t - (last || t)) / 1000); last = t;',
  '  while (acc >= DT) { step(DT); acc -= DT; }  // fixed steps: the same at any refresh rate',
  '  icon.style.transform = `translateY(${-y}px) scale(${1 - sq * .55}, ${1 + sq})`;',
  '  requestAnimationFrame(frame);',
  '})(0);'
].join('\n');
