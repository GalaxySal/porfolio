---
name: Nazım Pala Portfolio
description: "A personal portfolio laid out as a personnel file: kraft cover, paper sheets, navy ink, one stamp red."
colors:
  paper: "#e7e7e4"
  sheet: "#f9f8f3"
  tab: "#dcd6c7"
  kraft: "#d8c39a"
  ink: "#1d2b45"
  ink-soft: "#3d4863"
  stamp: "#8f2a20"
  rule: "rgba(29, 43, 69, 0.22)"
  figure: "#efe6d2"
  logo-ground: "#fbf8f1"
typography:
  display:
    fontFamily: '"Newsreader", Georgia, "Times New Roman", serif'
    fontSize: "clamp(3.25rem, 9vw, 6rem)"
    fontWeight: 400
    lineHeight: 1.1
    letterSpacing: "-0.01em"
  headline:
    fontFamily: '"Newsreader", Georgia, "Times New Roman", serif'
    fontSize: "clamp(1.75rem, 4vw, 2.5rem)"
    fontWeight: 400
    lineHeight: 1.1
    letterSpacing: "normal"
  title:
    fontFamily: '"Newsreader", Georgia, "Times New Roman", serif'
    fontSize: "1.4rem"
    fontWeight: 400
    lineHeight: 1.1
    letterSpacing: "normal"
  body:
    fontFamily: '"Newsreader", Georgia, "Times New Roman", serif'
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.6
    letterSpacing: "normal"
  label:
    fontFamily: '"IBM Plex Mono", ui-monospace, Menlo, Consolas, monospace'
    fontSize: "0.72rem"
    fontWeight: 400
    lineHeight: 1.6
    letterSpacing: "0.12em"
  subtitle:
    fontFamily: '"Newsreader", Georgia, "Times New Roman", serif'
    fontSize: "clamp(1.25rem, 2.4vw, 1.6rem)"
    fontWeight: 400
    lineHeight: 1.6
  project-title:
    fontFamily: '"Newsreader", Georgia, "Times New Roman", serif'
    fontSize: "1.55rem"
    fontWeight: 400
    lineHeight: 1.1
  value:
    fontFamily: '"Newsreader", Georgia, "Times New Roman", serif'
    fontSize: "1.1rem"
    fontWeight: 400
    lineHeight: 1.6
  contact-value:
    fontFamily: '"Newsreader", Georgia, "Times New Roman", serif'
    fontSize: "1.15rem"
    fontWeight: 400
    lineHeight: 1.6
  action:
    fontFamily: '"Newsreader", Georgia, "Times New Roman", serif'
    fontSize: "1.1rem"
    fontWeight: 600
    lineHeight: 1.6
  link:
    fontFamily: '"Newsreader", Georgia, "Times New Roman", serif'
    fontSize: "1rem"
    fontWeight: 600
    lineHeight: 1.6
  control:
    fontFamily: '"Newsreader", Georgia, "Times New Roman", serif'
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.6
  control-small:
    fontFamily: '"Newsreader", Georgia, "Times New Roman", serif'
    fontSize: "0.95rem"
    fontWeight: 600
    lineHeight: 1.6
  caption:
    fontFamily: '"IBM Plex Mono", ui-monospace, Menlo, Consolas, monospace'
    fontSize: "0.7rem"
    fontWeight: 400
    lineHeight: 1.6
    letterSpacing: "0.08em"
  mono-small:
    fontFamily: '"IBM Plex Mono", ui-monospace, Menlo, Consolas, monospace'
    fontSize: "0.75rem"
    fontWeight: 400
    lineHeight: 1.6
    letterSpacing: "0.14em"
  date:
    fontFamily: '"IBM Plex Mono", ui-monospace, Menlo, Consolas, monospace'
    fontSize: "0.85rem"
    fontWeight: 400
    lineHeight: 1.6
  display-phone:
    fontFamily: '"Newsreader", Georgia, "Times New Roman", serif'
    fontSize: "clamp(2.5rem, 11vw, 3.25rem)"
    fontWeight: 400
    lineHeight: 1.1
    letterSpacing: "-0.01em"
rounded:
  tab: "8px"
spacing:
  gutter: "clamp(1.25rem, 4vw, 3.5rem)"
components:
  cover:
    backgroundColor: "{colors.kraft}"
    textColor: "{colors.ink}"
  cover-action:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    padding: "0.6rem 1.3rem"
  cover-action-hover:
    backgroundColor: "{colors.stamp}"
    textColor: "{colors.paper}"
  tab:
    backgroundColor: "{colors.tab}"
    textColor: "{colors.ink-soft}"
    padding: "0.6rem 1rem 0.5rem"
  tab-current:
    backgroundColor: "{colors.sheet}"
    textColor: "{colors.ink}"
  sheet:
    backgroundColor: "{colors.sheet}"
    textColor: "{colors.ink}"
    padding: "clamp(1.5rem, 4vw, 2.75rem)"
  profile-box:
    backgroundColor: "{colors.sheet}"
    textColor: "{colors.ink}"
    padding: "1rem"
  chip:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    padding: "0.45rem 0.85rem"
  chip-small:
    textColor: "{colors.ink}"
    padding: "0.2rem 0.5rem"
  stamp:
    backgroundColor: "{colors.kraft}"
    textColor: "{colors.stamp}"
    padding: "0.35rem 0.7rem"
  contact-row:
    textColor: "{colors.ink}"
    padding: "1rem 0"
  record-row:
    textColor: "{colors.ink}"
    padding: "1.25rem 0"
  project-card:
    textColor: "{colors.ink}"
    padding: "1rem 0 0"
  foot:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    padding: "1.5rem 0"
---

# Design System: Nazım Pala Portfolio

## Overview

**Creative North Star: "A personnel file"**

The page is laid out as a personnel file. The cover comes first and names the person: a kraft board with a drawn figure in a profile box, the name at display size, three field rows, and one email button. Each section is an off-white sheet under a folder tab. Information is set as dated records: a mono date column on the left, a serif title and detail on the right, with dashed rules between entries.

Not used: photographs (a drawn figure stands in for the person), hero images over card grids, icon libraries (every icon is inline SVG), shadows, gradients and blur.

**Key Characteristics:**
- Kraft cover over a grey page field; each section is an off-white sheet.
- Navy ink for text, rules and the primary action.
- Stamp red for three uses only: the cover stamp, the email button on hover, and keyboard focus.
- Folder tabs with 8px top corners; the open tab takes the sheet fill.
- Newsreader for text; IBM Plex Mono for labels, dates and the stamp.
- No shadows, gradients or blur. Depth comes from color and rules.

## Colors

Grey page field, kraft cover, off-white sheets, navy ink, and one red accent. The page field, the kraft cover and the sheets are three different colors.

### Primary
- **Navy Ink** (#1d2b45): text, the 2px base of the cover, the rule under each sheet heading, the 3px top edge of each project, chip outlines, the profile frame, and the fill of the email button. Contrast: 13.3:1 on Typed Sheet Ivory, 11.4:1 on Page Field Grey.

### Secondary
- **Stamp Oxblood** (#8f2a20): the cover stamp's text and outline, the email button on hover, and the keyboard focus ring. It is used for nothing else. Contrast: 4.8:1 on Kraft Cover Board.

### Neutral
- **Page Field Grey** (#e7e7e4): the page behind the cover and sheets, the fill of the tab strip, and the fill of standard chips.
- **Typed Sheet Ivory** (#f9f8f3): section sheets, the profile box, the language switch, and the open tab.
- **Folder Tab Stone** (#dcd6c7): closed tabs.
- **Kraft Cover Board** (#d8c39a): the cover band and the stamp's ground. The page's theme-color meta uses this value.
- **Faded Navy Ink** (#3d4863): secondary text: field labels, record dates, contact labels, the photo caption and closed tab text. Closed tab text contrast: 6.3:1 on Folder Tab Stone.
- **Ink Rule** (rgba(29, 43, 69, 0.22)): dividers and sheet outlines. Navy ink at 22% alpha.

Text selection uses navy ink with page-field text.

### Drawing Stock
- **Figure Fill** (#efe6d2): the fill of the drawn figure in the profile box. Used nowhere else.
- **Logo Ground** (#fbf8f1): the folder mark in the page logo. A shade lighter than Typed Sheet Ivory. Used only in the logo.

## Typography

**Display Font:** Newsreader (with Georgia, "Times New Roman", serif)
**Body Font:** Newsreader (same stack). Text, titles, values, controls and tabs use the serif.
**Label/Mono Font:** IBM Plex Mono (with ui-monospace, Menlo, Consolas, monospace), for field labels, dates, tags and the stamp.

Both families are self-hosted from `fonts/` under the SIL Open Font License. Newsreader is a variable file (weights 200 to 800, roman only). IBM Plex Mono is Regular only. The build uses no italics and no bold mono.

**Character:** A serif for reading, a mono for labels. Field names are mono; field values are serif.

### Hierarchy
- **Display** (400, clamp(3.25rem, 9vw, 6rem); phones clamp(2.5rem, 11vw, 3.25rem), line-height 1.1, letter-spacing -0.01em): the name on the cover only.
- **Headline** (400, clamp(1.75rem, 4vw, 2.5rem), line-height 1.1): section titles (h2).
- **Title** (400, 1.4rem, line-height 1.1): record titles (h3). Project titles are 1.55rem.
- **Body** (400, 1.0625rem, line-height 1.6): running text and record detail. No maximum line length is set.
- **Label** (IBM Plex Mono 400, 0.72rem, letter-spacing 0.12em, uppercase): field labels and contact labels.

Uppercase mono is for labels only: field labels, contact labels, the photo caption and the stamp. Headings, names and record titles stay in the serif. Weight 600 is used only on controls: the language switch, the email button and project links.

### Size Reference
Every font size in the stylesheet, with its use. Phone values are given where they differ.

| Size | Used for |
|---|---|
| 0.7rem | Photo caption (mono, uppercase) |
| 0.72rem | Field labels and contact labels (mono, uppercase) |
| 0.75rem | Stamp (mono, uppercase); small stack chips (mono) |
| 0.85rem | Record dates (mono) |
| 0.95rem | Language switch (weight 600); closed tabs on phones (weight 400) |
| 1rem | Closed tabs; standard chips; project links; footer; email button and field values on phones |
| 1.0625rem | Body text, the page base |
| 1.1rem | Email button; field values (1rem on phones) |
| 1.15rem | Contact values; subtitle on phones |
| 1.4rem | Record titles |
| 1.55rem | Project titles |
| clamp(1.25rem, 2.4vw, 1.6rem) | Subtitle (1.15rem on phones) |
| clamp(1.75rem, 4vw, 2.5rem) | Section headings |
| clamp(3.25rem, 9vw, 6rem) | Name on the cover |
| clamp(2.5rem, 11vw, 3.25rem) | Name on phones |

The sizes follow no single ratio. A new element uses the nearest size in this table.

## Layout

The page is one file: a kraft cover, a tab strip, the sheets in order (Education, Experience, Internship, Skills, Projects, Hobbies, Contact), then the ink footer. Everything sits in a container of at most 1120px, inset by a gutter of clamp(1.25rem, 4vw, 3.5rem).

- **Cover:** a kraft band with a 2px ink base. The top bar holds the logo, the stamp and the TR/EN switch. The main row splits into the profile box (minmax(180px, 260px)) and the identity block, with a clamp(1.5rem, 4vw, 3.5rem) gap, aligned to the bottom.
- **Tab strip:** directly under the cover's base, with no gap.
- **Sheets:** padding clamp(1.5rem, 4vw, 2.75rem) and a 1px rule outline. Sheets are separated by clamp(1.25rem, 3vw, 2rem). The first sheet has no top margin and no top border.
- **Field rows:** an auto-fit grid with 200px minimum tracks.
- **Records:** a date column of minmax(11rem, 16rem), gap 1.5rem.
- **Projects:** one column with a 1.75rem gap.
- **Footer:** an ink band with 1.5rem block padding.

Anchors land below the tab strip: scroll padding and scroll margin are 4.5rem at every width.

Breakpoints at 760px and 761px:
- **760px and below:** the cover keeps its split, with a 120px profile column beside the name and a 1rem gap. The name is clamp(2.5rem, 11vw, 3.25rem). The tab strip is one row that scrolls sideways, about 40px tall; the open tab is centered in it, and the scrollbar is hidden. Records stack to one column with a 0.4rem gap.
- **761px and above:** projects in two columns.

Turkish and English share every slot. Each label is a pair of spans, and the language switch hides one, so each slot must fit both lengths.

## Elevation & Depth

The system has no shadows, gradients, filters or blur. Depth comes from color and rules: the page field, the cover, the sheets and the tabs are different colors, and rules outline each unit. The tab strip is sticky and sits above the sheets. Its bottom edge is a 1px ink inset line, which the open tab covers.

## Shapes

Every container is square-cornered: the cover, the language switch, the profile box, the sheets, the chips and the stamp. The only radius is on the tabs: 8px on the top corners and square at the bottom. The open tab takes the sheet fill and an ink outline, and its bottom edge is open.

- Outlines are 1px for most boxes and dividers; 2px for the cover base, the field set, the profile frame and the stamp; 3px for each project's top edge. Record dividers are 1px dashed.
- The stamp is a 2px-outlined box rotated -2deg. Rotation is used only on the stamp.
- The figure in the profile box is a drawn human icon: a circle head and a shoulder arc in a 2.5 ink stroke with round joins, on the Figure Fill. It stands in for a photograph.

## Components

### Buttons
- **Shape:** square, with a 2px ink outline.
- **Primary (email button, `.cover-action`):** navy ink fill, page-field text, Newsreader 600 at 1.1rem (1rem on phones), padding 0.6rem 1.3rem (0.5rem 1rem on phones), no underline. It sits under the subtitle with a 2rem bottom margin (1.25rem on phones).
- **Hover:** fill and outline turn Stamp Oxblood. No transition is declared, so the change is immediate.
- **Focus:** a 3px Stamp Oxblood outline, offset 3px. This rule is shared by links and controls.
- **Language switch (`.lang`):** a 1px ink outline on Typed Sheet Ivory, with two options at 0.95rem Newsreader 600. The pressed option takes the ink fill and page-field text. Hovering an unpressed option underlines it.

### Tabs
- **Shape:** 8px top corners, square bottom, a 1px rule outline with no bottom edge.
- **Closed:** Folder Tab Stone fill, Faded Navy Ink text, Newsreader 1rem, padding 0.6rem 1rem 0.5rem. The text turns navy ink on hover.
- **Open (`aria-current="true"`):** Typed Sheet Ivory fill, navy ink text, navy ink outline. The page script sets `aria-current` on the tab of whichever section crosses the middle band of the viewport, so the open tab follows the reader.
- **Strip:** Page Field Grey fill, sticky, with a 1px navy ink inset line at its bottom. 0.25rem between tabs. On phones the strip scrolls sideways in one row.
- **Motion:** tab links scroll smoothly to their sheet, and the strip scrolls smoothly to the open tab. Both turn off under `prefers-reduced-motion`.

### Chips
- **Standard chip (skills and hobbies):** 1px ink outline, Page Field Grey fill, Newsreader 1rem, padding 0.45rem 0.85rem, 0.6rem gap.
- **Small chip (project stacks):** 1px rule outline with no fill, IBM Plex Mono 0.75rem, letter-spacing 0.04em, padding 0.2rem 0.5rem.
- **State:** none. Chips are static tags.

### Records
- **Layout:** a date column of minmax(11rem, 16rem) beside the content, gap 1.5rem. Each entry has 1.25rem block padding and a 1px dashed rule below it. The first entry has no top padding; the last has no rule.
- **Date:** IBM Plex Mono 0.85rem in Faded Navy Ink, set 0.3rem down to align with the title.
- **Title and detail:** the title is Newsreader 1.4rem with a 0.35rem gap below it; the detail is body text.
- **Phones:** one column, with the date above the title at a 0.4rem gap.

### Contact Rows
- **Layout:** a list with a 1px rule on its top edge and a rule between rows. Each row is a 2.5rem icon column beside the label and value, with 1rem block padding.
- **Icon:** an inline line SVG at 1.5rem, navy ink, 1.8 stroke, round caps and joins, no fill.
- **Label and value:** the label uses the mono label role; the value is Newsreader 1.15rem and underlines on hover.
- **Static row:** the address uses the same grid without a link.

### Project Cards
- **Shape:** a column with a 3px ink top edge and 1rem top padding, with 0.75rem between its parts and 1.75rem between cards.
- **Content:** the title is Newsreader 1.55rem. The description takes the remaining space. Small chips list the stack. The link is 1rem at weight 600, underlined with a 4px offset.
- **Grid:** one column; two columns from 761px.

### Field Rows
- **Style:** the set has a 2px ink top edge. Each row has 0.9rem block padding (0.6rem on phones) and a 1px rule below. The label is the mono label role; the value is Newsreader 1.1rem with a 0.3rem gap above it.

### Stamp
- **Style:** Kraft Cover Board ground, 2px Stamp Oxblood outline, IBM Plex Mono 0.75rem uppercase with 0.14em tracking in Stamp Oxblood, padding 0.35rem 0.7rem, rotated -2deg.
- **Placement:** in the cover's top bar, between the logo and the language switch. It labels the file "Personal file" (Kişisel dosya).

### Profile Box
- **Style:** a Typed Sheet Ivory panel with a 2px ink outline and a 4:5 ratio. It holds the drawn figure and, beneath it, a mono caption that names the image a drawing ("Drawing in place of a photo"). Padding is 1rem (0.6rem on phones).

## Do's and Don'ts

### Do:
- **Do** set field names in the mono label role above their values, as the field rows and contact rows do.
- **Do** keep the stamp red to its three uses: the stamp, the email button on hover, and keyboard focus.
- **Do** use navy ink for text and the primary action, and Faded Navy Ink only for labels, dates, captions and closed tabs.
- **Do** draw icons as inline stroke SVG at 1.5rem, as the contact rows do.
- **Do** make both language strings fit the same slot, since the language switch only hides one of them.
- **Do** keep corners square. The 8px top radius belongs to tabs.

### Don't:
- **Don't** add a photograph. The person is a drawn figure, as PRODUCT.md requires.
- **Don't** add an icon library or icon font. Icons are inline SVG.
- **Don't** set headings, names or record titles in mono or in capitals.
- **Don't** use stamp red outside the stamp, the email button's hover, and keyboard focus.
- **Don't** put kraft on a sheet. Kraft is the cover's board and the stamp's ground.
- **Don't** round the cover, the sheets, the chips, the profile box or the stamp.
- **Don't** italicize. Only the roman faces are loaded.
- **Don't** add shadows. Depth is color and rule.
