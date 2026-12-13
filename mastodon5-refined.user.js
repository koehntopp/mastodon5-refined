// ==UserScript==
// @name         Mastodon 5 Refined
// @namespace    https://github.com/koehntopp/mastodon5-refined
// @version      1.1.0
// @description  Mastodon 5 Refined — Tangerine Neue Granite colors + Inter font, classic Material icons, readable buttons, large composer
// @homepageURL  https://github.com/koehntopp/mastodon5-refined
// @match        https://infosec.exchange/*
// @run-at       document-start
// @grant        GM_addStyle
// @grant        GM.addStyle
// ==/UserScript==

// Userscript version of mastodon5-refined.user.css (same CSS).
// Works with Tampermonkey, Violentmonkey and the Userscripts app for Safari.
// To use on another instance, change the @match line above.
//
// SETUP — install these fonts locally before using this style
//    Mastodon's Content Security Policy blocks web fonts loaded from a user
//    style, so both fonts must be installed on your computer.
//
//    1. Inter (post text, UI)
//       https://rsms.me/inter/
//       Install InterVariable.ttf (and InterVariable-Italic.ttf for italics).
//       The variable version is needed for the optical-size tweak in section 1.
//
//    2. Material Symbols Rounded (reply / boost / favourite icons, section 9)
//       https://fonts.google.com/icons
//       Install the variable font MaterialSymbolsRounded[FILL,GRAD,opsz,wght].ttf
//       (also in github.com/google/material-design-icons, folder "variablefont").
//       Without it, the words "reply", "repeat" and "star" show instead of icons.
//
//    Tweaks:
//    - Post text size / tightness: section 1, `font-size` and `"opsz"` (14–32).
//    - Icon weight / size: section 9, `"wght"` (appears 4 times) and `font-size` (twice).

(function () {
  "use strict";

  const css = `
    /* Insert code here... */
    /* ==========================================================================
   Mastodon 5.0 Refined (Wide) — Single-Column Wide Theme & UX Fixes
   Applies wide feed + right-docked open composer ONLY in single-column mode;
   Advanced (multi-column) layout keeps standard Mastodon 5 Refined behavior.

   Works in:
     1. Admin -> Server Settings -> Appearance -> Custom CSS
     2. Browser extension (Stylus / UserCSS) for any Mastodon 5.0+ instance
     3. Registered Mastodon 5 theme (layered on default.css)
   Supports: Light, Dark, Auto, High Contrast, and Mastodon 5 accent tokens.
   ========================================================================== */

/* --------------------------------------------------------------------------
   1. Color & Contrast Tokens (Overrides Mastodon 5.0 --base-color-* system)
   -------------------------------------------------------------------------- */
/* Tangerine Neue "Granite" palette (github.com/mattbirchler/Tangerine-Neue-for-Mastodon)
   Light scheme -> Granite light; Dark and unset (Mastodon default) -> Granite dark. */
:root,
:root[data-color-scheme="light"] {
  --tng-bg: #f1f2f4;              /* desktop / app background */
  --tng-content-bg: #ffffff;      /* columns, cards */
  --tng-secondary-bg: #f7f8f9;    /* secondary surfaces */
  --tng-tertiary-bg: #e8eaed;
  --tng-fg: #444a5a;
  --tng-fg-secondary: #5a534d;
  --tng-fg-tertiary: #6b645e;
  --tng-lines: #e1dde4;
  --tng-accent: #1f2127;
  --tng-accent-focus: #3a3d45;
  --tng-accent-bg: #e6e7ea;
  --tng-accent-lines: rgba(31, 33, 39, 0.12);
  --tng-accent-fg: #ffffff;
  --tng-confirm: #4e8a6b;
  --tng-reject: #df405a;
  --tng-warning: #a06a00;
  --tng-media-bg: #000000;
  --tng-post-fg: #1a1c21;
  --tng-link: #0b62d6;
  --tng-link-hover: #0a4fae;
}

:root[data-color-scheme="dark"],
:root:not([data-color-scheme]) {
  --tng-bg: #111111;
  --tng-content-bg: #030303;
  --tng-secondary-bg: #1a1c1f;
  --tng-tertiary-bg: #1a1c1f;
  --tng-fg: #e3e6ea;
  --tng-fg-secondary: #a0a0a0;
  --tng-fg-tertiary: #909090;
  --tng-lines: #343434;
  --tng-accent: #c9cdd6;
  --tng-accent-focus: #dde0e6;
  --tng-accent-bg: #2a2d33;
  --tng-accent-lines: rgba(201, 205, 214, 0.3);
  --tng-accent-fg: #15171b;
  --tng-confirm: #79bd9a;
  --tng-reject: #df405a;
  --tng-warning: #d9a441;
  --tng-media-bg: #000000;
  --tng-post-fg: #f1f3f6;
  --tng-link: #6aa8ff;
  --tng-link-hover: #94c0ff;
}

:root[data-color-scheme="light"],
:root[data-color-scheme="dark"],
:root:not([data-color-scheme]) {
  --base-color-bg-desktop: var(--tng-bg);
  --base-color-bg: var(--tng-content-bg);
  --base-color-fg: var(--tng-fg);
  --color-bg-desktop: var(--tng-bg);
  --color-bg-primary: var(--tng-content-bg);
  --color-bg-secondary: var(--tng-secondary-bg);
  --color-bg-tertiary: var(--tng-tertiary-bg);
  --color-text-primary: var(--tng-fg);
  --color-text-secondary: var(--tng-fg-secondary);
  --color-text-tertiary: var(--tng-fg-tertiary);
  --color-border-primary: var(--tng-lines);
  --navigation-background-color: var(--tng-bg);

  /* Accent: Granite graphite (light) / silver (dark) */
  --color-bg-brand-base: var(--tng-accent);
  --color-bg-brand-base-hover: var(--tng-accent-focus);
  --color-bg-brand-soft: var(--tng-accent-bg);
  --color-border-brand: var(--tng-accent);
  --color-border-brand-soft: var(--tng-accent-lines);
  --color-bg-highlight: color-mix(in srgb, var(--tng-accent) 10%, transparent);
  --color-text-brand: var(--tng-accent);
  --color-text-status-links: var(--tng-link);
  --color-text-on-brand-base: var(--tng-accent-fg);
}

/* High contrast support */
:root[data-color-scheme="light"][data-contrast="high"] {
  --base-color-bg-desktop: #ffffff;
  --base-color-bg: #ffffff;
  --base-color-fg: #000000;
  --color-bg-desktop: #ffffff;
  --color-bg-primary: #ffffff;
  --color-text-primary: #000000;
  --color-text-secondary: #1a1a1a;
  --color-text-tertiary: #333333;
  --color-border-primary: #333333;
  --navigation-background-color: #ffffff;
  --color-text-brand: #1f2228;
  --color-text-status-links: #1f2228;
  --color-bg-brand-base: #1f2228;
  --color-border-brand: #1f2228;
  --color-text-on-brand-base: #ffffff;
}

:root[data-color-scheme="dark"][data-contrast="high"],
:root:not([data-color-scheme])[data-contrast="high"] {
  --base-color-bg-desktop: #000000;
  --base-color-bg: #0a0b0e;
  --base-color-fg: #ffffff;
  --color-bg-desktop: #000000;
  --color-bg-primary: #0a0b0e;
  --color-text-primary: #ffffff;
  --color-text-secondary: #e4e4e4;
  --color-text-tertiary: #c4c4c4;
  --color-border-primary: #777777;
  --navigation-background-color: #000000;
  --color-text-brand: #e4e7ec;
  --color-text-status-links: #e4e7ec;
  --color-bg-brand-base: #e4e7ec;
  --color-border-brand: #e4e7ec;
  --color-text-on-brand-base: #000000;
}

html,
body.app-body {
  background-color: var(--color-bg-desktop);
}

/* Font: Inter 400 / 18px, with color emoji fallbacks (install: see SETUP at top). */
body.app-body {
  font-family: "Inter Variable", InterVariable, Inter, "mastodon-font-sans-serif", sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Noto Color Emoji";
  font-weight: 400;
  font-size: 18px;
}

:root:not(.system-font) {
  --font-body: "Inter Variable", InterVariable, Inter, "mastodon-font-sans-serif", sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Noto Color Emoji";
  --font-heading: "Inter Variable", InterVariable, Inter, "mastodon-font-sans-serif", sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Noto Color Emoji";
}

/* Mastodon sets post text in px, so the body size doesn't reach it.
   Timeline/notification posts use hashed CSS-module classes, not .status__content,
   so also match the post text by its lang attribute. */
.app-body :is(.status__content, .scrollable [lang]) {
  font-size: 18px;
  color: var(--tng-post-fg);
  /* Slightly tighter than auto (18), same optical size as the Google Fonts preview */
  font-variation-settings: "opsz" 22;
}

::selection {
  color: var(--tng-accent-fg);
  background-color: var(--tng-accent);
}

/* --------------------------------------------------------------------------
   2. Layout & Column Widths (Wide applies ONLY to single-column layout)
   -------------------------------------------------------------------------- */
.app-body:not(.layout-multiple-columns) [class*="_comp_columns_area__root"] {
  --main-column-max-width: 1400px;
}

/* Crisp continuous framing on single-column main feed */
@media (min-width: 760px) {
  .app-body:not(.layout-multiple-columns) [class*="_comp_columns_area__main"] {
    border-inline: 1px solid var(--color-border-primary);
  }
}

/* Advanced (Multi-Column) View: unchanged from standard Mastodon 5 Refined */
.app-body [class*="_comp_columns_area_styles_multi_column__root"] {
  --multi-column-navigation-width: 250px;
  --multi-column-gap: 8px;
}

.app-body.layout-multiple-columns [class*="_comp_column__root"] {
  min-width: 513px;
  width: 594px;
  flex: none;
  background-color: var(--color-bg-primary);
  border-inline: 1px solid var(--color-border-primary);
}

/* --------------------------------------------------------------------------
   3. Column Header & Card Corners (Crisp 10px, remove stray divider bar)
   -------------------------------------------------------------------------- */
:root {
  --radius-3: 8px;
  --radius-4: 10px;
  --radius-5: 12px;
  --radius-6: 14px;
}

.app-body [class*="_comp_column_header__layout"] {
  border-radius: 0 !important;
  border-bottom: 1px solid var(--color-border-primary);
  background-color: var(--color-bg-primary);
}

.app-body [class*="_comp_column_header__root"]::after {
  display: none !important;
}

.app-body [class*="_comp_status_attachments__galleryWrapper"] :is(
  .media-gallery__item,
  .media-gallery__item-thumbnail,
  .media-gallery__item-thumbnail img,
  .media-gallery__preview,
  .video-player,
  .audio-player
) {
  border-radius: 10px !important;
}

.app-body .status-card,
.app-body .status-card.compact,
.app-body .status__quote,
.app-body [class*="_comp_card__root"] {
  border-radius: 10px;
}

/* Match video/media backdrop to Granite's black media base instead of flat grey */
.app-body .video-player,
.app-body .media-gallery__preview {
  background-color: var(--tng-media-bg);
}

/* --------------------------------------------------------------------------
   4. Sidebar & Mini-Nav Ergonomics (Seamless background + clean pill bar)
   -------------------------------------------------------------------------- */
.app-body nav[class*="_feat_navigation_panel__root"] {
  background-color: var(--color-bg-desktop);
}

.app-body nav[class*="_feat_navigation_panel__root"] [class*="_feat_navigation_panel__footer"],
.app-body nav[class*="_feat_navigation_panel__root"] [class*="_feat_navigation_panel_header__root"] {
  background-color: var(--color-bg-desktop);
}

/* Make footer links breathable */
.app-body [class*="_feat_navigation_panel_footer_links__list"] {
  gap: 6px 12px !important;
  line-height: 1.45;
}

/* Pull Notifications & Messages out as labelled rows; frame top 3 icons in a clean bar */
.app-body nav[class*="_feat_navigation_panel__root"][data-mode="static"] > header:has(> [class*="_feat_navigation_panel_mini_nav__root"] > ul) {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 4px;
  margin-bottom: 4px;
}

.app-body nav[class*="_feat_navigation_panel__root"][data-mode="static"] > header:has(> [class*="_feat_navigation_panel_mini_nav__root"] > ul) > * {
  grid-column: 1 / -1;
}

.app-body nav[class*="_feat_navigation_panel__root"][data-mode="static"] > header:has(> [class*="_feat_navigation_panel_mini_nav__root"] > ul) :is(
  [class*="_feat_navigation_panel_mini_nav__root"],
  [class*="_feat_navigation_panel_mini_nav__list"]
) {
  display: contents;
}

.app-body nav[class*="_feat_navigation_panel__root"][data-mode="static"] > header:has(> [class*="_feat_navigation_panel_mini_nav__root"] > ul) [class*="_feat_navigation_panel_mini_nav__list"] > li {
  order: 1;
  margin-bottom: 6px;
}

/* Open search field: span the full row above the icons (it lives inside the mini-nav,
   so without this it gets squeezed into one third-width grid cell) */
.app-body nav[class*="_feat_navigation_panel__root"][data-mode="static"] > header:has(> [class*="_feat_navigation_panel_mini_nav__root"] > ul) [class*="_feat_navigation_panel_mini_nav__root"] > div {
  grid-column: 1 / -1;
  order: 0;
  margin-bottom: 6px;
}

.app-body nav[class*="_feat_navigation_panel__root"][data-mode="static"] > header:has(> [class*="_feat_navigation_panel_mini_nav__root"] > ul) [class*="_feat_navigation_panel_mini_nav__root"] > div > form.search {
  width: 100%;
}

.app-body nav[class*="_feat_navigation_panel__root"][data-mode="static"] > header:has(> [class*="_feat_navigation_panel_mini_nav__root"] > ul) [class*="_feat_navigation_panel_mini_nav__list"] > li > :is(a, button) {
  justify-content: center;
  width: 100%;
  background-color: var(--color-bg-secondary);
  border: 1px solid var(--color-border-primary);
  border-radius: 8px;
}

.app-body nav[class*="_feat_navigation_panel__root"][data-mode="static"] > header:has(> [class*="_feat_navigation_panel_mini_nav__root"] > ul) [class*="_feat_navigation_panel_mini_nav__list"] > li > :is(a, button)[aria-current="page"] {
  background-color: var(--color-bg-highlight);
  border-color: var(--color-border-brand-soft);
}

.app-body nav[class*="_feat_navigation_panel__root"][data-mode="static"] > header:has(> [class*="_feat_navigation_panel_mini_nav__root"] > ul) > button {
  order: 2;
  margin-bottom: 6px;
}

.app-body nav[class*="_feat_navigation_panel__root"][data-mode="static"] > header:has(> [class*="_feat_navigation_panel_mini_nav__root"] > ul) li:has(> a:is([href="/notifications"], [href="/conversations"])) {
  grid-column: 1 / -1;
  order: 3;
  margin-bottom: 2px;
}

.app-body nav[class*="_feat_navigation_panel__root"][data-mode="static"] > header:has(> [class*="_feat_navigation_panel_mini_nav__root"] > ul) li:has(> a[href="/conversations"]) {
  order: 4;
}

.app-body nav[class*="_feat_navigation_panel__root"][data-mode="static"] > header:has(> [class*="_feat_navigation_panel_mini_nav__root"] > ul) li > a:is([href="/notifications"], [href="/conversations"]) {
  justify-content: flex-start !important;
  column-gap: 8px;
  padding-inline: 10px;
  background-color: transparent !important;
  border-color: transparent !important;
  border-radius: 8px;
}

.app-body nav[class*="_feat_navigation_panel__root"][data-mode="static"] > header:has(> [class*="_feat_navigation_panel_mini_nav__root"] > ul) li > a:is([href="/notifications"], [href="/conversations"]):hover,
.app-body nav[class*="_feat_navigation_panel__root"][data-mode="static"] > header:has(> [class*="_feat_navigation_panel_mini_nav__root"] > ul) li > a:is([href="/notifications"], [href="/conversations"])[aria-current="page"] {
  background-color: var(--color-bg-highlight) !important;
}

.app-body nav[class*="_feat_navigation_panel__root"][data-mode="static"] > header:has(> [class*="_feat_navigation_panel_mini_nav__root"] > ul) li > a:is([href="/notifications"], [href="/conversations"]) > .sr-only {
  position: static;
  flex: 1 1 auto;
  width: auto;
  min-width: 0;
  height: auto;
  margin: 0;
  overflow: visible;
  clip-path: none;
  font-weight: 600;
}

.app-body nav[class*="_feat_navigation_panel__root"][data-mode="static"] > header:has(> [class*="_feat_navigation_panel_mini_nav__root"] > ul) li > a:is([href="/notifications"], [href="/conversations"]) > [class*="_feat_navigation_panel_navigation_link__miniBadge"] {
  position: static;
}

/* --------------------------------------------------------------------------
   5. Floating Composer Detachment, Right Dock (Single-Column) & Resizable Box
   -------------------------------------------------------------------------- */
@media (min-width: 760px) {
  .app-body [class*="_feat_compose_trigger__composer"] {
    max-height: calc(100vh - 48px);
    border: 1px solid var(--color-border-primary);
    border-radius: 14px;
    background-color: color-mix(in srgb, var(--color-bg-primary), transparent 6%);
    -webkit-backdrop-filter: blur(20px) saturate(1.3);
    backdrop-filter: blur(20px) saturate(1.3);
    box-shadow:
      0 2px 6px rgb(0 0 0 / 0.14),
      0 16px 40px -8px rgb(0 0 0 / 0.34);
  }

  /* Large composer: twice Mastodon's default width (capped to the window) */
  .app-body [class*="_feat_compose_trigger__composer"][data-fullscreen="false"] {
    width: min(960px, calc(100vw - 48px));
    max-width: none;
  }

  .app-body [class*="_feat_compose_trigger__composeForm"] {
    width: 100%;
    max-width: none;
  }
}

/* Single-column desktop: dock open composer to the top-right with a lighter backdrop
   so the feed stays visible behind it (note: Mastodon 5 JS still applies inert/scroll-lock). */
@media (min-width: 1024px) {
  .app-body:not(.layout-multiple-columns) [class*="_feat_compose_trigger__composer"][data-fullscreen="false"] {
    inset-inline-end: 24px;
    inset-block-start: 24px;
    inset-block-end: auto;
    transform: none;
    max-width: none;
  }

  .app-body:not(.layout-multiple-columns) [class*="_feat_compose_trigger__modalBackground"]:not([class*="isMobile"]):not([class*="minimized"]) {
    background-color: rgb(0 0 0 / 0.18);
  }
}

.app-body [class*="_feat_compose_trigger__composerMinimized"] {
  border: 1px solid var(--color-border-primary);
  border-radius: 999px;
  background-color: color-mix(in srgb, var(--color-bg-primary), transparent 6%);
  -webkit-backdrop-filter: blur(18px) saturate(1.3);
  backdrop-filter: blur(18px) saturate(1.3);
  box-shadow:
    0 2px 6px rgb(0 0 0 / 0.12),
    0 10px 26px -6px rgb(0 0 0 / 0.28);
}

.app-body textarea[class*="_feat_compose__textarea"] {
  resize: vertical;
  /* Mastodon's auto-size sets an inline \`height: … !important\`, which can't be
     overridden; min-height still wins over it, so the field starts large. */
  min-height: 40vh;
  max-height: 70vh;
}

.app-body [class*="_feat_compose__counter"] {
  font-variant-numeric: tabular-nums;
}

/* --------------------------------------------------------------------------
   6. Media Badges (Subtle ALT/GIFV pills until hovered)
   -------------------------------------------------------------------------- */
.app-body :is(.media-gallery__alt__label, .media-gallery__gifv__label, .media-gallery__actions__pill) {
  opacity: 0.65;
  border-radius: 6px;
  transition: opacity 160ms ease, background-color 160ms ease;
}

.app-body .media-gallery__item:is(:hover, :focus-within) :is(.media-gallery__alt__label, .media-gallery__gifv__label, .media-gallery__actions__pill),
.app-body :is(.media-gallery__alt__label, .media-gallery__gifv__label, .media-gallery__actions__pill):is(:hover, :focus-visible) {
  opacity: 1;
}

/* Hide the ALT badge and the "hide media" (eye) button on images in the stream. */
.app-body :is(
  .media-gallery__alt__label,
  [class*="_comp_status_attachments__gallerySpoilerButton"]
) {
  display: none !important;
}

/* --------------------------------------------------------------------------
   7. Quality-of-Life (QoL) Enhancements
   -------------------------------------------------------------------------- */
/* Distinct DM / Private Mention styling */
.app-body [class*="_comp_status__isMessage"],
.app-body .status__wrapper.status__wrapper-direct {
  background-color: color-mix(in srgb, var(--color-bg-brand-base), var(--color-bg-primary) 93%);
  box-shadow: inset 3px 0 0 var(--color-border-brand);
}

/* Hover highlight on quote posts & link cards */
.app-body .status__quote,
.app-body .status-card {
  transition: border-color 180ms ease, background-color 180ms ease;
}

.app-body .status__quote:hover,
.app-body .status-card:hover {
  border-color: var(--color-border-brand-soft);
}

/* Custom emoji hover zoom */
.app-body .status__content img.emojione,
.app-body .status__content img.custom-emoji {
  transition: transform 150ms cubic-bezier(0.22, 1, 0.36, 1);
  transform-origin: center;
}

.app-body .status__content img.emojione:hover,
.app-body .status__content img.custom-emoji:hover {
  transform: scale(1.65);
  position: relative;
  z-index: 5;
}

/* Comfortable reading rhythm & crisp scrollbars */
.app-body .status__content {
  line-height: 1.5;
}

.app-body .scrollable {
  scrollbar-width: thin;
  scrollbar-color: var(--color-border-primary) transparent;
}

@media (prefers-reduced-motion: reduce) {
  .app-body :is(.media-gallery__alt__label, .media-gallery__gifv__label, .media-gallery__actions__pill, .status__quote, .status-card, img.emojione, img.custom-emoji) {
    transition: none;
  }
}
:root.reduce-motion .app-body img.emojione:hover,
:root.reduce-motion .app-body img.custom-emoji:hover {
  transform: none;
}

/* --------------------------------------------------------------------------
   8. Granite readability: links, mentions, translate, notification icons
   -------------------------------------------------------------------------- */
:root:not([data-contrast="high"]) .app-body :is(
  .status__content__translate-button,
  .translate-button
) {
  color: var(--tng-accent) !important;
}

/* Links, @mentions and hashtags in blue (.scrollable [lang] a catches timeline posts) */
:root:not([data-contrast="high"]) .app-body :is(
  .status__content a,
  .scrollable [lang] a,
  .reply-indicator__content a,
  .notification-group a.mention,
  .account__header__bio a
) {
  color: var(--tng-link) !important;
}

:root:not([data-contrast="high"]) .app-body :is(
  .status__content a,
  .scrollable [lang] a,
  .reply-indicator__content a,
  .account__header__bio a
):hover {
  color: var(--tng-link-hover) !important;
}

:root:not([data-contrast="high"]) .app-body .notification-group--favourite .notification-group__icon {
  color: var(--tng-warning) !important;
}

:root:not([data-contrast="high"]) .app-body :is(.notification-group--reblog, .notification-group--status) .notification-group__icon {
  color: var(--tng-confirm) !important;
}

:root:not([data-contrast="high"]) .app-body :is(.notification-group--mention, .notification-group--follow) .notification-group__icon {
  color: var(--tng-accent) !important;
}

/* Tooltips: themed surface instead of Mastodon's default pill */
:root:not([data-contrast="high"]) .app-body [role="tooltip"] {
  background-color: var(--tng-secondary-bg) !important;
  color: var(--tng-fg) !important;
}

/* --------------------------------------------------------------------------
   9. Classic Material Symbols icons for reply / boost / favourite
   Icon font instead of Mastodon 5's SVGs, so it works in Safari too
   (install: see SETUP at top).
   -------------------------------------------------------------------------- */
.app-body [class*="_comp_status__actions"] > :is(
  button:first-child,
  button[aria-haspopup="menu"]:not([class*="_comp_button__iconOnly"]),
  button[class*="_comp_status__actionsButtonGap"]
) > svg,
.app-body :is(.notification-group--favourite, .notification-group--reblog) .notification-group__icon > svg {
  display: none;
}

.app-body [class*="_comp_status__actions"] > :is(
  button:first-child,
  button[aria-haspopup="menu"]:not([class*="_comp_button__iconOnly"]),
  button[class*="_comp_status__actionsButtonGap"]
)::before,
.app-body :is(.notification-group--favourite, .notification-group--reblog) .notification-group__icon::before {
  display: inline-block;
  font-family: "Material Symbols Rounded";
  font-weight: normal;
  font-style: normal;
  font-size: 22px;
  line-height: 1;
  letter-spacing: normal;
  text-transform: none;
  white-space: nowrap;
  font-feature-settings: "liga";
  -webkit-font-smoothing: antialiased;
  font-variation-settings: "FILL" 0, "wght" 500, "GRAD" 0, "opsz" 24;
}

/* Reply */
.app-body [class*="_comp_status__actions"] > button:first-child::before {
  content: "reply";
}

/* Boost */
.app-body [class*="_comp_status__actions"] > button[aria-haspopup="menu"]:not([class*="_comp_button__iconOnly"])::before,
.app-body .notification-group--reblog .notification-group__icon::before {
  content: "repeat";
}

/* Favourite: outline star, filled when active */
.app-body [class*="_comp_status__actions"] > button[class*="_comp_status__actionsButtonGap"]::before {
  content: "star";
}

.app-body [class*="_comp_status__actions"] > button[class*="_comp_status__actionsButtonGap"][aria-pressed="true"]::before,
.app-body .notification-group--favourite .notification-group__icon::before {
  content: "star";
  font-variation-settings: "FILL" 1, "wght" 500, "GRAD" 0, "opsz" 24;
}


/* Share / bookmark / more (the icon-only buttons on the right) */
.app-body [class*="_comp_status__actions"] > button[class*="_comp_button__iconOnly"] > svg {
  display: none;
}

.app-body [class*="_comp_status__actions"] > button[class*="_comp_button__iconOnly"]::before {
  display: inline-block;
  font-family: "Material Symbols Rounded";
  font-weight: normal;
  font-style: normal;
  font-size: 22px;
  line-height: 1;
  letter-spacing: normal;
  text-transform: none;
  white-space: nowrap;
  font-feature-settings: "liga";
  -webkit-font-smoothing: antialiased;
  font-variation-settings: "FILL" 0, "wght" 500, "GRAD" 0, "opsz" 24;
}

/* Share: plain icon-only button */
.app-body [class*="_comp_status__actions"] > button[class*="_comp_button__iconOnly"]:not([aria-pressed]):not([aria-haspopup])::before {
  content: "share";
}

/* Bookmark: toggle, filled when saved */
.app-body [class*="_comp_status__actions"] > button[class*="_comp_button__iconOnly"][aria-pressed]::before {
  content: "bookmark";
}

.app-body [class*="_comp_status__actions"] > button[class*="_comp_button__iconOnly"][aria-pressed="true"]::before {
  font-variation-settings: "FILL" 1, "wght" 500, "GRAD" 0, "opsz" 24;
}

/* More: menu button */
.app-body [class*="_comp_status__actions"] > button[class*="_comp_button__iconOnly"][aria-haspopup="menu"]::before {
  content: "more_horiz";
}

/* Active boost / favourite / bookmark in blue */
.app-body [class*="_comp_status__actions"] > :is(
  button[aria-haspopup="menu"]:not([class*="_comp_button__iconOnly"]),
  button[class*="_comp_status__actionsButtonGap"],
  button[class*="_comp_button__iconOnly"][aria-pressed]
)[aria-pressed="true"] {
  color: var(--tng-link) !important;
}

/* --------------------------------------------------------------------------
   10. Readable interaction elements
   Mastodon 5's neutral buttons (action bar, share/bookmark/more, column and
   media buttons, hashtag chips) and the navigation links use a faint grey.
   Force the main text colour; active toggles stay blue (section 9).
   -------------------------------------------------------------------------- */
.app-body :is(
  button[class*="_comp_button__neutral"]:not([aria-pressed="true"]),
  a[class*="_comp_button__neutral"],
  [class*="_feat_navigation_panel_navigation_link__link"]
),
.app-body :is(
  button[class*="_comp_button__neutral"]:not([aria-pressed="true"]),
  a[class*="_comp_button__neutral"],
  [class*="_feat_navigation_panel_navigation_link__link"]
) :is(svg, [class*="_comp_button__label"], .animated-number) {
  color: var(--tng-fg) !important;
  opacity: 1 !important;
}

/* Pressed toggles: let icon and count follow the button's blue */
.app-body button[class*="_comp_button__neutral"][aria-pressed="true"] :is(svg, [class*="_comp_button__label"], .animated-number) {
  color: inherit !important;
  opacity: 1 !important;
}
`;

  if (typeof GM_addStyle === "function") {
    GM_addStyle(css);
  } else if (typeof GM !== "undefined" && typeof GM.addStyle === "function") {
    GM.addStyle(css);
  } else {
    // Fallback; may be blocked by Mastodon's Content Security Policy.
    const style = document.createElement("style");
    style.textContent = css;
    (document.head || document.documentElement).appendChild(style);
  }
})();
