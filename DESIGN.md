---
name: One Flame
description: A round mirrored hall at night, one candle, and a painted green plate that counts the flames.
colors:
  bottle-green: "#0d4a3c"
  deep-green: "#083429"
  flame-gold: "#f6c35b"
  flame-gold-lit: "#ffd98a"
  candle-ivory: "#fff6e2"
  burnt-ink: "#2b1503"
  night-maroon: "#1a0806"
typography:
  display:
    fontFamily: "Jaini, serif"
    fontSize: "clamp(4.4rem, 10vw, 9.5rem)"
    fontWeight: 400
    lineHeight: 0.8
  headline:
    fontFamily: "Jaini, serif"
    fontSize: "clamp(3.4rem, 7vw, 5.6rem)"
    fontWeight: 400
    lineHeight: 0.95
  title:
    fontFamily: "Jaini, serif"
    fontSize: "2.5rem"
    fontWeight: 400
    lineHeight: 0.95
  numeral:
    fontFamily: "Jaini, serif"
    fontSize: "4.6rem"
    fontWeight: 400
    lineHeight: 0.95
    fontFeature: "\"tnum\""
  lead:
    fontFamily: "Laila, serif"
    fontSize: "1.375rem"
    fontWeight: 500
    lineHeight: 1.45
  body:
    fontFamily: "Laila, serif"
    fontSize: "1.0625rem"
    fontWeight: 500
    lineHeight: 1.55
  action:
    fontFamily: "Laila, serif"
    fontSize: "1.0625rem"
    fontWeight: 700
    lineHeight: 1.55
rounded:
  sm: "0.3rem"
spacing:
  gutter: "clamp(1.1rem, 3vw, 3rem)"
  paragraph: "0.8rem"
  plate-inline: "1.5rem"
  section-top: "4rem"
components:
  button-primary:
    backgroundColor: "{colors.flame-gold}"
    textColor: "{colors.burnt-ink}"
    typography: "{typography.action}"
    rounded: "{rounded.sm}"
    height: "3.1rem"
    width: "100%"
  button-primary-hover:
    backgroundColor: "{colors.flame-gold-lit}"
  plate:
    backgroundColor: "{colors.bottle-green}"
    textColor: "{colors.candle-ivory}"
    padding: "0.3rem 1.5rem 1.3rem"
    width: "min(23rem, calc(100vw - 2.2rem))"
  slider-track:
    backgroundColor: "{colors.deep-green}"
    rounded: "{rounded.sm}"
    height: "0.5rem"
  slider-thumb:
    backgroundColor: "{colors.candle-ivory}"
    size: "1.7rem"
---

# Design System: One Flame

## Overview

**Creative North Star: "The Hall by One Candle"**

You stand in a round mirrored hall at night, look up, and hold a candle. The hall itself is rendered live: a dome of painted plaster banded in red, green and ivory, ruled with gold lines, and set with small convex mirrors over coloured foil. Everything that is not the hall is flat paint in bottle green, with gold for what matters and ivory for reading.

The tone is quiet, plain, with a little wonder. The glitter is the spectacle, so the interface around it stays still and solid: one arched plate, one slider, one button. The page below explains the optics in ordinary sentences with one line diagram.

**Key Characteristics:**
- A full-height rendered scene first; reading comes after it.
- Flat painted surfaces with no shadows, blur or translucency.
- Two faces: Jaini for names and numbers, Laila for everything said.
- Shapes borrowed from the hall: a lobed arch, a flame-drop thumb.
- The count is computed from the geometry and never set by hand.

## Colors

Lamp gold and ivory on bottle green, around a hall that is nearly black until the candle reaches it.

### Primary
- **Bottle Green** (`bottle-green`): the page ground, the plate and the arch, and the browser theme colour.

### Secondary
- **Flame Gold** (`flame-gold`): the count, section headings, the one button, the filled slider track and thumb ring, the focus ring, link hover, the footer rule, the arch's inner line and the light rays in the diagram.
- **Lit Gold** (`flame-gold-lit`): button hover only.

### Neutral
- **Candle Ivory** (`candle-ivory`): body text, the title, the glass and candle in the diagram, the thumb fill, and the focus ring on the gold button.
- **Deep Green** (`deep-green`): the unfilled slider track and the pupils of the diagram's eyes.
- **Burnt Ink** (`burnt-ink`): text on gold.
- **Night Maroon** (`night-maroon`): the ground behind the canvas.

### The hall's own palette
These live in the shaders as linear light values, shaded by the candle and tone-mapped before they reach the screen. They are not interface tokens.
- **Plaster:** mottled ivory, tinted red or green in alternating bands, divided by gold lines and dark grooves.
- **Foil:** clear, gold, ruby and green. Each has a matching spark colour for its point of light.

### Named Rules
**The Gold Means Flame Rule.** Gold marks the light and the things that change it: the count, the control, the way to read on. As a solid fill it appears only on the button and the filled part of the slider.

**The Hall Keeps Its Colours Rule.** Ruby and foil green belong to the rendered glass. The interface uses green and gold only.

## Typography

**Display Font:** Jaini (with serif), 400 only.
**Body Font:** Laila (with serif), 500 and 700.

Both are self-hosted and load with `font-display: swap`. Jaini gives the title, headings and count a hand-painted weight; Laila keeps the explanation plain and readable.

### Hierarchy
- **Display** (`display`): the name, laid over the top left of the hall. Ivory.
- **Headline** (`headline`): the heading of the main explanation. Gold.
- **Title** (`title`): the other section headings. Gold.
- **Numeral** (`numeral`): the flame count, gold with tabular figures, followed by its noun in Jaini at 2.4rem in ivory. It steps to 4.2rem at narrow widths and 2.8rem on short screens.
- **Lead** (`lead`): the main explanation, 1.1875rem at narrow widths.
- **Body** (`body`): all other text. The plate's note tightens to a 1.35 line height.
- **Action** (`action`): the button.

Numbers are formatted with the `en-IN` locale. Text is in sentence case, with no tracked or all-caps labels.

## Layout

The first view is one full-height stage (`100svh`, at least 560px). The title sits top left and the plate bottom left, both inset by the gutter, leaving the rest of the dome clear.

Below it, a three-column grid with equal tracks and a gap of `3rem clamp(1.8rem, 4vw, 4.5rem)`. The main explanation spans all columns and splits into text and diagram at 1.25 to 1. The footer also spans all columns.

- **800px wide and below:** the canvas takes 62svh (at least 340px), the plate follows it in the flow at full width, and the grid becomes one column.
- **520px tall and below, 560px wide and above:** the stage returns to one screen, the plate moves to the bottom right at 18rem, its note is hidden and the sizes step down.
- **Without WebGL 2:** the canvas is removed and a plain sentence says so. The count, controls and reading still work.

## Elevation & Depth

There are no box shadows, drop shadows, blurs or translucent panels. The plate separates from the hall by being opaque paint with a shaped top edge. All depth and glow comes from the rendered scene: candlelight falloff on the plaster, reflections in the glass and additive points of light.

### Named Rules
**The Light Is Real Rule.** Glow belongs to the flame and its reflections. Interface elements never glow.

## Shapes

- **Lobed arch:** the plate's crown, 2.6rem tall, drawn in bottle green with a 1.6-unit gold line inside its edge. The plate itself has square corners.
- **Soft corners** (`sm`): the button and slider track.
- **Flame drop:** the slider thumb is a circle with one square corner, turned -45 degrees, ivory inside a 4px gold ring.
- **Lines:** focus rings are 4px; the footer rule is 2px; diagram strokes are round-capped, with the missed ray dotted.
- **In the hall:** glass is cut as petals, diamonds, stars and discs, laid in bands and flowers around the dome.

## Components

### Buttons
One action, painted solid and as wide as its plate.
- **Shape:** soft corners, no border, at least 3.1rem tall (2.75rem on short screens).
- **Default / hover:** gold with burnt ink, then lit gold.
- **Focus:** 4px ivory ring at 3px offset.
- **State:** the label names the next action, "Make them all flat" or "Curve them again". The change to and from flat eases over a short time, and is immediate under reduced motion.

### Inputs
The bulge slider, a full-width range from 0 to 6mm in 0.1 steps, in a 2.4rem hit area. Its label sits left and its value right; zero reads "Flat". The filled part of the track is gold and the rest deep green. Focus is a 4px gold ring.

### Plate (signature)
The painted arch holding, in order: the count, a note giving the total number of pieces, the slider and the button. A visually hidden status line announces the count after a change.

### The Hall (signature)
A canvas where the candle is the pointer: the cursor is hidden, and mouse, touch drag and arrow keys move the flame. Until first touched, the candle drifts slowly. Under reduced motion it holds still, without drift, sway or flicker. Focus draws the gold ring inside the edge.

### Diagram
Inline SVG in ivory and gold on bare green: a flat piece and a curved piece, each with a candle and an eye, labelled in Laila 700.

### Links
Inherit the text colour, underlined with a 0.2em offset, gold on hover.

## Do's and Don'ts

### Do:
- **Do** compute every number shown in the interface from the geometry.
- **Do** keep panels opaque bottle green with the lobed, gold-lined crown.
- **Do** set names, headings and counts in Jaini at 400, and everything else in Laila.
- **Do** keep one primary button in a view.
- **Do** make every candle movement work by mouse, finger and keyboard, and hold still under reduced motion.
- **Do** draw diagrams in ivory and gold strokes with round caps and plain labels.

### Don't:
- **Don't** add shadows, glass blur or gradient surfaces to the interface. The slider track's hard-stop fill is a level, not a decoration.
- **Don't** use a bold or synthesised weight of Jaini.
- **Don't** cover the middle of the dome with controls or text.
- **Don't** make claims about history beyond the cited sources, or present the room as a copy of a real one.
