# Tap Preview

An Obsidian plugin for mobile. Tapping a link to another note in Reading view
shows that note in a popup, with buttons to open it, instead of opening it
straight away.

**Status:** in development, Phase 1 of 4. It doesn't do anything yet.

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
