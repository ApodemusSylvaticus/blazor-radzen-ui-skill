# Custom CSS

Read this before writing any CSS. Most UI needs none: Radzen components, their parameters and the `rz-*` classes cover layout, spacing, colors, radii and shadows. Custom CSS is for the rest, such as a fixed-size thumbnail, a sticky summary bar or a component Radzen doesn't have.

## Where it goes

| What | Where |
|---|---|
| Style for one page or component | Its scoped file: `Components/Pages/Orders.razor.css` next to `Orders.razor` |
| A reusable component of your own | `Components/Shared/<Name>.razor` with `<Name>.razor.css` |
| Project values: spacing, radii, Radzen overrides | `wwwroot/css/app-theme.css`, changed only on the user's request |

No `<style>` blocks in `.razor` files, no `style="..."`, no new global CSS files. The template's `wwwroot/app.css` stays as it is; don't add to it.

## Values

Every size and color comes from a variable:

| Property | Use |
|---|---|
| `gap`, `padding`, `margin`, `inset` | `var(--space-N)` from `app-theme.css`: 8, 12, 16, 20, 24, 32, 40, 48; 4 as the exception |
| `border-radius` | `var(--radius-sm)`, `--radius-md`, `--radius-lg`, `--radius-full` |
| `color`, `background`, `border-color` | Theme variables: `--rz-text-color`, `--rz-text-secondary-color`, `--rz-base-background-color`, `--rz-primary`, `--rz-on-primary`, `--rz-danger` and so on |
| `box-shadow` | `var(--rz-shadow-1)` … `var(--rz-shadow-10)` |
| `font-size`, `font-weight`, `line-height` | Not in CSS: wrap the text in `RadzenText` |
| Transition timing | `var(--rz-transition)` |

Relative units (`%`, `fr`, `ch`, `em`, `svh`) are fine where a size must follow its container, font or window. A fixed size that isn't spacing, such as a 48px avatar, may be written in `rem` with a comment saying what it is.

## Scoped CSS and Radzen

Blazor CSS isolation adds a scope attribute only to elements written in the component's own markup. A Radzen component renders its own inner elements, which don't get the attribute, so a selector from the scoped file doesn't reach them.

```razor
@* Orders.razor *@
<div class="orders-summary">
    <RadzenCard>...</RadzenCard>
</div>
```

```css
/* Orders.razor.css */
.orders-summary {
  position: sticky;
  inset-block-start: 0;
}

/* Reaching into the Radzen card: ::deep, starting from an element of our own. */
.orders-summary ::deep .rz-card {
  box-shadow: var(--rz-shadow-2);
}
```

- `::deep` always starts from an element written in this component's markup.
- Don't restyle Radzen components through `::deep` to change their look across the app. That is a theme change and belongs in `app-theme.css`, on the user's request.
- Radzen's `rz-*` utility classes carry `!important`. Don't set the same property on the same element in scoped CSS; it will lose.

## What CSS to write

- Logical properties: `inline-size`, `padding-block`, `margin-inline`, `inset-block-start`, instead of `width`, `left`, `right`.
- `gap` in flex and grid for distances between items; no margins on children.
- Container queries (`@container`) for a component that adapts to where it sits; media queries only for the page shell. Radzen's own breakpoints, used by `RadzenColumn` (`SizeXS` … `SizeXX`) and the responsive `rz-*` classes, are xs 576, sm 768, md 1024, lg 1280, xl 1920 and xx 2560 px (minimum widths). Use the same values in your media queries.
- Low specificity: a class, optionally with one Radzen class under `::deep`. No `id` selectors, no `!important`.
- No `@layer`: Radzen's CSS is not layered, and layered rules lose to it.
- No CSS frameworks, preprocessors or inline styles.

## Your own component

When Radzen has nothing that fits:

1. Build it from Radzen parts first: a `RadzenStack` of `RadzenText`, `RadzenIcon` and `RadzenButton` often is the whole component.
2. Put it in `Components/Shared/<Name>.razor`. Parameters for variants (`[Parameter] public bool Compact { get; set; }`), not CSS classes passed from outside.
3. Interactive parts are Radzen components or native elements with keyboard support. A clickable `<div>` is not a button.
4. Add it to `UiPreview.razor` and check how it looks next to the rest.
