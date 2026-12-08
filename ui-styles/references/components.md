# Radzen components: what to use and how

Read this before building UI. It lists the Radzen component for each need and the project's conventions for them. Parameter names are checked against Radzen.Blazor 13.5; if the project has another major version, check names in `Radzen.Blazor.xml` of the installed package (see SKILL.md).

## Which component

| Need | Radzen | Not this |
|---|---|---|
| Items in a column or a row | `RadzenStack` with `Orientation` and `Gap` | `<div>` with flex CSS |
| Responsive grid | `RadzenRow` + `RadzenColumn` with `Size`, `SizeSM`, `SizeMD`, `SizeLG` (out of 12) | Bootstrap `row` / `col-*` |
| App shell | `RadzenLayout` with `RadzenHeader`, `RadzenSidebar`, `RadzenBody`, `RadzenFooter`; `RadzenSidebarToggle` | Hand-made header and sidebar |
| Navigation | `RadzenPanelMenu` (side), `RadzenMenu` (top), `RadzenBreadCrumb`, `RadzenLink` | `<a>` lists styled as menus |
| Heading, paragraph, caption | `RadzenText` with `TextStyle` and `TagName` | `<h1>`…`<p>` with CSS sizes |
| Button | `RadzenButton` | `<button>` |
| Button with a menu | `RadzenSplitButton` | |
| On/off | `RadzenSwitch`, `RadzenToggleButton` | Button with a changing class |
| One of a few options, visible | `RadzenSelectBar`, `RadzenRadioButtonList` | |
| One of many options | `RadzenDropDown`; with search: `AllowFiltering`; long or tabular: `RadzenDropDownDataGrid` | `<select>` |
| Text input | `RadzenTextBox`, `RadzenTextArea`, `RadzenPassword`, `RadzenNumeric`, `RadzenDatePicker`, `RadzenAutoComplete` | `<input>`, `<textarea>` |
| Checkbox | `RadzenCheckBox` | `<input type="checkbox">` |
| Field with label, hint and error | `RadzenFormField` with validators in `Helper` | Label and input side by side |
| Form | `RadzenTemplateForm` | `EditForm` mixed with Radzen inputs |
| Table of data | `RadzenDataGrid` | `<table>` |
| List of cards | `RadzenDataList` | `@foreach` with hand-made cards |
| Card, panel | `RadzenCard`; group of fields: `RadzenFieldset` | `<div>` with border and shadow |
| Tabs, accordion | `RadzenTabs`, `RadzenAccordion` | |
| Steps of a wizard | `RadzenSteps` | |
| Message on the page | `RadzenAlert` | Colored `<div>` |
| Toast | `NotificationService.Notify(...)` | |
| Modal window, confirm | `DialogService.OpenAsync<T>(...)`, `DialogService.Confirm(...)` | `<dialog>`, `if`-toggled overlay |
| Tooltip | `TooltipService` or the component's own tooltip parameter | `title` attribute for anything important |
| Status, counter | `RadzenBadge` | |
| Tag that can be removed | `RadzenChip` | |
| Loading | `IsBusy` on the button; `RadzenProgressBarCircular`; `RadzenSkeleton` for content placeholders | Hand-made spinner |
| Icon | `RadzenIcon Icon="name"` (Material Symbols names) | `<i>` with icon-font classes |
| Image | `RadzenImage` | |

## Layout

```razor
<RadzenStack Gap="24">                                  @* sections of a card *@
    <RadzenStack Orientation="Orientation.Horizontal"
                 AlignItems="AlignItems.Center"
                 JustifyContent="JustifyContent.SpaceBetween"
                 Gap="8">                               @* toolbar row *@
        ...
    </RadzenStack>

    <RadzenRow Gap="16">
        <RadzenColumn Size="12" SizeMD="6">...</RadzenColumn>
        <RadzenColumn Size="12" SizeMD="6">...</RadzenColumn>
    </RadzenRow>
</RadzenStack>
```

- `Gap` on every `RadzenStack` and `RadzenRow`, from the scale in `app-theme.css`: 8, 12, 16, 20, 24, 32, 40, 48.
- `Wrap="FlexWrap.Wrap"` for horizontal stacks that may not fit, such as button groups.
- `RadzenRow` wraps by itself; `RowGap` sets the vertical gap between wrapped lines.

## Text

`RadzenText` with `TextStyle` for the look and `TagName` for the HTML tag. The look by role:

| Role | `TextStyle` | `TagName` |
|---|---|---|
| Page title, one per page | `H4` | `H1` |
| Section title | `H5` | `H2` |
| Card, dialog or block title | `H6` | `H3` |
| Body text | `Body1` | `P` |
| Secondary text, table notes | `Body2` | `P` |
| Hint, timestamp | `Caption` | `Span` |
| Small label above a group | `Overline` | `Span` |

The theme gives `RadzenText` a bottom margin of 8 to 16px. Inside a `RadzenStack` the stack's `Gap` sets the distance, so text there gets `class="rz-mb-0"`.

```razor
<RadzenText TextStyle="TextStyle.H4" TagName="TagName.H1" class="rz-mb-0">Settings</RadzenText>
<RadzenText TextStyle="TextStyle.Body2" TagName="TagName.P" class="rz-text-secondary-color">...</RadzenText>
```

Text color by role: `rz-text-title-color`, `rz-text-color` (default), `rz-text-secondary-color`, `rz-text-tertiary-color`, `rz-text-disabled-color`.

The tag carries the document outline for screen readers; the style carries the look. Don't skip heading levels in tags, even when the look differs.

## Buttons

The default `ButtonStyle` is `Primary`, so every non-primary button must say what it is.

| Role | Parameters |
|---|---|
| Main action of a screen or dialog, one per area | `ButtonStyle="ButtonStyle.Primary"` (default) |
| Secondary action: Cancel, Back | `ButtonStyle="ButtonStyle.Base" Variant="Variant.Outlined"` |
| Low-emphasis action: Details, inline actions in a grid | `ButtonStyle="ButtonStyle.Base" Variant="Variant.Text"` |
| Destructive action | `ButtonStyle="ButtonStyle.Danger"`, after `DialogService.Confirm` |
| Icon-only | `Icon="..."` with no `Text`, plus `title` for the tooltip and `aria-label` for screen readers |

Size: `Medium`, Radzen's default, for every button. Don't set `Size` on buttons or `InputSize` on inputs, so all controls in the app keep the same size. In a dialog, the main action is the last button in the row.

Busy: `IsBusy="@saving" BusyText="Saving…"` while an async action runs; the button disables itself.

## Forms

```razor
<RadzenTemplateForm TItem="ProfileModel" Data="@model" Submit="@SaveAsync">
    <RadzenStack Gap="16">
        <RadzenFormField Text="Name">
            <ChildContent>
                <RadzenTextBox Name="Name" @bind-Value="@model.Name" class="rz-w-100" />
            </ChildContent>
            <Helper>
                <RadzenRequiredValidator Component="Name" Text="Enter a name" />
            </Helper>
        </RadzenFormField>

        <RadzenStack Orientation="Orientation.Horizontal" JustifyContent="JustifyContent.End" Gap="8">
            <RadzenButton Text="Cancel" ButtonStyle="ButtonStyle.Base" Variant="Variant.Outlined" Click="@Cancel" />
            <RadzenButton Text="Save" ButtonType="ButtonType.Submit" IsBusy="@saving" BusyText="Saving…" />
        </RadzenStack>
    </RadzenStack>
</RadzenTemplateForm>
```

- `Name` on the input matches `Component` on its validators.
- `RadzenFormField` keeps the default `Variant` (Outlined) across the app.
- Fields are full width in a form column: `class="rz-w-100"`.
- `TValue` of numeric and drop-down inputs matches the bound property, nullability included.
- Validation in the form is for the user; keep server-side validation for anything stored.

## Containers

- `RadzenCard` keeps the default `Variant` (Filled). Its padding (24px) and radius (16px) come from `app-theme.css`; don't add padding classes to a card.
- A dense card: `class="rz-p-5"` (20px).
- Cards in a grid: `RadzenRow Gap="16"` (or `24` on wide pages) with `RadzenColumn`.
- Shadows: the card's own; for a custom raised block, `rz-shadow-2`. No `box-shadow` in CSS.

## Dialogs and notifications

- Open with `await DialogService.OpenAsync<EditDialog>("Title", parameters)`; the dialog closes with `DialogService.Close(result)`. A `null` result is a cancel.
- Confirm destructive actions: `if (await DialogService.Confirm("Delete the record?", "Delete") == true)`.
- Results of an action: `NotificationService.Notify(NotificationSeverity.Success, "Saved")`. Errors the user must act on stay on the page as `RadzenAlert`.
- `RadzenAlert` on a page: `Variant="Variant.Flat" Shade="Shade.Lighter"`, with `Title` and `Text`. `AllowClose="false"` unless the message can be dismissed. `AlertStyle` by meaning: `Info`, `Success`, `Warning`, `Danger`.

## Data grids

- `RadzenDataGrid` with `RadzenDataGridColumn` entries under `Columns`.
- Large or remote data: `LoadData` and `Count`, with paging, sorting and filtering done by the data source.
- Row actions: text buttons, `ButtonStyle.Base`, in the last column.
- Empty state: the grid's `EmptyText` or `EmptyTemplate`, not a separate element.
