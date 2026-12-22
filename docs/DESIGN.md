# Design plan: Mr. O coming soon page

Sources: `brand/logo.jpg`, `brand/design.md` (design notes of the full shop).

## Idea

The logo is a thin green circle holding a gold cart over a green moustache. The page
takes that circle, the "O", and turns it into the timer. The gaps between its
segments are the days still missing. When the last one fills, the gaps disappear and
what is left is the closed ring of the logo.

Everything else is white, flat and quiet: no cards, no shadows, no borders, no
decorative labels.

## Palette

| Token | Value | Use | Contrast |
|---|---|---|---|
| `background` | `#FFFFFF` | page; the logo file has a white ground | |
| `foreground` | `#111111` | text, digits | 18.88:1 on white, 17.18:1 on surface |
| `muted-foreground` | `#52525B` | labels, placeholder | 7.73:1 on white, 7.03:1 on surface |
| `surface` | `#F4F4F5` | form field | |
| `surface-soft` | `#FAFAFA` | brand bar; close to the page, so it sets the brand apart quietly | |
| `brand` | `#0A7E53` | the shop's green: finished days, button, focus, `Mr.O` | 5.09:1 on white, 4.88:1 on surface-soft, white on it 5.09:1 |
| `brand-strong` | `#07623F` | button hover | white on it 7.43:1 |
| `gold` | `#EFB13B` | the cart: today's segment, confetti | 1.91:1 on white |
| `track` | `#D3E7DD` | days to come; dark enough that the whole O reads on day one | decorative |
| `danger` | `#B91C1C` | form errors | 6.47:1 on white |

**Which green.** The owner set the main green to `#0A7E53`, the green of the shop
interface. The logo file itself is still drawn in `#426F2E`, so the logo and the ring
are two different greens until the logo is redrawn. `track` is a light tint of the
same green.

**Gold is never text** and never the only carrier of information: the number of days and
the launch date are written out.

## Type

`design.md` names Peyda, but no font file came with the brand material, so the page uses
Vazirmatn (variable, self-hosted). Swapping it is one `localFont` call in `layout.tsx`.

| Role | Size | Weight |
|---|---|---|
| Number in the ring | 36% of the ring's width | 800 |
| Label in the ring | 8% of the ring's width, at least 1rem | 700 |
| Headline | 1.25 to 1.75rem mobile (by viewport), 2.125rem tall tablet, 2.25rem desktop | 800 |
| Date line | 0.875 to 1.125rem mobile (by viewport), 1.25rem desktop | 400 |
| SMS line, form, errors | 1rem (SMS line 1.125rem desktop) | 400 / 700 button |

Digit columns have a fixed width per digit; ۰ and ۱ are narrower so that «۱۰» reads as
one number.

Screens at least 1600px wide and 900px tall raise the root size to 112.5%.

## Layout

Density target: calm and understood at a glance, on a phone first. The page says three
things, once each: online shopping on the site, when, and one SMS. Spacing is tight
inside a group (headline and date; SMS line and field) and wide between groups. Nothing
is added to fill white space.

The logo and the Latin name share one bar on `surface-soft`, as wide as the field and with
its corners: the logo at the start, and at the far end, from the bar's left edge,
`Mr.O` in `brand`, weight 800, with `Hyper Market` in `muted-foreground` under it. The
bar sets the brand apart from the message. Text is aligned to the start on
two columns, so each line begins on the edge of the field, and the SMS line is
justified. In one column all text is centred.

One column of at most 28rem, in this order: brand bar, ring, headline, date line, SMS
line, form. Everything is centred on one line, text included, with one gap
(`clamp(1rem, 3.5svh, 2rem)`) between the four groups. The page is exactly as tall as
the screen (`100svh`) and never scrolls: the ring has the only row that gives way,
`minmax(0, column width)`. So the ring is as wide as the form where the screen is tall
enough (342px at 390×844) and shrinks where it is not (185px at 320×568, 107px at
320×480).

The page keeps at least 1.5rem from each side and from top and bottom, and never less
than the safe area (`viewport-fit=cover` with `env(safe-area-inset-*)`), so nothing
sits under a notch, a rounded corner or the home indicator.

Two columns (the `wide` variant: from 1024px, and on phones held sideways):

```
 ┌──────────────────────────────────────────────┐
 │                                              │
 │                             [logo]   ╭────╮  │
 │                             headline │    │  │
 │                            date line ╰────╯  │
 │                        SMS line, form        │
 └──────────────────────────────────────────────┘
```

The page is right to left: the copy column (logo, headline, date, form) is on the
right and the ring is on the left. The two columns have the same width, at most 30rem,
and the copy is centred on the ring. The ring fills its column: `min(100%, 62svh)`.

Phones held sideways use the two columns from 480px wide. On the shortest ones (up to
344px tall) the ring takes only its own width and the copy gets the rest.

An error takes the place of the SMS line, in the same cell, so the form keeps its
height: an error moves nothing and cannot make the page scroll.

In the live state the button sits inside the closed ring and grows with it: the finished O
is the way in.

The success message takes the height of the form it replaces, so nothing above it moves.

## Ring geometry

Taken from the logo: outer diameter 492px, stroke 20px, so the stroke is 4.1% of the
diameter. In a `0 0 100 100` viewBox: stroke 4.1, radius 47.95.

- One segment per day, clockwise from 12 o'clock.
- Round caps, like the strokes of the cart. The visible gap is 0.7 of the stroke.
- Past days `brand`, today `gold` and growing, future days `track`.
- Closed state: one unbroken `brand` circle.

## Motion

| What | Timing |
|---|---|
| Each part rises into place, in reading order: logo, number, headline, date line, SMS line, field | 450ms, `cubic-bezier(0.22, 1, 0.36, 1)`, 80ms apart, `opacity` and 10px of `translate` (the shop's section entrance) |
| Ring draws itself once, clockwise, with the second step | 1100ms, `cubic-bezier(0.65, 0, 0.35, 1)`, 80ms delay |
| Error line and success message | the same rise, once |
| Focus ring of the field | 200ms |
| Digit rolls one step | 450ms, `cubic-bezier(0.22, 1, 0.36, 1)` (the shop's easing), `transform` only |
| Confetti | one burst after signup, brand and gold |

With `prefers-reduced-motion`, no entrance and no confetti run, and digits change in place.

## Check against the visual rules

- No countdown cards: the time left is one number inside the ring.
- No gradient text, gradients, glass, particles, eyebrow labels or emoji.
- What would fit any coming soon page was removed: a progress bar under the headline,
  a footer, social links.
- One theme, light, as in `design.md`.
