// Checks the contrast of the colors the project overrides on top of the Radzen theme.
// Usage: node check-contrast.mjs <path to app-theme.css>
//
// Reads the --rz-* color declarations outside comments and checks each foreground/background
// pair, such as --rz-on-primary on --rz-primary, against WCAG 2.2 (4.5:1 for text).
// Colors must be written as #rgb, #rrggbb or rgb(r g b) / rgb(r, g, b).
// The theme's own colors are not checked here: for them use the theme's WCAG variant.
// Exit code: 0 all pairs pass or nothing is overridden; 1 a pair fails or is incomplete; 2 usage error.
import { readFileSync } from "node:fs";

const file = process.argv[2];
if (!file) {
  console.error("Pass the file: node check-contrast.mjs wwwroot/css/app-theme.css");
  process.exit(2);
}

let css;
try {
  css = readFileSync(file, "utf8");
} catch {
  console.error(`File not found: ${file}`);
  process.exit(2);
}

// Comments out: the brand color block ships commented.
css = css.replace(/\/\*[\s\S]*?\*\//g, "");

const declared = {};
for (const [, name, value] of css.matchAll(/--(rz-[\w-]+)\s*:\s*([^;]+);/g)) {
  declared[name] = value.trim();
}

const parse = (value) => {
  let m = value.match(/^#([0-9a-f]{3})$/i);
  if (m) return [...m[1]].map((c) => parseInt(c + c, 16));
  m = value.match(/^#([0-9a-f]{6})$/i);
  if (m) return [0, 2, 4].map((i) => parseInt(m[1].slice(i, i + 2), 16));
  m = value.match(/^rgba?\(\s*(\d+)[\s,]+(\d+)[\s,]+(\d+)/i);
  if (m) return [m[1], m[2], m[3]].map(Number);
  return null;
};

const luminance = ([r, g, b]) => {
  const lin = (c) => {
    const s = c / 255;
    return s <= 0.04045 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
  };
  return 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b);
};

const ratio = (a, b) => {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
};

// Foreground on background, minimum ratio.
const pairs = [
  ...["primary", "secondary", "info", "success", "warning", "danger", "base"].map((c) => [`rz-on-${c}`, `rz-${c}`, 4.5]),
  ["rz-text-color", "rz-base-background-color", 4.5],
  ["rz-text-secondary-color", "rz-base-background-color", 4.5],
  ["rz-text-title-color", "rz-base-background-color", 4.5],
];

let checked = 0;
let failed = 0;

for (const [fg, bg, min] of pairs) {
  const hasFg = fg in declared;
  const hasBg = bg in declared;
  if (!hasFg && !hasBg) continue;

  if (hasFg !== hasBg) {
    const [set, missing] = hasFg ? [fg, bg] : [bg, fg];
    console.log(`INCOMPLETE  --${set} is overridden, --${missing} is not: set both so the pair can be checked`);
    failed++;
    continue;
  }

  const a = parse(declared[fg]);
  const b = parse(declared[bg]);
  if (!a || !b) {
    const bad = !a ? fg : bg;
    console.log(`UNREADABLE  --${bad}: ${declared[bad]} — write it as #rrggbb or rgb()`);
    failed++;
    continue;
  }

  const r = ratio(a, b);
  const ok = r >= min;
  console.log(`${ok ? "OK        " : "FAIL      "}  --${fg} on --${bg}: ${r.toFixed(2)}:1 (needs ${min}:1)`);
  checked++;
  if (!ok) failed++;
}

if (checked === 0 && failed === 0) {
  console.log("No color overrides: all colors come from the Radzen theme.");
}

process.exit(failed > 0 ? 1 : 0);
