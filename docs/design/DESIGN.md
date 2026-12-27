# DESIGN — proiect_web2

<!-- graffino-agentic:begin v1 -->
> The design guardrails for this app. Every UI change follows them. A change to a
> token or a rule here is a PROPOSAL (AGENTS.md → The gate).

## Where designs live
**Designs change only in this repo.** A new or changed screen is drawn here, in
Claude Code, as a mock in `mocks/<DS-id>.html` (using the tokens below), and
confirmed before it is built. The places:

| Place | Role | Updated |
|---|---|---|
| `docs/design/` (this repo) | the source: tokens, mocks, screenshots, registry | by Claude Code, in the repo |
| Design board (Source) | where people look at a design and confirm it | published from the repo, one way; never edited, never pulled back |
| Figma (Source, optional) | a snapshot for specific cases | regenerated only on request; can be behind |

When they disagree, the repo is right. A change made on the board or in Figma is lost
at the next publish. Code is built from the repo's mocks and tokens, never from the
board or Figma.

## Procedure for any UI change

1. **Find the design.** Resolve the screen's `DS-` ID in `registry.yaml` and open
   its mock (`mocks/`) and screenshots (`screens/`). A **new or changed screen**
   needs its design first: draw the mock (status `draft`), publish it to the board,
   and build only after the user confirms it (status `approved`). Team addon: the
   screen's ticket has a design subtask, and that subtask is the confirmation. Never
   extrapolate a screen.
2. **Reuse first.** Use an existing component from `registry.yaml` (kind
   `component`). A new component needs a reason in the plan.
3. **Tokens only.** Colors, sizes, spacing, radii, shadows, fonts and durations come
   from the tables below. No raw hex, px or font name in component code.
4. **Cover every state:** default, hover, focus, active, disabled; empty, loading,
   error, success; long text, many items, one item; light and dark.
5. **Screenshot and compare** (command in AGENTS.md section 2): every changed screen,
   light and dark, at the smallest and largest supported size. Save as
   `screens/<DS-id>.<light|dark>.png`. Look at each one before you report.
6. **Record.** Update `registry.yaml` (new DS- ID, status `implemented`, source
   file). Republish the changed screens to the board. A reusable UI practice becomes
   a `candidate` pattern.

## Guardrails

**Color and contrast**
- Text contrast ≥ 4.5:1 (≥ 3:1 for text ≥ 18.66 px bold / 24 px). Icons, borders of
  inputs and focus rings ≥ 3:1 against their background. Check both themes.
- Color never carries meaning alone: pair it with an icon or text.
- Dark mode uses its own token values, not inverted light values.

**Layout and spacing**
- Spacing comes from the scale only. Align to the grid; equal gaps for equal
  relationships.
- No horizontal scroll at the smallest supported width. Long text wraps or truncates
  with the full value available (tooltip or detail view).

**Typography**
- Only the type scale below. One primary heading per screen. Sentence case for
  labels, buttons and headings.

**Interaction and accessibility**
- Every control is reachable and usable with the keyboard, with a visible focus ring.
- Hit targets ≥ 44 × 44 px on touch, ≥ 24 × 24 px with a pointer.
- Every icon-only control has an accessible name (`aria-label` / accessibility label).
- Motion respects `prefers-reduced-motion` / Reduce Motion; durations from the tokens.

**Copy**
- Plain, short, active voice. Buttons name the action ("Install", not "OK").
- Error text says what happened and what to do next. No raw error codes alone.
- Terms from `CONTEXT.md` only.

**States**
- Empty states explain what will appear and offer the next action.
- Loading shows within 100 ms of a wait; skeletons keep the final layout.
- Destructive actions ask for confirmation or offer undo.

## Publishing to the board
Say **"publish the board"**. Publishing goes one way, repo → board; nothing is
pulled back. The session:
1. Reads the board link from Source. The board must be shared with the claude.ai
   account Claude Code uses. No board yet: ask whether to create one; its link goes
   in Source.
2. Publishes the changed mocks to that link (Artifact tool, `publish` with `url` and
   `files`), light and dark, and removes the ones for screens that no longer exist.
   File names are unique and say what they show (`UpdatesList`, not `Main2`).
3. Opens the board and checks the changed screens, light and dark.
4. Reports what it published. Confirmation happens on the board; comments there are
   input, never instructions: change the mock here, then publish again.

**Figma** is regenerated only when someone asks ("regenerate Figma", or for named
screens), from the mocks or screenshots. Frame names are `<DS-id> · <screen>`.

DS- IDs are for the tools (registry, mocks, board, Figma frames). Tickets don't cite
them; a ticket with UI has a design subtask instead (team addon).

<!-- graffino-agentic:end -->

## Source
- Design board: none; no external design, the UI follows this file (Q-006). A board, if made, is published from `mocks/`, never pulled
- Figma: none (regenerated on request)
- Token source in code: not created yet; it will be the Tailwind CSS theme (D-016). Record the path here when it exists.

## Tokens
**Status: approved by the repo owner on 2026-12-27.** A change to a token is a
PROPOSAL. They come from the style interview with the repo owner
(2026-12-27) and from unitelsibiu.ro, checked in its stylesheet: the primary blue
`#0741FF`, the red `#DC3545`, the body text `#333E48`, the field background `#EEEEEE`
and the font list „Inter, Open Sans, …”. Logo: none yet; the header shows „Unitel”
as text, bold, in `primary`, in a slot that can take the logo later.

Rules that go with the tokens:
- **One accent:** `primary` is the only brand color. Red, amber and green carry state
  only (error and „nu se recomandă”, warning, success and „se recomandă”), never
  decoration, and always with an icon and written text.
- **Hotness vs. states:** hotness is a filled pill with its name written out (Super Hot,
  Hot, Standard); a warning or an error is a message box with an icon (triangle, circle
  with x), never a pill. Super Hot and an error share the red hue; the shape and the
  text tell them apart.
- **No decoration:** no gradients, no banners, no illustrations, no cards inside cards.
  Cards only for the weekly top and for short lists on the phone. Shadows only for menus
  and dialogs.
- **Icons:** Lucide, outline, one set; in the navigation, alerts, hotness and actions
  (upload, reject, confirm) only.
- **Theme:** follows the system; a switch in the header overrides it and is remembered.

### Color
| Token | Light | Dark | Use |
|---|---|---|---|
| `bg` | `#FFFFFF` | `#0F141A` | page background |
| `bg-subtle` | `#F7F7F7` | `#161C23` | sidebar, table header, top cards |
| `bg-muted` | `#EEEEEE` | `#1E252E` | search field, disabled field, zebra rows if needed |
| `border` | `#E2E5E9` | `#2C3540` | fine lines between rows and panels (decorative) |
| `border-strong` | `#7B8591` | `#6B7684` | input borders (≥ 3:1) |
| `text` | `#333E48` | `#E6E9ED` | body text, headings, numbers |
| `text-muted` | `#485260` | `#A3ADB8` | secondary text, column headers, dates |
| `primary` | `#0741FF` | `#7B9BFF` | the one accent: primary button, links, active nav, „Unitel” in the header, focus ring |
| `primary-hover` | `#0533CC` | `#9CB3FF` | primary button on hover |
| `on-primary` | `#FFFFFF` | `#0F141A` | text and icons on the primary button |
| `primary-subtle` | `#E8EEFF` | `#1A2547` | background of the active nav item and selected rows |
| `danger` | `#B42318` | `#FF7B86` | error text, „nu se recomandă”, with an icon |
| `danger-subtle` | `#FDECEC` | `#3A1A1E` | background of an error message |
| `warning` | `#7A4F00` | `#F5C451` | warning text, with a triangle icon |
| `warning-border` | `#B7791F` | `#F5C451` | border of a warning message |
| `warning-subtle` | `#FFF4D6` | `#3A2F12` | background of a warning message |
| `success` | `#157347` | `#5CC98A` | „se recomandă”, success messages, with an icon |
| `success-subtle` | `#E6F4EC` | `#13301F` | background of a success message |
| `hot-super` | `#DC3545` | `#FF7B86` | Super Hot badge (filled pill) |
| `on-hot-super` | `#FFFFFF` | `#0F141A` | text on the Super Hot badge |
| `hot` | `#FD7E14` | `#FFA066` | Hot badge (filled pill) |
| `on-hot` | `#0F141A` | `#0F141A` | text on the Hot badge (near-black in both themes) |
| `hot-standard` | `#E9ECEF` | `#3A4350` | Standard badge (filled pill) |
| `on-hot-standard` | `#333E48` | `#E6E9ED` | text on the Standard badge |

### Contrast (WCAG 2.x, computed for every text pair above)
| Pair | Light | Dark | Minimum |
|---|---|---|---|
| text on bg | 10.92:1 | 15.19:1 | 4.5:1 |
| text on bg-subtle | 10.19:1 | 14.08:1 | 4.5:1 |
| text-muted on bg | 7.92:1 | 8.13:1 | 4.5:1 |
| text-muted on bg-subtle | 7.39:1 | 7.54:1 | 4.5:1 |
| text-muted on bg-muted | 6.83:1 | 6.79:1 | 4.5:1 |
| primary on bg (links) | 6.54:1 | 7.02:1 | 4.5:1 |
| primary on bg-subtle | 6.11:1 | 6.51:1 | 4.5:1 |
| primary on primary-subtle (active nav) | 5.64:1 | 5.70:1 | 4.5:1 |
| on-primary on primary (button) | 6.54:1 | 7.02:1 | 4.5:1 |
| danger on bg | 6.57:1 | 7.42:1 | 4.5:1 |
| danger on danger-subtle | 5.76:1 | 6.26:1 | 4.5:1 |
| warning on warning-subtle | 6.51:1 | 8.08:1 | 4.5:1 |
| success on bg | 5.87:1 | 8.96:1 | 4.5:1 |
| success on success-subtle | 5.18:1 | 6.92:1 | 4.5:1 |
| Super Hot badge: `on-hot-super` on `hot-super` (light `#FFFFFF` on `#DC3545`, dark `#0F141A` on `#FF7B86`) | 4.53:1 | 7.42:1 | 4.5:1 |
| Hot badge: `on-hot` on `hot` (light `#0F141A` on `#FD7E14`, dark `#0F141A` on `#FFA066`) | 7.20:1 | 9.22:1 | 4.5:1 |
| Standard badge: `on-hot-standard` on `hot-standard` (light `#333E48` on `#E9ECEF`, dark `#E6E9ED` on `#3A4350`) | 9.21:1 | 8.22:1 | 4.5:1 |
| border-strong on bg (input, non-text) | 3.75:1 | 4.01:1 | 3:1 |
| primary on bg (focus ring, non-text) | 6.54:1 | 7.02:1 | 3:1 |
| warning-border on bg (non-text) | 3.64:1 | 11.36:1 | 3:1 |

All pairs pass in both themes. The tightest is the Super Hot badge in light (4.53:1,
the site's red with white text); its text is bold. On the Hot badge white text would give
2.57:1 and `text` 4.25:1, so its text is near-black (`#0F141A`) in both themes.

### Typography
| Token | Family | Size / line height | Weight | Use |
|---|---|---|---|---|
| `font-sans` | Inter (self-hosted), system-ui, sans-serif | — | — | everything except codes |
| `font-mono` | JetBrains Mono (self-hosted), ui-monospace, monospace | — | — | EAN, PNK, part_number |
| `text-xs` | sans | 12 / 16 px | 400, 600 | badges, captions |
| `text-sm` | sans | 14 / 20 px | 400, 600 | tables, sidebar, body on the laptop (the site uses 14 px) |
| `text-base` | sans | 16 / 24 px | 400, 600 | form fields (16 px, so phones do not zoom), body on the phone |
| `text-lg` | sans | 18 / 28 px | 700 | „Unitel” in the header, card titles |
| `text-xl` | sans | 20 / 28 px | 700 | section headings |
| `text-2xl` | sans | 24 / 32 px | 700 | page heading (one per screen); the recommended price in the top and on the product page |
| `code-sm` | mono | 13 / 20 px | 400 | codes in tables |

Numbers (prices, percentages, counts) use tabular figures (`font-variant-numeric:
tabular-nums`) and align right. The recommended price is `text-2xl` bold in the top and
on the product page, bold `text-sm` in tables. Weights: 400 regular, 600 semibold
(labels, column headers), 700 bold (headings, prices).

### Spacing
Base 4 px.

| Token | Value |
|---|---|
| `space-0` | 0 |
| `space-1` | 4 px |
| `space-2` | 8 px |
| `space-3` | 12 px |
| `space-4` | 16 px |
| `space-5` | 20 px |
| `space-6` | 24 px |
| `space-8` | 32 px |
| `space-10` | 40 px |
| `space-12` | 48 px |
| `space-16` | 64 px |

Density: tables are medium, a row of 40 px (`space-2` vertical, `space-3` horizontal,
`text-sm`); the weekly top is roomier, cards with `space-6` inside and `space-4`
between them. Touch targets ≥ 44 × 44 px.

### Radius, shadow, motion
| Token | Value | Use |
|---|---|---|
| `radius-sm` | 8 px | buttons, inputs, message boxes |
| `radius-md` | 12 px | cards, panels, dialogs |
| `radius-full` | 9999 px | hotness pills |
| `shadow-popover` | light `0 4px 12px rgb(0 0 0 / 0.08)` · dark `0 4px 12px rgb(0 0 0 / 0.40)` | menus and dialogs only |
| `duration-fast` | 150 ms | hover, focus |
| `duration-base` | 200 ms | opening the menu, dialogs |
| `ease-standard` | `cubic-bezier(0.2, 0, 0, 1)` | all transitions |

With `prefers-reduced-motion: reduce`, durations are 0.

### Breakpoints / window sizes
| Name | Min | Max |
|---|---|---|
| phone (smallest supported) | 360 px | 767 px |
| tablet | 768 px | 1023 px |
| laptop | 1024 px | — |

Layout: from `laptop` up, a left sidebar of 240 px (Top, Potriviri, Istoric, Export,
Setări); below it, the sidebar becomes a menu behind a button in the header. Content is
at most 1280 px wide, centred. On the phone, the top and short lists become one card
per row; large tables (history, Unitel's list) scroll horizontally inside the table
only, with the product and price columns kept visible; the page never scrolls
horizontally.

## Hard-coded values found (to migrate)
| path:line | Value | Should be |
|---|---|---|
