# UI Lexicon

**A live dictionary of named UI effects.** Every entry shows what the effect is called, the other names people use
for it, what it does in one line, a live demo you can play with, and a short code snippet to copy.

It is for the moment when you see something cool on a website and think "what is that even called?".
Knowing the name, such as *magnetic button*, *direction-aware hover*, *progressive blur* or *gooey filter*,
lets you search for it, talk about it and build it.

## What is in it

332 effects in 15 groups and 58 subsections. The groups follow what you are building (a button, a form, a list,
a menu), not the technique behind the effect. Inside each subsection the effects run from the plain, basic version (where one exists) to
the more playful or advanced ones, so the common pattern and its fancy variants sit side by side.

| Key | Group | Effects | Subsections, basic to advanced |
|---|---|---|---|
| `1` | Apple native | 40 | Liquid Glass · Sheets and navigation · Gestures and scrolling · System surfaces · Home and Lock Screen · Mac, iPad and Watch |
| `2` | Android native | 14 | Lock screen and system UI · Navigation · Personalisation and search · Watch |
| `3` | Windows native | 2 | Taskbar and Start |
| `4` | Buttons and actions | 29 | Button basics · Press feedback · Hover effects · Confirm and change state · Animated icons |
| `5` | Inputs and forms | 28 | Text fields · Passwords, codes and validation · Choices and switches · Sliders and pickers · Keys, knobs and machines |
| `6` | Lists and collections | 32 | Lists and trees · Swipe and pull · Drag, drop and reorder · Grids and panes · Carousels and galleries |
| `7` | Cards and panels | 23 | Card hover and light · 3D and tactile cards · Card stacks · Surfaces and materials |
| `8` | Navigation | 12 | Bars and docks · Tabs and view switches · Steps and paths |
| `9` | Menus and overlays | 21 | Action menus and tooltips · Site menus and launchers · Press-and-hold menus · Dialogs and banners · Drawers, sheets and windows |
| `0` | Feedback and status | 22 | Loading and progress · Badges and alerts · Success and celebration · Game feel |
| the key right of `0` | Text and numbers | 28 | Text reveals · Glowing and moving type · Springy and physical type · Breaking and falling type · Numbers and boards |
| the next key | Heroes and backgrounds | 34 | Hero section and centrepieces · Animated backgrounds · 3D backdrops · Interactive simulations |
| the second key right of `P` | Page and scroll | 16 | Scroll reveals and progress · Pinned and paged scrolling · Page and theme transitions |
| the key next to that one | Images and media | 14 | Compare and reveal · Distort and filter |
| none | Cursor and pointer | 17 | Cursors and trails · Grab and throw |

Apple native collects the motion of Apple platforms (iOS, iPadOS, macOS and watchOS) rebuilt for the web, with the real
values from Apple's documentation and WWDC sessions. Liquid Glass has the interactive glass button, glass switch knob
lift, glass slider thumb, the iOS text loupe, glass menu bubble, glass toolbar morph, tab bar minimize on scroll, glass
merging and the glass dialog morph from its source button. Sheets and
navigation has the Now Playing card expand, the iOS message effects with Replay, the zoom navigation transition, the interruptible push and edge-swipe back,
and the app open and close zoom. Gestures and scrolling has the lock screen button press hint, the interruptible spring
hand-off, the momentum-projected corner throw and the iOS swipe-up to Home or the app switcher (it replaced the
pause-to-reveal app switcher, and the old link still opens it; its Android twin is in Android native). System surfaces has the Dynamic Island Live Activity expand,
the AirPods setup card, NameDrop, Control Center open, the full iOS 26 Control Center, the glass lock slab swipe-up unlock
and the glass cover sheet pull-down. Home and Lock Screen has the Spatial Scene parallax, the icon appearance switcher
(Default, Dark, Clear and Tinted) and the StandBy clock. Mac, iPad and Watch has the Stage Manager window swap, the Mac
Spaces swipe, the Mac Spotlight launcher, the iPad pointer morph and snap, the iPad pointer lift and highlight, the iPadOS
flick-to-tile window, the Mac drag-edge tiling, the Digital Crown list fisheye, the Smart Stack, the Watch honeycomb app grid (watchOS 10 and 11 grid
view), and two watchOS 26 faces: the Flow face (glass numerals over a liquid orb that sloshes as you tilt the watch) and the
Photos face (glass time behind the subject of the photo). The older Apple-style effects (segmented control, wheel picker, liquid glass, sheet recede, jiggle mode, the
Dynamic Island morph, symbol bounce, the Dock and genie effects and the rest) stay in the groups for what they build.

Android native collects the motion of Android 16 on a Pixel, rebuilt for the web with the values from AOSP (SystemUI,
Launcher3 and the WindowManager Shell) and Material Components. Lock screen and system UI has the keyguard unlock
reveal, the notification shade pull-down blur, the full Quick Settings panel, the notification swipe dismiss with its
snap back and the Live Updates chip. Navigation has the Android swipe-up to Home or Recents (the twin of the iOS
swipe-up card in Apple native), the Recents carousel, the predictive back cross-activity peek and the container
transform. Personalisation and search has the Material You palette (wallpaper colours worked out in HCT) and Circle to
Search. These eleven phone cards draw the same Pixel from one shared kit (status bar, home screen, look-alike app icons, Quick
Settings tiles), with the Google Sans Flex font under the SIL Open Font License 1.1. The variable weight wave, shader glyph fill and word-dragging trail tiles embed glyph outlines of the Archivo and Outfit fonts under the same licence; its full text is in src/effects.js. Watch has the Galaxy Watch bezel scroll
and bezel picker (a rotating bezel with 24 detents, from Samsung's bezel guide) and the Wear OS edge-collapse list (the
TransformingLazyColumn maths from the androidx source). They draw their own watches and use the system font.

Windows native collects the motion of Windows 11, rebuilt for the web with the Fluent timing and easing tokens from
Microsoft Learn and frames measured from screen recordings. Taskbar and Start has the taskbar clock flyout (a
light-dismiss flyout that slides in from the screen edge) and the Start menu (one rigid surface that rises from behind the
taskbar). Both draw their own desktop, icons and Start mark in SVG, with the system font and no Microsoft logo or icon font.

Some neighbours are worth knowing: site menus and the command palette are in Menus and overlays, not Navigation;
button loading states (Stateful button) are in Buttons and actions, not Feedback and status; and the genie effect
(window open and close) is in Menus and overlays, not Page and scroll.

## Use it

Open `index.html` in a browser. There is no install step, no framework and no build server: every demo is plain
HTML, CSS and JavaScript.

All effects are on one page. Each group has a heading, and each subsection of a group sits in its own box.
The sidebar is an icon rail with the 15 groups. Click a group icon to scroll to it. Hover or focus an icon to open its flyout: the
group name, its count, its key (groups 1 to 10; 11 to 15 show none, see the keys below) and its subsections as links (`Tab` or the arrow keys reach them, `Esc` closes it). The rail
and the flyout follow the page as you scroll and mark the group and subsection you are reading. On a phone the
menu button opens the sidebar as a drawer with full labels instead. Buttons show a tooltip with their name and key.

Click an effect's name, or the expand icon at the end of its card, to open its details in a dialog over the page.
Its heading names the group and subsection. It shows the live demo, what the effect is, how it works, and the code with syntax highlighting. The copy icon
(or `C`) copies the code. The grid behind does not move. Click outside the dialog, press `Esc` or use the close
button to go back.

| Key | Action |
|---|---|
| `/` or `Ctrl+K` | Search |
| `J` / `K` or arrows | Next / previous effect in the details dialog |
| `C` | Copy the code of the open effect |
| `1` to `9`, `0` | Jump to groups 1 to 10 |
| The two keys right of `0` | Jump to groups 11 and 12, Text and numbers and Heroes and backgrounds (read by key position, so they work on any keyboard layout; `-` and `=` on a US board, `+` and `\` on a Norwegian one) |
| The second key right of `P` | Jump to group 13, Page and scroll (also by key position; `]` on a US board, `¨` on a Norwegian one) |
| The key next to that one | Jump to group 14, Images and media (also by key position; `\` above `Enter` on a US board, `'` left of `Enter` on a Norwegian one). Group 15, Cursor and pointer, has no key |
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
- Its group: the first field of its row in `E` (a group id from `CATS`).
- `SUB[slug]`: its subsection inside the group (one box on the page, one row in the sidebar). `SUBS` sets the order of
  the subsections, and the order of the `SUB` map sets the order of the effects inside each one (basic first).
- A new subsection also needs an icon in `SUBICON` (`src/shell.js`), or it gets a plain dot. A new group needs a row
  in `CATS` (`src/effects.js`, with an optional search-only `keys` string) and an icon in `ICON` (`src/shell.js`).
- The Android native cards share one Pixel kit: `PIXEL_KIT` in `src/effects.js` makes the markup, and its CSS and the
  Google Sans Flex font sit once in `src/effects.css` under `[data-pk]`. A new Android card puts `data-pk` on its root
  and starts with `var PK = PIXEL_KIT;`.
- An inner scroll area goes through `x.scrollArea(el)`, and a wheel handler that calls `preventDefault` goes through
  `x.wheel(el, fn)`. The tile then takes the wheel only after the pointer rests on it, or after a click, tap or Tab,
  so scrolling the page past a tile never gets stuck.

## License

MIT
