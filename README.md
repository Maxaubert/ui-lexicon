# UI Lexicon

**A live dictionary of named UI effects.** Every entry shows what the effect is called, the other names people use
for it, what it does in one line, a live demo you can play with, and a short code snippet to copy.

It is for the moment when you see something cool on a website and think "what is that even called?".
Knowing the name, such as *magnetic button*, *direction-aware hover*, *progressive blur* or *gooey filter*,
lets you search for it, talk about it and build it.

## What is in it

Effects are grouped in seven categories:

| Category | Examples |
|---|---|
| Cursor & hover | Cursor glow border, magnetic button, blob cursor, lens, focus cards, dock magnification |
| Scroll | Parallax, sticky scroll reveal, scroll stack, scroll velocity marquee |
| Text | Text scramble, split text, Dia text reveal, split-flap board |
| Surfaces & materials | Glassmorphism, neumorphism, holographic card, liquid glass, progressive blur |
| Layout & navigation | Bento grid, sliding tab indicator, card stack |
| Transitions & motion | View transitions, physics particles |
| 3D & depth | Tilt card, orbital gallery, magnet lines |

Basics everyone already knows (gradient text, hover underlines, skeleton loaders and the like) are left out on purpose.

## Use it

Open `index.html` in a browser. There is no install step, no framework and no build server: every demo is plain
HTML, CSS and JavaScript.

| Key | Action |
|---|---|
| `/` or `Ctrl+K` | Search |
| `J` / `K` or arrows | Next / previous effect in the inspector |
| `C` | Copy the code of the open effect |
| `0` to `7` | Jump to a category |
| `D` | Toggle compact grid |
| `[` | Collapse the sidebar |
| `Esc` | Close |

## Edit it

`index.html` is generated. Change the files in `src/` and run:

```sh
node build.js
```

| File | Holds |
|---|---|
| `src/effects.js` | The effect data, every live demo (`demos[slug]`) and its code snippet (`CODE[slug]`) |
| `src/effects.css` | Styles for the demos |
| `src/shell.js`, `src/shell.css`, `src/body.html` | The site: sidebar, grid, search, inspector, keyboard |

The build fails if any text contains an em-dash.

## License

MIT
