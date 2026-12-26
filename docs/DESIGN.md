# Design Language

[Back to README](../README.md)

The interface is modeled on a printed wall planner. Two inks carry the meaning: petrol marks the leave you spend, and marigold marks the days off you gain.

## Principles

1. **The answer is the headline.** The page opens with the selected result, such as "1,5 gün izin, 9 gün tatil."
2. **Marigold means time off.** Use it for breaks, the saved plan, and active settings in the control panel. Do not use it for decoration or general buttons.
3. **Weekdays line up.** Months in the year planner share 37 weekday columns, so weekends form vertical stripes and bridges are visible.
4. **Color is never the only signal.** Leave days are filled blocks, half-days fill part of the cell, and the previewed break has an outline.

## Color

Theme tokens are RGB triples in `src/app/globals.css` and are mapped in `tailwind.config.js`.

| Token | Light | Dark | Use |
| :--- | :--- | :--- | :--- |
| `paper` | `#F2F5F5` | `#0A1A20` | Page background |
| `surface` | `#FFFFFF` | `#112730` | Fields, dialogs, selected row |
| `ink` | `#0F2A33` | `#EAF1F2` | Text and primary buttons |
| `muted` | `#4C636B` | `#9DB1B8` | Secondary text |
| `line` | `#CFD9DC` | `#29444E` | Dividers and borders |
| `weekend` | `#E2E9EA` | `#162E38` | Weekend stripes, hover |
| `holiday` | `#C4202F` | `#FF8B8B` | Public holidays |
| `panel` | `#0F2A33` | `#122B35` | Control panel |

`sun` (`#FFC53D`), `petrol` (`#0F2A33`), and `brick` (`#9E1220`) are the same in both themes. Inside a marigold band, use `petrol` for text and `brick` for holidays.

## Type

The interface uses one variable family, Archivo, and relies on its width axis.

| Class | Width | Use |
| :--- | :---: | :--- |
| `type-wide` | 118% | Headings and the budget value |
| Default | 100% | Body text and controls |
| `type-narrow` | 75% | Planner numbers and day notes |

## Components

- Buttons use `btn` with `btn-primary` or `btn-quiet`. Show one primary button per view.
- Controls are at least 44 px high.
- Dialogs use the native `<dialog>` element through `src/components/Dialog.tsx`.
- The band animation runs only when another break is selected. Reduced-motion settings disable it.
