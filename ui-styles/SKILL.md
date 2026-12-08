---
name: ui-styles
description: Appearance rules for this Blazor app built on Radzen.Blazor — which Radzen component to use for what, the spacing scale, radii, one control size, colors from the Radzen theme, and where the project's own overrides live, so the app looks the same from session to session. Use for any work that touches .razor markup or styles — a new page, dialog or component, buttons, forms, grids, spacing, colors, radii, "fix the layout", "make it look nicer" — even if styles or design are not mentioned. Not needed for tasks that change neither markup nor styles.
---

# UI rules: Blazor + Radzen

Agents write this app's UI in different sessions. Whoever picks a color, a gap or a component by eye makes their screen a little different from the next. So the UI is built from Radzen components and the values in `wwwroot/css/app-theme.css`, not invented anew.

Paths are relative to the Blazor project folder: the one that holds `Components/` and `wwwroot/`.

## Where things are

| What you need | Where |
|---|---|
| Spacing scale, radii, Radzen overrides | `wwwroot/css/app-theme.css` |
| Which Radzen component for what, and how | [references/components.md](references/components.md) |
| Custom CSS when Radzen has nothing that fits | [references/custom-css.md](references/custom-css.md) |
| Exact parameters of any Radzen component | `Radzen.Blazor.xml` in the installed package: `find ~/.nuget/packages/radzen.blazor -name Radzen.Blazor.xml`, in the folder of the version from the `.csproj` |
| All `--rz-*` variables of the theme | The theme's CSS in the same package folder: `find ~/.nuget/packages/radzen.blazor/<version> -name "<theme>*.css"` |

## Before you start

1. Look up the `Radzen.Blazor` version in the `.csproj`, the theme in `<RadzenTheme Theme="...">` in `Components/App.razor`, and the render mode.
2. Don't change the package version, theme, render mode or layout unless the task asks for it.
3. Read `app-theme.css` and [references/components.md](references/components.md).

After the change, run `dotnet build`. A wrong Radzen parameter shows up there; check its name in `Radzen.Blazor.xml`.

## Rules

**Radzen first.** For a control Radzen has a component, use it: no raw `<button>`, `<input>`, `<select>`, `<textarea>`, `<table>` or `<dialog>`. Raw HTML stays for structure only, such as `<section>` or `<ul>` in text.

**Spacing from the scale 8 · 12 · 16 · 20 · 24.** Above that, 32, 40 and 48, only between sections and large blocks. 4px only for details inside one element, such as a label above a field. No values in between: instead of 10 take 8 or 12, instead of 28 take 24 or 32.

| Where | px |
|---|---|
| Icon and text, buttons in a row | 8 |
| Inside small elements: dense list item, toolbar | 12 |
| Form fields one from another | 16 |
| Inside a dense card or panel | 20 |
| Inside cards and dialogs, between groups | 24 |
| Between sections | 32, wide screen 40 |
| Between large blocks of a page | 48 |

Written three ways, depending on where:

| Where | How | 16px |
|---|---|---|
| `RadzenStack`, `RadzenRow` | `Gap="N"`, digits only, read as px | `Gap="16"` |
| Padding or margin in markup | class, number × 4 = px | `rz-p-4`, `rz-mb-4` |
| Scoped `.razor.css` | variable from `app-theme.css` | `var(--space-16)` |

Allowed class numbers: 2, 3, 4, 5, 6, 8, 10, 12, and 1 for the 4px exception.

**Gaps come from the parent.** Write `Gap` on every `RadzenStack` and `RadzenRow`, even for 16. Margins on children only for one-off offsets, such as `rz-ms-auto` to push an item to the end.

**Radii by role.** Radzen components already get theirs from `app-theme.css`: 4px small elements, 8px buttons and inputs, 16px cards and dialogs. Don't set a radius on a Radzen component. A custom block: `rz-border-radius-1`, `-2` or `-4`, or `var(--radius-sm|md|lg)`.

**One size.** Buttons and inputs keep the default Medium: no `Size` on `RadzenButton`, no `InputSize` on inputs.

**Colors only from the theme.** Through parameters (`ButtonStyle`, `AlertStyle`, `BadgeStyle`, `Variant`, `Shade`) or theme variables: classes `rz-text-color`, `rz-text-secondary-color`, `rz-color-*`, `rz-background-color-*`; `var(--rz-*)` in scoped CSS. No hex, `rgb()` or named colors in `.razor` or `.razor.css`.

**Text through `RadzenText`.** `TextStyle` for the look, `TagName` for the tag; roles are in [references/components.md](references/components.md). No `font-size` or `font-weight` in CSS.

**No inline styles.** No `style="..."`, no `Style="..."` with values. Width: `rz-w-100` and the other `rz-w-*` classes. Anything else: scoped `.razor.css`.

**States through parameters.** `Disabled`, `IsBusy` with `BusyText`, `ReadOnly`, validators. On/off is `RadzenSwitch`, `RadzenToggleButton` or `RadzenSelectBar`, not a class that changes.

**The theme doesn't change in passing.** `app-theme.css`, the theme name and these rules change only when the user asks to change the design. If a value is missing, use the closest existing one and propose the change in your answer.

**No Bootstrap.** The project template's classes (`btn`, `form-control`, `row`, `col-*`, `mt-3`) are not used in new markup. Existing pages aren't rewritten unless asked.

## Pitfalls

- `RadzenText` has a bottom margin from the theme (8–16px). Inside a `RadzenStack` add `class="rz-mb-0"`, or the margin adds to the `Gap`.
- `Gap` sets the variable `--rz-gap`, which inherits: a nested stack without its own `Gap` takes the parent's.
- `rz-*` classes carry `!important` and beat scoped CSS on the same element.
- Scoped CSS doesn't reach inside Radzen components; use `::deep` from an element of your own ([references/custom-css.md](references/custom-css.md)).
- Dialogs, notifications and tooltips need `<RadzenComponents />` in the layout, with the page's render mode.
- A page without an interactive render mode shows Radzen buttons, but clicks do nothing.
- CSS inside `@layer` loses to Radzen's CSS.

## At the end of the answer

If you needed something the kit doesn't have:

```
Missing from the kit: <what and what for>
Used instead: <what>
```
