# Theme: setup, brand color

Read this when the task touches the theme, colors of the whole app, or when Radzen styles don't load. Checked against Radzen.Blazor 13.5.

## How the styles are wired

Four places, all of them needed:

1. `Program.cs`: `builder.Services.AddRadzenComponents();` registers `DialogService`, `NotificationService`, `TooltipService`, `ContextMenuService` and `ThemeService`.
2. `_Imports.razor`: `@using Radzen` and `@using Radzen.Blazor`.
3. `Components/App.razor`, inside `<head>`, in this order:

   ```razor
   <RadzenTheme Theme="material" @rendermode="InteractiveServer" />
   <link rel="stylesheet" href="css/app-theme.css" />
   ```

   and after the last `<script>`: `<script src="_content/Radzen.Blazor/Radzen.Blazor.min.js"></script>`.

   `app-theme.css` must come after `<RadzenTheme>`: both set variables on `:root`, and the later file wins. `<RadzenTheme>` takes the same interactive render mode as the app. Use the render mode the project already has (`InteractiveServer`, `InteractiveWebAssembly` or `InteractiveAuto`).
4. The main layout: `<RadzenComponents />` at the end, outside positioned elements, with the same render mode as the pages that use the services.

## Themes

Free themes: `material`, `standard`, `default`, `humanistic`, `software`.

`material3`, `material3expressive`, `fluent` and `zen` need a Radzen subscription.

The project's theme is the one in `<RadzenTheme Theme="...">`. Don't change it in passing: it changes every screen.

## Contrast: WCAG variant

`<RadzenTheme Theme="material" Wcag="true" />` loads an extra stylesheet with higher-contrast colors, Radzen's accessibility variant of the theme. Turning it on is a design change: ask the user first. `ThemeService.SetWcag(true)` does the same at runtime.

## Brand color

`app-theme.css` has a commented block for a brand primary color. The theme computes the color's shades (`-light`, `-lighter`, `-dark`, `-darker`) when it is built, so the block recomputes them with `color-mix()`; setting only `--rz-primary` would leave hover and pressed states in the theme's old color.

- Set `--rz-on-primary` too: the text color on primary buttons.
- Run the contrast script after any color change. The same pattern works for `--rz-secondary`, `--rz-danger` and the other theme colors.

## Values the project overrides

All in `wwwroot/css/app-theme.css`:

| Variable | Value | Affects |
|---|---|---|
| `--rz-border-radius` | 4px | Every component without its own radius below: menus, tooltips, accordion; chips use 4 × this |
| `--rz-button-border-radius`, `--rz-input-border-radius`, `--rz-alert-border-radius` | 8px | Buttons, inputs, alerts |
| `--rz-card-border-radius`, `--rz-panel-border-radius`, `--rz-fieldset-border-radius`, `--rz-dialog-border-radius` | 16px | Containers |
| `--rz-gap`, `--rz-row-gap` | 16px | `RadzenStack` and `RadzenRow` without `Gap` |
| `--rz-card-padding`, `--rz-dialog-content-padding` | 24px | Cards and dialogs |

Every other `--rz-*` value comes from the theme. To find a component's variables, read its SCSS in the Radzen repository: `Radzen.Blazor/themes/components/blazor/_<component>.scss`, and `_css-variables.scss` for the full list.
