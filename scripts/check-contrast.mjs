import fs from 'node:fs';
import path from 'node:path';

const tokensCssPath = path.resolve('src/presentation/styles/tokens.css');

const requirements = [
  { name: 'Text on bg', fg: '--text', bg: '--bg', min: 4.5 },
  { name: 'Muted text on bg', fg: '--text-muted', bg: '--bg', min: 4.5 },
  { name: 'Muted text on raised (hover rows, chat)', fg: '--text-muted', bg: '--bg-raised', min: 4.5 },
  { name: 'Text on chat bubble', fg: '--text', bg: '--bg-bubble', min: 4.5 },
  { name: 'Accent text on bg', fg: '--accent', bg: '--bg', min: 4.5 },
  { name: 'Accent text on raised', fg: '--accent', bg: '--bg-raised', min: 4.5 },
  { name: 'Button ink on accent', fg: '--accent-ink', bg: '--accent', min: 4.5 },
  { name: 'Focus ring on bg (non-text)', fg: '--focus', bg: '--bg', min: 3 },
];

function parseCssVariables(cssContent, selectorRegex) {
  const match = cssContent.match(selectorRegex);
  if (!match) return {};

  const block = match[1];
  const vars = {};
  const varRegex = /(--[a-z0-9-]+)\s*:\s*([^;]+);/gi;
  let varMatch = varRegex.exec(block);

  while (varMatch) {
    const key = varMatch[1].trim();
    const value = varMatch[2].trim().split('/*')[0].trim();
    vars[key] = value;
    varMatch = varRegex.exec(block);
  }

  return vars;
}

function normalizeHex(value) {
  if (!value || typeof value !== 'string') return null;
  const hex = value.trim().match(/^#([0-9a-f]{3}|[0-9a-f]{6})$/i);
  if (!hex) return null;

  const raw = hex[1];
  if (raw.length === 3) {
    return `#${raw
      .split('')
      .map((c) => c + c)
      .join('')
      .toLowerCase()}`;
  }

  return `#${raw.toLowerCase()}`;
}

function hexToRgb(hex) {
  const clean = normalizeHex(hex);
  if (!clean) throw new Error(`Invalid hex color: ${hex}`);

  const int = Number.parseInt(clean.slice(1), 16);
  return {
    r: (int >> 16) & 255,
    g: (int >> 8) & 255,
    b: int & 255,
  };
}

function sRgbToLinear(channel) {
  const c = channel / 255;
  return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
}

function relativeLuminance(hex) {
  const { r, g, b } = hexToRgb(hex);
  const rl = sRgbToLinear(r);
  const gl = sRgbToLinear(g);
  const bl = sRgbToLinear(b);
  return 0.2126 * rl + 0.7152 * gl + 0.0722 * bl;
}

function contrastRatio(hexA, hexB) {
  const lA = relativeLuminance(hexA);
  const lB = relativeLuminance(hexB);
  const lighter = Math.max(lA, lB);
  const darker = Math.min(lA, lB);
  return (lighter + 0.05) / (darker + 0.05);
}

function main() {
  if (!fs.existsSync(tokensCssPath)) {
    console.error(`Could not find globals file: ${tokensCssPath}`);
    process.exit(1);
  }

  const css = fs.readFileSync(tokensCssPath, 'utf8');
  const vars = parseCssVariables(css, /:root\s*\{([\s\S]*?)\}/i);

  let failures = 0;

  console.log('WCAG Contrast Check');
  console.log('===================');

  for (const req of requirements) {
    const source = vars;
    const fg = normalizeHex(source[req.fg]);
    const bg = normalizeHex(source[req.bg]);

    if (!fg || !bg) {
      failures += 1;
      console.error(`FAIL ${req.name}: missing or non-hex token value (${req.fg}=${source[req.fg] ?? 'undefined'}, ${req.bg}=${source[req.bg] ?? 'undefined'})`);
      continue;
    }

    const ratio = contrastRatio(fg, bg);
    const pass = ratio >= req.min;
    const ratioLabel = `${ratio.toFixed(2)}:1`;

    if (pass) {
      console.log(`PASS ${req.name}: ${ratioLabel} (min ${req.min}:1)`);
    } else {
      failures += 1;
      console.error(`FAIL ${req.name}: ${ratioLabel} (min ${req.min}:1)`);
    }
  }

  if (failures > 0) {
    console.error(`\nContrast check failed with ${failures} issue(s).`);
    process.exit(1);
  }

  console.log('\nContrast check passed.');
}

main();
