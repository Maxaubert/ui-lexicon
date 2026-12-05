# UI Lexicon

**A live dictionary of named UI effects.** Every entry shows what the effect is called, the other names people use
for it, what it does in one line, a live demo you can play with, and a short code snippet to copy.

It is for the moment when you see something cool on a website and think "what is that even called?".
Knowing the name, such as *magnetic button*, *direction-aware hover*, *progressive blur* or *gooey filter*,
lets you search for it, talk about it and build it.

## What is in it

195 effects in 9 categories. The page and the sidebar follow the same order: first **Effects** (the seven
categories below), then **Basics** (Micro-interactions, then Essentials) at the end.

| Category | Effects | Examples |
|---|---|---|
| Cursor and hover | 19 | Cursor glow border, magnetic button, evasive dodge button, custom cursor, fluid cursor, finger smudge, ripple distortion, inertia flick, slingshot drag, verlet rope |
| Scroll | 11 | Parallax, sticky scroll reveal, scroll stack, section hijack, rubber-band overscroll, scroll progress bar, scroll fly-through |
| Text | 11 | Text scramble, glitch text, neon text glow, split-flap board, typewriter, count-up number, odometer number, ghost trails |
| Backgrounds and surfaces | 23 | Glassmorphism, liquid glass, fog wipe, scratch-off card, metallic paint, border beam, Siri edge glow, aurora background, retro grid, cloud shader, procedural flame, CRT scanlines, god rays, water caustics, bloom glow |
| Layout | 8 | Bento grid, layout grid, staggered perspective grid, swipeable card stack, notification stack expand, image comparison slider, resizable split pane |
| Transitions | 17 | View transitions, fly to cart arc, genie effect, Dynamic Island morph, marquee, animated beam, boids flocking, falling sand, reaction-diffusion, theme toggle reveal, animated list, infinite tunnel, starfield warp, point cloud morph |
| 3D and depth | 12 | Tilt card, card flip, sticker peel, paper crumple, raymarched SDF scene, reflective floor, dotted globe with arcs |
| Micro-interactions | 36 | Hold-to-confirm button, stateful button, pull-cord switch, squash and stretch press, liquid wave fill button, confetti burst, like heart burst, bookmark ribbon fill, swipe to confirm, swipe actions, morphing icon, trash lid delete, lock shackle unlock, boop, symbol bounce, variable color fill, jiggle mode, long-press lift, tapback reaction picker, sheet recede, Dock launch bounce, stretchy pill slider, passcode dot fill, key magnifier bubble |
| Essentials | 58 | Tab underline, chip, toggle switch, range slider, scrubbable number, wheel picker, OTP input, password strength meter, password eye blink, search pill expand, tree view, context menu, radial menu, bottom sheet, typing indicator, toast, command palette, drop zone |

**Micro-interactions** are the small feedback animations on buttons and controls: loading and success states,
progress, bursts and nudges. They are grouped in Buttons (with squash and stretch press, the liquid wave fill button and the pull-cord switch),
Success and celebration (with the bookmark ribbon fill), Progress and attention, Icons and text (with the trash lid delete,
the lock shackle unlock, boop and the SF Symbol effects: bounce, wiggle and variable color), Apple interactions (jiggle mode, long-press lift,
the tapback reaction picker, pull to refresh, the Dock launch bounce and sheet recede), and iOS controls (the stretchy
pill slider, the detent tick slider, passcode dots, the key magnifier bubble and the A to Z index scrubber).

**Essentials** holds the common patterns everyone has seen, such as a chip, a toggle switch or a sticky header.
They are not new, but knowing their names helps you describe a website precisely, for example to an AI agent.
They are grouped in Navigation, Menus and overlays, Buttons and actions, Form controls, Drag and drop, Feedback and loading,
Content blocks, and Page sections.

## Use it

Open `index.html` in a browser. There is no install step, no framework and no build server: every demo is plain
HTML, CSS and JavaScript.

All effects are on one page. Each category has a heading, and each subsection of a category sits in its own box.
The sidebar is an icon rail. Click a category icon to scroll to it. Hover or focus an icon to open its flyout: the
category name, its count and its subsections as links (`Tab` or the arrow keys reach them, `Esc` closes it). The rail
and the flyout follow the page as you scroll and mark the category and subsection you are reading. On a phone the
menu button opens the sidebar as a drawer with full labels instead. Buttons show a tooltip with their name and key.

Click an effect's name, or the expand icon at the end of its card, to open its details in a dialog over the page.
It shows the live demo, what the effect is, how it works, and the code with syntax highlighting. The copy icon
(or `C`) copies the code. The grid behind does not move. Click outside the dialog, press `Esc` or use the close
button to go back.

| Key | Action |
|---|---|
| `/` or `Ctrl+K` | Search |
| `J` / `K` or arrows | Next / previous effect in the details dialog |
| `C` | Copy the code of the open effect |
| `1` to `9` | Jump to a category (`0` shows all and goes to the top) |
| `D` | Toggle compact grid |
| `Esc` | Close the dialog |

While the dialog is open, only `J` / `K`, the arrows, `C` and `Esc` work.

## Edit it

`index.html` is generated. Change the files in `src/` and run:

```sh
node build.js
```

| File | Holds |
|---|---|
| `src/effects.js` | The effect data, every live demo (`demos[slug]`) and its code snippet (`CODE[slug]`) |
| `src/how.js` | The "How it works" paragraph for each effect (`HOW[slug]`, plain text, `backticks` become code) |
| `src/effects.css` | Styles for the demos |
| `src/shell.js`, `src/shell.css`, `src/body.html` | The site: sidebar, boxed sections, scrollspy, search, details dialog, code highlighter, keyboard |

The build fails if any text contains an em-dash.

Each effect also needs:

- `META[slug].act`: the action chip on its tile (`Hover`, `Move`, `Drag`, `Click`, `Right-click`, `Hold`, `Scroll`, `Type`,
  `Keys`, `Watch`, or two joined with ` or `). `hc` moves the chip to another corner (`tl`, `tr`, `bl`, `br`, `tc`, `bc`).
- `SUB[slug]`: its subsection inside the category (one box on the page, one row in the sidebar). `SUBS` sets their order.
- An inner scroll area goes through `x.scrollArea(el)`, and a wheel handler that calls `preventDefault` goes through
  `x.wheel(el, fn)`. The tile then takes the wheel only after the pointer rests on it, or after a click, tap or Tab,
  so scrolling the page past a tile never gets stuck.

## License

MIT
