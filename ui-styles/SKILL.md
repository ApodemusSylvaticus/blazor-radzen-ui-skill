---
name: ui-styles
description: Appearance rules for this Blazor app built on Radzen.Blazor — which Radzen component to use for what, the spacing scale, radii, colors from the Radzen theme, where the project's own overrides live, and how to add styles so the app looks the same from session to session. Use for any work that touches .razor markup or styles — a new page, dialog or component, buttons, forms, grids, spacing, colors, shadows, radii, "fix the layout", "make it look nicer", "add a settings page" — even if styles or design are not mentioned. Not needed for tasks that change neither markup nor styles, such as services, data access or tests.
---

# UI rules: Blazor + Radzen

Agents write this app's UI in different sessions. Each one that picks a color, a gap or a component by eye makes its screen a little different from the next; after ten sessions the app looks assembled from different products. So the UI is built from Radzen components and the project's own values in `wwwroot/css/app-theme.css`, not invented anew. Your job is to find the fitting Radzen component and apply the rules below.

Paths are relative to the Blazor project folder: the one that holds `Components/` and `wwwroot/`.

## Where things are

| What you need | Where to look |
|---|---|
| Spacing scale, radii, Radzen overrides | `wwwroot/css/app-theme.css` |
| Which Radzen component for what, with the project's conventions | [references/components.md](references/components.md) |
| Theme setup, brand color | [references/theme.md](references/theme.md) and `<RadzenTheme>` in `Components/App.razor` |
| Custom CSS when Radzen has nothing that fits | [references/custom-css.md](references/custom-css.md) |
| How everything looks together | the `/ui-preview` page, `Components/Pages/UiPreview.razor` |
| Exact parameters of a Radzen component | the installed `Radzen.Blazor` version, https://blazor.radzen.com, or the Radzen MCP server if it is connected |

Read the files, don't recall them: values and conventions change.

## Before you start

1. Find the `Radzen.Blazor` version in the `.csproj`, the theme name in `<RadzenTheme>`, and the render mode: global (on `<Routes>` in `App.razor`) or per page. Check that the main layout has `<RadzenComponents />`.
2. Don't change the package version, theme, render mode or layout unless the task asks for it.
3. Read `app-theme.css` and [references/components.md](references/components.md).

## Workflow

1. Build the UI from Radzen components: layout from `RadzenStack`, `RadzenRow` and `RadzenColumn`, text from `RadzenText`, controls and containers from the mapping in [references/components.md](references/components.md).
2. Nothing fits: first try a combination of Radzen components. Still nothing: write a small component of your own following [references/custom-css.md](references/custom-css.md).
3. Made a new reusable component or a look that isn't on the preview page yet: add it to `UiPreview.razor` and check how it looks next to the rest.
4. Run `dotnet build`. For a Radzen compile error, check the exact parameter name and type in the installed version; parameters change between major versions.

## Rules

**Radzen first.** For a control Radzen has a component, use it: no raw `<button>`, `<input>`, `<select>`, `<textarea>`, `<table>` or `<dialog>`. Raw HTML stays for structure Radzen doesn't wrap, such as `<ul>` in text or `<section>` and `<nav>` landmarks. Don't put Radzen CSS classes on raw elements to imitate a component.

**Spacing from the scale 8 · 12 · 16 · 20 · 24.** It is the main scale, step 4px, for gaps, padding and margins. Above 24 the step is 8px: 32, 40 and 48, only between sections and large blocks of a page. There are no values in between: if you want 10px, take 8 or 12; if 28, take 24 or 32.

| Where | px |
|---|---|
| Icon and text, buttons in a row, related items | 8 |
| Inside small elements: dense list item, toolbar | 12 |
| Form fields one from another, page edge on a phone | 16 |
| Inside a dense card or panel | 20 |
| Inside cards and dialogs, between groups of items | 24 |
| Between sections | 32; on a wide screen 40 |
| Between large blocks of a page | 48 |

4px is an exception for details inside one element, such as a label above a field. It is never used between items or for layout.

The same value is written three ways, depending on where:

| Where | How | Example for 16px |
|---|---|---|
| Gap of `RadzenStack` or `RadzenRow` | `Gap="N"` — digits only, read as px | `Gap="16"` |
| Padding or margin in markup | Radzen class, number × 4 = px | `rz-p-4`, `rz-mb-4`, `rz-px-4` |
| Scoped `.razor.css` | token from `app-theme.css` | `var(--space-16)` |

Allowed class numbers: 2, 3, 4, 5, 6, 8, 10, 12, and 1 for the 4px exception. Never `05`, `7`, `9` or `11`, and never `Gap="10px"` or `style="margin: 10px"`.

**Gaps are set by the parent.** Space between items comes from `Gap` on the `RadzenStack` or `RadzenRow` that holds them. Margins on children are for one-off offsets a stack can't express, such as `rz-ms-auto` to push one item to the end. Write `Gap` on every `RadzenStack` and `RadzenRow`, even when you want 16: see Pitfalls.

**Radii by role.** Radzen components already get their radius from `app-theme.css`: 4px for badges and small elements, 8px for buttons, inputs and alerts, 16px for cards, panels and dialogs. Don't set a radius on a Radzen component. A custom block takes the radius of its role: `rz-border-radius-1`, `-2` or `-4` in markup, or `var(--radius-sm)`, `--radius-md`, `--radius-lg` in scoped CSS.

**One size.** Buttons and inputs keep Radzen's default size, Medium: no `Size` on `RadzenButton`, no `InputSize` on inputs. Then every control in the app has the same size.

**Colors only from the theme.** Colors come from component parameters — `ButtonStyle`, `AlertStyle`, `BadgeStyle`, `Shade`, `Variant` — or from the theme's variables: classes `rz-color-*` and `rz-background-color-*` in markup, `var(--rz-*)` in scoped CSS. No hex, `rgb()` or named colors in `.razor` or `.razor.css` files. For text and page backgrounds use the semantic ones — classes `rz-text-color`, `rz-text-secondary-color`, `rz-text-tertiary-color`, variables `--rz-text-color`, `--rz-text-secondary-color`, `--rz-base-background-color`: the theme assigns them by role. Use the raw `--rz-base-50` … `--rz-base-900` palette only when no semantic variable fits.

**Text through `RadzenText`.** Size and weight come from `TextStyle`, the HTML tag from `TagName`. No `font-size` or `font-weight` in CSS. Headings follow the table in [references/components.md](references/components.md), so a page title looks the same on every page.

**No inline styles.** No `style="..."` attributes and no `Style="..."` parameters with values. Width: `rz-w-100` and the other `rz-w-*` classes. Anything else: a class in the page's scoped `.razor.css` with tokens from `app-theme.css`.

**States through parameters.** Disabled, busy and invalid states come from component parameters and validators: `Disabled`, `IsBusy` with `BusyText`, `ReadOnly`, `RadzenRequiredValidator` and the other validators. Not from classes like `.is-active`. An on/off control is `RadzenSwitch`, `RadzenToggleButton` or `RadzenSelectBar`, not a button with a changing class. Radzen then keeps the look, the keyboard behavior and what a screen reader hears in sync.

**Interactivity.** Components with events need an interactive render mode. A page rendered statically shows Radzen buttons, but clicks do nothing. Use the render mode the project already uses; don't add `@rendermode` to a page when `<Routes>` already sets it globally.

**The kit doesn't change in passing.** `app-theme.css`, the theme name in `<RadzenTheme>` and the conventions in this skill change only when the user directly asks to change the design. If a value seems wrong or is missing, finish the task with the closest existing one and write a proposal in a separate line of your answer. Changing the kit for one screen changes every other screen; this is exactly how sessions drift apart.

**Template leftovers.** The Blazor project template ships Bootstrap and its classes (`btn`, `form-control`, `row`, `col-*`, `mt-3`). Don't use them in new markup. Don't rewrite existing pages that use them unless asked.

## Pitfalls

This section grows with real failures.

- `RadzenText` has a bottom margin from the theme, 8 to 16px depending on `TextStyle`. Inside a `RadzenStack` it adds to the `Gap`, so text in a stack gets `class="rz-mb-0"`.
- `Gap` sets the CSS variable `--rz-gap` on its element, and variables inherit. A nested `RadzenStack` or `RadzenRow` without its own `Gap` takes the parent's gap, not the 16px default.
- Radzen spacing and color classes (`rz-p-*`, `rz-m-*`, `rz-color-*`) carry `!important` and beat any scoped CSS on the same element. Use one or the other for a property, not both.
- Scoped `.razor.css` doesn't reach inside Radzen components: their inner elements don't get the scope attribute. Use `::deep` from an element of your own; see [references/custom-css.md](references/custom-css.md).
- `DialogService`, `NotificationService`, `TooltipService` and `ContextMenuService` show nothing without `<RadzenComponents />` in the layout, with the same render mode as the calling page.
- CSS inside `@layer` loses to Radzen's unlayered CSS regardless of order.
- The theme's color shades are computed when the theme is built. Overriding `--rz-primary` alone leaves hover and pressed states in the old color; see the brand color block in `app-theme.css`.
- Text in inputs must not be smaller than 16px, or iOS zooms the page on focus. Don't make Radzen inputs smaller through CSS.

## After a color change

If colors in `app-theme.css` changed, check contrast:

```
node <this skill's folder>/scripts/check-contrast.mjs wwwroot/css/app-theme.css
```

The script finds the color pairs overridden in the file, such as `--rz-on-primary` on `--rz-primary`, and exits with an error if a pair is below the WCAG threshold. Fix the color and run it again; finish only when all pairs pass. For the theme's own colors, the WCAG variant of the theme (`<RadzenTheme Wcag="true">`) is the contrast fix; see [references/theme.md](references/theme.md).

## At the end of the answer

If you needed something the kit doesn't have, add to your answer:

```
Missing from the kit: <component, token or convention, and what for>
Used instead: <what>
```
