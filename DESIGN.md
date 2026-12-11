---
name: Jonjo McKay
description: Warm paper, bold blue lettering, and a portfolio led by real software.
colors:
  primary: "#3f509f"
  terracotta: "#bd6955"
  ochre: "#ebc57c"
  deep-teal: "#2d6066"
  lilac: "#ecebf5"
  warm-paper: "#f9f6ee"
  dark-ink: "#24263f"
  muted-ink: "#56566b"
  paper-rule: "#d8d4ca"
  lilac-rule: "#ccc9df"
  ochre-stroke: "#664019"
  teal-stroke: "#e7eee3"
typography:
  display:
    fontFamily: "Onest, system-ui, sans-serif"
    fontWeight: 790
    lineHeight: 0.97
    letterSpacing: "-0.04em"
  headline:
    fontFamily: "Onest, system-ui, sans-serif"
    fontWeight: 750
    lineHeight: 1.07
    letterSpacing: "-0.032em"
  project-title:
    fontSize: "1.55rem"
    fontWeight: 700
    lineHeight: 1.07
    letterSpacing: "-0.026em"
  body:
    fontFamily: "Onest, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontSize: "0.875rem"
    fontWeight: 650
    lineHeight: 1.6
rounded:
  cover: "0.875rem"
  diagram: "0.75rem"
spacing:
  base: "1rem"
  frame-max: "70rem"
  project-row: "1.85rem"
  project-row-narrow: "1.45rem"
components:
  profile-link:
    textColor: "{colors.primary}"
    typography: "{typography.label}"
  featured-blue-cover:
    backgroundColor: "{colors.primary}"
    rounded: "{rounded.cover}"
  featured-terracotta-cover:
    backgroundColor: "{colors.terracotta}"
    rounded: "{rounded.cover}"
  ochre-diagram:
    backgroundColor: "{colors.ochre}"
    textColor: "{colors.ochre-stroke}"
    rounded: "{rounded.diagram}"
    padding: "0.65rem"
  teal-diagram:
    backgroundColor: "{colors.deep-teal}"
    textColor: "{colors.teal-stroke}"
    rounded: "{rounded.diagram}"
    padding: "0.65rem"
  closing-field:
    backgroundColor: "{colors.lilac}"
    textColor: "{colors.dark-ink}"
  intro-copy:
    backgroundColor: "{colors.warm-paper}"
    textColor: "{colors.muted-ink}"
---

# Design System: Jonjo McKay

## Overview

**Creative North Star: "The Software Portfolio Spread"**

The page feels like a warm paper portfolio opened to a well-edited spread. Bold blue lettering makes the introduction personal and direct; real software screens do the work of showing what was made.

Colour is richest behind the work. Compact diagrams, thin rules and a quiet lilac field give supporting material a place without asking it to compete with the screenshots.

**Key Characteristics:**
- Warm paper and bold blue lettering
- Asymmetric screenshot spread with compact vector entries
- Flat reading surfaces with depth only inside featured artwork

## Colors

Warm neutrals anchor the page; blue is shared by the lettering, interactions and lead project artwork.

### Primary
- **Blue Ink:** The name, ordinary links, focus outlines, and Fritter’s cover in light mode.

### Secondary
- **Terracotta:** The field behind the Sangward desktop screenshot.
- **Ochre and Deep Teal:** The diagram tiles for Quahog and radiod, with brown and pale green strokes respectively. Ochre is also the text selection fill, paired with dark ink.
- **Quiet Lilac:** The full-width closing field, with a matching lilac rule for role rows.

### Neutral
- **Warm Paper:** The main canvas and the revealed skip link.
- **Dark Ink / Muted Ink:** Dark ink carries reading text and resting project-title links. Muted ink carries the bio, location, project asides and role dates.
- **Paper Rule:** The hairline under the profile row and above each compact project.

**The Painted Fields Rule.** Use strong colour behind project imagery and keep its explanation on paper. Let the lilac closing field read as one continuous band.

### Dark theme

Use deep navy (`#151827`), cool light ink (`#eeedf6`), and a lighter blue for links and focus (`#a9bafe`). Keep the screenshot colours intact on darker versions of their original blue and terracotta fields. The closing field stays a flat, slightly lighter navy-lilac (`#23273b`).

## Typography

**Display and body:** Locally hosted variable Onest (400–800), with `system-ui, sans-serif` fallback. Closely tracked, balanced headings contrast with relaxed, sentence-case prose.

- **Display:** The blue name scales with `clamp(3rem, 9vw, 6rem)` at weight 790 and a compact 0.97 line height.
- **Headlines:** Section headings scale with `clamp(1.65rem, 3.4vw, 2.5rem)` at weight 750. The closing headings step down to `1.45rem`.
- **Project titles:** Linked Onest bold (`1.55rem`), with the same 1.07 line height as section headings.
- **Body:** A regular `1rem / 1.6` base. The introduction is larger (`clamp(1.0625rem, 2vw, 1.3rem)`, line height 1.52) and limited to `48ch`.
- **Small text:** Profile links use `0.875rem` at 650; the location uses the same size at 600. Role dates use tabular numerals; project asides are `0.9rem`.

## Layout

- Centre the reading frame at `min(100% - clamp(2.5rem, 8vw, 7rem), 70rem)`. The profile row wraps rather than hiding links.
- Use a `1.27fr : 1fr` split for work and the inner closing grid. The two large covers share a height (`clamp(13rem, 29vw, 20.5rem)`); compact entries sit below them with the diagram beside the text.
- At `43rem` and below, stack work and closing in reading order. The project gap tightens from `1.85rem` to `1.45rem`, and the cover height becomes `clamp(13rem, 59vw, 18.25rem)`.

## Elevation & Depth

**The Artwork-Only Depth Rule.** Paper, links, compact diagrams and the closing band stay flat. Soft shadows belong to the real screens inside the featured covers: a dark blur under Fritter’s phone frames and a warm blur under the Sangward window. Fritter’s outlined halo and broad ring are part of the artwork, not page elevation.

## Shapes

Featured covers clip their artwork with soft corners (`0.875rem`); diagram tiles use a slightly tighter curve (`0.75rem`). The paired phones have dark, rounded frames; the desktop window uses a smaller curve (`0.45rem`). Keep the page itself square-edged, with `1px` rules where groups need separation.

## Components

### Profile and text links

Profile links sit in a wrapping row and have a minimum `2.75rem` height. Ordinary links are blue; project titles use the main text colour and turn blue on hover. Resting underlines are `0.065em` thick with a `0.22em` offset and thicken to `0.14em` on hover. Keyboard focus adds a `2px` blue outline offset by `4px`; the skip link reveals itself on focus.

The theme icon switches directly between light and dark and shows a visible keyboard focus ring. The page starts with the system theme. Dark Reader defers to this palette.

### Service links

Under the introduction, a sentence in dark ink says Jonjo is taking on new projects. Below it, one large filled blue link per service page carries the service name, a short line about it and an arrow. On hover the link inverts to a blue outline and the arrow nudges right; reduced motion keeps the arrow still.

### Featured project spread

Use real software screenshots with descriptive alternative text. Fritter’s two angled screens sit on blue; Sangward’s single desktop screenshot is centred and contained on terracotta. Each cover and underlined title make one link: Fritter’s website, or Sangward’s source; supporting copy sits outside it. On hover or keyboard focus, only Fritter’s screens fan slightly out and up (`320ms`, `cubic-bezier(0.2, 0.7, 0.2, 1)`). Reduced motion keeps the resting angles, and the focus outline still appears.

### Compact projects

A decorative line diagram sits beside the linked title and description. The tile is `1.36` wide to `1` high, with `0.65rem` of inset. Keep the diagram subordinate to the title: a scan-flow drawing on ochre and a radio signal on teal, both rendered as inline SVG.

### Closing field

Use one full-width closing field, with recent roles and a personal note inside the shared reading frame. Each employer and title sit on the left, with tabular dates on the right. Let the title and acquisition note wrap as needed; separate rows with a thin rule.

## Do's and Don'ts

- **Do** lead with real screenshots and let compact projects use simple diagrams beside their text.
- **Do** keep link underlines and visible keyboard focus, including when motion is reduced.
- **Don't** add shadows or boxed panels to ordinary text sections.
- **Don't** bring the closing material up to the visual weight of the project spread.
