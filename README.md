# UI Lexicon

**A live dictionary of named UI effects.** Every entry shows what the effect is called, the other names people use
for it, what it does in one line, a live demo you can play with, and a short code snippet to copy.

It is for the moment when you see something cool on a website and think "what is that even called?".
Knowing the name, such as *magnetic button*, *direction-aware hover*, *progressive blur* or *gooey filter*,
lets you search for it, talk about it and build it.

## What is in it

247 effects in 13 groups and 50 subsections. The groups follow what you are building (a button, a form, a list,
a menu), not the technique behind the effect. Inside each subsection the effects run from the plain, basic version (where one exists) to
the more playful or advanced ones, so the common pattern and its fancy variants sit side by side.

| Key | Group | Effects | Subsections, basic to advanced |
|---|---|---|---|
| `1` | Buttons and actions | 23 | Button basics · Press feedback · Hover effects · Confirm and change state · Animated icons |
| `2` | Inputs and forms | 19 | Text fields · Passwords, codes and validation · Choices and switches · Sliders and pickers |
| `3` | Lists and collections | 26 | Lists and trees · Swipe and pull · Drag, drop and reorder · Grids and panes · Carousels and galleries |
| `4` | Cards and panels | 21 | Card hover and light · 3D and tactile cards · Card stacks · Surfaces and materials |
| `5` | Navigation | 8 | Bars and docks · Tabs and view switches · Steps and paths |
| `6` | Menus and overlays | 17 | Action menus and tooltips · Site menus and launchers · Press-and-hold menus · Dialogs and banners · Drawers, sheets and windows |
| `7` | Feedback and status | 17 | Loading and progress · Badges and alerts · Success and celebration |
| `8` | Text and numbers | 16 | Text reveals · Glowing and moving type · Numbers and boards |
| `9` | Heroes and backgrounds | 25 | Hero section and centrepieces · Animated backgrounds · 3D backdrops · Interactive simulations |
| `0` | Page and scroll | 13 | Scroll reveals and progress · Pinned and paged scrolling · Page and theme transitions |
| the key right of `0` | Images and media | 12 | Compare and reveal · Distort and filter |
| the next key | Cursor and pointer | 8 | Cursors and trails · Grab and throw |
| the second key right of `P` | Apple native | 42 | Controls and inputs · Liquid Glass · Sheets and navigation · Gestures and scrolling · System surfaces · SF Symbols · Mac, iPad and Watch |

Apple native collects the motion of Apple platforms (iOS, iPadOS, macOS and watchOS) rebuilt for the web, with the real
values from Apple's documentation and WWDC sessions: controls, Liquid Glass, sheets and navigation, gestures, system
surfaces, SF Symbols effects, and the Mac, iPad and Watch. It is being filled in; a group or subsection with no
effects yet stays hidden on the page, and an empty group is dimmed in the sidebar. So far it has the iOS controls
(segmented control, wheel picker, key magnifier bubble, section index scrubber, detent tick slider and stretchy pill
slider, moved here from Navigation, Inputs and forms, and Lists and collections, and redone to match iOS) and Liquid
Glass: the interactive glass button, glass switch knob lift, glass slider thumb, liquid glass (moved here from Cards and
panels and redone to match iOS 26), glass menu bubble, glass toolbar morph, tab bar minimize on scroll and glass
merging. Sheets and navigation has sheet recede (moved here from Menus and overlays and redone from the WWDC footage), the
Now Playing card expand, the zoom navigation transition, the interruptible push and edge-swipe back, and the app open and
close zoom. Gestures and scrolling has long-press lift (moved here from Menus and overlays and redone to match the
iOS context menu), the lock screen button press hint, jiggle mode, rubber-band overscroll and the pull-to-refresh spoke
spinner (all three moved here from Lists and collections and redone to match iOS), the interruptible spring hand-off,
the momentum-projected corner throw and the pause-to-reveal app switcher. System surfaces has the Tapback reaction
picker (moved here from Menus and overlays and redone from Messages footage), the notification stack expand (moved
here from Cards and panels), Control Center open, the Siri edge glow and the Dynamic Island morph (both moved here
from Feedback and status), all redone to match iOS. SF Symbols has symbol bounce, symbol wiggle and variable color fill
(moved here from Buttons and actions and retimed from the WWDC session videos). Mac, iPad and Watch has the Dock
launch bounce and Dock magnification (both moved here from Navigation), the genie effect (moved here from Menus and
overlays), all redone for macOS, then the Stage Manager window swap, the iPad pointer morph and snap, the iPad pointer
lift and highlight, and the Digital Crown list fisheye. Section index scrubber was called Index scrubber bubble; old links to it still work.

Some neighbours are worth knowing: site menus and the command palette are in Menus and overlays, not Navigation;
button loading states (Stateful button) are in Buttons and actions, not Feedback and status; and the genie effect
(window minimise and restore) is in Apple native, under Mac, iPad and Watch, not Menus and overlays.

## Use it

Open `index.html` in a browser. There is no install step, no framework and no build server: every demo is plain
HTML, CSS and JavaScript.

All effects are on one page. Each group has a heading, and each subsection of a group sits in its own box.
The sidebar is an icon rail with the 13 groups. Click a group icon to scroll to it. Hover or focus an icon to open its flyout: the
group name, its count, its key (groups 1 to 10; 11 to 13 show none, see the keys below) and its subsections as links (`Tab` or the arrow keys reach them, `Esc` closes it). The rail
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
| The two keys right of `0` | Jump to groups 11 and 12 (read by key position, so they work on any keyboard layout; `-` and `=` on a US board, `+` and `\` on a Norwegian one) |
| The second key right of `P` | Jump to group 13, Apple native (also by key position; `]` on a US board, `¨` on a Norwegian one) |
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
- An inner scroll area goes through `x.scrollArea(el)`, and a wheel handler that calls `preventDefault` goes through
  `x.wheel(el, fn)`. The tile then takes the wheel only after the pointer rests on it, or after a click, tap or Tab,
  so scrolling the page past a tile never gets stuck.

## License

MIT
