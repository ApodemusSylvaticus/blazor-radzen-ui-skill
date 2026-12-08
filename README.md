# UI rules for a Blazor + Radzen app: skill and theme overrides

A kit for a Blazor app whose UI is written by AI agents with Radzen.Blazor components. The goal is that the app looks the same from session to session: the same components for the same jobs, one spacing scale, one set of radii, colors only from the theme.

Written and checked against Radzen.Blazor 13.5 and .NET 8+ (Blazor Web App template).

## What's inside

| Path | What it is |
|---|---|
| `wwwroot/css/app-theme.css` | The project's values on top of the Radzen theme: spacing scale, radii, card and dialog padding, an optional brand color block |
| `Components/Pages/UiPreview.razor` (+ `.razor.css`) | Preview page at `/ui-preview`: buttons, form, text styles, spacing, radii, cards, alerts, dialogs, grid |
| `ui-styles/` | The skill for agents: rules, the Radzen component map, theme and custom-CSS references, a contrast check script |
| `drafts/design-audit/` | Draft of an audit skill that finds code breaking the rules. Not ready, see below |

## Setup

### 1. Add the files to the project

Copy `wwwroot/` and `Components/` into the Blazor project folder (the one with `Program.cs`), merging with the existing folders.

### 2. Load the overrides after the theme

In `Components/App.razor`, inside `<head>`, put the link right after `<RadzenTheme>`:

```razor
<RadzenTheme Theme="material" @rendermode="InteractiveServer" />
<link rel="stylesheet" href="css/app-theme.css" />
```

Keep the theme name and render mode the project already uses. If Radzen isn't set up yet, follow `ui-styles/references/theme.md`, "How the styles are wired".

### 3. Open the preview

Run the app and open `/ui-preview`. If the app sets the render mode per page rather than on `<Routes>`, uncomment the `@rendermode` line at the top of `UiPreview.razor` first; otherwise its buttons and dialogs do nothing.

### 4. Install the skill

1. Copy `ui-styles/` to `.claude/skills/ui-styles/` in the repository.
2. If the Blazor project isn't at the repository root, say where it is in the line below.
3. Add to the project's `CLAUDE.md`:

   ```
   Before any change to .razor markup or styles, load the ui-styles skill. The Blazor project is in <path>.
   ```

### 5. Check contrast after color changes

Needs Node.js (checked on 24).

```
node .claude/skills/ui-styles/scripts/check-contrast.mjs <Blazor project>/wwwroot/css/app-theme.css
```

With no color overrides it reports that all colors come from the theme. With the brand color block on, it checks text-on-color pairs and exits with an error below WCAG 4.5:1.

## Spacing and radii

Spacing: main scale 8 · 12 · 16 · 20 · 24, step 4px; above that 32 · 40 · 48 between sections and blocks; 4px only inside one element. In markup it maps one-to-one onto Radzen: `Gap="16"` (digits are read as px) and classes `rz-p-4` (number × 4 = px).

Radii by role: 4px badges and small elements, 8px buttons, inputs and alerts, 16px cards, panels and dialogs. Set once in `app-theme.css` through Radzen's own variables.

Size: one size for every button and input, Radzen's default Medium. The skill tells agents not to set `Size` or `InputSize`.

## Things to know

- **Nothing here has been compiled.** .NET wasn't available where the kit was written. Every Radzen parameter used was checked against the Radzen 13.5 source, but `UiPreview.razor` hasn't been built or opened. Build the project after adding it.
- **The skill hasn't been tried on agents.** No test runs yet; whether agents load it by themselves and follow it is unknown.
- **The `CLAUDE.md` line is required.** Agents often don't load a skill that applies to every task by themselves.
- **Card padding changes.** `app-theme.css` sets card padding to 24px; Material's default is 16px. Existing cards in the app get larger.
- **Bootstrap from the template stays.** The skill forbids its classes in new markup but doesn't remove it. Removing it is a separate task.
- **Text margins.** Radzen gives `RadzenText` a bottom margin of 8–16px; the skill asks for `class="rz-mb-0"` on text inside stacks. Zeroing the margins once in `app-theme.css` would be shorter, but it would change spacing on every existing page.
- **Premium themes.** `material3`, `fluent`, `zen` need a Radzen subscription; the overrides work on them too.

## Other Radzen skills

These community skills exist; they teach the Radzen API rather than a consistent look. They can be installed next to `ui-styles`:

- [DanElliott/skills `radzen-blazor`](https://github.com/DanElliott/skills) — short and current, MIT license.
- [Tyler-R-Kendrick/agent-skills `raise-blazor`](https://github.com/Tyler-R-Kendrick/agent-skills) — MIT license, partly outdated (registers services one by one instead of `AddRadzenComponents()`).
- Official [Radzen Blazor MCP server](https://www.radzen.com/blazor-mcp/documentation) — live docs for all components; needs a Radzen license key.

## Draft in `drafts/`

`design-audit` lists search patterns for each rule and a report format. It hasn't been run on a real project; check the patterns against the project's code before installing it.

## License

MIT, see [LICENSE](LICENSE).
