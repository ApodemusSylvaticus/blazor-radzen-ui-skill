# UI rules for a Blazor + Radzen app: skill and theme overrides

A kit for a Blazor app whose UI is written by AI agents with Radzen.Blazor components. The goal is that the app looks the same from session to session: the same components for the same jobs, one spacing scale, one set of radii, one control size, colors only from the theme.

Written and checked against Radzen.Blazor 13.5, which needs .NET 9 or later (Blazor Web App template). The skill works without internet access.

## What's inside

| Path | What it is |
|---|---|
| `ui-styles/` | The skill for agents: rules, the Radzen component map, a custom-CSS reference |
| `wwwroot/css/app-theme.css` | The project's values on top of the Radzen theme: spacing scale, radii, card and dialog padding, an optional brand color block |
| `Components/Pages/UiPreview.razor` (+ `.razor.css`) | Optional preview page at `/ui-preview` for people: buttons, form, text styles, spacing, radii, cards, alerts, dialogs, grid. The skill doesn't use it |
| `drafts/design-audit/` | Draft of an audit skill that finds code breaking the rules. Not ready, see below |

## Setup

### 1. Add the files to the project

Copy `wwwroot/` into the Blazor project folder (the one with `Program.cs`), merging with the existing folder. Copy `Components/` too if you want the preview page.

### 2. Wire Radzen and the overrides

If Radzen is already set up, only add the `app-theme.css` link right after `<RadzenTheme>`. Otherwise all four places:

1. `Program.cs`: `builder.Services.AddRadzenComponents();`
2. `_Imports.razor`: `@using Radzen` and `@using Radzen.Blazor`
3. `Components/App.razor`, inside `<head>`, in this order:

   ```razor
   <RadzenTheme Theme="material" @rendermode="InteractiveServer" />
   <link rel="stylesheet" href="css/app-theme.css" />
   ```

   and after the last `<script>`: `<script src="_content/Radzen.Blazor/Radzen.Blazor.min.js"></script>`
4. The main layout: `<RadzenComponents />` at the end, with the app's render mode.

`app-theme.css` must come after `<RadzenTheme>`: both set variables on `:root`, and the later file wins. Keep the theme and render mode the project already uses.

### 3. Install the skill

1. Copy `ui-styles/` to `.claude/skills/ui-styles/` in the repository.
2. Add to the project's `CLAUDE.md`, with the path to the Blazor project if it isn't the repository root:

   ```
   Before any change to .razor markup or styles, load the ui-styles skill. The Blazor project is in <path>.
   ```

3. Restore the packages once (`dotnet restore`), so the Radzen package with its `Radzen.Blazor.xml` documentation is in the local NuGet cache. Without internet, that file is where the skill sends Claude for exact parameters.

### 4. Open the preview (optional)

Run the app and open `/ui-preview`. If the app sets the render mode per page rather than on `<Routes>`, uncomment the `@rendermode` line at the top of `UiPreview.razor` first; otherwise its buttons and dialogs do nothing.

## Spacing, radii, size

Spacing: main scale 8 · 12 · 16 · 20 · 24, step 4px; above that 32 · 40 · 48 between sections and blocks; 4px only inside one element. In markup it maps one-to-one onto Radzen: `Gap="16"` (digits are read as px) and classes `rz-p-4` (number × 4 = px).

Radii by role: 4px badges and small elements, 8px buttons, inputs and alerts, 16px cards, panels and dialogs. Set once in `app-theme.css` through Radzen's own variables.

Size: one size for every button and input, Radzen's default Medium. The skill tells agents not to set `Size` or `InputSize`.

## Brand color

Colors come from the Radzen theme. To use a brand color, uncomment the block at the end of `app-theme.css` and set `--rz-primary` and `--rz-on-primary`. The block recomputes the color's hover and pressed shades, which the theme computes at build time. Check that text on the new color stays readable.

## Things to know

- **Nothing here has been compiled.** .NET wasn't available where the kit was written. Every Radzen parameter used was checked against the Radzen 13.5 source, but `UiPreview.razor` hasn't been built or opened. Build the project after adding it.
- **The skill hasn't been tried on agents.** No test runs yet; whether agents load it by themselves and follow it is unknown.
- **The `CLAUDE.md` line is required.** Agents often don't load a skill that applies to every task by themselves.
- **Card padding changes.** `app-theme.css` sets card padding to 24px; Material's default is 16px. Existing cards in the app get larger.
- **Bootstrap from the template stays.** The skill forbids its classes in new markup but doesn't remove it. Removing it is a separate task.
- **Text margins.** Radzen gives `RadzenText` a bottom margin of 8–16px; the skill asks for `class="rz-mb-0"` on text inside stacks. Zeroing the margins once in `app-theme.css` would be shorter, but it would change spacing on every existing page.
- **Premium themes.** `material3`, `fluent`, `zen` need a Radzen subscription; the overrides work on them too.

## Other Radzen skills

These community skills teach the Radzen API rather than a consistent look. They can be installed next to `ui-styles`:

- [DanElliott/skills `radzen-blazor`](https://github.com/DanElliott/skills) — short and current, MIT license.
- [Tyler-R-Kendrick/agent-skills `raise-blazor`](https://github.com/Tyler-R-Kendrick/agent-skills) — MIT license, partly outdated (registers services one by one instead of `AddRadzenComponents()`).
- Official [Radzen Blazor MCP server](https://www.radzen.com/blazor-mcp/documentation) — live docs for all components; needs internet and a Radzen license key.

## Draft in `drafts/`

`design-audit` lists search patterns for each rule and a report format. It hasn't been run on a real project; check the patterns against the project's code before installing it.

## License

MIT, see [LICENSE](LICENSE).
