<h1 align="center">Tap Preview</h1>

<p align="center">
  <b>Peek before you jump.</b><br>
  On Obsidian mobile, tap a note link to preview the note in a popup,
  instead of opening it straight away.
</p>

<p align="center">
  <a href="https://github.com/Divergent-Code/obsidian-tap-preview/releases/latest"><img alt="Latest release" src="https://img.shields.io/github/v/release/Divergent-Code/obsidian-tap-preview"></a>
  <a href="https://github.com/Divergent-Code/obsidian-tap-preview/releases"><img alt="Total downloads" src="https://img.shields.io/github/downloads/Divergent-Code/obsidian-tap-preview/total"></a>
  <a href="LICENSE"><img alt="License: 0BSD" src="https://img.shields.io/github/license/Divergent-Code/obsidian-tap-preview"></a>
  <img alt="Minimum Obsidian version" src="https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fraw.githubusercontent.com%2FDivergent-Code%2Fobsidian-tap-preview%2Fmain%2Fmanifest.json&query=%24.minAppVersion&prefix=%E2%89%A5%20&label=Obsidian&color=7C3AED&logo=obsidian&logoColor=white">
</p>

---

## What it does

- **Tap a link, see the note.** Tapping a link to another note in Reading view
  opens a popup showing that note.
- **Then decide.** The popup has three buttons: **Open note**, **Open in new
  tab** and **Close**.
- **Heading links land in the right place.** A link to `Note#Heading` scrolls
  the popup to that heading.
- **Easy to turn off.** Use **Settings → Tap Preview**, or the command
  **Tap Preview: Turn link previews on or off**.

## What each tap does

| You tap | What happens |
|---|---|
| A note link in Reading view | Preview popup |
| A link to a heading | Popup, scrolled to that heading |
| A link with a display name | Popup for the linked note |
| A note link inside the popup | The popup closes and that note opens |
| A link to a note that doesn't exist yet | Obsidian's usual behaviour: it creates the note |
| A web link or an embed | Obsidian's usual behaviour |
| Any link in Live Preview or Source mode | Obsidian's usual behaviour |
| Any link on desktop | Obsidian's usual behaviour |

## Status

Version 1 works.

- **Tested:** on a real Android device, and in Obsidian's mobile mode on
  desktop.
- **Not tested:** iOS.
- **Not in Obsidian's community plugin list yet.** Install with BRAT or by
  hand.

## Install

**With BRAT.** BRAT is a community plugin for installing plugins that aren't
in the community list yet.

1. Install and turn on BRAT from Community plugins.
2. In BRAT's settings, choose **Add beta plugin** and enter
   `Divergent-Code/obsidian-tap-preview`.
3. Turn on Tap Preview under Community plugins.

**By hand.**

1. From the [latest release](https://github.com/Divergent-Code/obsidian-tap-preview/releases/latest),
   download `main.js`, `manifest.json` and `styles.css`.
2. Put them in your vault's `.obsidian/plugins/tap-preview/` folder.
3. Turn on Tap Preview under Community plugins.

## Why

Obsidian's core Page Preview only works by hovering a mouse over a link, and a
touchscreen can't hover. No community plugin was found that previews linked
notes on tap.

## Contributing

Issues and pull requests are welcome. AI-assisted code is welcome too;
autonomous agents are not. See [CONTRIBUTING.md](CONTRIBUTING.md) before you
start.

<details>
<summary><b>Develop</b></summary>

<br>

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

</details>

<details>
<summary><b>Test</b></summary>

<br>

Open `test-vault/` as a vault in Obsidian, then follow `Start here.md`.

To test mobile behaviour on desktop, open the developer console with
Ctrl+Shift+I and run this. It switches Obsidian into its mobile layout:

```
app.emulateMobile(true)
```

Run it with `false` to switch back.

</details>

## License

[0BSD](LICENSE). Use it however you like.
