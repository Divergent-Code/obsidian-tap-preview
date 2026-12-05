# Tap Preview

An Obsidian plugin for mobile. Tapping a link to another note in Reading view
shows that note in a popup, with buttons to open it, instead of opening it
straight away.

**Status:** in development, 3 of 4 phases done. The preview popup works in
Obsidian's mobile mode on desktop. It hasn't been tested on a real phone yet,
and there's no on/off setting yet.

A tap on a note link inside the popup closes it and opens that note.

## Why

Obsidian's core Page Preview only works by hovering a mouse over a link, and a
touchscreen can't hover. No community plugin was found that previews linked
notes on tap.

## Develop

Install the locked dependencies:

```
npm ci
```

Build once. This also copies the build into `test-vault/`:

```
npm run build
```

Rebuild on every save while working:

```
npm run dev
```

## Test

Open `test-vault/` as a vault in Obsidian, then follow `Start here.md`.

To test mobile behaviour on desktop, open the developer console with
Ctrl+Shift+I and run this. It switches Obsidian into its mobile layout:

```
app.emulateMobile(true)
```

Run it with `false` to switch back.
