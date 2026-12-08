---
name: design-audit
description: Checks the Blazor UI code against the ui-styles rules and reports what breaks them — raw HTML controls where a Radzen component exists, inline styles, hard-coded colors, spacing off the 8 · 12 · 16 · 20 · 24 scale, missing Gap, Bootstrap leftovers from the project template. Use when asked to "check the styles", "find inconsistencies", "audit the UI", "what is left to move to Radzen", and before a pull request with markup changes. Reports only; changes code only when asked separately.
---

# UI audit

Compares `.razor` and `.razor.css` files with the rules of the `ui-styles` skill. Read that skill first: this one only finds what breaks it.

## Scope

All `.razor` and `.razor.css` files of the Blazor project, except `bin/`, `obj/` and `wwwroot/lib/`. `wwwroot/css/app-theme.css` is the source of values, not a subject of the audit.

## What to look for

Search with `rg` (ripgrep) over the scope; read each hit before counting it, because a pattern also matches comments and strings.

| Level | What | Pattern to start from |
|---|---|---|
| Error | Raw control where Radzen has a component | `<(button\|input\|select\|textarea\|table\|dialog)\b` in `.razor` |
| Error | Inline style | `\bstyle="` and `\bStyle="` in `.razor` |
| Error | Hard-coded color | `#[0-9a-fA-F]{3,8}\b`, `rgba?\(`, `hsla?\(` in `.razor` and `.razor.css` |
| Error | Spacing off the scale | `Gap="(?!(4\|8\|12\|16\|20\|24\|32\|40\|48)")`, `rz-[mp][trblxyse]?-(05\|7\|9\|11)\b`, px or rem values in `gap`, `padding`, `margin` in `.razor.css` |
| Error | Font size or weight in CSS | `font-(size\|weight)` in `.razor.css` |
| Warning | `RadzenStack` or `RadzenRow` without `Gap` | `<Radzen(Stack\|Row)\b(?![^>]*Gap=)` |
| Warning | `RadzenText` inside a stack without `rz-mb-0` | read the hits of `<RadzenText` |
| Warning | Non-primary button without `ButtonStyle` | `<RadzenButton\b(?![^>]*ButtonStyle=)`: check whether it is the main action |
| Warning | Radzen look changed through `::deep` | `::deep \.rz-` in `.razor.css` |
| Leftover | Bootstrap classes from the template | `class="[^"]*\b(btn\|form-control\|form-label\|row\|col-\w+\|m[tbsexy]?-\d\|p[tbsexy]?-\d)\b` |

Patterns are a start, not the verdict. Multi-line tags hide from single-line patterns: use `rg -U` or read the file.

## Report

```
# UI audit — <date>

## Summary
Errors: N · Warnings: N · Files with Bootstrap leftovers: N of M

## Errors
| File:line | What | Fix |

## Warnings
| File:line | What | Fix |

## Leftovers
| Class | How many | Files |

## Where to start
<3–5 fixes that close the most lines of the report>
```

The Fix column names the rule's way: the Radzen component, the scale value, the theme variable.

## Pitfalls

This section grows with real failures.

- `Gap="16px"` and `Gap="1rem"` are on the scale; report them as warnings to write as `Gap="16"`.
- Widths of grid columns (`Width="120px"`) and fixed sizes of images are not spacing.
- `UiPreview.razor.css` holds sample bars and boxes; it is not a violation.

## Not ready

This draft has not been run on a real project. The patterns need checking against the project's code before the skill is installed.
