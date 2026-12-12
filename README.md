# Mastodon 5 Refined

A [Stylus](https://github.com/openstyles/stylus) user style that makes the Mastodon 5 web interface more readable and comfortable: Inter at 18 px, darker post text, blue links, the classic Material reply / boost / star icons, readable buttons, and a much larger post composer.

Built for [infosec.exchange](https://infosec.exchange), but it should work on any Mastodon 5 instance (see [Other instances](#other-instances)).

![Post with Inter text and classic icons](screenshots/post.png)

## Features

- **Typography** — Inter Variable at 18 px for post text, with a slightly tighter optical size, near-black text and colour emoji fallbacks.
- **Blue links** — links, @mentions and hashtags in blue (light and dark mode).
- **Classic icons** — the old Material Symbols icons for reply, boost, favourite (star), share, bookmark and more, as an icon font, so they also work in Safari. Active boosts, favourites and bookmarks turn blue; star and bookmark fill in.
- **Readable buttons** — the action bar, hashtag chips and navigation use the main text colour instead of Mastodon 5's faint grey.
- **Clean images** — no ALT badge and no "hide media" (eye) button on images in the stream.
- **Large composer** — the post window is twice as wide (960 px, capped to the window) with a text field that starts at 40 % of the window height.
- **Tangerine Neue "Granite" colours** — light and dark palettes, plus high-contrast support.
- **Layout** — wide single-column feed, wider deck columns in advanced (multi-column) mode, composer docked top-right in single-column mode.

![Action bar with Material Symbols icons](screenshots/action-bar.png)

![Large composer](screenshots/composer.png)

## Setup

### 1. Install the fonts

Mastodon's Content Security Policy blocks web fonts loaded from a user style, so both fonts must be installed on your computer:

| Font | Used for | Download |
| --- | --- | --- |
| Inter (variable) | Post text and UI | [rsms.me/inter](https://rsms.me/inter/) — install `InterVariable.ttf` (and `InterVariable-Italic.ttf`) |
| Material Symbols Rounded (variable) | Action icons | [fonts.google.com/icons](https://fonts.google.com/icons) or [google/material-design-icons](https://github.com/google/material-design-icons/tree/master/variablefont) — install `MaterialSymbolsRounded[FILL,GRAD,opsz,wght].ttf` |

Without Material Symbols, the words "reply", "repeat" and "star" appear instead of icons.

### 2. Install the style

The same CSS ships in two versions — pick one:

**Option A: Stylus (Chrome, Firefox)**

1. Install the Stylus extension for [Chrome](https://chromewebstore.google.com/detail/stylus/clngdbkpkpeebahjckkjfobafhncgmne) or [Firefox](https://addons.mozilla.org/firefox/addon/styl-us/).
2. Open [`mastodon5-refined.user.css`](mastodon5-refined.user.css) and click **Raw** — Stylus offers to install it.

**Option B: Userscript (Chrome, Firefox, Safari)**

1. Install a userscript manager: [Tampermonkey](https://www.tampermonkey.net/) or [Violentmonkey](https://violentmonkey.github.io/), or the [Userscripts](https://apps.apple.com/app/userscripts/id1463298887) app for Safari.
2. Open [`mastodon5-refined.user.js`](mastodon5-refined.user.js) and click **Raw** — the manager offers to install it.

Use Tampermonkey or Violentmonkey rather than classic Greasemonkey 4: the script injects the CSS with `GM_addStyle`, which Greasemonkey 4 no longer provides, and its fallback may be blocked by Mastodon's Content Security Policy. A userscript can apply a moment later than Stylus, so the unstyled page may flash briefly.

## Customising

All settings are plain CSS values, documented in the SETUP comment at the top of the file:

- **Post text size and tightness** — section 1: `font-size` and `"opsz"` (14–32; higher is tighter).
- **Icon weight and size** — section 9: `"wght"` and `font-size`.
- **Composer size** — section 5: `960px` (width) and `40vh` (starting height of the text field).

If you change the CSS in one version, copy it into the other (the userscript holds the same CSS inside a template string).

## Other instances

The style is scoped to infosec.exchange. To use it elsewhere, change the domain:

- Stylus version (`.user.css`):

  ```css
  @-moz-document domain("infosec.exchange") {
  ```

- Userscript version (`.user.js`):

  ```js
  // @match        https://infosec.exchange/*
  ```

## Notes and limitations

- Mastodon 5 uses generated CSS-module class names; the style matches them with `[class*="…"]` selectors, so a future Mastodon release may need small adjustments.
- Mastodon's like animation (ring and confetti) still plays around the star.

## Credits

- Colour palette: [Tangerine Neue for Mastodon](https://github.com/mattbirchler/Tangerine-Neue-for-Mastodon) ("Granite") by Matt Birchler
- Fonts: [Inter](https://rsms.me/inter/) by Rasmus Andersson, [Material Symbols](https://fonts.google.com/icons) by Google
